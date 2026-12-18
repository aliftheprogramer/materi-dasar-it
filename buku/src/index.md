# Pengantar logika digital

[Materi Pengantar Sistem Informasi](../) · [Kelas praktik](../kursus/)

Pernah melihat indikator pengisian baterai berubah ketika kabel dipasang? Rangkaian digital bisa membaca suatu kondisi dan memakai hasilnya untuk mengendalikan perangkat lain. Buku ini membahas cara rangkaian membuat keputusan seperti itu memakai bit.

Kamu cukup mengenal angka 0 dan 1. Bab terakhir juga memiliki contoh Python singkat yang bisa dibaca tanpa menginstal apa pun.

## Dari sakelar ke bit

Transistor dapat berperan sebagai sakelar yang dikendalikan sinyal listrik. Pada rangkaian digital, dua rentang tegangan mewakili keadaan **rendah (0)** dan **tinggi (1)**. Satu nilai 0 atau 1 disebut **bit**.

Bayangkan dua sakelar yang mengontrol sebuah lampu. Jika kedua sakelar dipasang seri, lampu baru menyala saat keduanya tertutup karena arus perlu melewati kedua sakelar. Jika setiap sakelar punya jalur sendiri yang dipasang paralel, menutup salah satunya sudah dapat menyalakan lampu. Analogi ini menggambarkan aturan AND dan OR.

## Dari bit ke keputusan

Gerbang logika menerima bit masukan dan menghasilkan bit keluaran sesuai aturan. Misalnya, sebuah alat menyalakan indikator *siap* ketika baterai terpasang dan tombol daya aktif. Jika kedua sinyal bernilai 1, gerbang AND menghasilkan 1. Jika salah satunya 0, gerbang menghasilkan 0.

**Coba prediksi.** Kedua sakelar sedang terbuka. Kalau kamu menutup satu sakelar, pada susunan mana lampu menyala?

<details>
<summary>Lihat jawaban</summary>
<p>Pada susunan paralel. Satu jalur tertutup sudah cukup bagi arus untuk mengalir. Pada susunan seri, sakelar yang masih terbuka memutus satu-satunya jalur.</p>
</details>

## Rujukan

Materi ditulis dalam bahasa Indonesia dengan contoh dan latihan tersendiri. [What Are Logic Gates? — CodeHS](https://codehs.com/tut/what-are-logic-gates)
