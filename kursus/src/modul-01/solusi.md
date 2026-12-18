# Pembahasan latihan

## Sesi 1

| A | B | AND | OR | XOR |
|---|---|:---:|:--:|:---:|
| 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 |

Masukan 1 dan 1 membedakan OR dari XOR. OR memeriksa apakah ada masukan aktif, sedangkan XOR memeriksa apakah kedua bit berbeda. NOT bekerja pada satu bit karena tugasnya membalik bit itu. NOT 0 = 1 dan NOT 1 = 0.

## Sesi 2

Gabungkan kedua sensor dengan OR, lalu masukkan hasilnya ke AND bersama bit jadwal. Rangkaiannya adalah **(A OR B) AND Jadwal**.

Misalnya, ketika A = 1, B = 0, dan jadwal = 0, OR menghasilkan 1. AND kemudian menggabungkan 1 dengan 0, sehingga hasil akhirnya 0. Ketika jadwal diubah ke 1, hasil AND ikut berubah ke 1.

## Sesi 3

Untuk bit jumlah, pilih XOR karena bit jumlah bernilai 1 jika hanya satu masukan aktif. Untuk simpanan, pilih AND karena simpanan bernilai 1 tepat saat kedua masukan bernilai 1. Saat A = B = 1, hasilnya 0 untuk jumlah dan 1 untuk simpanan. Baca simpanan di kiri dan jumlah di kanan untuk mendapat **10₂**.

[Lanjut ke kuis akhir](kuis.md)
