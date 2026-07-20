import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Collection', href: '#collection' },
    { name: 'About', href: '#why-us' },
    { name: 'Lifestyle', href: '#lifestyle' },
    { name: 'Reviews', href: '#reviews' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 2rem',
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(10, 10, 10, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'background 0.4s, backdrop-filter 0.4s, border-bottom 0.4s',
      }}
    >
      <motion.a
        href="#"
        style={{
          fontSize: '1.6rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
          color: '#fff',
          textDecoration: 'none',
        }}
        whileHover={{ scale: 1.02 }}
      >
        AU<span style={{ color: '#05BFDB' }}>REA</span>
      </motion.a>

      {/* Desktop Nav */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2.5rem',
      }}
      className="nav-desktop"
      >
        {navLinks.map((link) => (
          <motion.a
            key={link.name}
            href={link.href}
            style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.85rem',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              position: 'relative',
            }}
            whileHover={{ color: '#fff' }}
          >
            {link.name}
          </motion.a>
        ))}
        <motion.button
          style={{
            background: 'linear-gradient(135deg, #088395, #05BFDB)',
            color: '#fff',
            padding: '0.6rem 1.5rem',
            borderRadius: '50px',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(5, 191, 219, 0.4)' }}
          whileTap={{ scale: 0.95 }}
        >
          Shop Now
        </motion.button>
      </div>

      {/* Mobile hamburger */}
      <button
        className="nav-mobile-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '0.5rem',
        }}
      >
        <div style={{
          width: '24px',
          height: '2px',
          background: '#fff',
          transition: 'all 0.3s',
          transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
        }} />
        <div style={{
          width: '24px',
          height: '2px',
          background: '#fff',
          margin: '6px 0',
          transition: 'all 0.3s',
          opacity: menuOpen ? 0 : 1,
        }} />
        <div style={{
          width: '24px',
          height: '2px',
          background: '#fff',
          transition: 'all 0.3s',
          transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
        }} />
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="nav-mobile-menu"
            style={{
              position: 'absolute',
              top: '80px',
              left: 0,
              right: 0,
              background: 'rgba(10, 10, 10, 0.95)',
              backdropFilter: 'blur(20px)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: '1rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                {link.name}
              </a>
            ))}
            <button
              style={{
                background: 'linear-gradient(135deg, #088395, #05BFDB)',
                color: '#fff',
                padding: '0.8rem 1.5rem',
                borderRadius: '50px',
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                width: '100%',
              }}
            >
              Shop Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  )
}
