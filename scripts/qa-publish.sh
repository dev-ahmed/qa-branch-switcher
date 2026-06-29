#!/usr/bin/env bash
# Publishes the current git branch as an OTA update and exposes it under a
# channel named after the branch, so the in-app switcher can switch to it by
# typing that name.
set -euo pipefail

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
CHANNEL="${BRANCH//\//-}"
MESSAGE="$(git log -1 --pretty=%s 2>/dev/null || echo "manual update")"

echo "Publishing branch '$BRANCH' -> channel '$CHANNEL'"

npx eas-cli update --branch "$BRANCH" --message "$MESSAGE"

npx eas-cli channel:create "$CHANNEL" >/dev/null 2>&1 || true
npx eas-cli channel:edit "$CHANNEL" --branch "$BRANCH"

echo ""
echo "Done. In the app, enter: $CHANNEL"
