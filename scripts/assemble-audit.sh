#!/usr/bin/env bash
# Assembles logs/audits/<slug>/report.md from the axis files the /m3-audit agents wrote (six by default).
# Usage: assemble-audit.sh <spec-slug> [axes]     axes is a comma list such as 1,2 for a partial audit; the report then lists only those axes
# Computes the scorecard from each file's YAML frontmatter (pass, partial, fail, missing, na) and inlines the axis bodies.
# Leaves two markers for Claude to replace: <!-- ACTION-ITEMS --> and <!-- CROSS-CUTTING -->.
# Exits 1 and names the problem if an axis file is missing or has no valid frontmatter.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
slug="${1:-}"
only="${2:-}"
[ -n "$slug" ] || { echo "usage: assemble-audit.sh <spec-slug> [axes, for example 1,2]" >&2; exit 2; }

dir="$root/logs/audits/$slug"
report="$dir/report.md"
map="$root/scripts/component-map.tsv"

axes=(
  "1|Spec Compliance|axis-1-spec.md"
  "2|Accessibility|axis-2-a11y.md"
  "3|API Surface|axis-3-api.md"
  "4|Component Reuse|axis-4-reuse.md"
  "5|Unistyles Usage|axis-5-unistyles.md"
  "6|Performance|axis-6-perf.md"
)

if [ -n "$only" ]; then
  case "$only" in *[!1-6,]*|,*|*,|*,,*) echo "assemble-audit: axes must be a comma list of 1-6, got '$only'" >&2; exit 2 ;; esac
  picked=()
  for a in "${axes[@]}"; do
    n="${a%%|*}"
    case ",$only," in *",$n,"*) picked+=("$a") ;; esac
  done
  axes=("${picked[@]}")
fi

# Prints the value of one frontmatter key, or nothing if the file has no frontmatter or the key is absent.
fm() {
  awk -v key="$2" '
    NR == 1 { if ($0 != "---") exit; infm = 1; next }
    infm && $0 == "---" { exit }
    infm { split($0, kv, ":"); gsub(/[[:space:]]/, "", kv[1]); gsub(/[[:space:]]/, "", kv[2]); if (kv[1] == key) print kv[2] }
  ' "$1"
}

# Prints everything after the closing frontmatter delimiter.
body() {
  awk 'NR == 1 { next } !done && $0 == "---" { done = 1; next } done { print }' "$1"
}

errors=0
for a in "${axes[@]}"; do
  IFS='|' read -r n title file <<<"$a"
  f="$dir/$file"
  if [ ! -f "$f" ]; then echo "assemble-audit: missing $file"; errors=$((errors + 1)); continue; fi
  for k in pass partial fail missing na; do
    v="$(fm "$f" "$k")"
    case "$v" in
      ''|*[!0-9]*) echo "assemble-audit: $file has no numeric '$k' in its frontmatter"; errors=$((errors + 1)) ;;
    esac
  done
done
[ "$errors" -eq 0 ] || { echo "assemble-audit: $errors problem(s); no report written"; exit 1; }

source_name="$(awk -F'\t' -v s="$slug" '$1 == s { print $2 }' "$map")"
if [ -n "$source_name" ] && [ "$source_name" != "-" ]; then
  source_path="src/components/ui/$source_name.tsx"
else
  source_path="(not mapped; see scripts/component-map.tsv)"
fi

tp=0 tpa=0 tf=0 tm=0 tn=0
rows=""
for a in "${axes[@]}"; do
  IFS='|' read -r n title file <<<"$a"
  f="$dir/$file"
  p="$(fm "$f" pass)"; pa="$(fm "$f" partial)"; fl="$(fm "$f" fail)"; m="$(fm "$f" missing)"; na="$(fm "$f" na)"
  tp=$((tp + p)); tpa=$((tpa + pa)); tf=$((tf + fl)); tm=$((tm + m)); tn=$((tn + na))
  rows+="| $n. $title | $p | $pa | $fl | $m | $na | $p/$((p + pa + fl + m)) |"$'\n'
done
total=$((tp + tpa + tf + tm))

{
  echo "# M3 Audit Report: $slug"
  echo
  echo "> **Component**: \`$source_path\`"
  echo "> **Date**: $(date +%Y-%m-%d)"
  echo "> **Spec**: \`docs/spec/components/$slug.md\`"
  [ -n "$only" ] && echo "> **Partial audit**: axes $only only"
  echo
  echo "---"
  echo
  echo "## Scorecard"
  echo
  echo "| Axis | Pass | Partial | Fail | Missing | N/A | Score |"
  echo "| ---- | ---- | ------- | ---- | ------- | --- | ----- |"
  printf '%s' "$rows"
  echo "| **Total** | $tp | $tpa | $tf | $tm | $tn | $tp/$total |"
  echo
  echo "---"
  echo
  echo "## Action Items"
  echo
  echo "<!-- ACTION-ITEMS -->"
  echo
  for a in "${axes[@]}"; do
    IFS='|' read -r n title file <<<"$a"
    echo "---"
    echo
    echo "## Axis $n: $title"
    echo
    body "$dir/$file"
    echo
  done
  echo "---"
  echo
  echo "## Cross-Cutting Observations"
  echo
  echo "<!-- CROSS-CUTTING -->"
} >"$report"

echo "assemble-audit: $tp/$total pass, $tf fail, $tpa partial, $tm missing -> $report"
