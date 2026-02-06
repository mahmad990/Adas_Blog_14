import { Link } from 'react-router-dom'
import { IoCamera, IoSearch, IoMenu, IoClose } from 'react-icons/io5'
import { useState } from 'react'
import '../styles/Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          <IoCamera size={32} />
          <span>عدسة</span>
        </Link>

        <div className="search-box">
          <IoSearch size={20} />
          <input type="text" placeholder="ابحث في المدونة..." />
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
