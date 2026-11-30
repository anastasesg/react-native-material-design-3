#!/usr/bin/env bash
# Claude Code Stop hook: before Claude finishes a turn, make it update docs that the working tree has outdated.
# Runs scripts/check-docs.sh only when src/, docs/, README.md, package.json, the Claude setup (CLAUDE.md, .claude/), the checker's own
# files or the roadmap's inputs (component map, legacy list, roadmap script) have uncommitted changes.
# On drift it blocks the stop once and tells Claude what to fix; the second stop (stop_hook_active) is always allowed.
# Reads the hook payload on stdin; writes the full report to logs/tooling/docs-check.txt (via check-docs.sh).

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

payload="$(cat)"
if [ "$(printf '%s' "$payload" | jq -r '.stop_hook_active // false' 2>/dev/null)" = "true" ]; then
  exit 0
fi

dirty="$(git -C "$root" status --porcelain -- src docs README.md package.json CLAUDE.md .claude \
  scripts/docs-map.tsv scripts/check-docs.sh scripts/component-map.tsv scripts/legacy-components.txt scripts/readme-roadmap.sh 2>/dev/null | head -1)"
[ -z "$dirty" ] && exit 0

if out="$(bash "$root/scripts/check-docs.sh" 2>&1)"; then
  exit 0
fi

reason="$(printf '%s\n\n%s\n' \
  "The docs no longer match the code (docs-check failed). Fix every DRIFT below before finishing." \
  "$out")"
reason="$reason
For each doc that is out of sync: read the source files named after 'out of sync with:', correct the doc, then run 'bash scripts/check-docs.sh --stamp <doc>'. Never stamp a doc you did not verify. If a missing-path hit is intentional, add it to scripts/docs-ignore-paths.txt. Full report: logs/tooling/docs-check.txt"

jq -n --arg reason "$reason" '{decision: "block", reason: $reason}'
exit 0
