import { motion } from 'framer-motion'

export default function Footer() {
  const footerLinks = {
    'Collection': ['All Watches', 'New Arrivals', 'Limited Editions', 'Summer Line'],
    'Company': ['About AUREA', 'Our Story', 'Craftsmanship', 'Sustainability'],
    'Support': ['Contact Us', 'Shipping', 'Returns', 'Warranty'],
    'Connect': ['Instagram', 'Twitter', 'Pinterest', 'YouTube'],
  }

  return (
    <footer style={{
      padding: '5rem 0 2rem',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      position: 'relative',
    }}>
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <motion.a
              href="#"
              style={{
                fontSize: '1.6rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                color: '#fff',
                textDecoration: 'none',
                display: 'inline-block',
                marginBottom: '1rem',
              }}
              whileHover={{ scale: 1.02 }}
            >
              AU<span style={{ color: '#05BFDB' }}>REA</span>
            </motion.a>
            <p style={{
              color: 'rgba(255,255,255,0.35)',
              fontSize: '0.85rem',
              lineHeight: 1.7,
              maxWidth: '280px',
              fontWeight: 300,
            }}>
              Luxury timepieces crafted for extraordinary summer moments. 
              Where precision meets passion.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              {['𝕏', 'in', 'f', '▶'].map((icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, borderColor: 'rgba(5, 191, 219, 0.4)' }}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  {icon}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
                marginBottom: '1.2rem',
              }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" style={{
                      color: 'rgba(255,255,255,0.3)',
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                      fontWeight: 300,
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'rgba(255,255,255,0.8)'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.3)'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{
            color: 'rgba(255,255,255,0.2)',
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
          }}>
            © 2026 AUREA. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" style={{
                color: 'rgba(255,255,255,0.2)',
                fontSize: '0.75rem',
                textDecoration: 'none',
                letterSpacing: '0.05em',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.target.style.color = 'rgba(255,255,255,0.6)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.2)'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }
        @media (max-width: 968px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </footer>
  )
}
