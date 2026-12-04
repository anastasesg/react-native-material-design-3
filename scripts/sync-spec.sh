#!/usr/bin/env bash
# Replaces docs/spec/ with the composed specs from the material-spec-extractor project.
# Usage: sync-spec.sh [extractor-dir]   (default: ../../tooling/material-spec-extractor, relative to this repo)
#
# Copies specs/components/ and specs/styles/: each <name>.md and <name>.tokens.json.
# Leaves out <name>.rewrites.json, which is the extractor's model cache.
# Drops the token tables from each .md, because <name>.tokens.json holds the same rows (and the deprecated ones, flagged).
# Also writes <name>.tokens.tsv, the current rows only (set, state, element, name, token, value; `-` for an empty field), one row per line,
# so an agent with only Grep can find a token without reading the JSON.
# The dropped sections are `## Tokens`, `## Deprecated tokens`, `## Type scale tokens` and `## Easing and duration: Tokens specs`.
# The heading stays, with a pointer to `bash scripts/spec.sh tokens <name>`.
# Writes docs/spec/NOTICE, a copy of the `Material Design material in docs/spec/` section of the root NOTICE, where the credit is edited.
# Builds into logs/tooling/spec-stage/ first and swaps only when every file was written.
# Full output is also written to logs/tooling/sync-spec.txt.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ext="${1:-$root/../../tooling/material-spec-extractor}"
src="$ext/specs"
logs="$root/logs/tooling"
stage="$logs/spec-stage"
mkdir -p "$logs"

[ -d "$src/components" ] && [ -d "$src/styles" ] || { echo "sync-spec: no specs/components or specs/styles under $ext" >&2; exit 2; }

rm -rf "$stage"
mkdir -p "$stage/components" "$stage/styles"

n_md=0
n_json=0
for group in components styles; do
  for md in "$src/$group"/*.md; do
    name="$(basename "$md" .md)"
    json="$src/$group/$name.tokens.json"
    [ -f "$json" ] || { echo "sync-spec: $group/$name has no tokens.json" >&2; exit 1; }
    awk -v name="$name" '
      /^## / {
        skip = 0
        if ($0 == "## Tokens" || $0 == "## Type scale tokens" || $0 == "## Easing and duration: Tokens specs") {
          print
          print ""
          print "Moved to `" name ".tokens.json`. The current rows are in `" name ".tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens " name "`."
          print ""
          skip = 1
          next
        }
        if ($0 == "## Deprecated tokens") { skip = 1; next }
      }
      !skip { print }
    ' "$md" >"$stage/$group/$name.md" || exit 1
    cp "$json" "$stage/$group/$name.tokens.json" || exit 1
    jq -r '.[] | select(.deprecated == false) | [.set, .state, .element, .name, .token, .value] | map(. // "-") | @tsv' "$json" >"$stage/$group/$name.tokens.tsv" || exit 1
    n_md=$((n_md + 1))
    n_json=$((n_json + 1))
  done
done

# The section runs from its title to the second `=` rule after it: the first one underlines the title.
credit="$(awk -v title="Material Design material in docs/spec/" '
  $0 == title { on = 1 }
  on && /^=+$/ && ++rules == 2 { closed = 1; exit }
  on { print }
  END { exit !closed }
' "$root/NOTICE")" || { echo "sync-spec: no complete Material Design section in $root/NOTICE" >&2; exit 1; }
printf '%s\n' "$credit" >"$stage/NOTICE" || exit 1

rm -rf "$root/docs/spec" || exit 1
mv "$stage" "$root/docs/spec" || exit 1

{
  echo "sync-spec: $n_md specs and $n_json token files copied from $src"
  echo "docs/spec: $(du -sk "$root/docs/spec" | cut -f1) KB, $(fd -t f -e md . "$root/docs/spec" | wc -l | tr -d ' ') .md files"
} | tee "$logs/sync-spec.txt"
