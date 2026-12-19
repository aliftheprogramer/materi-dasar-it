# Materi Pengantar Sistem Informasi

Kumpulan materi belajar berbahasa Indonesia. Buku 1, **Gerbang Logika**, dilengkapi kelas pemula, simulator, dan presentasi interaktif di rute `/presentasi/`. Materi buku pertama merujuk pada [What Are Logic Gates? — CodeHS](https://codehs.com/tut/what-are-logic-gates).

## Menjalankan di altare

Altare tidak punya Docker, jadi situs dirakit dan disajikan dengan `altare.sh`. Skrip mengunduh mdBook ke `.alat/` pada pemakaian pertama, merakit situs dengan `rakit.sh`, lalu menyajikannya di port 8090 dan membuat tunnel publik Cloudflare bila binary `cloudflared` tersedia.

```sh
./altare.sh up        # rakit, jalankan server, dan tampilkan alamat publik
./altare.sh status    # lihat keadaan dan alamat
./altare.sh rebuild   # rakit ulang setelah git pull; server langsung menyajikan hasil baru
./altare.sh down      # hentikan server dan tunnel
```

Untuk menerbitkan perubahan berikutnya:

```sh
git pull --ff-only origin main
./altare.sh rebuild
```

Opsi: `PORT=9000 ./altare.sh up` mengganti port, dan `TUNNEL=0 ./altare.sh up` melewati tunnel publik. Alamat tunnel Cloudflare gratis berubah setiap kali tunnel dimulai ulang.

## Docker

`Dockerfile` tetap tersedia untuk mesin yang menjalankan Docker. Tahap builder memasang mdBook dan merakit situs, dan image akhir hanya berisi berkas statis dan Nginx.

```sh
docker build -t materi-pengantar-sistem-informasi:latest .
docker run -d --name materi-pengantar-sistem-informasi --restart unless-stopped -p 8080:80 materi-pengantar-sistem-informasi:latest
```

Di laptop, `bash situs.sh` tetap menjalankan pratinjau lokal di [localhost:8000](http://localhost:8000).

Folder `halaman-depan/`, `buku/src/`, `kursus/src/`, dan `presentasi/` berisi sumber. Folder `situs/` adalah hasil build lokal dan diabaikan Git.
