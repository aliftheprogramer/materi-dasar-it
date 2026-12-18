# Penjumlah setengah

Bayangkan kamu menjumlahkan **1 + 1** dalam satu kolom biner. Karena kolom itu hanya menampung 0 atau 1, tulis 0 di bawah garis dan simpan 1 ke kolom kiri. Hasilnya **10₂**, atau 2 dalam desimal. Rangkaian untuk menjumlahkan dua bit ini disebut **penjumlah setengah** (*half adder*).

**Di halaman ini** · [Dua keluaran](#dua-keluaran) · [Tabel hasil](#tabel-hasil)

## Dua keluaran

- **Jumlah** adalah angka yang ditulis di kolom sekarang. Hanya pasangan 0 + 1 dan 1 + 0 yang menulis 1. Karena tepat satu masukan aktif pada kedua pasangan itu, aturan ini sama dengan **XOR**.
- **Simpanan** adalah angka yang diteruskan ke kolom kiri. Hanya 1 + 1 yang memerlukannya. Karena kedua masukan harus aktif, aturannya sama dengan **AND**.

**Coba dulu.** Nyalakan A dan B. Ikuti kedua masukan menuju XOR dan AND, lalu baca keluaran dari kiri ke kanan sebagai **simpanan, jumlah**. Matikan salah satu masukan dan bandingkan.

<div class="lab" data-lab="halfAdder"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

## Tabel hasil

| A | B | Jumlah dari XOR | Simpanan dari AND | Hasil biner |
|---|---|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 | 00 |
| 0 | 1 | 1 | 0 | 01 |
| 1 | 0 | 1 | 0 | 01 |
| 1 | 1 | 0 | 1 | 10 |

Kolom di sebelah kiri juga perlu menerima simpanan ini sebagai **masukan ketiga**. Di bab berikutnya, penjumlah penuh menangani ketiga masukan itu. [Lanjut ke penjumlah empat bit](penjumlah-empat-bit.md)
