import { useState, useEffect } from 'react'
import { FaUtensils, FaBars, FaTimes, FaSignInAlt, FaSignOutAlt, FaUser, FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Explore Food', href: '#explore-food' },
  { label: 'Reviews', href: '#testimonial' },
  { label: 'FAQ', href: '#faq' },
  { label: 'My Orders', href: '#my-orders' },
]

export default function Navbar({ user, onLogout, onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount, setIsDrawerOpen } = useCart()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 py-4 px-4 transition-all duration-300 ${scrolled ? 'navbar-scrolled' : ''}`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="w-9 h-9 bg-brand rounded-full flex items-center justify-center">
            <FaUtensils className="text-white text-sm" />
          </span>
          <span className="font-display font-bold text-xl text-dark">Foodies</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium text-dark/80">
          {user ? (
            <>
              <ul className="flex items-center gap-5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-brand transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="h-5 w-px bg-dark/10" />

              {/* Cart Button */}
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="relative text-dark/70 hover:text-brand transition-colors cursor-pointer p-1"
                aria-label="Open cart"
              >
                <FaShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-brand text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 min-w-[18px] min-h-[18px] flex items-center justify-center px-0.5">
                    {cartCount}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-3 ">
                <span className="text-dark/80 text-brand bg-brand/20 px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5">
                  <FaUser size={10} /> Hi, {user.name.split(' ')[0]}
                </span>
                <button onClick={onLogout} className="btn-outline bg-brand/30 text-dark/90 text-xs px-3.5 py-1.5 flex items-center gap-1.5 cursor-pointer">
                  <FaSignOutAlt size={12} /> Logout
                </button>
              </div>
            </>
          ) : (
            <button onClick={onOpenAuth} className="btn-brand text-sm px-5 py-2.5 flex items-center gap-2 cursor-pointer">
              <FaSignInAlt /> Login / Signup
            </button>
          )}
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          {user && (
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative text-dark/70 hover:text-brand cursor-pointer p-1 "
              aria-label="Open cart"
            >
              <FaShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand text-white text-[10px] font-bold rounded-full min-w-[18px] min-h-[18px] flex items-center justify-center px-0.5">
                  {cartCount}
                </span>
              )}
            </button>
          )}
          <button
            id="menu-toggle"
            className="text-dark text-xl focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden bg-cream/95 backdrop-blur rounded-2xl mt-2 mx-4 overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-screen border border-brand/5 shadow-lg' : 'max-h-0'
        }`}
      >
        <div className="p-4 flex flex-col gap-3">
          {user ? (
            <>
              <ul className="flex flex-col gap-1 text-sm font-medium">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="block py-2 px-3 rounded-lg hover:bg-brand/10 hover:text-brand transition-colors" onClick={closeMenu}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="h-px bg-dark/5 my-1" />
              <span className="text-brand bg-brand/10 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5">
                <FaUser size={10} /> Hi, {user.name}
              </span>
              <button onClick={() => { onLogout(); closeMenu() }} className="btn-outline text-dark/80 w-full justify-center py-2 text-sm cursor-pointer">
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <button onClick={() => { onOpenAuth(); closeMenu() }} className="btn-brand w-full justify-center py-3 text-sm cursor-pointer">
              <FaSignInAlt /> Login / Signup
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
