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

**Coba dulu.** Atur kedua masukan ke 1 dan cari kolom yang menerima simpanan. Lanjutkan dengan 15 + 1 untuk melihat simpanan melewati seluruh rangkaian.

<div class="lab" data-lab="fourBitAdder"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

## Luapan

Bilangan empat bit **tanpa tanda** dapat menyimpan 0 sampai 15. Untuk **1111₂ + 0001₂**, simpanan akhirnya 1 dan empat posisi hasilnya 0000. Rangkaian lengkap menghasilkan **10000₂ = 16**. Jika penyimpanan hanya menyediakan empat bit, bit teratas terbuang dan hanya 0000 yang tersimpan. Itulah **luapan** (*overflow*) untuk penjumlahan tanpa tanda.

**Cek pemahaman.** Bandingkan 7 + 1 dengan 15 + 1. Keduanya mengirim simpanan ke kiri beberapa kali. Pada pasangan mana hasilnya memerlukan posisi bernilai 16?
