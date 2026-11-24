#!/usr/bin/env bash
# Checks the example app's screens against .claude/rules/example.md.
# - every screen file in example/app/components/ is registered in SCREENS (_layout.tsx) and linked from SECTIONS (index.tsx), and the reverse
# - every screen renders through DemoPage or ConfigPanel, unless it is listed in scripts/legacy-demos.txt
# - a screen with DemoPage declares `schema ... as const satisfies ConfigSchema`
# - a legacy entry whose screen now complies (or is gone) is reported as stale, so the list only shrinks
# Writes logs/tooling/demos.txt and prints the problems plus one summary line. Exits 1 on any problem.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dir="$root/example/app/components"
legacy_file="$root/scripts/legacy-demos.txt"
log="$root/logs/tooling/demos.txt"
mkdir -p "$(dirname "$log")"

problems=()

screens="$(fd -t f -e tsx . "$dir" -d 1 -x basename {} .tsx | rg -vx '_layout|index' | sort)"
registered="$(rg -o --no-filename "name: '[a-z0-9-]+'" "$dir/_layout.tsx" | sed -E "s/name: '(.*)'/\1/" | rg -vx 'index' | sort)"
linked="$(rg -o --no-filename "route: '/components/[a-z0-9-]+'" "$dir/index.tsx" | sed -E "s|route: '/components/(.*)'|\1|" | sort)"
legacy="$(rg -v '^(#|\s*$)' "$legacy_file")"

while IFS= read -r s; do
  echo "$registered" | rg -qx "$s" || problems+=("$s.tsx is not in SCREENS (_layout.tsx)")
  echo "$linked" | rg -qx "$s" || problems+=("$s.tsx has no route in SECTIONS (index.tsx)")
  f="$dir/$s.tsx"
  is_legacy=0
  echo "$legacy" | rg -qx "$s" && is_legacy=1
  if rg -q '\b(DemoPage|ConfigPanel)\b' "$f"; then
    [ "$is_legacy" -eq 1 ] && problems+=("$s is in scripts/legacy-demos.txt but now uses DemoPage/ConfigPanel: remove the entry")
    if rg -q '<DemoPage\b' "$f" && ! rg -q 'as const satisfies ConfigSchema' "$f"; then
      problems+=("$s.tsx uses DemoPage but its schema is not 'as const satisfies ConfigSchema'")
    fi
  elif [ "$is_legacy" -eq 0 ]; then
    problems+=("$s.tsx renders through neither DemoPage nor ConfigPanel")
  fi
done <<<"$screens"

while IFS= read -r n; do
  echo "$screens" | rg -qx "$n" || problems+=("SCREENS has '$n' but $n.tsx does not exist")
done <<<"$registered"
while IFS= read -r n; do
  echo "$screens" | rg -qx "$n" || problems+=("SECTIONS links /components/$n but $n.tsx does not exist")
done <<<"$linked"
while IFS= read -r n; do
  [ -z "$n" ] && continue
  echo "$screens" | rg -qx "$n" || problems+=("scripts/legacy-demos.txt lists '$n' but $n.tsx does not exist: remove the entry")
done <<<"$legacy"

count="$(echo "$screens" | wc -l | tr -d ' ')"
{
  for ((i = 0; i < ${#problems[@]}; i++)); do echo "demos: ${problems[$i]}"; done
  if [ "${#problems[@]}" -eq 0 ]; then
    echo "demos: ok ($count screens)"
  else
    echo "demos: ${#problems[@]} problem(s) in $count screens"
  fi
} | tee "$log"

[ "${#problems[@]}" -eq 0 ]
