#!/usr/bin/env bash
# Prints everything the component skills need about one component, from scripts/component-map.tsv and the tree.
# Usage: component-info.sh <spec-slug>   (e.g. buttons, navigation-rail)
#        component-info.sh --check       (verifies the map against src/, example/ and docs/spec/)
# Full output is also written to logs/tooling/component-info-<slug>.txt.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
map="$root/scripts/component-map.tsv"
legacy_file="$root/scripts/legacy-components.txt"
logs="$root/logs/tooling"
mkdir -p "$logs"

rows() { rg -v '^(#|slug\t)' "$map"; }

if [ "${1:-}" = "--check" ]; then
  bad=0
  while IFS=$'\t' read -r slug source example _; do
    [ -f "$root/docs/spec/components/$slug.md" ] || { echo "map: no spec file for slug '$slug'"; bad=$((bad + 1)); }
    [ -f "$root/docs/spec/components/$slug.tokens.json" ] || { echo "map: no tokens.json for slug '$slug'"; bad=$((bad + 1)); }
    if [ "$source" != "-" ]; then
      [ -f "$root/src/components/ui/$source.tsx" ] || { echo "map: no source src/components/ui/$source.tsx for '$slug'"; bad=$((bad + 1)); }
    fi
    if [ "$example" != "-" ]; then
      [ -f "$root/example/app/(main)/components/$example.tsx" ] || { echo "map: no example screen $example.tsx for '$slug'"; bad=$((bad + 1)); }
    fi
  done < <(rows)
  while IFS= read -r spec; do
    slug="$(basename "$spec" .md)"
    rows | cut -f1 | rg -qx "$slug" || { echo "map: spec '$slug' has no row"; bad=$((bad + 1)); }
  done < <(fd -t f -e md . "$root/docs/spec/components" | rg -v '\.(tokens|rewrites)\.')
  while IFS= read -r src; do
    name="$(basename "$src" .tsx)"
    case "$name" in icon|shape|text) continue ;; esac
    rows | cut -f2 | rg -qx "$name" || { echo "map: source '$name' has no row"; bad=$((bad + 1)); }
  done < <(fd -t f -e tsx . "$root/src/components/ui")
  [ "$bad" -eq 0 ] && echo "component-map: ok" || echo "component-map: $bad problem(s)"
  [ "$bad" -eq 0 ]
  exit
fi

slug="${1:-}"
if [ -z "$slug" ]; then
  echo "usage: component-info.sh <spec-slug> | --check" >&2
  exit 2
fi

row="$(rows | awk -F'\t' -v s="$slug" '$1 == s')"
if [ -z "$row" ]; then
  echo "unknown slug '$slug'. Known slugs:" >&2
  rows | cut -f1 | paste -sd' ' - >&2
  exit 2
fi
IFS=$'\t' read -r _ source example _ <<<"$row"

spec="docs/spec/components/$slug.md"
log="$logs/component-info-$slug.txt"

{
  echo "component: $slug"
  echo

  if [ -f "$root/$spec" ]; then
    echo "spec:        $spec ($(wc -l <"$root/$spec" | tr -d ' ') lines)"
  else
    echo "spec:        MISSING ($spec)"
  fi
  if [ -f "$root/docs/spec/components/$slug.tokens.json" ]; then
    echo "tokens:      docs/spec/components/$slug.tokens.json ($(jq 'map(select(.deprecated == false)) | length' "$root/docs/spec/components/$slug.tokens.json") current rows)"
  else
    echo "tokens:      MISSING (docs/spec/components/$slug.tokens.json)"
  fi
  echo "read spec:   bash scripts/spec.sh outline $slug | section $slug <heading> | tokens $slug [filter]"
  echo "styles:      docs/spec/styles/ (read through scripts/spec.sh, not whole)"

  if [ "$source" = "-" ]; then
    echo "source:      NOT IMPLEMENTED (no file in src/components/ui/)"
  else
    src="src/components/ui/$source.tsx"
    echo "source:      $src ($(wc -l <"$root/$src" | tr -d ' ') lines)"
    if rg -qx "$src" "$legacy_file"; then
      echo "status:      legacy (listed in scripts/legacy-components.txt)"
    else
      echo "status:      follows the standard (not in scripts/legacy-components.txt)"
    fi
    bash "$root/scripts/check-components.sh" >/dev/null 2>&1
    viol="$(awk -F'\t' -v f="$src" '$1 == f { print $3 }' "$root/logs/tooling/conformance.tsv")"
    echo "violations:  ${viol:-none}"
    if [ -f "$root/docs/components/$source.md" ]; then
      echo "docs:        docs/components/$source.md"
    else
      echo "docs:        none (docs/components/$source.md does not exist)"
    fi
  fi

  if [ "$example" = "-" ]; then
    echo "example:     none"
  else
    echo "example:     example/app/(main)/components/$example.tsx"
  fi

  if [ "$source" != "-" ]; then
    echo
    echo "files that reference ui/$source (consumers; the source file itself excluded):"
    rg -l --no-messages -g '!node_modules' -g '!lib' -g '!logs' -g '!.git' -g '!*.lock' -g '!scripts' \
      -e "ui/${source}(\.tsx|\.md|['\"\`])" "$root" \
      | sed "s|^$root/||" | rg -v "^src/components/ui/$source\.tsx$" | sort | sed 's/^/  /'
    echo
    echo "values exported by src/components/ui/$source.tsx:"
    # `export { A, B }` (single or multi-line) and `export const|function Name`; type exports excluded.
    {
      awk '/^export \{/ { on = 1 } on { print } on && /\}/ { on = 0 }' "$root/src/components/ui/$source.tsx" | tr -d '\n' | sed -E 's/export \{//g; s/\};?/,/g' | tr ',' '\n'
      rg -o --no-filename '^export (const|function) \w+' "$root/src/components/ui/$source.tsx" | awk '{ print $3 }'
    } | sed -E 's/^[[:space:]]+|[[:space:]]+$//g' | rg -v '^$' | sort -u | sed 's/^/  /'
  fi
} 2>&1 | tee "$log"

echo
echo "component-info: written to $log"
