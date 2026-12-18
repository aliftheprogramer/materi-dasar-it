# Rencana pengayaan buku Gerbang Logika

**Tujuan.** Pembaca yang baru mengenal bit dapat menjelaskan aturan tiap gerbang, membaca tabel kebenaran, dan menelusuri satu rangkaian sederhana sebelum mengerjakan latihan.

**Struktur.** Gunakan urutan bab yang sudah ada. Pola tiap bab adalah konsep → contoh dengan alasan → simulasi → cek pemahaman. Pusatkan penjelasan tujuh gerbang di `gerbang-dan-tabel.md`, lalu rujuk bagian yang relevan dari bab penerapan.

**Teknologi.** Markdown berbahasa Indonesia, mdBook, dan simulator JavaScript bersama yang sudah dipakai buku dan kursus. Gunakan tabel Markdown dan diagram teks pendek untuk contoh yang tetap dapat dibaca saat JavaScript mati.

## Alasan pemilihan struktur

`gerbang-dan-tabel.md` sudah memuat definisi singkat AND, OR, NOT, dan XOR, tabel gabungan, serta simulator. NAND, NOR, dan XNOR dijelaskan bersama dalam satu paragraf. Jarak antara membaca definisi dan diminta memprediksi keluaran masih pendek. Tabel memberi angka keluaran, tetapi belum memperlihatkan cara menurunkannya secara runtut.

Tiga struktur yang dipertimbangkan adalah memperluas bab yang sudah ada, menyediakan satu bab per gerbang, dan menaruh penjelasan di simulator. Memperluas bab yang ada memberi ruang membandingkan OR dan XOR di tempat yang sama serta mempertahankan tautan dari kursus. Bab per gerbang memberi ruang lebih luas untuk materi lanjutan dengan tambahan navigasi. Penjelasan di simulator memberi umpan balik kontekstual dan memerlukan perubahan pada aset bersama buku dan kursus.

Gunakan alur sakelar → aturan gerbang → rangkaian → penjumlah dari CodeHS sebagai acuan. Tulis contoh sendiri dalam konteks yang sudah dipakai buku, seperti rumah kaca. Simulator dan kuis kursus tetap menjadi tempat praktik utama. [What Are Logic Gates? — CodeHS](https://codehs.com/tut/what-are-logic-gates)

## 1. Beri pembaca dasar untuk membaca rangkaian

**Berkas.** `buku/src/index.md`, `buku/src/sakelar-dan-transistor.md`.

- [x] Tambahkan hasil belajar untuk rute buku di pengantar. Pembaca mulai dari membaca `A`, `B`, dan `Y`, lalu menentukan keluaran gerbang, menelusuri rangkaian, dan menjelaskan simpanan saat menjumlahkan bit.
- [x] Di bab sakelar, perkenalkan `A` dan `B` sebagai masukan, serta `Y` sebagai keluaran. Pakai `1 = tertutup` dan `0 = terbuka` untuk sakelar, serta `1 = menyala` dan `0 = padam` untuk lampu. Hubungkan nilai bit ke sinyal rendah dan tinggi sebagaimana dijelaskan di bab sekarang.
- [x] Jelaskan dua kondisi sebelum simulator. Saat `A = 1, B = 0`, jalur seri terputus dan jalur paralel melalui A tersambung. Saat `A = 1, B = 1`, lampu menyala pada kedua susunan. Kaitkan seri dengan AND dan paralel dengan OR, lalu beri tautan ke `gerbang-dan-tabel.md#and` dan `gerbang-dan-tabel.md#or`.
- [x] Periksa bahwa pembaca bisa menjelaskan perbedaan seri dan paralel untuk `10` dengan membaca contoh, lalu konfirmasi hasilnya di lab sakelar.

## 2. Ajarkan tujuh gerbang dan cara membaca tabel

**Berkas.** `buku/src/gerbang-dan-tabel.md`.

- [x] Awali bab dengan diagram teks `A, B → gerbang → Y`. Terangkan bahwa setiap baris tabel adalah satu kombinasi. Untuk gerbang dua masukan, gunakan urutan `00`, `01`, `10`, `11`. Baca satu baris lengkap bersama pembaca, misalnya `1 OR 0 = 1` karena ada satu masukan aktif.
- [x] Buat bagian `## AND`, `## OR`, `## NOT`, `## XOR`, `## NAND`, `## NOR`, dan `## XNOR`. Di setiap bagian, jelaskan aturannya dalam satu kalimat, petakan kondisi nyata ke masukan dan keluaran, lalu tunjukkan alasan pada contoh di bawah. Tautkan bagian-bagian itu dari navigasi dalam bab.

| Gerbang | Kapan keluaran `1` | Contoh yang dibahas |
|---|---|---|
| AND | Kedua masukan `1` | Penyiram perlu bedeng kering dan jadwal aktif. Jika bedeng kering dan jadwal mati, hasilnya `0`. |
| OR | Setidaknya satu masukan `1` | Tanda tanah kering menyala bila salah satu dari dua bedeng kering. Jika keduanya kering, hasilnya `1`. |
| NOT | Masukan tunggal `0` | Tanda pengingat jadwal mati menyala saat jadwal mati. Tampilkan tabel `0 → 1` dan `1 → 0`. |
| XOR | Tepat satu dari dua masukan `1` | Tanda perbedaan sensor menyala untuk `10` dan `01`. Ketika kedua sensor sama-sama mendeteksi tanah kering, hasilnya `0`. |
| NAND | Ada setidaknya satu masukan `0` | Tanda bahwa syarat penyiraman belum lengkap. Saat `10`, AND menghasilkan `0`, lalu NOT mengubahnya menjadi `1`. |
| NOR | Kedua masukan `0` | Tanda bahwa kedua bedeng masih lembap. Saat `00`, OR menghasilkan `0`, lalu NOT mengubahnya menjadi `1`. |
| XNOR | Kedua masukan sama | Tanda bahwa kedua sensor sepakat. Saat `11`, XOR menghasilkan `0`, lalu NOT mengubahnya menjadi `1`. Saat `00`, keluaran juga `1`. |

- [x] Bandingkan OR dan XOR dalam contoh dua sensor yang sama. Pada `01`, keduanya menghasilkan `1`. Pada `11`, OR menghasilkan `1` karena setidaknya satu sensor aktif, sedangkan XOR menghasilkan `0` karena jumlah sensor aktif adalah dua. Letakkan perbandingan setelah bagian XOR sebelum gerbang turunan.
- [x] Pertahankan tabel gabungan sebagai ringkasan dan letakkan simulator setelah seluruh penjelasan. Beri instruksi memilih OR dan XOR bergantian untuk pasangan `11` dan `01`, lalu membaca baris yang disorot. Letakkan cek pemahaman setelah simulator dengan jawaban dan alasan singkat yang bisa dibuka melalui `<details>`.
- [x] Bandingkan 24 sel keluaran pada tabel gabungan dan dua sel NOT dengan aturan simulator. Periksa bahwa NOT hanya menampilkan masukan A dan bahwa baris aktif mengikuti pilihan masukan. Baca tabel dengan JavaScript dimatikan untuk memastikan contoh dan jawaban tersedia dalam teks.

## 3. Tunjukkan cara memakai gerbang dalam rangkaian dan penjumlahan

**Berkas.** `buku/src/merangkai-gerbang.md`, `buku/src/penjumlah-setengah.md`, `buku/src/penjumlah-empat-bit.md`, `buku/src/rangkaian-dan-kode.md`.

- [x] Pada rangkaian penyiram, beri nama `T` untuk hasil `A OR B` dan `Y` untuk hasil `T AND Jadwal`. Peragakan `A = 1, B = 0, Jadwal = 0` sehingga `T = 1` dan `Y = 0`. Peragakan juga `A = 1, B = 1, Jadwal = 1` sehingga `T = 1` dan `Y = 1`. Taruh latihan setelah kedua contoh dan gunakan frasa “setidaknya satu bedeng” secara konsisten.
- [x] Pada penjumlah setengah, tunjukkan urutan `carry, sum` dengan `1 + 0 → 01₂` dan `1 + 1 → 10₂`. Untuk kasus kedua, hitung `1 XOR 1 = 0` sebagai bit jumlah dan `1 AND 1 = 1` sebagai simpanan. Tautkan XOR dan AND ke bagian definisinya.
- [x] Pada penjumlah empat bit, tambahkan contoh `0111₂ + 0001₂` dari posisi 1 ke posisi 8. Catat simpanan masuk, bit jumlah, dan simpanan keluar per kolom. Hasilnya `1000₂` dengan simpanan akhir `0`. Siapkan contoh `1111₂ + 0001₂` sebagai pembanding luapan dengan empat posisi hasil `0000` dan simpanan akhir `1`. Tempatkan keduanya sebelum simulasi.
- [x] Pada bab Python, peragakan `True or True` dan `True != True` untuk OR dan XOR pada nilai Boolean. Cocokkan dengan `1 | 1` dan `1 ^ 1` untuk operasi bit. Tunjukkan `not True` sebagai pembalikan Boolean dan pertahankan contoh penjumlah dua bit.
- [x] Telusuri contoh penyiram, penjumlah setengah, dan penjumlah empat bit di simulator. Jalankan potongan Python dengan Python 3 dan cocokkan keluaran yang dicetak dengan penjelasan bab.

## 4. Verifikasi hasil terbitan mdBook

- [x] Jalankan `bash rakit.sh` dari root dan pastikan buku serta kursus tersedia di `situs/`. Jalankan `python3 -m http.server 8000 --directory situs` dan periksa halaman mulai dari `http://localhost:8000/buku/`.
- [x] Periksa tautan `#and`, `#or`, `#xor`, dan tautan kursus menuju `gerbang-dan-tabel.html`. Periksa bahwa tabel gabungan bisa dibaca pada layar sempit dan kontrol simulator dapat digunakan dengan Tab serta Enter.
- [x] Baca pengantar sampai contoh penyiram sebagai pembaca pemula. Pastikan pembaca bisa menjawab dengan alasan tiga pertanyaan ini dari teks buku. Mengapa OR menghasilkan `1` saat `11`? Mengapa XOR menghasilkan `0` pada masukan yang sama? Mengapa penyiram padam saat `T = 1` dan jadwal mati?
