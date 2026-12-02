import { useState } from 'react'
import Button from './Button.jsx'
import { KATEGORI_PILIHAN } from '../data/products.js'

const FORM_AWAL = { nama: '', kategori: KATEGORI_PILIHAN[0], harga: '', deskripsi: '' }

// Form terkontrol: semua isian disimpan dalam satu objek state.
// Validasi sederhana; pesan error muncul lewat conditional rendering.
function ProductForm({ onTambah }) {
  const [form, setForm] = useState(FORM_AWAL)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const harga = Number(form.harga)
    if (form.nama.trim() === '') return setError('Nama produk wajib diisi.')
    if (!harga || harga <= 0) return setError('Harga harus berupa angka lebih dari 0.')

    onTambah({
      nama: form.nama.trim(),
      kategori: form.kategori,
      harga,
      deskripsi: form.deskripsi.trim() || 'Belum ada deskripsi.',
    })
    setForm(FORM_AWAL)
    setError('')
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Nama produk
        <input name="nama" value={form.nama} onChange={handleChange} placeholder="Contoh: Crew Biru Navy" />
      </label>
      <label>
        Kategori
        <select name="kategori" value={form.kategori} onChange={handleChange}>
          {KATEGORI_PILIHAN.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </label>
      <label>
        Harga (Rp)
        <input name="harga" type="number" min="0" value={form.harga} onChange={handleChange} placeholder="25000" />
      </label>
      <label>
        Deskripsi
        <textarea name="deskripsi" rows="3" value={form.deskripsi} onChange={handleChange} />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <Button type="submit">Simpan produk</Button>
    </form>
  )
}

export default ProductForm
