// Navigasi berisi tautan anchor ke tiap bagian halaman.
// Jumlah favorit diterima dari App lewat props.
function Navbar({ jumlahFavorit }) {
  return (
    <header className="navbar">
      <a href="#atas" className="navbar-brand">KUMO</a>
      <nav aria-label="Navigasi utama">
        <ul className="navbar-links">
          <li><a href="#katalog">Katalog</a></li>
          <li><a href="#tambah">Tambah produk</a></li>
          <li><a href="#tentang">Tentang</a></li>
        </ul>
      </nav>
      <span className="navbar-fav" aria-live="polite">Favorit: {jumlahFavorit}</span>
    </header>
  )
}

export default Navbar
