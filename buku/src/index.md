# Pengantar logika digital

[Materi Pengantar Sistem Informasi](../) · [Kelas praktik](../kursus/) · [Presentasi](../presentasi/)

Bagaimana komputer tahu kapan harus menyalakan lampu, membunyikan alarm, atau membawa angka ke kolom berikutnya saat menjumlahkan? Di tingkat rangkaian, semua itu bisa dimulai dari dua keadaan yang kita tulis sebagai **0** dan **1**.

Buku ini mengajak kamu menelusuri perubahan itu dari sakelar sampai penjumlah empat bit. Kamu akan belajar membaca masukan `A` dan `B` serta keluaran `Y`, mencari hasil setiap gerbang dari tabel kebenaran, dan mengikuti hasil satu gerbang saat dipakai oleh gerbang lain. Di akhir, kamu bisa menjelaskan kapan penjumlahan biner membawa simpanan ke kolom berikutnya.

Baca contoh yang sudah dibahas sebelum membuka simulator. Saat mencoba masukan baru, tebak dulu hasilnya lalu cocokkan dengan aturan yang baru kamu pelajari.

## Peta bab

1. [Sakelar dan transistor](sakelar-dan-transistor.md) · Amati kapan jalur listrik tertutup.
2. [Gerbang dan tabel kebenaran](gerbang-dan-tabel.md) · Prediksi keluaran untuk setiap pasangan bit.
3. [Merangkai gerbang](merangkai-gerbang.md) · Gunakan hasil satu gerbang untuk keputusan berikutnya.
4. [Penjumlah setengah](penjumlah-setengah.md) · Pecah hasil penjumlahan menjadi bit jumlah dan simpanan.
5. [Penjumlah empat bit](penjumlah-empat-bit.md) · Ikuti simpanan antarkolom dan amati luapan.
6. [Rangkaian dan kode Python](rangkaian-dan-kode.md) · Uji aturan yang sama lewat potongan kode.

## Istilah ringkas

- **Bit** adalah satu nilai biner, 0 atau 1.
- **Masukan** (*input*) adalah nilai yang diterima rangkaian. **Keluaran** (*output*) adalah hasilnya.
- **Gerbang logika** menerapkan aturan tetap untuk menghasilkan satu bit keluaran.
- **Tabel kebenaran** mencatat hasil untuk seluruh kombinasi masukan.
- **Simpanan** (*carry*) adalah bit yang dibawa ke kolom biner di sebelah kiri saat menjumlahkan.

Rujukan materi dan pendekatan praktik. [What Are Logic Gates? · CodeHS](https://codehs.com/tut/what-are-logic-gates)
