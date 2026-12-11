/**
 * HappyMart Navbar
 * Responsive navigation with:
 * - Logo
 * - Search bar
 * - Cart count badge
 * - Auth links (Login / My Account)
 * - Hamburger menu on mobile
 */

import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const { user, isAuthenticated, isSeller, isAdmin, logout } = useAuth()
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery.trim())}`)
      setMenuOpen(false)
    }
  }

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  const closeMenu = () => setMenuOpen(false)

  /* Determine dashboard link by role */
  const dashboardLink = isAdmin ? '/admin' : isSeller ? '/seller/dashboard' : '/customer/dashboard'

  return (
    <header className="hm-navbar">
      <div className="hm-navbar__inner hm-container">

        {/* Logo */}
        <Link className="hm-navbar__logo" to="/" onClick={closeMenu}>
          <span className="hm-navbar__logo-icon">🛒</span>
          <span className="hm-navbar__logo-text">
            Happy<span>Mart</span>
          </span>
        </Link>

        {/* Search bar – desktop */}
        <form className="hm-navbar__search" onSubmit={handleSearch} role="search">
          <input
            type="search"
            placeholder="Search products, shops…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search HappyMart"
          />
          <button type="submit" aria-label="Submit search">
            🔍
          </button>
        </form>

        {/* Right side – desktop */}
        <nav className="hm-navbar__actions" aria-label="Account navigation">
          <NavLink className="hm-navbar__link" to="/marketplace" onClick={closeMenu}>
            Shop
          </NavLink>

          {!isAuthenticated ? (
            <>
              <Link className="hm-btn hm-btn-ghost hm-btn-sm" to="/login" onClick={closeMenu}>
                Login
              </Link>
              <Link className="hm-btn hm-btn-primary hm-btn-sm" to="/register" onClick={closeMenu}>
                Register
              </Link>
            </>
          ) : (
            <>
              <Link className="hm-navbar__link" to={dashboardLink} onClick={closeMenu}>
                {user.name.split(' ')[0]}
              </Link>
              <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}

          {/* Cart icon */}
          <Link className="hm-navbar__cart" to="/customer/cart" aria-label={`Cart, ${count} items`} onClick={closeMenu}>
            🛍️
            {count > 0 && <span className="hm-navbar__cart-badge">{count > 99 ? '99+' : count}</span>}
          </Link>
        </nav>

        {/* Hamburger – mobile */}
        <button
          className="hm-navbar__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className={`hm-navbar__burger-icon ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="hm-navbar__mobile">
          {/* Mobile search */}
          <form className="hm-navbar__mobile-search" onSubmit={handleSearch} role="search">
            <input
              type="search"
              placeholder="Search products, shops…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search HappyMart"
            />
            <button type="submit">Search</button>
          </form>

          <NavLink className="hm-navbar__mobile-link" to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink className="hm-navbar__mobile-link" to="/marketplace" onClick={closeMenu}>Marketplace</NavLink>
          <NavLink className="hm-navbar__mobile-link" to="/customer/cart" onClick={closeMenu}>
            Cart {count > 0 && `(${count})`}
          </NavLink>
          <NavLink className="hm-navbar__mobile-link" to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink className="hm-navbar__mobile-link" to="/contact" onClick={closeMenu}>Contact</NavLink>

          <hr className="hm-navbar__mobile-divider" />

          {!isAuthenticated ? (
            <>
              <Link className="hm-btn hm-btn-ghost hm-btn-sm" to="/login" onClick={closeMenu} style={{width:'100%', justifyContent:'center', marginBottom:8}}>Login</Link>
              <Link className="hm-btn hm-btn-primary hm-btn-sm" to="/register" onClick={closeMenu} style={{width:'100%', justifyContent:'center'}}>Register</Link>
            </>
          ) : (
            <>
              <Link className="hm-navbar__mobile-link" to={dashboardLink} onClick={closeMenu}>My Dashboard</Link>
              <button className="hm-navbar__mobile-link hm-navbar__mobile-logout" onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      )}
    </header>
  )
}
