import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setEmail('')
    }
  }

  return (
    <section style={{
      padding: '8rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, transparent 0%, rgba(10, 77, 104, 0.15) 50%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Decorative lines */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '5%',
        right: '5%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(5, 191, 219, 0.1), transparent)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              top: '-60px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              border: '1px solid rgba(5, 191, 219, 0.15)',
              pointerEvents: 'none',
            }}
          />
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              top: '-50px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              border: '1px dashed rgba(212, 165, 116, 0.2)',
              pointerEvents: 'none',
            }}
          />

          <span style={{
            display: 'inline-block',
            padding: '0.4rem 1.2rem',
            borderRadius: '50px',
            border: '1px solid rgba(5, 191, 219, 0.2)',
            background: 'rgba(5, 191, 219, 0.06)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#05BFDB',
            marginBottom: '1.5rem',
          }}>
            Stay in Time
          </span>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
            fontWeight: 400,
            marginBottom: '1rem',
          }}>
            Be the first to{' '}
            <span style={{ fontStyle: 'italic', color: '#D4A574' }}>know</span>
          </h2>

          <p style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '0.95rem',
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: '2.5rem',
          }}>
            Exclusive launches, private events, and limited editions. 
            Join our inner circle of discerning collectors.
          </p>

          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            gap: '0.75rem',
            maxWidth: '480px',
            margin: '0 auto',
          }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '0.9rem 1.5rem',
                borderRadius: '50px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#fff',
                fontSize: '0.9rem',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 0.3s',
              }}
              onFocus={(e) => e.target.style.borderColor = 'rgba(5, 191, 219, 0.3)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(5, 191, 219, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '0.9rem 2rem',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #088395, #05BFDB)',
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {submitted ? '✓ Subscribed' : 'Subscribe'}
            </motion.button>
          </form>

          <p style={{
            color: 'rgba(255,255,255,0.2)',
            fontSize: '0.7rem',
            marginTop: '1rem',
            letterSpacing: '0.05em',
          }}>
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
