#!/usr/bin/env bash
# Menjalankan situs di altare tanpa Docker.
#   ./altare.sh up        rakit situs, jalankan server (dan tunnel publik bila ada cloudflared)
#   ./altare.sh down      hentikan server dan tunnel yang dijalankan skrip ini
#   ./altare.sh rebuild   rakit ulang situs; server yang berjalan langsung menyajikan hasil baru
#   ./altare.sh status    tampilkan keadaan dan alamat
#
# Variabel opsional: PORT (default 8090), TUNNEL=0 untuk melewati tunnel publik,
# CLOUDFLARED (default: binary di folder preview altare).
set -euo pipefail

root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
state="$root/.altare"
tools="$root/.alat"
port="${PORT:-8090}"
mdbook_version="0.5.4"
cloudflared="${CLOUDFLARED:-/root/.local/share/web-belajar-preview/cloudflared}"

mkdir -p "$state"

alive() { [[ -f "$1" ]] && kill -0 "$(cat "$1")" 2>/dev/null; }

ensure_mdbook() {
    if command -v mdbook >/dev/null; then return; fi
    if [[ ! -x "$tools/mdbook" ]]; then
        echo "Mengunduh mdBook $mdbook_version ke $tools ..."
        mkdir -p "$tools"
        curl -fsSL "https://github.com/rust-lang/mdBook/releases/download/v${mdbook_version}/mdbook-v${mdbook_version}-x86_64-unknown-linux-gnu.tar.gz" \
            | tar -xz -C "$tools"
    fi
    export PATH="$tools:$PATH"
}

build() {
    ensure_mdbook
    bash "$root/rakit.sh"
}

tunnel_url() {
    grep -o 'https://[a-z0-9-]*\.trycloudflare\.com' "$state/tunnel.log" 2>/dev/null | tail -1 || true
}

up() {
    build
    if alive "$state/server.pid"; then
        echo "Server sudah berjalan (pid $(cat "$state/server.pid"))."
    else
        setsid nohup python3 -m http.server "$port" --bind 127.0.0.1 --directory "$root/situs" \
            >"$state/server.log" 2>&1 </dev/null &
        echo $! >"$state/server.pid"
        sleep 1
        alive "$state/server.pid" || { echo "Server gagal start. Lihat $state/server.log" >&2; exit 1; }
    fi

    if [[ "${TUNNEL:-1}" != "0" && -x "$cloudflared" ]]; then
        if ! alive "$state/tunnel.pid"; then
            : >"$state/tunnel.log"
            setsid nohup "$cloudflared" --no-autoupdate tunnel --config /dev/null --protocol http2 \
                --url "http://127.0.0.1:$port" >"$state/tunnel.log" 2>&1 </dev/null &
            echo $! >"$state/tunnel.pid"
            for _ in $(seq 1 30); do
                [[ -n "$(tunnel_url)" ]] && break
                sleep 1
            done
        fi
    fi
    status
}

down() {
    local name
    for name in tunnel server; do
        if alive "$state/$name.pid"; then
            kill "$(cat "$state/$name.pid")" && echo "$name dihentikan."
        fi
        rm -f "$state/$name.pid"
    done
}

status() {
    if alive "$state/server.pid"; then
        echo "Server : berjalan di http://127.0.0.1:$port (pid $(cat "$state/server.pid"))"
    else
        echo "Server : mati"
    fi
    if alive "$state/tunnel.pid"; then
        echo "Publik : $(tunnel_url)"
    else
        echo "Publik : tidak ada tunnel"
    fi
}

case "${1:-}" in
    up) up ;;
    down) down ;;
    rebuild) build ;;
    status) status ;;
    *) echo "Pakai: $0 {up|down|rebuild|status}" >&2; exit 2 ;;
esac
