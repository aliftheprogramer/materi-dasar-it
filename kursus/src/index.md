# Kelas Gerbang Logika

[Materi Pengantar Sistem Informasi](../)

## Teori sebelum latihan

Gerbang logika membaca masukan bernilai `0` atau `1`, lalu menghasilkan satu keluaran menurut aturan tetap. Tabel kebenaran mencatat hasilnya untuk setiap kombinasi masukan.

| Gerbang | Keluaran bernilai `1` jika… |
|---|---|
| AND | kedua masukan aktif |
| OR | setidaknya satu masukan aktif, termasuk saat keduanya aktif |
| NOT | masukan tunggal bernilai `0` |
| XOR | tepat satu dari dua masukan aktif |
| NAND | setidaknya satu masukan bernilai `0` |
| NOR | kedua masukan bernilai `0` |
| XNOR | kedua masukan bernilai sama |

Bayangkan dua sensor yang masing-masing memberi `1` kalau bedengnya kering. Jika kedua bedeng kering, **OR menghasilkan `1`** karena ada setidaknya satu bedeng kering. **XOR menghasilkan `0`** karena ada dua bedeng kering, sementara aturannya meminta tepat satu.

**[Baca teori lengkap dengan contoh dan tabel kebenaran →](../buku/gerbang-dan-tabel.html)**

## Sesi latihan

Dalam sekitar 35 menit, kamu akan menguji aturan gerbang, menggabungkan dua aturan menjadi satu rangkaian, dan menjumlahkan dua bit. Seluruh latihan dapat dikerjakan di browser. Mulai dengan kemampuan membedakan 0 dan 1.

1. [Baca tabel kebenaran](modul-01/simulasi.md) · 10 menit
2. [Rangkai keputusan](modul-01/rangkaian.md) · 10 menit
3. [Jumlahkan dua bit](modul-01/penjumlah.md) · 10 menit
4. [Kuis akhir](modul-01/kuis.md) · 5 menit

[Mulai sesi pertama →](modul-01/simulasi.md)
