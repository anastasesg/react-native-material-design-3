#!/usr/bin/env bash
# Compares installed stack versions and a few playbook claims with docs/stack-playbook.md.
# Writes the full report to logs/tooling/stack-check.txt and prints one summary line.
# Exits 1 when anything drifted, so a dependency bump flags what to re-check.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
playbook="${PLAYBOOK:-$root/docs/stack-playbook.md}"
log="$root/logs/tooling/stack-check.txt"
mkdir -p "$(dirname "$log")"

if [ ! -f "$playbook" ]; then
  echo "stack-check: FAILED, missing $playbook"
  exit 1
fi

drift=0
{
  echo "stack-check $(date -u +%Y-%m-%dT%H:%M:%SZ)"

  echo "== versions (installed vs playbook header)"
  stamp="$(rg -o 'stack-versions: (.*) -->' -r '$1' "$playbook" | head -1)"
  for pair in $stamp; do
    pkg="${pair%%=*}"
    want="${pair#*=}"
    pj="$root/node_modules/$pkg/package.json"
    if [ ! -f "$pj" ]; then
      echo "MISSING $pkg (playbook $want)"
      drift=$((drift + 1))
      continue
    fi
    have="$(jq -r .version "$pj")"
    if [ "$have" = "$want" ]; then
      echo "ok      $pkg $have"
    else
      echo "DRIFT   $pkg installed $have, playbook $want"
      drift=$((drift + 1))
    fi
  done

  echo "== claims"
  reanimated="$root/node_modules/react-native-reanimated/src"
  worklets="$root/node_modules/react-native-worklets/src"

  claim() { rg -o "stack-claim: $1=([a-z0-9]+)" -r '$1' "$playbook" | head -1; }
  check() {
    local name="$1" want="$2" have="$3"
    if [ "$have" = "$want" ]; then
      echo "ok      $name = $have"
    else
      echo "DRIFT   $name installed $have, playbook $want"
      drift=$((drift + 1))
    fi
  }

  flag="$(rg -o 'ENABLE_SHARED_ELEMENT_TRANSITIONS: (true|false)' -r '$1' "$reanimated/featureFlags/staticFeatureFlags.ts" | head -1)"
  check "reanimated-shared-element-flag-default" "$(claim reanimated-shared-element-flag-default)" "${flag:-unknown}"

  if rg -q '@deprecated Use `scheduleOnRN`' "$worklets/threads.native.ts"; then dep=true; else dep=false; fi
  check "worklets-runOnJS-deprecated" "$(claim worklets-runOnJS-deprecated)" "$dep"

  mass="$(rg -o 'mass: ([0-9]+),' -r '$1' -m1 "$reanimated/animation/spring/springConfigs.ts" | head -1)"
  gentle="$(rg -A3 'export const GentleSpringConfig = ' "$reanimated/animation/spring/springConfigs.ts" | rg -o 'mass: ([0-9]+)' -r '$1' | head -1)"
  check "reanimated-withSpring-default-mass" "$(claim reanimated-withSpring-default-mass)" "${gentle:-$mass}"

  echo "== summary: $drift drifted"
} >"$log" 2>&1

if [ "$drift" -eq 0 ]; then
  echo "stack-check: ok, no drift (log: $log)"
else
  echo "stack-check: $drift DRIFTED, re-check docs/stack-playbook.md (log: $log)"
  exit 1
fi
