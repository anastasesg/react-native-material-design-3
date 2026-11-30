#!/usr/bin/env bash
# Reads one part of a spec in docs/spec/ so nobody has to read the whole file.
# Usage: spec.sh outline <slug>                    headings with their size in bytes
#        spec.sh section <slug> <heading-regex>    every `## ` section whose heading matches (case-insensitive), with its subsections;
#                                                  image links print as [image: alt text] and source comments are dropped
#        spec.sh tokens <slug> [filter] [--all]    token rows as TSV: set, state, element, name, token, value
#                                                  filter is a case-insensitive regex over set, state, element, name and token
#                                                  deprecated rows are left out unless --all is given
#        spec.sh extract <slug> <dir>              writes <dir>/spec-extract.md: every `## ` section, with its subsections, except Overview,
#                                                  Availability & resources, Tokens and M2 to M3 differences; cleaned as `section` output is
#        spec.sh digest <slug> <dir>               writes <dir>/spec-axis-1.md (the sections the spec-compliance audit compares) and <dir>/spec-axis-2.md
#                                                  (Accessibility and Measurements) for audit agents that have no shell
# <slug> is a file in docs/spec/components/ (for example buttons), or a style (color, motion, shape, spacing, typography, elevation, icons).

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
spec_dir="$root/docs/spec"

usage() {
  sed -n '2,14p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//' >&2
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

# Image links print as their alt text, and the extractor's source comments are dropped.
clean() {
  sed -E 's/!\[([^]]*)\]\([^)]*\)/[image: \1]/g; /^<!-- sources: .* -->$/d'
}

excluded='^## (overview|availability & resources|resources & availability|tokens|m2 to m3 differences)$'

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
    ' "$base.md" | clean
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
  extract)
    dir="${3:-}"
    [ -n "$dir" ] || usage
    mkdir -p "$dir"
    out="$dir/spec-extract.md"
    awk -v skip="$excluded" '
      /^## / { on = (tolower($0) !~ skip) }
      on { print }
    ' "$base.md" | clean >"$out"
    left_out="$(awk -v skip="$excluded" '/^## / && tolower($0) ~ skip { sub(/^## /, ""); if (!seen[$0]++) print }' "$base.md" | paste -sd, - | sed 's/,/, /g')"
    echo "extract: $(wc -c <"$out" | tr -d ' ') bytes, $(rg -c '^## ' "$out") of $(rg -c '^## ' "$base.md") sections ($out); left out: ${left_out:-none}"
    ;;
  digest)
    dir="${3:-}"
    [ -n "$dir" ] || usage
    mkdir -p "$dir"
    bash "${BASH_SOURCE[0]}" section "$slug" '^## (Variants|Configurations|Measurements|Color|Interaction states|Shape morph|Responsive|Usage)' >"$dir/spec-axis-1.md"
    bash "${BASH_SOURCE[0]}" section "$slug" '^## (Accessibility|Measurements)' >"$dir/spec-axis-2.md"
    echo "digest: $(wc -c <"$dir/spec-axis-1.md" | tr -d ' ') bytes in spec-axis-1.md, $(wc -c <"$dir/spec-axis-2.md" | tr -d ' ') in spec-axis-2.md ($dir)"
    ;;
  *)
    usage
    ;;
esac
