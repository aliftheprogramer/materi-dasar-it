# Merangkai gerbang

Keluaran sebuah gerbang dapat menjadi masukan bagi gerbang lain. Misalnya, penyiram rumah kaca boleh hidup bila **setidaknya satu bedeng kering** dan **jadwal penyiraman aktif**. Kita memerlukan dua keputusan.

1. **OR** membaca sensor A dan B. Jika salah satu bedeng kering, sinyal keluarannya 1.
2. **AND** membaca hasil OR dan sinyal jadwal. Penyiram hidup jika kedua sinyal itu 1.

Baca rangkaian dari masukan ke keluaran. Untuk A = 1, B = 0, dan jadwal = 0, hasil OR adalah 1. Gerbang AND berikutnya membaca pasangan 1 dan 0, jadi penyiram mati. Dalam kode, tanda kurung menunjukkan keputusan mana yang dihitung dulu, yaitu `(A OR B) AND Jadwal`.

**Coba sendiri.** Pilih dua gerbang yang memenuhi aturan itu. Periksa apa yang terjadi ketika kedua bedeng kering sekaligus. [Latihan rangkaian di kelas praktik](../kursus/modul-01/rangkaian.html)

<div class="lab" data-lab="circuit"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

Saat menelusuri rangkaian yang lebih panjang, catat keluaran setiap gerbang sebelum melanjutkan ke gerbang berikutnya. Kalau hasil akhir berbeda dari prediksi, kamu bisa menemukan langkah pertama yang berbeda.
