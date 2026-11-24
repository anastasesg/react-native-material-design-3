#!/usr/bin/env bash
# Reads one part of a spec in docs/spec/ so nobody has to read the whole file.
# Usage: spec.sh outline <slug>                    headings with their size in bytes
#        spec.sh section <slug> <heading-regex>    every `## ` section whose heading matches (case-insensitive), with its subsections;
#                                                  image links print as [image: alt text] and source comments are dropped
#        spec.sh tokens <slug> [filter] [--all]    token rows as TSV: set, state, element, name, token, value
#                                                  filter is a case-insensitive regex over set, state, element, name and token
#                                                  deprecated rows are left out unless --all is given
# <slug> is a file in docs/spec/components/ (for example buttons), or a style (color, motion, shape, spacing, typography, elevation, icons).

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
spec_dir="$root/docs/spec"

usage() {
  sed -n '2,10p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//' >&2
  exit 2
}

mode="${1:-}"
slug="${2:-}"
[ -n "$mode" ] && [ -n "$slug" ] || usage

base=""
for group in components styles; do
  [ -f "$spec_dir/$group/$slug.md" ] && base="$spec_dir/$group/$slug"
done
if [ -z "$base" ]; then
  echo "unknown slug '$slug'. Known:" >&2
  { fd -t f -e md . "$spec_dir" -x basename {} .md; } | sort | paste -sd' ' - >&2
  exit 2
fi

case "$mode" in
  outline)
    awk '
      /^## / { if (h != "") printf "%7d  %s\n", n, h; h = $0; n = 0 }
      { n += length($0) + 1 }
      END { if (h != "") printf "%7d  %s\n", n, h }
    ' "$base.md"
    ;;
  section)
    pattern="${3:-}"
    [ -n "$pattern" ] || usage
    awk -v pat="$pattern" '
      /^## / { on = (tolower($0) ~ tolower(pat)) }
      on { print }
    ' "$base.md" | sed -E 's/!\[([^]]*)\]\([^)]*\)/[image: \1]/g; /^<!-- sources: .* -->$/d'
    ;;
  tokens)
    filter=""
    all=0
    for arg in "${@:3}"; do
      if [ "$arg" = "--all" ]; then all=1; else filter="$arg"; fi
    done
    jq -r --arg f "$filter" --argjson all "$all" '
      .[]
      | select($all == 1 or .deprecated == false)
      | select($f == "" or ([.set, .state, .element, .name, .token] | map(. // "") | join(" ") | test($f; "i")))
      | [.set, .state, .element, .name, .token, .value, (if .deprecated then "deprecated" else empty end)]
      | map(. // "-")
      | @tsv
    ' "$base.tokens.json"
    ;;
  *)
    usage
    ;;
esac
