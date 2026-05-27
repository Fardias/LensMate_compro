import { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { href: '#about', label: 'Tentang' },
  { href: '#services', label: 'Layanan' },
  { href: '#why-us', label: 'Mengapa Kami' },
  { href: '#testimonials', label: 'Testimoni' },
  { href: '#contact', label: 'Kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 flex items-center justify-between relative">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group relative z-10">
          <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4" fill="#0a0a0a" />
              <path d="M9 3h6l1.5 3H20a1 1 0 011 1v13a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1h3.5L9 3z" stroke="#0a0a0a" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
              <circle cx="12" cy="12" r="3.5" stroke="#0a0a0a" strokeWidth="1.5" fill="none"/>
            </svg>
          </div>
          <span
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="text-xl font-bold text-white tracking-wide"
          >
            LensMate
          </span>
        </a>

        {/* Desktop Links – centered absolute */}
        <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-[#b0b0aa] hover:text-white transition-colors duration-300 tracking-wide uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-white text-[#0a0a0a] text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-[#f5f5f0] transition-all duration-300 tracking-wide relative z-10"
        >
          Cari Fotografer
        </a>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-btn"
          aria-label="Toggle menu"
          className="md:hidden text-white hover:text-[#b0b0aa] transition-colors duration-200"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <FiX className="w-6 h-6 transition-transform duration-300 rotate-90" />
          ) : (
            <FiMenu className="w-6 h-6 transition-transform duration-300" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-4 px-6 py-6 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-[#b0b0aa] hover:text-white transition-colors uppercase tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
