# Teori Gerbang Logika

Gerbang logika membaca masukan bernilai `0` atau `1`, lalu menghasilkan satu keluaran menurut aturan tetap. Anggap `0` sebagai kondisi mati dan `1` sebagai kondisi aktif. `A` dan `B` adalah nama masukan, sedangkan `Y` adalah keluaran.

## Aturan ketujuh gerbang

| Gerbang | Keluaran bernilai `1` jika… |
|---|---|
| AND | kedua masukan aktif |
| OR | setidaknya satu masukan aktif, termasuk saat keduanya aktif |
| NOT | masukan tunggal bernilai `0` |
| XOR | tepat satu dari dua masukan aktif |
| NAND | setidaknya satu masukan bernilai `0` |
| NOR | kedua masukan bernilai `0` |
| XNOR | kedua masukan bernilai sama |

## Bentuk simbol tiap gerbang

Di diagram rangkaian, setiap gerbang punya bentuk sendiri. Masukan masuk dari kiri dan keluaran `Y` keluar di kanan. Lingkaran kecil di ujung keluaran berarti hasilnya **dibalik** (itu yang membedakan AND dari NAND, OR dari NOR, XOR dari XNOR). Garis ganda di sisi masukan menandai XOR dan XNOR.

<div class="lab" data-lab="symbols"></div>
<noscript><p>Aktifkan JavaScript untuk melihat simbol gerbang. Aturan tiap gerbang ada pada tabel di atas.</p></noscript>

## Kenapa OR dan XOR berbeda?

Bayangkan dua sensor yang masing-masing memberi `1` kalau bedengnya kering. Jika hanya satu bedeng kering, OR dan XOR sama-sama menghasilkan `1`. Jika kedua bedeng kering, **OR menghasilkan `1`** karena ada setidaknya satu bedeng kering. **XOR menghasilkan `0`** karena ada dua bedeng kering, sementara aturannya meminta tepat satu.

Tabel kebenaran mencatat hasil untuk setiap kombinasi masukan. Untuk memeriksa contoh dua bedeng kering, cari baris `A = 1` dan `B = 1`, lalu lihat kolom masing-masing gerbang.

| A | B | Y untuk OR | Y untuk XOR |
|:-:|:-:|:----------:|:-----------:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 |

[Baca penjelasan lengkap dan contoh setiap gerbang di Buku 1](../../buku/gerbang-dan-tabel.html).

**[Lanjut ke 2. Latihan Gerbang Logika →](index.md)**
