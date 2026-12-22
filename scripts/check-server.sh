#!/usr/bin/env bash
# Checks how a running copy of the site answers. Usage: scripts/check-server.sh http://localhost:8080
set -euo pipefail

site="$1"
failures=0

# expect <path> <status> [text that the headers must contain]
expect() {
  local path="$1" status="$2" header="${3:-}" response
  response="$(curl --silent --show-error --dump-header - --output /dev/null "$site$path" | tr -d '\r')"
  if [[ "$(head -n 1 <<<"$response")" != *" $status"* || "$response" != *"$header"* ]]; then
    echo "FAILED $path: expected $status ${header:+with \"$header\"}, got:"
    echo "$response"
    failures=$((failures + 1))
  else
    echo "ok     $path"
  fi
}

expect / 200 "Cache-Control: no-cache"
expect / 200 "Content-Security-Policy: default-src 'self'"
expect /about/ 200 "Content-Type: text/html"
expect /about 301 "Location: /about/"
expect /resume.html 200
expect /wrong-side/ 200
expect /version.json 200 "Content-Type: application/json"
expect /images/tourx/1.png 301 "Location: https://media.jakerobb.dev/images/tourx/1.png"
expect /no-such-page 404 "Content-Type: text/html"

asset="$(curl --silent --fail "$site/" | grep -oE '/_next/static/[^"]+\.js' | head -n 1)"
expect "$asset" 200 "immutable"

exit "$((failures > 0))"
