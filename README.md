# Materi Pengantar Sistem Informasi

Kumpulan materi belajar berbahasa Indonesia. Buku 1, **Gerbang Logika**, dilengkapi kelas pemula dan simulator yang berjalan di browser. Materi buku pertama merujuk pada [What Are Logic Gates? — CodeHS](https://codehs.com/tut/what-are-logic-gates).

## Build dengan Docker

Di InstaBox, rakit image satu kali dari root repository.

```sh
docker build -t materi-pengantar-sistem-informasi .
```

Rakit situs dengan memasang folder repo ke container. File hasilnya ditulis ke `situs/` pada repository.

```sh
docker run --rm -v "$PWD:/work" materi-pengantar-sistem-informasi
```

Setelah `git pull --ff-only origin main`, ulangi perintah `docker run` untuk memperbarui build. Untuk pertama kali, tayangkan hasilnya dengan `instabox-port serve situs --port 8081`. Buka URL HTTPS yang dicetak. Jika server sudah berjalan, biarkan server menyajikan folder `situs/` yang sama.

Di laptop, `bash situs.sh` tetap menjalankan pratinjau lokal di [localhost:8000](http://localhost:8000).

Folder `halaman-depan/`, `buku/src/`, dan `kursus/src/` berisi sumber. Folder `situs/` adalah hasil build dan diabaikan Git.
