# Materi Pengantar Sistem Informasi

Kumpulan materi belajar berbahasa Indonesia. Buku 1, **Gerbang Logika**, dilengkapi kelas pemula, simulator, dan presentasi interaktif di rute `/presentasi/`. Materi buku pertama merujuk pada [What Are Logic Gates? — CodeHS](https://codehs.com/tut/what-are-logic-gates).

## Build dengan Docker

Di InstaBox, rakit image dari root repository. Tahap builder memasang mdBook dan merakit situs. Image akhir hanya berisi berkas statis dan server Nginx.

```sh
docker build -t materi-pengantar-sistem-informasi:latest .
```

Jalankan situs pada port 8080 di InstaBox:

```sh
docker run -d --name materi-pengantar-sistem-informasi --restart unless-stopped -p 8080:80 materi-pengantar-sistem-informasi:latest
instabox-port publish 8080
```

Buka URL HTTPS yang dicetak oleh `instabox-port publish`.

Untuk menerbitkan perubahan berikutnya:

```sh
git pull --ff-only origin main
docker build -t materi-pengantar-sistem-informasi:latest .
docker rm -f materi-pengantar-sistem-informasi
docker run -d --name materi-pengantar-sistem-informasi --restart unless-stopped -p 8080:80 materi-pengantar-sistem-informasi:latest
```

URL port yang sudah diterbitkan tetap menuju port 8080 setelah container diganti.

Di laptop, `bash situs.sh` tetap menjalankan pratinjau lokal di [localhost:8000](http://localhost:8000).

Folder `halaman-depan/`, `buku/src/`, `kursus/src/`, dan `presentasi/` berisi sumber. Folder `situs/` adalah hasil build lokal dan diabaikan Git.
