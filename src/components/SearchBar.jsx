// Input terkontrol (controlled component): nilai dimiliki App, SearchBar hanya
// menampilkan nilai itu dan melapor ke App setiap kali pengguna mengetik.
function SearchBar({ value, onChange }) {
  return (
    <label className="search">
      <span className="sr-only">Cari produk</span>
      <input
        type="search"
        placeholder="Cari nama atau kode produk"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

export default SearchBar
