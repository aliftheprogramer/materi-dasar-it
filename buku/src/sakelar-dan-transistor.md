# Sakelar dan transistor

Bayangkan sebuah lampu meja dan sakelar. Saat sakelar terbuka, jalurnya terputus. Saat tertutup, arus dapat mengalir dan lampu menyala. Sebuah **transistor** bisa berperan sebagai sakelar elektronik yang dikendalikan oleh sinyal dari bagian lain rangkaian.

Dalam rangkaian digital, rentang tegangan rendah mewakili **0** dan rentang tinggi mewakili **1**. Di simulasi ini, `A` dan `B` adalah nama masukan yang menunjukkan keadaan dua sakelar. `Y` adalah nama keluaran untuk keadaan lampu.

| Nilai | Masukan sakelar `A` atau `B` | Keluaran lampu `Y` |
|:---:|---|---|
| 0 | Terbuka | Padam |
| 1 | Tertutup | Menyala |

## Dua jalur untuk dua aturan

Pada susunan **seri**, arus harus melewati A dan B dalam satu jalur. Pada susunan **paralel**, A dan B berada di dua cabang. Arus cukup melewati salah satu cabang untuk mencapai lampu.

- Saat `A = 1` dan `B = 0`, lampu seri padam karena jalur terputus di B. Lampu paralel menyala karena cabang A masih menyediakan jalur utuh.
- Saat `A = 1` dan `B = 1`, jalur seri tersambung melalui kedua sakelar dan kedua cabang paralel juga tersambung. Kedua lampu menyala.

Susunan seri memperagakan [AND](gerbang-dan-tabel.md#and) karena kedua sakelar harus tertutup. Susunan paralel memperagakan [OR](gerbang-dan-tabel.md#or) karena cukup ada satu cabang yang tersambung.

**Coba di simulator.** Atur A ke 1 dan B ke 0. Bandingkan angka keluaran Seri dan Paralel, lalu ubah B ke 1 untuk melihat apa yang berubah.

<div class="lab" data-lab="switches"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

**Cek pemahaman.** Jika A dibuka dan B tetap tertutup, lampu mana yang menyala?

<details>
<summary>Lihat pembahasan</summary>
<p>Lampu paralel menyala lewat cabang B. Lampu seri padam karena rangkaian terputus di A.</p>
</details>
