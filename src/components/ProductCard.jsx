git commit -m "feat: tampilkan katalog dengan pencarian, filter, dan favorit"import { useState } from 'react'
import Button from './Button.jsx'
import SockIcon from './SockIcon.jsx'

const formatRupiah = (n) => 'Rp' + n.toLocaleString('id-ID')

// State "tampilkanDetail" bersifat lokal karena hanya memengaruhi kartu ini.
// Data produk dan aksi hapus/favorit datang dari parent lewat props.
function ProductCard({ produk, onToggleFavorit, onHapus }) {
  const [tampilkanDetail, setTampilkanDetail] = useState(false)

  return (
    <article className="card">
      <div className="card-visual" style={{ background: produk.warna + '22' }}>
        <SockIcon warna={produk.warna} />
        {produk.favorit && <span className="badge">Favorit</span>}
      </div>
      <div className="card-body">
        <p className="card-kode">{produk.kode} - {produk.kategori}</p>
        <h3>{produk.nama}</h3>
        <p className="card-harga">{formatRupiah(produk.harga)}</p>

        {tampilkanDetail && <p className="card-detail">{produk.deskripsi}</p>}

        <div className="card-actions">
          <Button variant="ghost" onClick={() => setTampilkanDetail(!tampilkanDetail)}>
            {tampilkanDetail ? 'Sembunyikan detail' : 'Lihat detail'}
          </Button>
          <Button variant={produk.favorit ? 'primary' : 'ghost'} onClick={() => onToggleFavorit(produk.id)}>
            {produk.favorit ? 'Hapus favorit' : 'Tandai favorit'}
          </Button>
          <Button variant="danger" onClick={() => onHapus(produk.id)}>
            Hapus produk
          </Button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
