# Sesi 3 · Jumlahkan dua bit

**10 menit** · Setelah sesi ini, kamu bisa memilih gerbang untuk menghasilkan bit jumlah dan simpanan.

Satu kolom biner hanya bisa menampung 0 atau 1. Saat 1 + 1, tulis 0 di kolom sekarang dan simpan 1 ke kolom kiri. Gunakan kedua input yang sama untuk menghitung bit jumlah dan simpanan secara terpisah.

## Tugas

Pilih gerbang untuk bit jumlah dan simpanan. Atur A dan B ke 1 lalu uji pasangan lainnya.

<div class="lab" data-lab="adder"></div>
<noscript><p>Jika JavaScript dinonaktifkan, catat empat hasil penjumlahan biner di kertas dan cocokkan kolomnya dengan tabel gerbang di buku.</p></noscript>

**Cek selesai.** Keempat pasangan menghasilkan 00, 01, 01, dan 10 dalam urutan 00, 01, 10, 11. Tombol **Periksa penjumlah** menguji seluruh pasangan. [Lihat pembahasan](solusi.md#sesi-3)

## Lanjutan · Ikuti bit simpanan

Setelah penjumlah dua bitmu benar, coba **7 + 1** dan **15 + 1**. Bandingkan baris **Simpanan masuk**. Cari kasus yang menyalakan posisi bernilai 16.

<div class="lab" data-lab="fourBitAdder"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan penjumlah empat bit.</p></noscript>

**Cek selesai.** 7 + 1 menghasilkan **01000₂**. 15 + 1 menghasilkan **10000₂** dan memerlukan bit kelima. [Baca cara kerja simpanan antarkolom dan luapan](../../buku/penjumlah-empat-bit.html#simpanan-antarkolom)
