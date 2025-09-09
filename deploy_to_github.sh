#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/westkitty/Flit_Substitute_Fey.git"

echo "==> Preparing to push to $REPO_URL"
cd "$(dirname "$0")"

# Ensure git repo exists
if [ ! -d .git ]; then
  git init
  git add -A
  git -c user.name="Local Dev" -c user.email="local@example.com" commit -m "Initial publish"
  git branch -M main || true
fi

# Set remote
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

echo "==> Attempting push (you may be prompted to login)"
git push -u origin main

echo "==> If push succeeded, GitHub Actions will deploy Pages automatically."
echo "    Visit: https://westkitty.github.io/Flit_Substitute_Fey/ after a minute."

