#!/usr/bin/env bash
set -euo pipefail

root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
output="$root/situs"
marker=".course-website-template-output"

if ! command -v mdbook >/dev/null; then
    echo "mdBook diperlukan untuk merakit situs." >&2
    exit 1
fi

if [[ -L "$output" || ( -e "$output" && ! -f "$output/$marker" ) ]]; then
    echo "Folder situs sudah ada dan belum dibuat oleh rakit.sh. Pindahkan folder itu sebelum build." >&2
    exit 1
fi

stage="$(mktemp -d "$root/.rakit.XXXXXX")"
trap 'rm -rf -- "$stage"' EXIT

mkdir "$stage/situs"
cp -- "$root/halaman-depan/index.html" "$stage/situs/index.html"
cp -R -- "$root/halaman-depan/assets" "$stage/situs/assets"
cp -R -- "$root/presentasi" "$stage/situs/presentasi"
mdbook build "$root/buku" --dest-dir "$stage/situs/buku"
mdbook build "$root/kursus" --dest-dir "$stage/situs/kursus"
touch "$stage/situs/.nojekyll" "$stage/situs/$marker"

if [[ -d "$output" ]]; then
    mv -- "$output" "$stage/sebelumnya"
fi
if ! mv -T -- "$stage/situs" "$output"; then
    if [[ -d "$stage/sebelumnya" ]]; then
        mv -T -- "$stage/sebelumnya" "$output" || {
            trap - EXIT
            echo "Hasil build sebelumnya tersimpan di $stage/sebelumnya" >&2
        }
    fi
    exit 1
fi

echo "Situs siap di $output"
