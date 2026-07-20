import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const reviews = [
  {
    id: 1,
    name: 'Alexander M.',
    location: 'Monaco',
    avatar: 'AM',
    rating: 5,
    text: "The Aurea Riviera is simply breathtaking. The craftsmanship is evident in every detail — from the weight on my wrist to the way light plays across the sapphire crystal. It's become my signature summer piece.",
    watch: 'Aurea Riviera',
    color: '#05BFDB',
  },
  {
    id: 2,
    name: 'Sofia L.',
    location: 'Amalfi Coast',
    avatar: 'SL',
    rating: 5,
    text: "I've collected watches for twenty years, and the Oceanic Dusk stands apart. The dial color shifts between teal and navy depending on the light — it's like wearing the Mediterranean on your wrist.",
    watch: 'Oceanic Dusk',
    color: '#D4A574',
  },
  {
    id: 3,
    name: 'James W.',
    location: 'Sydney',
    avatar: 'JW',
    rating: 5,
    text: "From the beach to the boardroom without missing a beat. The waterproof technology is genuine — I've worn it surfing, sailing, and to evening galas. Versatile luxury at its finest.",
    watch: 'Tidal Gold',
    color: '#FF6B35',
  },
  {
    id: 4,
    name: 'Isabelle C.',
    location: 'Saint-Tropez',
    avatar: 'IC',
    rating: 5,
    text: "The attention to detail is extraordinary. The way the gold catches the sunset light, the smooth sweep of the second hand — every element speaks of true horological artistry. Absolutely worth the investment.",
    watch: 'Sunset Tide',
    color: '#05BFDB',
  },
]

function ReviewCard({ review, isActive }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.95 }}
      transition={{ duration: 0.5 }}
      style={{
        padding: '2.5rem',
        borderRadius: '24px',
        background: isActive
          ? 'rgba(255, 255, 255, 0.06)'
          : 'rgba(255, 255, 255, 0.02)',
        border: `1px solid ${isActive ? 'rgba(5, 191, 219, 0.15)' : 'rgba(255, 255, 255, 0.04)'}`,
        backdropFilter: 'blur(20px)',
        maxWidth: '700px',
        margin: '0 auto',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.5s',
      }}
    >
      {/* Quote mark */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '1.5rem',
        fontSize: '4rem',
        lineHeight: 1,
        color: 'rgba(5, 191, 219, 0.08)',
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
      }}>
        "
      </div>

      {/* Stars */}
      <div style={{
        display: 'flex',
        gap: '3px',
        marginBottom: '1.5rem',
      }}>
        {Array.from({ length: review.rating }).map((_, i) => (
          <span key={i} style={{ color: '#D4A574', fontSize: '0.9rem' }}>★</span>
        ))}
      </div>

      <p style={{
        fontSize: '1.05rem',
        lineHeight: 1.8,
        color: 'rgba(255,255,255,0.75)',
        fontWeight: 300,
        marginBottom: '2rem',
        fontStyle: 'italic',
        fontFamily: "'Playfair Display', serif",
      }}>
        {review.text}
      </p>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: `linear-gradient(135deg, ${review.color}33, ${review.color}11)`,
            border: `1px solid ${review.color}44`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: review.color,
            letterSpacing: '0.05em',
          }}>
            {review.avatar}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.15rem' }}>
              {review.name}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
              {review.location}
            </div>
          </div>
        </div>
        <span style={{
          padding: '0.3rem 0.8rem',
          borderRadius: '50px',
          border: '1px solid rgba(255,255,255,0.08)',
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '0.05em',
        }}>
          {review.watch}
        </span>
      </div>
    </motion.div>
  )
}

export default function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="reviews" style={{
      padding: '8rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute',
        top: '0',
        right: '-200px',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212, 165, 116, 0.05) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{
            display: 'inline-block',
            padding: '0.4rem 1.2rem',
            borderRadius: '50px',
            border: '1px solid rgba(212, 165, 116, 0.3)',
            background: 'rgba(212, 165, 116, 0.08)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#D4A574',
            marginBottom: '1.5rem',
          }}>
            Testimonials
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
            fontWeight: 400,
            marginBottom: '1rem',
          }}>
            What our clients{' '}
            <span style={{ fontStyle: 'italic', color: '#D4A574' }}>say</span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.5)',
            maxWidth: '400px',
            margin: '0 auto',
            fontWeight: 300,
          }}>
            Join thousands of discerning collectors who chose AUREA.
          </p>
        </motion.div>

        {/* Review carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ReviewCard review={reviews[activeIndex]} isActive={true} />
          </motion.div>
        </AnimatePresence>

        {/* Dots navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          marginTop: '2.5rem',
        }}>
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              style={{
                width: i === activeIndex ? '32px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: i === activeIndex
                  ? 'linear-gradient(135deg, #088395, #05BFDB)'
                  : 'rgba(255,255,255,0.15)',
                border: 'none',
                transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
