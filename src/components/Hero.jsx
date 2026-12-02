// Bagian pembuka: nama brand, ringkasan, dan identitas mahasiswa (nama dan NIM).
function Hero({ profil, jumlahProduk }) {
  return (
    <section className="hero" id="atas">
      <div className="hero-cloud" aria-hidden="true" />
      <h1 className="hero-title">KUMO</h1>
      <p className="hero-sub">
        Katalog kaus kaki dengan {jumlahProduk} produk. Cari, saring, dan simpan favoritmu.
      </p>
      <dl className="hero-id">
        <div><dt>Nama</dt><dd>{profil.nama}</dd></div>
        <div><dt>NIM</dt><dd>{profil.nim}</dd></div>
      </dl>
    </section>
  )
}

export default Hero
