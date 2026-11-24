#!/usr/bin/env bash
# Maintains and queries the local copy of the official Unistyles docs.
#
#   unistyles-docs.sh refresh            download llms-full.txt and rebuild INDEX.tsv
#   unistyles-docs.sh index              print the heading index (level, lines, path)
#   unistyles-docs.sh section <pattern>  print the section whose heading matches <pattern>
#
# INDEX.tsv columns: start_line, end_line, level, heading path ("Page > Section > Subsection").
# Headings inside fenced code blocks are ignored.

set -u -o pipefail

skill_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ref_dir="$skill_dir/references"
doc="$ref_dir/llms-full.txt"
index="$ref_dir/INDEX.tsv"
url="https://unistyl.es/llms-full.txt"

build_index() {
  awk -F'\t' '
    BEGIN { OFS = "\t" }
    /^```/ { fence = !fence; next }
    !fence && /^#{1,4} / {
      match($0, /^#+/)
      level = RLENGTH
      title = substr($0, level + 2)
      # close every open section at this level or deeper
      for (l = 4; l >= level; l--) {
        if (l in start) { print start[l], NR - 1, l, path[l]; delete start[l]; delete path[l] }
      }
      # the path extends the nearest shallower heading path
      parent = ""
      for (l = level - 1; l >= 1; l--) { if (l in fullpath) { parent = fullpath[l]; break } }
      full = (parent == "") ? title : parent " > " title
      fullpath[level] = full
      for (l = level + 1; l <= 4; l++) delete fullpath[l]
      start[level] = NR
      path[level] = full
    }
    END {
      for (l = 4; l >= 1; l--) if (l in start) print start[l], NR, l, path[l]
    }
  ' "$doc" | sort -n -k1,1 >"$index"
}

case "${1:-}" in
  refresh)
    mkdir -p "$ref_dir"
    tmp="$(mktemp)"
    if ! curl -fsSL "$url" -o "$tmp"; then
      echo "unistyles-docs: download failed from $url" >&2
      rm -f "$tmp"
      exit 1
    fi
    { printf '<!-- fetched %s from %s -->\n' "$(date +%F)" "$url"; cat "$tmp"; } >"$doc"
    rm -f "$tmp"
    build_index
    echo "unistyles-docs: $(wc -l <"$doc" | tr -d ' ') lines, $(wc -l <"$index" | tr -d ' ') headings -> $index"
    ;;
  index)
    [ -f "$index" ] || { echo "unistyles-docs: no index; run refresh" >&2; exit 1; }
    cat "$index"
    ;;
  section)
    pattern="${2:-}"
    [ -n "$pattern" ] || { echo "usage: unistyles-docs.sh section <pattern>" >&2; exit 1; }
    [ -f "$index" ] || { echo "unistyles-docs: no index; run refresh" >&2; exit 1; }
    # prefer an exact match on the last heading, then fall back to a regex over the full path
    # several exact matches: keep only the shallowest level (the page itself, not a subsection)
    matches="$(awk -F'\t' -v p="$pattern" '
      { n = split($4, parts, " > "); if (tolower(parts[n]) == tolower(p)) { rows[++c] = $0; lv[c] = $3; if (min == "" || $3 < min) min = $3 } }
      END { for (i = 1; i <= c; i++) if (lv[i] == min) print rows[i] }
    ' "$index")"
    if [ -z "$matches" ]; then
      matches="$(awk -F'\t' -v p="$pattern" 'tolower($4) ~ tolower(p)' "$index")"
    fi
    count="$(printf '%s' "$matches" | rg -c '^' || true)"
    if [ -z "$matches" ]; then
      echo "unistyles-docs: no heading matches '$pattern'" >&2
      exit 1
    fi
    if [ "$count" -gt 1 ]; then
      echo "unistyles-docs: $count headings match '$pattern'; refine it:" >&2
      printf '%s\n' "$matches" >&2
      exit 2
    fi
    start="$(printf '%s' "$matches" | cut -f1)"
    end="$(printf '%s' "$matches" | cut -f2)"
    sed -n "${start},${end}p" "$doc"
    ;;
  *)
    echo "usage: unistyles-docs.sh refresh | index | section <pattern>" >&2
    exit 1
    ;;
esac
