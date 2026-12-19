# Gerbang dan tabel kebenaran

Gerbang logika menerima satu atau lebih bit dan menghasilkan satu bit keluaran dengan mengikuti aturan tetap. Di bab ini, `A` dan `B` adalah masukan, sedangkan `Y` adalah keluaran. Sebagian besar contoh memakai dua masukan. NOT hanya memakai `A`.

```text
A, B → gerbang → Y
```

Setiap gerbang punya simbol diagram. Lingkaran kecil di ujung keluaran berarti hasilnya dibalik.

**Gerbang** · [AND](#and) · [OR](#or) · [NOT](#not) · [XOR](#xor) · [NAND](#nand) · [NOR](#nor) · [XNOR](#xnor)

**Di halaman ini** · [Cara membaca tabel](#cara-membaca-tabel-kebenaran) · [Tabel gabungan](#tabel-gabungan) · [Simulasi](#simulasi)

## Cara membaca tabel kebenaran

Tabel kebenaran mencatat keluaran untuk setiap kombinasi masukan. Dua masukan menghasilkan empat baris. Jika A bernilai 0, B bisa bernilai 0 atau 1. Dua kemungkinan itu berulang saat A bernilai 1. Urutan pasangan yang dipakai di sini adalah `00`, `01`, `10`, dan `11`, dengan A di kiri dan B di kanan.

Ambil baris `10` pada [tabel gabungan](#tabel-gabungan). Baris itu berarti `A = 1` dan `B = 0`. Di kolom OR, hasilnya `1` karena A sudah memenuhi syarat bahwa setidaknya satu masukan aktif. Kita bisa menulis baris itu sebagai `1 OR 0 = 1`.

## AND

<div class="lab" data-lab="symbol" data-gate="AND"></div>

**AND** berarti *dan*. Keluaran bernilai `1` hanya jika kedua masukan aktif. Aturan ini sama seperti [dua sakelar seri](sakelar-dan-transistor.md#dua-jalur-untuk-dua-aturan).

Misalkan `A = 1` berarti bedeng kering dan `B = 1` berarti jadwal penyiraman aktif. Penyiram hanya menyala saat kedua syarat terpenuhi. Jika bedeng kering tetapi jadwal mati, `1 AND 0 = 0`. Jika jadwal juga aktif, `1 AND 1 = 1`.

## OR

<div class="lab" data-lab="symbol" data-gate="OR"></div>

**OR** berarti *atau* dalam arti setidaknya satu masukan aktif. Jika kedua masukan aktif, syaratnya tetap terpenuhi. Aturan ini bisa diperagakan dengan [dua sakelar paralel](sakelar-dan-transistor.md#dua-jalur-untuk-dua-aturan).

Sekarang A dan B adalah dua sensor. Masing-masing memberi `1` ketika bedengnya kering. Tanda **Tanah Kering** menyala ketika hanya bedeng B yang kering (`0 OR 1 = 1`) dan ketika kedua bedeng kering (`1 OR 1 = 1`). Tanda padam saat kedua sensor memberi `0`.

## NOT

<div class="lab" data-lab="symbol" data-gate="NOT"></div>

**NOT** membalik satu masukan. Masukan `0` menghasilkan `1`, dan masukan `1` menghasilkan `0`. Aturan pembalikan ini juga disebut *negasi*.

Misalkan A menunjukkan apakah jadwal penyiraman aktif. Tanda **Jadwal Mati** menampilkan hasil `NOT A`. Saat jadwal mati, `A = 0` sehingga tanda menyala.

## XOR

<div class="lab" data-lab="symbol" data-gate="XOR"></div>

**XOR** singkatan dari *exclusive OR*, atau *atau eksklusif*. Untuk dua masukan, keluaran bernilai `1` jika **tepat satu** masukan aktif. Dengan kata lain, A dan B harus berbeda.

Dua sensor bedeng juga bisa dipakai untuk menyalakan tanda **Sensor Berbeda**. Tanda menyala untuk `01` dan `10`. Saat kedua bedeng sama-sama kering (`11`) atau sama-sama memberi sinyal `0` (`00`), sensor sepakat sehingga tanda padam.

Dengan pasangan `01`, OR dan XOR sama-sama menghasilkan `1` karena ada tepat satu sensor aktif. Dengan pasangan `11`, OR menghasilkan `1` karena syaratnya setidaknya satu sensor aktif. XOR menghasilkan `0` karena dua sensor aktif melampaui syarat tepat satu.

## NAND

<div class="lab" data-lab="symbol" data-gate="NAND"></div>

**NAND** membalik hasil AND. Keluaran bernilai `1` selama setidaknya satu masukan bernilai `0`.

Tanda **Penyiraman Belum Siap** menyala saat syarat bedeng kering dan jadwal aktif belum lengkap. Jika bedeng kering dan jadwal mati, `1 AND 0 = 0`. NAND membalik hasil itu menjadi `1`.

## NOR

<div class="lab" data-lab="symbol" data-gate="NOR"></div>

**NOR** membalik hasil OR. Keluaran bernilai `1` hanya ketika kedua masukan `0`.

Tanda **Kedua Bedeng Lembap** menyala jika kedua sensor kering memberi `0`. Langkahnya adalah `0 OR 0 = 0`, kemudian hasil itu dibalik menjadi `1`.

## XNOR

<div class="lab" data-lab="symbol" data-gate="XNOR"></div>

**XNOR** membalik hasil XOR. Keluaran bernilai `1` ketika kedua masukan sama.

Tanda **Sensor Sepakat** menyala saat kedua sensor memberi `1`. XOR pada pasangan `11` menghasilkan `0`, lalu XNOR membaliknya menjadi `1`. Untuk pasangan `00`, kedua sensor juga sepakat sehingga tanda tetap menyala.

## Tabel gabungan

Mulailah dari kolom A dan B. Pilih satu baris, lalu baca hasil di kolom gerbang yang kamu cari.

| A | B | AND | OR | XOR | NAND | NOR | XNOR |
|---|---|:---:|:--:|:---:|:----:|:---:|:---:|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

NOT memiliki [tabel tersendiri](#not) karena hanya memakai satu masukan.

## Simulasi

Atur A dan B ke `1`. Pilih OR lalu XOR, dan cocokkan keluaran dengan baris `11` yang disorot. Setelah itu, ubah A ke `0` untuk melihat kenapa kedua gerbang memberi hasil yang sama pada baris `01`. Pilih NOT untuk melihat tabel dengan satu masukan.

<div class="lab" data-lab="gate"></div>
<noscript><p>Aktifkan JavaScript untuk menggunakan simulasi.</p></noscript>

**Cek pemahaman.** Tanda harus menyala ketika kedua sensor memberi nilai yang sama, termasuk saat keduanya `0`. Gerbang apa yang sesuai? Bagaimana keluarannya untuk `10`?

<details>
<summary>Lihat pembahasan</summary>
<p>Gunakan XNOR. Baris 00 dan 11 menghasilkan 1 karena kedua masukan sama. Baris 10 menghasilkan 0 karena kedua masukan berbeda.</p>
</details>

Lihat [praktik simulasi lanjutan](../kursus/modul-01/simulasi.html).
