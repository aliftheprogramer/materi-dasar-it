#!/usr/bin/env bash
set -euo pipefail

root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
bash "$root/rakit.sh"

exec python3 -m http.server 8000 --bind 127.0.0.1 --directory "$root/situs"
