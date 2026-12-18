# Gerbang dan tabel kebenaran

Tabel kebenaran mencatat keluaran **Y** untuk setiap kombinasi masukan. Dengan dua bit masukan, **A** dan **B**, ada empat kemungkinan. NOT hanya membutuhkan satu masukan.

## Gerbang dengan dua masukan

- **AND** menghasilkan 1 jika A dan B sama-sama 1.
- **OR** menghasilkan 1 jika setidaknya satu masukan bernilai 1, termasuk ketika keduanya 1.
- **XOR** menghasilkan 1 jika A dan B berbeda.
- **NAND** membalik keluaran AND. Hasilnya 0 hanya pada pasangan 1 dan 1.
- **NOR** membalik keluaran OR. Hasilnya 1 hanya pada pasangan 0 dan 0.
- **XNOR** membalik keluaran XOR. Hasilnya 1 jika kedua masukan sama.

| A | B | AND | OR | XOR | NAND | NOR | XNOR |
|---|---|:---:|:--:|:---:|:----:|:---:|:----:|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

## NOT

NOT membalik bit yang diterimanya. Misalnya, sinyal yang menyatakan sebuah tempat parkir terisi bisa dibalik agar menyatakan tempat itu kosong.

| A | NOT A |
|---|:-----:|
| 0 | 1 |
| 1 | 0 |

## Membaca satu baris

Untuk A = 1 dan B = 1, OR menghasilkan 1 sebab syarat minimal satu masukan aktif sudah terpenuhi. Pada baris yang sama, XOR menghasilkan 0 karena kedua bit sama. Pasangan 1 dan 1 adalah cara cepat untuk membedakan perilaku keduanya.

**Coba sendiri.** Prediksi hasil NAND untuk A = 1 dan B = 0. Ubah kedua bit dan cocokkan prediksimu di [simulator gerbang](../kursus/modul-01/simulasi.html).
