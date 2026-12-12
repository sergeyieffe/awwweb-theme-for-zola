#!/usr/bin/env bash
set -euo pipefail

output="$(mktemp -d)"
trap 'rm -rf "$output"' EXIT

zola build --force --output-dir "$output"

for path in \
  index.html \
  about/index.html \
  blog/index.html \
  works/index.html \
  search_index.en.js
do
  if [[ ! -s "$output/$path" ]]; then
    printf 'Missing generated file: %s\n' "$path" >&2
    exit 1
  fi
done

printf 'Site build smoke checks passed.\n'
