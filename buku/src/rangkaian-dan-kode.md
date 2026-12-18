# Rangkaian dan kode Python

Logika yang sama juga dipakai ketika program mengambil keputusan. Misalnya, kipas menyala jika ruangan panas **atau** lembap, selama sakelar utama aktif.

```python
panas = False
lembap = True
sakelar_aktif = True

kipas_menyala = (panas or lembap) and sakelar_aktif
print(kipas_menyala)
```

<details>
<summary>Cek hasil</summary>
<p><code>True</code>. Karena ruangan lembap, hasil <code>panas or lembap</code> adalah <code>True</code>. Sakelar utama juga aktif, jadi syarat <code>and</code> terpenuhi.</p>
</details>

## Operasi pada bit

Untuk dua nilai Boolean, Python menyediakan `and`, `or`, dan `not`. Untuk menghitung langsung pada bit bilangan bulat, gunakan `&` (AND), `|` (OR), dan `^` (XOR).

Cocokkan fungsi berikut dengan dua cabang di [lab penjumlah setengah](penjumlah-setengah.md). Masukannya masing-masing satu bit.

```python
def penjumlah_dua_bit(a, b):
    jumlah = a ^ b
    simpanan = a & b
    return f"{simpanan}{jumlah}"

for a, b in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(a, "+", b, "=", penjumlah_dua_bit(a, b))
```

<details>
<summary>Tampilkan keluaran</summary>

```text
0 + 0 = 00
0 + 1 = 01
1 + 0 = 01
1 + 1 = 10
```

</details>

**Cek pemahaman.** Kenapa fungsi menulis simpanan sebelum jumlah? Lihat di mana posisi nilai 2 dan nilai 1 pada [tabel penjumlah empat bit](penjumlah-empat-bit.md#simpanan-antarkolom).

[Lanjut ke kuis kelas](../kursus/modul-01/kuis.html) · [Kembali ke daftar isi](index.md)
