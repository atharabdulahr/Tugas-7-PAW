// Ilustrasi kaus kaki sederhana (SVG). Warna diterima lewat props.
function SockIcon({ warna }) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="Ilustrasi kaus kaki" className="sock-icon">
      <path
        d="M20 6 H40 V30 L56 40 C60 43 60 50 55 52 L48 55 C43 57 38 55 36 51 L20 38 Z"
        fill={warna}
        stroke="#1B1A1F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="20" y="6" width="20" height="8" fill="rgba(255,255,255,0.45)" stroke="#1B1A1F" strokeWidth="2" />
    </svg>
  )
}

export default SockIcon
