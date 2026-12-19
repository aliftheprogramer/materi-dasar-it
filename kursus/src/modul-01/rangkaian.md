# Sesi 2 · Rangkai keputusan

**10 menit** · Setelah sesi ini, kamu bisa memakai keluaran satu gerbang sebagai masukan gerbang lain.

Rumah kaca memiliki dua sensor kebutuhan air. Penyiram harus aktif jika bedeng A atau bedeng B kering dan jadwal penyiraman sedang aktif. Kedua bedeng boleh sama-sama kering.

## Tugas

Pilih aturan gerbang untuk menggabungkan sensor, lalu pilih aturan yang memeriksa sinyal jadwal. Diagram di bawah menunjukkan dua gerbang: keluaran gerbang sensor (`T`) menjadi masukan gerbang akhir. Uji rangkaian dengan mengganti setiap bit dan lihat kabel mana yang menyala.

<div class="lab" data-lab="circuit"></div>
<noscript><p>Jika JavaScript dinonaktifkan, gambar susunan gerbang di kertas dan telusuri keluaran setiap gerbang memakai tabel kebenaran.</p></noscript>

**Cek selesai.** Penyiram hidup ketika A = 1, B = 0, jadwal = 1 dan ketika ketiganya 1. Penyiram mati ketika A = 1, B = 0, jadwal = 0 dan ketika A = 0, B = 0, jadwal = 1. Tombol **Periksa rangkaian** memeriksa kedelapan kombinasi. [Lihat pembahasan](solusi.md#sesi-2)
