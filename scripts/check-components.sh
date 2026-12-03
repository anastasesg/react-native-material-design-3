#!/usr/bin/env bash
# Checks every file under src/ against the component standard in .claude/rules/components.md.
# Violations per file: cloneElement, forwardRef, any (all of src); layer-import (src/utilities only); child-type, content-prop, ts-in-components (src/components only); no-spec-header, cross-hook, reset-ambient (src/components/ui only); barrel.
# layer-import: a utility imports from src/components, types included. Imports point down: ui -> custom -> utilities -> theme.
# ts-in-components: a .ts file under src/components, which holds .tsx only.
# reset-ambient: a ui file renders a removed provider (ContentAmbient, EdgesAmbient, SelectionAmbient, LayoutMotionAmbient, ContentReset, SeamScopeReset, HoistInteraction) or passes a JSX `reset` prop. A host publishes one HostFrame instead.
# Files listed in scripts/legacy-components.txt may violate; every other file must be clean.
# A legacy file that is clean (or gone) is reported as stale so the list only shrinks.
# Writes logs/tooling/conformance.tsv and prints one summary line.
# Exits 1 on a new violation or a stale legacy entry. `--list` also prints each violating file.

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
legacy_file="$root/scripts/legacy-components.txt"
log="$root/logs/tooling/conformance.tsv"
mkdir -p "$(dirname "$log")"

list=0
[ "${1:-}" = "--list" ] && list=1

# Lines of code matching a pattern, ignoring comment lines.
count_code() {
  rg -n --no-heading -e "$1" "$2" 2>/dev/null | rg -v '^[0-9]+:\s*(\*|//|/\*)' | wc -l | tr -d ' '
}

content_names='label|title|headline|subtitle|supportingText|overline|icon|leading|trailing|leadingIcon|trailingIcon|badge|text|content|description|placeholder'

# Lines like `child.type === X` outside `if (__DEV__ ...) { }` blocks. DEV-only validation may scan children.
count_child_type() {
  awk '
    /^[[:space:]]*(\*|\/\/|\/\*)/ { next }
    {
      line = $0
      open = gsub(/\{/, "{", line); close_ = gsub(/\}/, "}", line)
      if (!dev && $0 ~ /__DEV__/ && open > 0) { dev = 1; depth = 0 }
      if (dev) { depth += open - close_; if (depth <= 0) dev = 0; next }
      if ($0 ~ /\.type[[:space:]]*[!=]==?[[:space:]]/) n++
    }
    END { print n + 0 }
  ' "$1"
}

# Import statements (multi-line included) that pull a runtime `use*` hook from another file under src/components/ui/.
# `import type { ... }` and `type useX` specifiers are not runtime imports. Pair-specific hooks multiply as hosts times children; share through an ambient or a scope instead.
count_cross_hook() {
  perl -0777 -ne '
    my $n = 0;
    while (/^import\s+(?!type\b)\{([^}]*)\}\s+from\s+\x27(?:[@]\/components\/ui\/|\.\/)[^\x27]*\x27/mg) {
      my $specs = $1;
      $specs =~ s/\btype\s+\w+(?:\s+as\s+\w+)?//g;
      $n++ if $specs =~ /\buse[A-Z]\w*/;
    }
    print $n;
  ' "$1"
}

# A string that names src/components, absolute alias or relative: a utility must not import one.
layer_import_re='[\x27"](@/components|(\.\./)+components)[/\x27"]'

# Removed provider names and a JSX `reset` prop (own line, or inside a component tag).
reset_ambient_re='\b(ContentAmbient|EdgesAmbient|SelectionAmbient|LayoutMotionAmbient|ContentReset|SeamScopeReset|HoistInteraction)\b|^\s*reset(\s*$|=|\s*/?>)|<[A-Z][A-Za-z0-9_.]*\s[^>]*\breset\b'

# Files exempt from the spec-header rule: not an M3 component page.
no_header_ok='src/components/ui/icon.tsx'

violations_for() {
  local f="$1" v=()
  # Slot (docs/building-blocks/slot.md) is the one file allowed to clone an element and to read a child's `type` (it unwraps a Fragment); eslint.config.mjs exempts the same file from the clone ban.
  local is_slot=0
  [ "$f" = "$root/src/components/custom/slot.tsx" ] && is_slot=1
  [ "$is_slot" -eq 0 ] && [ "$(count_code '\bcloneElement\b' "$f")" -gt 0 ] && v+=(cloneElement)
  [ "$(count_code '\bforwardRef\b' "$f")" -gt 0 ] && v+=(forwardRef)
  [ "$(count_code ':\s*any\b|\bas any\b|<any[,>]|\bany\[\]' "$f")" -gt 0 ] && v+=(any)
  case "$f" in "$root/src/utilities/"*)
    [ "$(count_code "$layer_import_re" "$f")" -gt 0 ] && v+=(layer-import) ;;
  esac
  case "$f" in "$root/src/components/"*) ;; *) local IFS=,; echo "${v[*]:-}"; return ;; esac
  case "$f" in *.ts) v+=(ts-in-components) ;; esac
  [ "$is_slot" -eq 0 ] && [ "$(count_child_type "$f")" -gt 0 ] && v+=(child-type)
  local content
  content="$(count_code "^\s+($content_names)\??:\s*(React\.)?(ReactNode|ReactElement|string|MaterialSymbol)\b" "$f")"
  # A shared navigator view takes the route's icon and label as plain data from the adapter's screen options, and
  # renders them as `Icon` and `Text` children itself. Only its ReactNode props are checked.
  case "$f" in "$root/src/components/custom/"*-view.tsx) content=0 ;; esac
  local nodes
  nodes="$(rg -n --no-heading '^\s+\w+\??:\s*(React\.)?ReactNode\b' "$f" 2>/dev/null | rg -v '^[0-9]+:\s*children\b' | wc -l | tr -d ' ')"
  [ "$((content + nodes))" -gt 0 ] && v+=(content-prop)
  case "$f" in
    "$root/src/components/ui/"*)
      [ "$(count_cross_hook "$f")" -gt 0 ] && v+=(cross-hook)
      [ "$(count_code "$reset_ambient_re" "$f")" -gt 0 ] && v+=(reset-ambient)
      [ "${f#"$root"/}" = "$no_header_ok" ] || head -5 "$f" | rg -q '^/// Material Design ' || v+=(no-spec-header)
      ;;
  esac
  local IFS=,
  echo "${v[*]:-}"
}

files=()
while IFS= read -r f; do files+=("$f"); done < <(fd -t f -e ts -e tsx . "$root/src" --exclude index.ts --exclude '*.d.ts' | sort)

# Barrels: any index.ts under src other than the two package entry points.
barrels=()
while IFS= read -r f; do
  case "$f" in
    "$root/src/index.ts") ;;
    *) barrels+=("$f") ;;
  esac
done < <(fd -t f '^index\.ts$' "$root/src" | sort)

legacy=()
if [ -f "$legacy_file" ]; then
  while IFS= read -r l; do
    case "$l" in ''|'#'*) continue ;; esac
    legacy+=("$l")
  done <"$legacy_file"
fi
is_legacy() { local p; for p in "${legacy[@]:-}"; do [ "$p" = "$1" ] && return 0; done; return 1; }

new=0 stale=0 clean=0 legacy_n=0
{
  printf 'file\tstatus\tviolations\tlines\tctxFactory\tPressable\tSurface\tmemo\tuseAnimatedStyle\trunOnJS\n'
  for f in "${files[@]}"; do
    rel="${f#"$root"/}"
    v="$(violations_for "$f")"
    lines="$(wc -l <"$f" | tr -d ' ')"
    ctx="$(count_code 'createComponentContext|createOptionalComponentContext' "$f")"
    prs="$(count_code '<Pressable\b' "$f")"
    sur="$(count_code '<Surface\b' "$f")"
    memo="$(count_code 'React\.memo|\bmemo\(' "$f")"
    uas="$(count_code '\buseAnimatedStyle\b' "$f")"
    roj="$(count_code '\brunOnJS\b' "$f")"
    if [ -n "$v" ]; then
      if is_legacy "$rel"; then status=legacy; legacy_n=$((legacy_n + 1)); else status=NEW-VIOLATION; new=$((new + 1)); fi
    else
      if is_legacy "$rel"; then status=STALE-LEGACY; stale=$((stale + 1)); else status=clean; clean=$((clean + 1)); fi
    fi
    printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$rel" "$status" "$v" "$lines" "$ctx" "$prs" "$sur" "$memo" "$uas" "$roj"
  done
  for f in "${barrels[@]:-}"; do
    [ -z "$f" ] && continue
    rel="${f#"$root"/}"
    if is_legacy "$rel"; then status=legacy; legacy_n=$((legacy_n + 1)); else status=NEW-VIOLATION; new=$((new + 1)); fi
    printf '%s\t%s\t%s\t-\t-\t-\t-\t-\t-\t-\n' "$rel" "$status" barrel
  done
  for p in "${legacy[@]:-}"; do
    [ -z "$p" ] && continue
    if [ ! -f "$root/$p" ]; then
      printf '%s\tSTALE-LEGACY\tmissing-file\t-\t-\t-\t-\t-\t-\t-\n' "$p"
      stale=$((stale + 1))
    fi
  done
} >"$log"

if [ "$list" = 1 ]; then
  rg -v '\sclean\s' "$log" | cut -f1-3
fi

echo "components: $clean clean, $legacy_n legacy, $new new violations, $stale stale legacy entries (see $log)"
[ "$new" -eq 0 ] && [ "$stale" -eq 0 ]
