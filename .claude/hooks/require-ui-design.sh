#!/usr/bin/env bash
# PreToolUse hook (Edit|Write|MultiEdit): DESIGN.md changes only after the
# ui-design skill is loaded in this session. The skill's description decides
# most triggers; this catches the token edits it misses (trigger eval
# 2026-11-23, see docs/progress.md). Shell edits (sed, >) are not covered.
set -euo pipefail

input=$(cat)
file=$(jq -r '.tool_input.file_path // empty' <<<"$input")
[[ "$(basename "$file")" == "DESIGN.md" ]] || exit 0

transcript=$(jq -r '.transcript_path // empty' <<<"$input")
if [[ -n "$transcript" && -f "$transcript" ]] &&
  grep -qE '"name":"Skill","input":\{"skill":"([^"]*:)?ui-design"|<command-name>/ui-design</command-name>' "$transcript"; then
  exit 0
fi

echo "DESIGN.md changes go through the ui-design skill: load it with the Skill tool (skill: ui-design), follow its steps, then edit." >&2
exit 2
