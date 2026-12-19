# Penjumlah empat bit

Ketika bilangan biner memiliki beberapa kolom, tiap kolom membaca dua bit miliknya dan satu bit simpanan dari sebelah kanan. Rangkaian untuk satu kolom dengan tiga masukan itu disebut **penjumlah penuh** (*full adder*).

**Di halaman ini** · [Penjumlah penuh](#penjumlah-penuh) · [Simpanan antarkolom](#simpanan-antarkolom) · [Luapan](#luapan)

## Penjumlah penuh

Bayangkan A = 1, B = 0, dan simpanan masuk = 1. Jumlahkan A dan B dulu. Hasil sementaranya 1. Tambahkan simpanan masuk, sehingga total kolom ini menjadi 2. Kolom sekarang menulis 0 dan mengirim 1 ke kiri.

Dua penjumlah setengah dan satu OR dapat melakukan pekerjaan itu. Penjumlah pertama mengolah A dan B. Penjumlah kedua mengolah bit jumlah sementara dan simpanan masuk. OR menggabungkan kedua keluaran simpanan.

```text
jumlah sementara = A XOR B
jumlah akhir     = jumlah sementara XOR simpanan masuk
simpanan keluar  = (A AND B) OR (jumlah sementara AND simpanan masuk)
```

Dalam bentuk diagram, `P` adalah jumlah sementara. XOR pertama menghasilkan `P`, XOR kedua menghasilkan bit jumlah, dan OR menggabungkan dua AND untuk simpanan keluar.

<div class="lab" data-lab="fullAdder"></div>
<noscript><p>Aktifkan JavaScript untuk melihat diagram penjumlah penuh.</p></noscript>

<details>
<summary>Lihat tabel kebenaran satu penjumlah penuh</summary>

| A | B | Simpanan masuk | Jumlah | Simpanan keluar |
|---|---|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

</details>

## Simpanan antarkolom

Empat penjumlah penuh bekerja pada kolom bernilai **1, 2, 4, dan 8**. Kolom bernilai 1 berada di kanan dan mulai dengan simpanan masuk 0. Simpanan keluarnya diterima oleh kolom bernilai 2, lalu proses berlanjut sampai kolom bernilai 8.

Untuk menghitung `0111₂ + 0001₂` (7 + 1), mulai dari bit paling kanan. Jika total satu kolom adalah 2, tulis bit jumlah `0` dan teruskan simpanan `1` ke kolom berikutnya.

| Nilai posisi | A | B | Simpanan masuk | Bit jumlah | Simpanan keluar |
|---:|:-:|:-:|:---:|:---:|:---:|
| 1 | 1 | 1 | 0 | 0 | 1 |
| 2 | 1 | 0 | 1 | 0 | 1 |
| 4 | 1 | 0 | 1 | 0 | 1 |
| 8 | 0 | 0 | 1 | 1 | 0 |

Di kolom bernilai 8, simpanan masuk `1` bertemu dua bit `0`, jadi total kolom itu `1` dan simpanan keluar `0`. Susun bit jumlah dari posisi 8 ke posisi 1 untuk membaca hasil **1000₂ = 8**.

## Luapan

Bilangan empat bit **tanpa tanda** dapat menyimpan 0 sampai 15. Untuk **1111₂ + 0001₂**, simpanan akhirnya 1 dan empat posisi hasilnya 0000. Rangkaian lengkap menghasilkan **10000₂ = 16**. Jika penyimpanan hanya menyediakan empat bit, bit teratas terbuang dan hanya 0000 yang tersimpan. Itulah **luapan** (*overflow*) untuk penjumlahan tanpa tanda.

Pada 15 + 1, tiga kolom pertama bekerja seperti pada 7 + 1. Perbedaannya ada di kolom bernilai 8. Bit A di kolom itu sekarang `1`, jadi `1 + 0 + 1` menghasilkan bit jumlah `0` dan simpanan keluar `1` ke posisi bernilai 16.

## Simulasi

Diagram blok menunjukkan empat penjumlah penuh (FA). Simpanan keluar dari satu blok masuk ke blok di kirinya. Pilih contoh **7 + 1** dan ikuti simpanan dari posisi 1 sampai 8. Lalu pilih **15 + 1** dan bandingkan bit jumlah serta simpanan keluar di posisi 8.

<div class="lab" data-lab="fourBitAdder"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

**Cek pemahaman.** Apakah munculnya simpanan di posisi bernilai 2 berarti penjumlahan empat bit sudah mengalami luapan?

<details>
<summary>Lihat pembahasan</summary>
<p>Simpanan bisa diteruskan di antara posisi yang tersedia, seperti pada 7 + 1. Luapan terjadi ketika simpanan keluar dari posisi 8 menuju posisi 16, di luar empat bit yang tersedia.</p>
</details>
