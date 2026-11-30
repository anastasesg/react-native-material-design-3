#!/usr/bin/env bash
# Prints what /new-demo needs about one component's example screen, from scripts/component-map.tsv and the tree.
# Usage: demo-info.sh <spec-slug>   (e.g. buttons, navigation-rail)
# Full output is also written to logs/tooling/demo-info-<slug>.txt.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
map="$root/scripts/component-map.tsv"
logs="$root/logs/tooling"
mkdir -p "$logs"

slug="${1:-}"
if [ -z "$slug" ]; then
  echo "usage: demo-info.sh <spec-slug>" >&2
  exit 2
fi

row="$(rg -v '^(#|slug\t)' "$map" | awk -F'\t' -v s="$slug" '$1 == s')"
if [ -z "$row" ]; then
  echo "unknown slug '$slug'. Known slugs:" >&2
  rg -v '^(#|slug\t)' "$map" | cut -f1 | paste -sd' ' - >&2
  exit 2
fi
IFS=$'\t' read -r _ source example _ <<<"$row"

{
  echo "demo: $slug"
  echo
  if [ "$source" = "-" ]; then
    echo "component:   NOT IMPLEMENTED (no file in src/components/ui/)"
  else
    echo "component:   src/components/ui/$source.tsx"
    [ -f "$root/docs/components/$source.md" ] && echo "docs:        docs/components/$source.md" || echo "docs:        none"
  fi

  if [ "$example" = "-" ]; then
    # No screen mapped yet: propose the route name from the component file (or the slug).
    route="${source/#-/$slug}"
    echo "screen:      none mapped (propose example/app/components/$route.tsx and a row in scripts/component-map.tsv)"
  else
    route="$example"
    f="example/app/components/$example.tsx"
    if [ -f "$root/$f" ]; then
      echo "screen:      $f ($(wc -l <"$root/$f" | tr -d ' ') lines)"
    else
      echo "screen:      MAPPED BUT MISSING ($f)"
    fi
  fi

  rg -q "name: '$route'" "$root/example/app/components/_layout.tsx" && echo "SCREENS:     registered in _layout.tsx" || echo "SCREENS:     NOT registered in example/app/components/_layout.tsx"
  rg -q "route: '/components/$route'" "$root/example/app/components/index.tsx" && echo "SECTIONS:    linked in index.tsx" || echo "SECTIONS:    NOT linked in example/app/components/index.tsx"

  if [ "$source" != "-" ] && [ -f "$root/src/components/ui/$source.tsx" ]; then
    echo
    echo "values exported by src/components/ui/$source.tsx:"
    {
      awk '/^export \{/ { on = 1 } on { print } on && /\}/ { on = 0 }' "$root/src/components/ui/$source.tsx" | tr -d '\n' | sed -E 's/export \{//g; s/\};?/,/g' | tr ',' '\n'
      rg -o --no-filename '^export (const|function) \w+' "$root/src/components/ui/$source.tsx" | awk '{ print $3 }'
    } | sed -E 's/^[[:space:]]+|[[:space:]]+$//g' | rg -v '^$' | sort -u | sed 's/^/  /'
    echo
    echo "exported props types in src/components/ui/$source.tsx:"
    rg -n '^export type \w*Props\b|^type \w*Props\b|^export (interface|type) \w+Props' "$root/src/components/ui/$source.tsx" | sed 's/^/  /'
  fi

  echo
  echo "screens that exist (reference: buttons.tsx):"
  fd -t f -e tsx . "$root/example/app/components" -d 1 -x basename {} | rg -v '^(_layout|index)\.tsx$' | sort | paste -sd' ' - | fold -s -w 100 | sed 's/^/  /'
} 2>&1 | tee "$logs/demo-info-$slug.txt"

echo
echo "demo-info: written to $logs/demo-info-$slug.txt"
