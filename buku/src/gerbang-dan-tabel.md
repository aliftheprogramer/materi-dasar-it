# Gerbang dan tabel kebenaran

Di sebuah studio, tanda **Siap Rekam** menyala kalau daya meja aktif dan mikrofon tersambung. Aturan itu bisa ditulis **A AND B**. Jika A dan B bernilai 1, keluaran bernilai 1. Jika salah satunya 0, tanda masih padam.

**Di halaman ini** · [Aturan dasar](#aturan-dasar) · [Tabel gabungan](#tabel-gabungan)

## Aturan dasar

- **AND** memerlukan dua masukan aktif. Ini sejalan dengan dua sakelar seri.
- **OR** memerlukan setidaknya satu masukan aktif. Keluaran tetap 1 saat keduanya aktif.
- **NOT** memakai satu masukan. NOT 0 menghasilkan 1 dan NOT 1 menghasilkan 0.
- **XOR** memeriksa apakah dua masukan berbeda. Contohnya, dua sensor mendeteksi apakah benda sudah melewati salah satunya saja.

**Coba dulu.** Gunakan A = 1 dan B = 1. Prediksi keluaran OR dan XOR, lalu ubah B ke 0 dan amati apa yang berubah. Pembeda keduanya tampak jelas pada pasangan 1 dan 1.

<div class="lab" data-lab="gate"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

## Tabel gabungan

Mulailah dari kolom A dan B. Pilih satu baris, lalu baca hasil di kolom gerbang yang kamu cari.

| A | B | AND | OR | XOR | NAND | NOR | XNOR |
|---|---|:---:|:--:|:---:|:----:|:---:|:---:|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

**NAND**, **NOR**, dan **XNOR** membalik keluaran AND, OR, dan XOR. Contohnya, AND pada pasangan 1 dan 1 bernilai 1, jadi NAND pada baris yang sama bernilai 0.

Lihat [praktik simulasi lanjutan](../kursus/modul-01/simulasi.html).
