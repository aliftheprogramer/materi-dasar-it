# Merangkai gerbang

Keluaran sebuah gerbang dapat menjadi masukan bagi gerbang lain. Misalnya, penyiram rumah kaca boleh hidup bila **setidaknya satu bedeng kering** dan **jadwal penyiraman aktif**. Sensor A dan B masing-masing memberi `1` ketika bedengnya kering. Sinyal `Jadwal` bernilai `1` ketika penyiraman dijadwalkan.

1. [OR](gerbang-dan-tabel.md#or) membaca A dan B. Beri nama `T` pada keluarannya. `T = 1` berarti setidaknya satu bedeng kering.
2. [AND](gerbang-dan-tabel.md#and) membaca `T` dan `Jadwal`. Keluarannya, `Y`, bernilai `1` jika penyiram menyala.

```text
A, B      → OR  → T
T, Jadwal → AND → Y
```

Baca satu gerbang pada satu waktu. Hitung `T` dulu, lalu teruskan nilainya ke gerbang kedua. Tanda kurung pada `(A OR B) AND Jadwal` menandai bagian yang dihitung lebih dulu.

| Sensor dan jadwal | Langkah 1 · `T = A OR B` | Langkah 2 · `Y = T AND Jadwal` |
|---|---|---|
| `A = 1`, `B = 0`, `Jadwal = 0` | `1 OR 0 = 1`. Setidaknya satu bedeng kering. | `1 AND 0 = 0`. Jadwal mati, jadi penyiram padam. |
| `A = 1`, `B = 1`, `Jadwal = 1` | `1 OR 1 = 1`. Kedua bedeng kering. | `1 AND 1 = 1`. Jadwal aktif, jadi penyiram menyala. |

**Coba di simulator.** Pilih OR pada **Gerbang sensor** dan AND pada **Gerbang akhir**. Atur **Input A**, **Input B**, dan **Jadwal** sesuai kedua contoh di atas. Keluaran gerbang sensor menunjukkan `T`, sementara status penyiram menunjukkan `Y`.

<div class="lab" data-lab="circuit"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

**Cek pemahaman.** Jika sensor A dan B sama-sama memberi `0` dan jadwal aktif, berapa `T` dan `Y`?

<details>
<summary>Lihat pembahasan</summary>
<p>T bernilai 0 karena kedua masukan OR bernilai 0. Gerbang AND menerima 0 dari T dan 1 dari jadwal, sehingga Y bernilai 0 dan penyiram padam.</p>
</details>

[Latihan rangkaian di kelas praktik](../kursus/modul-01/rangkaian.html)
