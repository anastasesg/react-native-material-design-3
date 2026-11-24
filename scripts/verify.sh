#!/usr/bin/env bash
# Runs every project check in order, teeing each to logs/tooling/<step>.txt.
# Order: lint:fix (mutates files) -> typecheck -> check:components -> check:demos -> check:docs -> build -> typecheck:example (reads lib/ output).
# Stops at the first failing step. Prints one summary line with the log path.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
logs="$root/logs/tooling"
mkdir -p "$logs"

steps=(lint:fix typecheck check:components check:demos check:docs build typecheck:example)

for step in "${steps[@]}"; do
  log="$logs/${step//:/-}.txt"
  if ! (cd "$root" && bun run "$step") >"$log" 2>&1; then
    echo "verify: FAILED at '$step' (see $log); later steps not run"
    exit 1
  fi
  echo "verify: ok   $step -> $log"
done

echo "verify: all ${#steps[@]} steps passed (logs in $logs)"
