import ProductCard from './ProductCard.jsx'
import Button from './Button.jsx'

// Conditional rendering: jika tidak ada hasil, tampilkan pesan kosong;
// jika ada, render daftar dengan map() dan key unik (id produk).
function ProductList({ produk, onToggleFavorit, onHapus, onReset }) {
  if (produk.length === 0) {
    return (
      <div className="empty">
        <p>Tidak ada produk yang cocok dengan pencarian atau filter ini.</p>
        <Button variant="ghost" onClick={onReset}>Reset pencarian dan filter</Button>
      </div>
    )
  }

  return (
    <div className="grid">
      {produk.map((p) => (
        <ProductCard key={p.id} produk={p} onToggleFavorit={onToggleFavorit} onHapus={onHapus} />
      ))}
    </div>
  )
}

export default ProductList
