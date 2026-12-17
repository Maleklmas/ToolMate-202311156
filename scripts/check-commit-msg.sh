#!/bin/sh
PATTERN='^(feat|fix|test|docs|chore|ci|refactor|build|perf|style|revert)(\([a-z0-9-]+\))?!?: .+'
case "$1" in
  Merge\ *|Revert\ *) exit 0 ;;
esac
if echo "$1" | grep -Eq "$PATTERN"; then exit 0; fi
echo "Commit message does not follow Conventional Commits: \"$1\""
exit 1
