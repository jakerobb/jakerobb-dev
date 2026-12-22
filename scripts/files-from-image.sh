#!/usr/bin/env bash
# Copies the site out of its image. Usage: scripts/files-from-image.sh <image> <folder>
set -euo pipefail

container="$(docker create "$1")"
trap 'docker rm "$container" > /dev/null' EXIT
mkdir "$2"
docker cp "$container:/site/." "$2"
