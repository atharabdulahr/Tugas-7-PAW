import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import Button from './components/Button.jsx'
import ProductList from './components/ProductList.jsx'
import ProductForm from './components/ProductForm.jsx'
import Footer from './components/Footer.jsx'
import { PRODUK_AWAL } from './data/products.js'
import { PROFIL } from './data/profile.js'

// App adalah "pemilik" semua state. Komponen anak hanya menerima data dan
// fungsi lewat props (lifting state up), sehingga alur data mudah dilacak.
function App() {
  const [produk, setProduk] = useState(PRODUK_AWAL)
  const [query, setQuery] = useState('')
  const [kategoriDipilih, setKategoriDipilih] = useState('Semua')
  const [hanyaFavorit, setHanyaFavorit] = useState(false)

  const daftarKategori = ['Semua', ...new Set(produk.map((p) => p.kategori))]
  // Jika kategori yang dipilih sudah tidak punya produk (setelah dihapus), kembali ke "Semua".
  const kategoriAktif = daftarKategori.includes(kategoriDipilih) ? kategoriDipilih : 'Semua'

  const produkTampil = produk.filter((p) => {
    const cocokQuery = (p.nama + ' ' + p.kode).toLowerCase().includes(query.toLowerCase().trim())
    const cocokKategori = kategoriAktif === 'Semua' || p.kategori === kategoriAktif
    const cocokFavorit = !hanyaFavorit || p.favorit
    return cocokQuery && cocokKategori && cocokFavorit
  })

  const tambahProduk = (data) => {
    const nomorTerbesar = produk.reduce((maks, p) => Math.max(maks, p.id), 0)
    const id = nomorTerbesar + 1
    const baru = {
      ...data,
      id,
      kode: 'OS-' + String(id).padStart(2, '0'),
      warna: '#DA020E',
      favorit: false,
    }
    setProduk([...produk, baru])
  }

  const hapusProduk = (id) => {
    if (window.confirm('Hapus produk ini dari katalog?')) {
      setProduk(produk.filter((p) => p.id !== id))
    }
  }

  const toggleFavorit = (id) => {
    setProduk(produk.map((p) => (p.id === id ? { ...p, favorit: !p.favorit } : p)))
  }

  const resetFilter = () => {
    setQuery('')
    setKategoriDipilih('Semua')
    setHanyaFavorit(false)
  }

  const jumlahFavorit = produk.filter((p) => p.favorit).length

  return (
    <>
      <Navbar jumlahFavorit={jumlahFavorit} />
      <main>
        <Hero profil={PROFIL} jumlahProduk={produk.length} />

        <section className="section" id="katalog">
          <h2>Katalog produk</h2>
          <div className="toolbar">
            <SearchBar value={query} onChange={setQuery} />
            <Button
              variant={hanyaFavorit ? 'primary' : 'ghost'}
              aria-pressed={hanyaFavorit}
              onClick={() => setHanyaFavorit(!hanyaFavorit)}
            >
              Hanya favorit
            </Button>
          </div>
          <CategoryFilter kategori={daftarKategori} aktif={kategoriAktif} onSelect={setKategoriDipilih} />
          <p className="result-count" aria-live="polite">
            Menampilkan {produkTampil.length} dari {produk.length} produk
          </p>
          <ProductList
            produk={produkTampil}
            onToggleFavorit={toggleFavorit}
            onHapus={hapusProduk}
            onReset={resetFilter}
          />
        </section>

        <section className="section section-form" id="tambah">
          <h2>Tambah produk</h2>
          <ProductForm onTambah={tambahProduk} />
        </section>
      </main>
      <Footer profil={PROFIL} />
    </>
  )
}

export default App
