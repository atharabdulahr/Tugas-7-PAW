import Button from './Button.jsx'

// Daftar tombol kategori dibuat dengan map(); tombol aktif diberi aria-pressed.
function CategoryFilter({ kategori, aktif, onSelect }) {
  return (
    <div className="filter" role="group" aria-label="Filter kategori">
      {kategori.map((k) => (
        <Button
          key={k}
          variant={k === aktif ? 'primary' : 'ghost'}
          aria-pressed={k === aktif}
          onClick={() => onSelect(k)}
        >
          {k}
        </Button>
      ))}
    </div>
  )
}

export default CategoryFilter
