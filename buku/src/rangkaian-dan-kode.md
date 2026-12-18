# Rangkaian dan kode Python

Keluaran satu gerbang bisa menjadi masukan bagi gerbang berikutnya. Misalnya, kipas dinyalakan ketika ruangan panas atau lembap, selama sakelar utama aktif. Hubungkan keluaran OR dari sensor panas dan lembap ke AND, lalu gunakan sakelar utama sebagai masukan AND yang lain. Kalau sakelar utama 0, AND menghasilkan 0 untuk setiap kondisi sensor.

## Penjumlah dua bit

Ketika menjumlahkan 1 + 1 dalam biner, hasilnya **10₂**. Angka paling kanan adalah bit **jumlah** (*sum*), sedangkan 1 di kiri adalah bit **simpanan** (*carry*).

Rangkaian penjumlah dua bit, atau *half adder*, memakai XOR untuk menghitung bit jumlah dan AND untuk menghitung bit simpanan. Kedua gerbang menerima A dan B yang sama.

| A | B | Jumlah | Simpanan | Hasil biner |
|---|---|:------:|:--------:|:-----------:|
| 0 | 0 | 0 | 0 | 00 |
| 0 | 1 | 1 | 0 | 01 |
| 1 | 0 | 1 | 0 | 01 |
| 1 | 1 | 0 | 1 | 10 |

Untuk menjumlahkan lebih dari satu kolom, setiap kolom setelah kolom pertama perlu menerima simpanan dari kolom di kanannya. Rangkaian yang menjumlahkan A, B, dan bit simpanan masuk disebut *full adder*.

## Logika dalam Python

Operator `and`, `or`, dan `not` dapat menggabungkan nilai Boolean `True` dan `False`. Untuk operasi pada bit bilangan bulat, Python menyediakan `&` (AND), `|` (OR), dan `^` (XOR). Fungsi berikut mengembalikan hasil dengan simpanan di kiri.

```python
def penjumlah_dua_bit(a, b):
    jumlah = a ^ b
    simpanan = a & b
    return f"{simpanan}{jumlah}"

print(penjumlah_dua_bit(0, 1))  # 01
print(penjumlah_dua_bit(1, 1))  # 10
```

**Coba sendiri.** Prediksi hasil untuk A = 1 dan B = 0, lalu periksa di [lab penjumlah biner](../kursus/modul-01/penjumlah.html).
