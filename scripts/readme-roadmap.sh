#!/usr/bin/env bash
# Generates the component roadmap in README.md, between the `<!-- roadmap:start -->` and `<!-- roadmap:end -->` lines.
# Usage: readme-roadmap.sh                        rewrites that text, and only that text
#        readme-roadmap.sh --check                fails when that text is out of date
#        readme-roadmap.sh --fingerprint <slug>   prints the value an audit records in the audit column of the map
#        readme-roadmap.sh --ready                prints the source of each Ready component, one per line
# The writing and --check modes first verify scripts/component-map.tsv (`component-info.sh --check` and the columns the roadmap reads),
# and writes nothing when the map or a marker is wrong.
# Status of a component, first match:
#   no source, with a replacement      Not planned
#   no source, without one             Not started
#   source in legacy-components.txt    Rewrite pending
#   audit equals the fingerprint       Ready
#   anything else                      Usable, not yet audited
# Foundations are the files in src/components/ui/ without a map row.
# The fingerprint covers what an audit reads, the `spec.sh extract` output and the current token rows, so it ignores the spec's
# frontmatter, deprecated tokens and the sections the extract leaves out.
# Output is also written to logs/tooling/readme-roadmap.txt, except with --ready.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
map="$root/scripts/component-map.tsv"
legacy_file="$root/scripts/legacy-components.txt"
readme="$root/README.md"
logs="$root/logs/tooling"
log="$logs/readme-roadmap.txt"
mkdir -p "$logs"

start='<!-- roadmap:start -->'
end='<!-- roadmap:end -->'
categories='Actions|Communication|Containment|Navigation|Selection|Text Input'

rows() { rg -v '^(#|slug\t)' "$map"; }
# macOS `mktemp -d` ignores TMPDIR unless it is given a template.
scratch() { mktemp -d "${TMPDIR:-/tmp}/readme-roadmap.XXXXXX"; }

fingerprint() {
  local slug="$1" tokens="$root/docs/spec/components/$1.tokens.tsv" dir out rc
  [ -f "$tokens" ] || { echo "fingerprint: no token rows for '$slug' ($tokens)" >&2; return 1; }
  dir="$(scratch)" || return 1
  if bash "$root/scripts/spec.sh" extract "$slug" "$dir" >/dev/null; then
    out="$(cat "$dir/spec-extract.md" "$tokens" | git hash-object --stdin | cut -c1-12)"
    rc=$?
  else
    rc=1
  fi
  rm -rf "$dir"
  [ "$rc" -eq 0 ] && printf '%s\n' "$out"
  return "$rc"
}

# One line per problem; nothing when the map is good.
map_problems() {
  local out
  out="$(bash "$root/scripts/component-info.sh" --check 2>&1)" || printf '%s\n' "$out"
  awk -F'\t' -v categories="$categories" '
    BEGIN { n = split(categories, list, "|"); for (i = 1; i <= n; i++) known[list[i]] = 1 }
    /^#/ || $1 == "slug" || $0 == "" { next }
    {
      empty = 0
      for (i = 1; i <= NF; i++) if ($i == "") empty = 1
      if (NF != 7 || empty) { print "map: row \"" $1 "\" does not have seven non-empty columns (use \"-\")"; next }
      if (!($5 in known)) print "map: row \"" $1 "\" has unknown category \"" $5 "\""
      if ($6 != "-" && !($6 ~ /^[0-9a-f]+$/ && length($6) == 12)) print "map: row \"" $1 "\" has an audit value that is neither \"-\" nor a fingerprint"
      if ($6 != "-" && $2 == "-") print "map: row \"" $1 "\" has an audit value but no source"
      if (index($4 $7, "|")) print "map: row \"" $1 "\" has a \"|\" in its name or replacement"
    }
  ' "$map"
}

marker_problems() {
  local s e
  s="$(rg -n -xF -e "$start" "$readme" | cut -d: -f1)"
  e="$(rg -n -xF -e "$end" "$readme" | cut -d: -f1)"
  case "$s" in ''|*$'\n'*) echo "README.md needs exactly one line '$start'"; return ;; esac
  case "$e" in ''|*$'\n'*) echo "README.md needs exactly one line '$end'"; return ;; esac
  [ "$s" -lt "$e" ] || echo "README.md has '$end' before '$start'"
}

# category, name, status, note, source
statuses() {
  local slug source name category audit replacement status note current
  while IFS=$'\t' read -r slug source _ name category audit replacement; do
    if [ "$source" = "-" ]; then
      if [ "$replacement" != "-" ]; then status="Not planned"; else status="Not started"; fi
    elif rg -qxF -e "src/components/ui/$source.tsx" "$legacy_file"; then
      status="Rewrite pending"
    else
      status="Usable, not yet audited"
      if [ "$audit" != "-" ]; then
        current="$(fingerprint "$slug")" || return 1
        [ "$audit" = "$current" ] && status="Ready"
      fi
    fi
    note=""
    [ "$replacement" != "-" ] && note="No longer recommended by Material 3; use $replacement"
    printf '%s\t%s\t%s\t%s\t%s\n' "$category" "$name" "$status" "$note" "$source"
  done < <(rows)
}

# Reads tab-separated lines, the first being the header, and prints a Markdown table with padded columns.
table() {
  awk -F'\t' '
    { n = NR; if (NF > cols) cols = NF; for (i = 1; i <= NF; i++) { cell[NR, i] = $i; if (length($i) > width[i]) width[i] = length($i) } }
    END {
      for (r = 1; r <= n; r++) {
        line = "|"
        for (i = 1; i <= cols; i++) line = line sprintf(" %-" width[i] "s |", cell[r, i])
        print line
        if (r > 1) continue
        line = "|"
        for (i = 1; i <= cols; i++) { dashes = sprintf("%" width[i] "s", ""); gsub(/ /, "-", dashes); line = line " " dashes " |" }
        print line
      }
    }'
}

count() { awk -F'\t' -v s="$2" '$3 == s { n++ } END { print n + 0 }' <<<"$1"; }

section() {
  local data ready planned box category foundations src name
  data="$(statuses)" || return 1
  ready="$(count "$data" "Ready")"
  planned="$(awk -F'\t' '$3 != "Not planned" { n++ } END { print n + 0 }' <<<"$data")"
  box=" "
  [ "$ready" -eq "$planned" ] && box="x"

  echo "<!-- Generated by scripts/readme-roadmap.sh from scripts/component-map.tsv. Do not edit by hand. -->"
  echo
  echo "**$ready of $planned planned components are Ready.**"
  echo
  {
    printf 'Status\tCount\tMeaning\n'
    while IFS='|' read -r name meaning; do
      printf '%s\t%s\t%s\n' "$name" "$(count "$data" "$name")" "$meaning"
    done <<'KEY'
Ready|Audited, with the fixes and checks done; anything unsupported is listed on its page
Usable, not yet audited|Implemented, with no current audit
Rewrite pending|Implemented on an older API that will change
Not started|Planned, not implemented yet
Not planned|Will not be implemented
KEY
  } | table
  echo
  echo "Ready does not mean tested on a device. A component stops being Ready when the audited part of its spec or tokens changes. Changes to the style specs or to the code do not reset it."

  while IFS= read -r category; do
    echo
    echo "### $category"
    echo
    {
      printf 'Component\tStatus\tNote\n'
      awk -F'\t' -v c="$category" '$1 == c' <<<"$data" | LC_ALL=C sort -t$'\t' -k2,2 | cut -f2-4
    } | table
  done < <(tr '|' '\n' <<<"$categories")

  foundations=""
  while IFS= read -r src; do
    name="$(basename "$src" .tsx)"
    rows | cut -f2 | rg -xF -e "$name" >/dev/null && continue
    name="$(awk -F'-' '{ for (i = 1; i <= NF; i++) printf "%s%s%s", (i > 1 ? " " : ""), toupper(substr($i, 1, 1)), substr($i, 2) }' <<<"$name")"
    foundations="${foundations:+$foundations, }$name"
  done < <(fd -t f -e tsx . "$root/src/components/ui" | LC_ALL=C sort)
  echo
  echo "### Foundations"
  echo
  echo "$foundations. These have no component spec, so they carry no status."

  echo
  echo "### Road to 1.0"
  echo
  echo "- [$box] All planned components Ready ($ready of $planned)"
  echo "- [ ] Stable API"
  echo "- [ ] Tests"
  echo "- [ ] Documentation site"
  echo "- [ ] CI/CD"
}

# Prints README.md as it should be, with the file $1 between the markers.
expected_readme() {
  awk -v start="$start" -v end="$end" -v body="$1" '
    $0 == start { print; print ""; while ((getline line < body) > 0) print line; print ""; skip = 1; next }
    $0 == end { skip = 0 }
    !skip { print }
  ' "$readme"
}

run() {
  local mode="$1" problems tmp
  problems="$(map_problems; marker_problems)"
  if [ -n "$problems" ]; then
    printf '%s\n' "$problems"
    echo "readme-roadmap: FAILED, nothing written"
    return 1
  fi
  tmp="$(scratch)" || return 1
  if ! section >"$tmp/section.md" || ! expected_readme "$tmp/section.md" >"$tmp/README.md"; then
    rm -rf "$tmp"
    echo "readme-roadmap: FAILED to generate the section, nothing written"
    return 1
  fi
  local rc=0
  if cmp -s "$readme" "$tmp/README.md"; then
    echo "readme-roadmap: ok, README.md is up to date"
  elif [ "$mode" = "check" ]; then
    diff -u "$readme" "$tmp/README.md"
    echo "readme-roadmap: FAILED, README.md is out of date (run: bash scripts/readme-roadmap.sh)"
    rc=1
  else
    cp "$tmp/README.md" "$readme" && echo "readme-roadmap: README.md updated" || rc=1
  fi
  rm -rf "$tmp"
  return "$rc"
}

usage() {
  echo "usage: readme-roadmap.sh [--check | --ready | --fingerprint <slug>]" >&2
  exit 2
}

case "${1:-}" in
  '') [ $# -eq 0 ] || usage; mode=write ;;
  --check) mode=check ;;
  --ready)
    [ $# -eq 1 ] || usage
    data="$(statuses)" || exit 1
    awk -F'\t' '$3 == "Ready" { print $5 }' <<<"$data"
    exit
    ;;
  --fingerprint)
    slug="${2:-}"
    [ -n "$slug" ] || usage
    rows | cut -f1 | rg -xF -e "$slug" >/dev/null || { echo "unknown slug '$slug' (see scripts/component-map.tsv)" >&2; exit 2; }
    fingerprint "$slug" | tee "$log"
    exit
    ;;
  *) usage ;;
esac

run "$mode" >"$log" 2>&1
rc=$?
if [ "$rc" -eq 0 ]; then
  echo "$(tail -1 "$log") (log: $log)"
else
  rg -v '^[-+@ ]' "$log"
  echo "full output: $log"
fi
exit "$rc"
