# Simulator dan diagram gerbang logika

Dokumen ini menjelaskan cara kerja simulator di `kursus/src/assets/lab.js`, cara menambahkan diagram ke halaman Markdown, dan cara menerbitkan perubahan. Pembacanya adalah pengelola materi, bukan pelajar.

## Cara perubahan sampai ke situs

Menyimpan perubahan ke GitHub **tidak** memperbarui situs. Repo ini tidak punya CI. Situs hanya berubah setelah image Docker dibangun ulang dan container diganti.

| Langkah | Hasil |
|---|---|
| `git push origin main` | Kode tersimpan di GitHub. Situs belum berubah. |
| `docker build` + ganti container (lihat `README.md`) | Situs publik di InstaBox ikut berubah. |
| `bash situs.sh` | Pratinjau lokal di `localhost:8000`. Perlu `mdbook`. |

Salinan pratinjau di altare (`~/.local/share/web-belajar-preview/www/materi-dasar-it`) adalah hasil build lama. Salinan itu tidak ikut berubah saat `git pull` dan harus dibangun ulang dengan `rakit.sh`.

Folder `buku/src/assets/lab.js` dan `lab.css` adalah symlink ke `kursus/src/assets/`. Satu perubahan berlaku di buku dan kursus sekaligus.

## Cara kerja `lab.js`

Setiap elemen `<div class="lab" data-lab="NAMA">` diisi oleh fungsi bernama sama di objek `labs` pada akhir `lab.js`.

| `data-lab` | Dipakai di | Isi |
|---|---|---|
| `gate` | Sesi 1, bab gerbang | Dropdown gerbang, dua tombol bit, simbol, kalimat penjelas, tabel kebenaran |
| `symbols` | Teori | Kartu simbol ketujuh gerbang |
| `symbol` + `data-gate="AND"` | Bab gerbang di buku | Satu kartu simbol dengan tabel mini |
| `circuit` | Sesi 2, bab merangkai gerbang | Dua gerbang tersambung: `(A gerbang B) gerbang Jadwal` |
| `adder` | Sesi 3 | Pilih gerbang jumlah dan simpanan, dengan tombol pemeriksa |
| `halfAdder` | Bab penjumlah setengah | XOR dan AND dengan percabangan A dan B |
| `fullAdder` | Bab penjumlah empat bit | Diagram statis lima gerbang |
| `fourBitAdder` | Bab empat bit, Sesi 3 lanjutan | Tabel per kolom dan diagram blok empat penjumlah penuh |
| `switches`, `preview`, `quiz` | Bab sakelar, beranda, kuis | Tidak berubah |

Contoh pemakaian di Markdown. Beri baris kosong sebelum dan sesudah `div`:

```html
<div class="lab" data-lab="symbol" data-gate="NAND"></div>
<noscript><p>Aktifkan JavaScript untuk melihat simbol.</p></noscript>
```

## Fungsi penggambar diagram

Semua diagram berupa SVG inline yang dibuat oleh JavaScript. Tidak ada file gambar.

- `gateSvg(nama, a, b, y, labels)` menggambar satu gerbang. Bit `a`, `b`, `y` boleh dikosongkan. Kalau kosong, kabel berwarna netral.
- `gateBody(nama, x, y)` menggambar badan gerbang dan mengembalikan titik akhir kabel masukan (`stop`) serta titik awal kabel keluaran (`outStart`). Fungsi ini dipakai untuk merangkai diagram yang lebih besar.
- `chainSvg`, `halfAdderSvg`, `fullAdderSvg`, `adderBlocksSvg` menyusun beberapa gerbang dengan kabel penghubung.
- `explain(nama, a, b)` menghasilkan kalimat alasan di bawah hasil simulator.

Bentuk gerbang didefinisikan di tabel `shapes` dan `outlines`. NAND, NOR, dan XNOR memakai bentuk dasar yang sama dengan pasangannya, ditambah gelembung pembalik. XOR dan XNOR menambah garis ganda di sisi masukan.

### Konvensi gambar

- Masukan gerbang ada di `y = 20` dan `y = 40`, keluaran di `y = 30` (koordinat lokal gerbang).
- Kabel menyala hijau (`data-on="true"`) saat bitnya 1. Gaya ada di `lab.css` bagian `.gate-svg`.
- Titik di percabangan kabel digambar dengan `dot(...)`. Kabel yang hanya bersilangan tidak diberi titik.
- Setiap SVG punya atribut `width` sendiri supaya ukuran teks seragam. `max-width: 100%` membuatnya mengecil di layar sempit.
- Label panjang di sisi kiri (misalnya "Simpanan masuk") butuh `viewBox` yang dimulai dari nilai negatif, supaya tidak terpotong.

## Tabel kebenaran di simulator

- Baris yang cocok dengan masukan sekarang diberi garis tepi (`tr.active`) dan atribut `aria-current`.
- Sel Y yang bernilai 1 berwarna hijau (`td.y[data-on="true"]`). Warna ini hanya menandai hasil, bukan baris terpilih.
- Kolom "Pilihan / Aktif" sudah dihapus karena sering terbaca sebagai "gerbangnya aktif".

## Cara menguji tanpa mdBook

Server atau altare tidak selalu punya `mdbook`. `lab.js` tidak bergantung pada mdBook, jadi bisa diuji langsung di Chrome:

1. Buat `test.html` yang memuat `lab.css` dan `lab.js`, lalu isi dengan `<div class="lab" data-lab="...">`.
2. Definisikan variabel tema yang dipakai CSS: `--fg`, `--bg`, `--quote-bg`, `--table-border-color`, `--links`.
3. Ambil tangkapan layar:

```sh
node --check kursus/src/assets/lab.js
google-chrome --headless=new --no-sandbox --screenshot=shot.png file://$PWD/test.html
```

Pengujian ini tidak menggantikan melihat hasil build asli, terutama di tema terang mdBook.

## Yang belum dikerjakan

- Warna kabel hijau belum diperiksa di tema terang (Light, Rust).
- Diagram penjumlah penuh masih statis. Kabelnya belum menyala sesuai input.
- Sakelar (`switches`) dan beranda (`preview`) belum memakai simbol gerbang.
