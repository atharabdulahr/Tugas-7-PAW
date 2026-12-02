# Katalog KUMO (React + Vite)

Tugas individu Pengembangan Aplikasi Web: Component-Based UI Development with React.

## Menjalankan
```
npm install
npm run dev      # development
npm run build    # hasil build ada di folder dist
```

## Yang perlu kamu ganti
- `src/data/profile.js`: nama, NIM, dan link website pribadi.
- `src/data/products.js`: nama, harga, dan deskripsi produk KUMO.

## Struktur komponen
| Komponen | Fungsi |
|---|---|
| `App` | Pemilik semua state (produk, pencarian, kategori, filter favorit) |
| `Navbar` | Navigasi anchor dan jumlah favorit |
| `Hero` | Judul, nama, dan NIM |
| `SearchBar` | Input pencarian (controlled) |
| `CategoryFilter` | Tombol filter kategori (map + key) |
| `ProductList` | Daftar kartu atau pesan kosong (conditional rendering) |
| `ProductCard` | Satu produk, detail bisa ditampilkan atau disembunyikan |
| `ProductForm` | Form tambah produk dengan validasi |
| `Button` | Tombol reusable dengan variant |
| `SockIcon` | Ilustrasi SVG, warna lewat props |
| `Footer` | Identitas dan link ke website pribadi |

## Fitur interaktif
Cari produk, filter kategori, filter favorit, tandai favorit, tambah produk, hapus produk, tampilkan atau sembunyikan detail.

## Saran 5 commit
1. `chore: inisialisasi proyek React + Vite`
2. `feat: tambah data produk dan komponen dasar (Button, Navbar, Hero, Footer)`
3. `feat: tampilkan daftar produk dengan ProductList dan ProductCard`
4. `feat: tambah pencarian, filter kategori, dan favorit`
5. `feat: tambah form produk dan hapus produk`
6. `style: rapikan tampilan responsif`
