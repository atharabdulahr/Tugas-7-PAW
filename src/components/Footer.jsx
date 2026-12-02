function Footer({ profil }) {
  return (
    <footer className="footer" id="tentang">
      <p>
        Tugas Pengembangan Aplikasi Web: Component-Based UI Development with React.
        Dibuat oleh {profil.nama}, NIM {profil.nim}, {profil.prodi}.
      </p>
      <a href={profil.websitePribadi}>Kembali ke website pribadi</a>
    </footer>
  )
}

export default Footer
