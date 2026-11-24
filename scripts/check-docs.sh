#!/usr/bin/env bash
# Checks that the documentation still matches the code.
# Docs checked: README.md, docs/*.md, docs/building-blocks/*.md, docs/components/*.md.
# Not checked: docs/spec/ (being replaced) and the two *_PLAN.md files (plans, not documentation).
#
# Checks (each finding is DRIFT):
#   paths    every src/, example/, scripts/, docs/ file path a doc mentions exists (scripts/docs-ignore-paths.txt lists exceptions)
#   banned   no doc mentions a removed thing (list in BANNED below)
#   peers    every `pkg@range` in a doc agrees with the peerDependencies range in package.json
#   sync     every doc in scripts/docs-map.tsv carries `<!-- docs-sync: <hash> -->` and the hash matches
#            the current content of the source files mapped to it; a doc under docs/components/ or
#            docs/building-blocks/ without a map entry is DRIFT too
#
# After you have verified a doc against its sources (and fixed it), re-stamp it:
#   bash scripts/check-docs.sh --stamp docs/components/button.md [more docs...]
#   bash scripts/check-docs.sh --stamp-all        # only when every mapped doc has been verified
#
# Writes the full report to logs/tooling/docs-check.txt and prints one summary line.
# Exits 1 when anything drifted.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
map="$root/scripts/docs-map.tsv"
ignore="$root/scripts/docs-ignore-paths.txt"
log="$root/logs/tooling/docs-check.txt"
mkdir -p "$(dirname "$log")"

BANNED='ElevationContainer|ShapeContainer|button-utils|VariableFontText|\.stories\.|__tests__|\.rnstorybook'

docs_list() {
  { echo README.md; fd -t f -e md . "$root/docs" --max-depth 2 --exclude spec --exclude '*_PLAN.md' | sed "s#^$root/##"; } | sort -u
}

# Hash of the content of the source paths (files or directories) mapped to a doc.
# Includes the file names, so renames and additions change it. Prints nothing and returns 1 if a path is missing.
source_hash() {
  local sources="$1" p files f
  files=""
  for p in $sources; do
    if [ -d "$root/$p" ]; then
      files="$files"$'\n'"$(fd -t f . "$root/$p" | sed "s#^$root/##")"
    elif [ -f "$root/$p" ]; then
      files="$files"$'\n'"$p"
    else
      echo "missing source: $p" >&2
      return 1
    fi
  done
  printf '%s\n' "$files" | sed '/^$/d' | sort -u | while read -r f; do
    printf '%s %s\n' "$f" "$(git -C "$root" hash-object "$root/$f")"
  done | git -C "$root" hash-object --stdin | cut -c1-12
}

map_sources() { awk -F'\t' -v d="$1" '$1 == d { print $2 }' "$map"; }

stamp() {
  local doc="$1" sources h tmp
  sources="$(map_sources "$doc")"
  if [ -z "$sources" ]; then echo "stamp: $doc has no entry in scripts/docs-map.tsv"; return 1; fi
  h="$(source_hash "$sources")" || return 1
  tmp="$root/$doc.stamp.$$"
  awk -v h="$h" '
    /^<!-- docs-sync: [0-9a-f]+ -->$/ { next }
    { lines[++n] = $0 }
    END {
      while (n > 0 && lines[n] == "") n--
      for (i = 1; i <= n; i++) print lines[i]
      print ""
      print "<!-- docs-sync: " h " -->"
    }' "$root/$doc" >"$tmp" && mv "$tmp" "$root/$doc"
  echo "stamped $doc ($h)"
}

if [ "${1:-}" = "--stamp" ]; then
  shift
  [ $# -gt 0 ] || { echo "usage: check-docs.sh --stamp <doc>..."; exit 2; }
  rc=0
  for d in "$@"; do stamp "${d#"$root"/}" || rc=1; done
  exit $rc
fi
if [ "${1:-}" = "--stamp-all" ]; then
  rc=0
  while IFS=$'\t' read -r d _; do
    case "$d" in ''|'#'*) continue ;; esac
    stamp "$d" || rc=1
  done <"$map"
  exit $rc
fi

drift=0
note() { echo "DRIFT   $*"; drift=$((drift + 1)); }

{
  echo "docs-check $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  docs="$(docs_list)"

  echo "== paths (files mentioned in docs must exist)"
  while IFS= read -r d; do
    rg -o -n --no-heading -e '(src|example|scripts|docs)/[A-Za-z0-9_./@-]+\.(tsx?|mdx?|sh|mjs|json|tsv|txt)' "$root/$d" 2>/dev/null |
      while IFS=: read -r line path; do
        [ -e "$root/$path" ] && continue
        [ -f "$ignore" ] && rg -qxF -e "$path" "$ignore" && continue
        note "$d:$line mentions $path, which does not exist"
      done
  done <<<"$docs"
  # `note` runs in a subshell above; recount from the report below.

  echo "== banned (removed things must not appear)"
  while IFS= read -r d; do
    rg -n --no-heading -e "$BANNED" "$root/$d" 2>/dev/null | while IFS=: read -r line text; do
      note "$d:$line mentions a removed thing: $(printf '%s' "$text" | rg -o -e "$BANNED" | head -1)"
    done
  done <<<"$docs"

  echo "== peers (pkg@range in docs vs package.json peerDependencies)"
  norm() { printf '%s' "$1" | sed -E 's/^[^0-9]*//; s/[^0-9.].*$//'; }
  jq -r '.peerDependencies | to_entries[] | "\(.key) \(.value)"' "$root/package.json" | while read -r pkg range; do
    want="$(norm "$range")"
    esc="$(printf '%s' "$pkg" | sed 's/[]\/$*.^[]/\\&/g')"
    while IFS= read -r d; do
      rg -o -n --no-heading -e "$esc@[^[:space:]\`'\")]+" "$root/$d" 2>/dev/null | while IFS=: read -r line hit; do
        have="$(norm "${hit#*@}")"
        case "$want" in "$have"*) continue ;; esac
        case "$have" in "$want"*) continue ;; esac
        note "$d:$line says $hit, package.json peer range is $range"
      done
    done <<<"$docs"
  done

  echo "== sync (docs vs the sources mapped in scripts/docs-map.tsv)"
  while IFS= read -r d; do
    case "$d" in docs/components/*|docs/building-blocks/*)
      awk -F'\t' -v d="$d" '$1 == d { f = 1 } END { exit !f }' "$map" || note "$d has no entry in scripts/docs-map.tsv" ;;
    esac
  done <<<"$docs"
  while IFS=$'\t' read -r d sources; do
    case "$d" in ''|'#'*) continue ;; esac
    if [ ! -f "$root/$d" ]; then note "$d is in scripts/docs-map.tsv but does not exist"; continue; fi
    if ! have_hash="$(source_hash "$sources" 2>&1)"; then note "$d: $have_hash"; continue; fi
    marker="$(rg -o '<!-- docs-sync: ([0-9a-f]+) -->' -r '$1' "$root/$d" | tail -1)"
    if [ -z "$marker" ]; then
      note "$d has no docs-sync marker (verify it against: $sources, then --stamp)"
    elif [ "$marker" != "$have_hash" ]; then
      note "$d is out of sync with: $sources"
    else
      echo "ok      $d"
    fi
  done <"$map"
} >"$log" 2>&1

# `note` inside piped loops counts in subshells, so the report is the source of truth.
drift="$(rg -c '^DRIFT ' "$log" || true)"
drift="${drift:-0}"
echo "== summary: $drift drifted" >>"$log"

if [ "$drift" -eq 0 ]; then
  echo "docs-check: ok, no drift (log: $log)"
else
  echo "docs-check: $drift DRIFTED (log: $log)"
  rg '^DRIFT ' "$log" | head -40
  exit 1
fi
