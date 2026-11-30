#!/usr/bin/env bash
# Claude Code Stop hook: before Claude finishes a turn, make it fix what scripts/check-docs.sh reports.
# Runs scripts/check-docs.sh only when src/, docs/, README.md, package.json, the Claude setup (CLAUDE.md, .claude/), the checker's own
# files or the roadmap's inputs (component map, legacy list, roadmap script) have uncommitted changes.
# On drift it blocks the stop once and tells Claude what to fix; the second stop (stop_hook_active) is always allowed.
# Reads the hook payload on stdin; writes the full report to logs/tooling/docs-check.txt (via check-docs.sh).

set -u -o pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

payload="$(cat)"
if [ "$(printf '%s' "$payload" | jq -r '.stop_hook_active // false' 2>/dev/null)" = "true" ]; then
  exit 0
fi

dirty="$(git -C "$root" status --porcelain -- src docs README.md package.json CLAUDE.md .claude \
  scripts/docs-map.tsv scripts/check-docs.sh scripts/component-map.tsv scripts/legacy-components.txt scripts/readme-roadmap.sh 2>/dev/null | head -1)"
[ -z "$dirty" ] && exit 0

if out="$(bash "$root/scripts/check-docs.sh" 2>&1)"; then
  exit 0
fi

reason="$(printf '%s\n\n%s\n' \
  "docs-check failed. Fix every DRIFT below before finishing." \
  "$out")"
reason="$reason
For each doc that is out of sync: read the source files named after 'out of sync with:' and change only the text they made wrong, where it stands, without adding update or status notes. A doc that is still accurate needs only a new stamp. Stamp with 'bash scripts/check-docs.sh --stamp <doc>', and never stamp a doc you did not verify. For history wording or a commit hash in CLAUDE.md or .claude/, rewrite that line to describe what is. For a Ready component page, make it follow .claude/rules/library-docs.md. If a missing-path hit is intentional, add it to scripts/docs-ignore-paths.txt. Full report: logs/tooling/docs-check.txt"

jq -n --arg reason "$reason" '{decision: "block", reason: $reason}'
exit 0
