import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function SummerLifestyle() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50])
  const y3 = useTransform(scrollYProgress, [0, 1], [30, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  return (
    <section id="lifestyle" ref={sectionRef} style={{
      position: 'relative',
      padding: '0',
      overflow: 'hidden',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Cinematic background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          linear-gradient(180deg, 
            #0A0A0A 0%, 
            #062C43 20%, 
            #0A4D68 35%, 
            #088395 50%, 
            #05BFDB 60%, 
            #F5E6CA 80%, 
            #D4A574 90%, 
            #FF6B35 100%
          )
        `,
      }} />

      {/* Ocean waves effect */}
      <motion.div style={{ y: y1, position: 'absolute', bottom: '15%', left: 0, right: 0, pointerEvents: 'none' }}>
        <svg viewBox="0 0 1440 120" style={{ width: '100%', opacity: 0.15 }}>
          <path d="M0,60 C360,20 720,100 1440,60 L1440,120 L0,120 Z" fill="#05BFDB" />
        </svg>
      </motion.div>
      <motion.div style={{ y: y2, position: 'absolute', bottom: '10%', left: 0, right: 0, pointerEvents: 'none' }}>
        <svg viewBox="0 0 1440 120" style={{ width: '100%', opacity: 0.1 }}>
          <path d="M0,80 C480,30 960,90 1440,40 L1440,120 L0,120 Z" fill="#088395" />
        </svg>
      </motion.div>

      {/* Palm shadow silhouettes */}
      <motion.div style={{ y: y2, position: 'absolute', top: '5%', right: '5%', pointerEvents: 'none', opacity: 0.08 }}>
        <svg width="300" height="400" viewBox="0 0 300 400">
          <path d="M150,400 L150,200 C150,200 50,150 20,100 C20,100 80,120 150,180 C150,180 80,80 90,40 C90,40 120,100 150,160 C150,160 200,60 250,30 C250,30 200,100 150,170 C150,170 280,120 300,80 C300,80 220,140 150,180 L150,400 Z" fill="#000" />
        </svg>
      </motion.div>

      <motion.div style={{ y: y3, position: 'absolute', top: '10%', left: '3%', pointerEvents: 'none', opacity: 0.05 }}>
        <svg width="200" height="300" viewBox="0 0 300 400">
          <path d="M150,400 L150,220 C150,220 60,170 30,120 C30,120 90,140 150,200 C150,200 90,100 100,60 C100,60 125,120 150,180 C150,180 210,80 260,50 C260,50 210,120 150,190 C150,190 280,140 300,100 C300,100 230,160 150,200 L150,400 Z" fill="#000" />
        </svg>
      </motion.div>

      {/* Sun */}
      <motion.div
        style={{ y: y3 }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div style={{
          position: 'absolute',
          top: '8%',
          right: '15%',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FF6B35 0%, #FF8C5A 30%, rgba(255, 140, 90, 0.3) 60%, transparent 100%)',
          boxShadow: '0 0 80px rgba(255, 107, 53, 0.4), 0 0 160px rgba(255, 107, 53, 0.2)',
          pointerEvents: 'none',
        }} />
      </motion.div>

      {/* Sun rays */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: 'calc(8% + 60px)',
          right: 'calc(15% + 60px)',
          width: '0',
          height: '0',
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '2px',
              height: '60px',
              background: 'linear-gradient(to bottom, rgba(255, 107, 53, 0.3), transparent)',
              transform: `rotate(${i * 30}deg) translateY(-100px)`,
              transformOrigin: 'center top',
            }}
          />
        ))}
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity, scale }} className="container">
        <div className="lifestyle-grid">
          {/* Left content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-block',
                padding: '0.4rem 1.2rem',
                borderRadius: '50px',
                border: '1px solid rgba(255, 107, 53, 0.3)',
                background: 'rgba(255, 107, 53, 0.1)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#FF8C5A',
                marginBottom: '1.5rem',
              }}
            >
              Summer Lifestyle
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
                fontWeight: 400,
                lineHeight: 1.2,
                marginBottom: '1.5rem',
              }}
            >
              Born where the{' '}
              <span style={{ fontStyle: 'italic', color: '#FF8C5A' }}>ocean</span>{' '}
              meets the{' '}
              <span style={{ fontStyle: 'italic', color: '#D4A574' }}>horizon</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.8,
                fontSize: '1rem',
                fontWeight: 300,
                maxWidth: '460px',
                marginBottom: '2rem',
              }}
            >
              From sunlit boardwalks to moonlit yacht decks, AUREA watches are 
              designed to thrive in the moments that take your breath away. 
              Water-resistant. Salt-proof. Unforgettably beautiful.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: 'flex', gap: '2.5rem' }}
            >
              {[
                { num: '200m', label: 'Water Resist' },
                { num: '48h', label: 'Power Reserve' },
                { num: '45mm', label: 'Case Size' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div style={{
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    color: '#05BFDB',
                    marginBottom: '0.2rem',
                  }}>
                    {stat.num}
                  </div>
                  <div style={{
                    fontSize: '0.7rem',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Watch showcase card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              padding: '3rem',
              borderRadius: '32px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(30px)',
              textAlign: 'center',
            }}
          >
            {/* Watch silhouette using CSS */}
            <div style={{
              width: '220px',
              height: '220px',
              margin: '0 auto 2rem',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 40%, rgba(5, 191, 219, 0.3) 0%, rgba(10, 77, 104, 0.5) 50%, rgba(6, 44, 67, 0.8) 100%)',
              border: '3px solid rgba(212, 165, 116, 0.4)',
              boxShadow: '0 0 60px rgba(5, 191, 219, 0.2), inset 0 0 40px rgba(5, 191, 219, 0.1)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {/* Watch hands */}
              <div style={{
                position: 'absolute',
                width: '2px',
                height: '50px',
                background: 'linear-gradient(to top, rgba(255,255,255,0.8), rgba(255,255,255,0.2))',
                transformOrigin: 'bottom center',
                transform: 'rotate(-30deg)',
                bottom: '50%',
                left: 'calc(50% - 1px)',
              }} />
              <div style={{
                position: 'absolute',
                width: '1.5px',
                height: '65px',
                background: 'linear-gradient(to top, rgba(255,255,255,0.8), rgba(255,255,255,0.2))',
                transformOrigin: 'bottom center',
                transform: 'rotate(60deg)',
                bottom: '50%',
                left: 'calc(50% - 0.75px)',
              }} />
              <div style={{
                position: 'absolute',
                width: '1px',
                height: '70px',
                background: 'linear-gradient(to top, rgba(255, 107, 53, 0.9), rgba(255, 107, 53, 0.2))',
                transformOrigin: 'bottom center',
                transform: 'rotate(120deg)',
                bottom: '50%',
                left: 'calc(50% - 0.5px)',
              }} />
              {/* Center dot */}
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#D4A574',
                zIndex: 5,
              }} />
            </div>

            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.5rem',
              fontWeight: 500,
              marginBottom: '0.5rem',
            }}>
              Aurea Riviera
            </h3>
            <p style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: '0.85rem',
              marginBottom: '1.5rem',
              fontWeight: 300,
            }}>
              The icon of summer sophistication
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(5, 191, 219, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '0.8rem 2rem',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #088395, #05BFDB)',
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              View Details
            </motion.button>

            {/* Decorative elements */}
            <div style={{
              position: 'absolute',
              top: '-1px',
              left: '20%',
              right: '20%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(5, 191, 219, 0.4), transparent)',
            }} />
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        .lifestyle-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          padding: 8rem 0;
          position: relative;
          z-index: 10;
        }
        @media (max-width: 768px) {
          .lifestyle-grid {
            grid-template-columns: 1fr;
            padding: 5rem 0;
          }
        }
      `}</style>
    </section>
  )
}
