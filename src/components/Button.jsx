// Komponen reusable: dipakai di Navbar, ProductCard, ProductForm, dan daftar kosong.
// variant mengatur tampilan, sisanya (onClick, type, dll.) diteruskan ke <button>.
function Button({ children, variant = 'primary', ...rest }) {
  return (
    <button className={`btn btn-${variant}`} {...rest}>
      {children}
    </button>
  )
}

export default Button
