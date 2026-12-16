#!/usr/bin/env bash
# @license EUPL-1.2+
# Copyright Gemeente Amsterdam

if git grep -n -E 'NEXT_REMOVAL_DATE|NEXT_DEPRECATION_DATE' -- \
  . \
  ':!documentation/**' \
  ':!packages-proprietary/tokens/README.md' \
  ':!scripts/*.test.mjs' \
  ':!.github/scripts/check_removal_dates.sh'; then
  echo 'Replace each NEXT_REMOVAL_DATE before releasing. See documentation/publishing.md#set-removal-dates.'
  exit 1
else
  result=$?
  if [ "$result" -ne 1 ]; then
    exit "$result"
  fi
fi
