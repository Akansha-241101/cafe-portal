#!/usr/bin/env bash
# Stop hook: lint, typecheck and the 120-line rule (docs/RULES.md).
# The app is JavaScript; typecheck only covers the generated shadcn
# .ts/.tsx files in client/ (the server has no TypeScript to check).
# Exit 2 sends the problems back to Claude to fix before it finishes.
# Checks that can't run yet (deps not installed) are skipped.

ROOT="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
MAX_LINES=120
problems=""

run_check() { # $1 = label, $2 = folder, $3 = bun script
  if [ ! -d "$ROOT/$2/node_modules" ]; then
    echo "skip $1: run 'bun install' in $2/" >&2
    return
  fi
  if ! output=$(cd "$ROOT/$2" && bun run "$3" 2>&1); then
    problems+=$'\n'"✗ $1 failed:"$'\n'"$(echo "$output" | tail -40)"
  fi
}

run_check "client lint" client lint
run_check "client typecheck (shadcn .ts/.tsx)" client typecheck

# 120-line rule. Exempt: generated shadcn files (client/components/ui/) and
# server/index.js (all API routes live in one file by design).
cd "$ROOT" || exit 1
while IFS= read -r file; do
  [ -f "$file" ] || continue
  lines=$(wc -l < "$file")
  if [ "$lines" -gt "$MAX_LINES" ]; then
    problems+=$'\n'"✗ $file has $lines lines (max $MAX_LINES). Split it by responsibility."
  fi
done < <(git ls-files --cached --others --exclude-standard \
  | grep -E '\.(js|jsx|ts|tsx|mjs)$' \
  | grep -vE '^client/components/ui/|^server/index\.js$')

if [ -n "$problems" ]; then
  echo "Stop checks failed:$problems" >&2
  exit 2
fi
exit 0
