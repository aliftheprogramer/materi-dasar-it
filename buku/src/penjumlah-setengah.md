# Penjumlah setengah

Bayangkan kamu menjumlahkan **1 + 1** dalam satu kolom biner. Karena kolom itu hanya menampung 0 atau 1, tulis 0 di bawah garis dan simpan 1 ke kolom kiri. Hasilnya **10₂**, atau 2 dalam desimal. Rangkaian untuk menjumlahkan dua bit ini disebut **penjumlah setengah** (*half adder*).

**Di halaman ini** · [Dua keluaran](#dua-keluaran) · [Tabel hasil](#tabel-hasil)

## Dua keluaran

- **Jumlah** adalah angka yang ditulis di kolom sekarang. Hanya pasangan 0 + 1 dan 1 + 0 yang menulis 1. Karena tepat satu masukan aktif pada kedua pasangan itu, aturan ini sama dengan [XOR](gerbang-dan-tabel.md#xor).
- **Simpanan** adalah angka yang diteruskan ke kolom kiri. Hanya 1 + 1 yang memerlukannya. Karena kedua masukan harus aktif, aturannya sama dengan [AND](gerbang-dan-tabel.md#and).

Kedua gerbang menerima pasangan masukan yang sama. Saat ditulis sebagai bilangan dua bit, hasil dibaca dari kiri ke kanan sebagai **simpanan, jumlah**. Posisi kiri bernilai 2 dan posisi kanan bernilai 1.

- Pada **1 + 0**, `1 XOR 0 = 1` memberi bit jumlah dan `1 AND 0 = 0` memberi bit simpanan. Hasilnya **01₂**, yaitu `0 × 2 + 1 × 1 = 1`.
- Pada **1 + 1**, `1 XOR 1 = 0` memberi bit jumlah dan `1 AND 1 = 1` memberi bit simpanan. Hasilnya **10₂**, yaitu `1 × 2 + 0 × 1 = 2`.

## Tabel hasil

| A | B | Jumlah dari XOR | Simpanan dari AND | Hasil biner |
|---|---|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 | 00 |
| 0 | 1 | 1 | 0 | 01 |
| 1 | 0 | 1 | 0 | 01 |
| 1 | 1 | 0 | 1 | 10 |

**Coba di simulator.** Diagram menunjukkan A dan B masuk ke XOR dan AND sekaligus. Atur A ke `1` dan B ke `0`. Lihat keluaran XOR dan AND, lalu ubah B ke `1` dan baca hasil biner yang baru.

<div class="lab" data-lab="halfAdder"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

**Cek pemahaman.** Pada `1 + 1`, XOR menghasilkan `0`. Dari mana angka `1` di posisi kiri hasil `10₂` berasal?

<details>
<summary>Lihat pembahasan</summary>
<p>Angka itu berasal dari AND. Karena A dan B sama-sama 1, keluaran AND adalah 1 dan ditulis di posisi simpanan yang bernilai 2.</p>
</details>

Kolom di sebelah kiri juga perlu menerima simpanan ini sebagai **masukan ketiga**. Di bab berikutnya, penjumlah penuh menangani ketiga masukan itu. [Lanjut ke penjumlah empat bit](penjumlah-empat-bit.md)
