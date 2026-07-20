import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { motion } from 'framer-motion'
import WatchModel from './WatchModel'

const watches = [
  {
    id: 1,
    name: 'Aurea Riviera',
    price: '$2,450',
    rating: 4.9,
    caseColor: '#C0C0C0',
    dialColor: '#088395',
    bandColor: '#1a1a2e',
    tag: 'Best Seller',
  },
  {
    id: 2,
    name: 'Oceanic Dusk',
    price: '$3,180',
    rating: 4.8,
    caseColor: '#FFD700',
    dialColor: '#0A4D68',
    bandColor: '#2c1810',
    tag: 'New',
  },
  {
    id: 3,
    name: 'Tidal Gold',
    price: '$4,750',
    rating: 5.0,
    caseColor: '#DAA520',
    dialColor: '#062C43',
    bandColor: '#1a1a2e',
    tag: 'Limited',
  },
  {
    id: 4,
    name: 'Coral Breeze',
    price: '$1,980',
    rating: 4.7,
    caseColor: '#E8C9A0',
    dialColor: '#FF6B35',
    bandColor: '#f5e6ca',
    tag: 'Summer',
  },
  {
    id: 5,
    name: 'Azure Dream',
    price: '$3,550',
    rating: 4.9,
    caseColor: '#C0C0C0',
    dialColor: '#05BFDB',
    bandColor: '#0d1b2a',
    tag: 'Premium',
  },
  {
    id: 6,
    name: 'Sunset Tide',
    price: '$2,890',
    rating: 4.8,
    caseColor: '#B8860B',
    dialColor: '#FF8C5A',
    bandColor: '#1a1a2e',
    tag: 'Trending',
  },
]

function MiniWatch({ caseColor, dialColor, bandColor }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 3, 3]} intensity={1} />
      <WatchModel
        caseColor={caseColor}
        dialColor={dialColor}
        bandColor={bandColor}
        scale={0.35}
        autoRotate={true}
        floatSpeed={1.5}
      />
      <Environment preset="city" />
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.3}
        scale={4}
        blur={2}
        far={3}
      />
    </>
  )
}

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} style={{
          color: star <= Math.floor(rating) ? '#D4A574' : 'rgba(255,255,255,0.15)',
          fontSize: '0.75rem',
        }}>
          ★
        </span>
      ))}
      <span style={{
        fontSize: '0.75rem',
        color: 'rgba(255,255,255,0.5)',
        marginLeft: '0.3rem',
      }}>
        {rating}
      </span>
    </div>
  )
}

function WatchCard({ watch, index }) {
  const [hovered, setHovered] = useState(false)

  const tagColors = {
    'Best Seller': { bg: 'rgba(5, 191, 219, 0.15)', text: '#05BFDB' },
    'New': { bg: 'rgba(255, 107, 53, 0.15)', text: '#FF6B35' },
    'Limited': { bg: 'rgba(212, 165, 116, 0.2)', text: '#D4A574' },
    'Summer': { bg: 'rgba(255, 140, 90, 0.15)', text: '#FF8C5A' },
    'Premium': { bg: 'rgba(5, 191, 219, 0.15)', text: '#05BFDB' },
    'Trending': { bg: 'rgba(255, 107, 53, 0.15)', text: '#FF6B35' },
  }

  const tc = tagColors[watch.tag]

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: '24px',
        background: hovered
          ? 'rgba(255, 255, 255, 0.08)'
          : 'rgba(255, 255, 255, 0.04)',
        border: `1px solid ${hovered ? 'rgba(5, 191, 219, 0.2)' : 'rgba(255, 255, 255, 0.06)'}`,
        backdropFilter: 'blur(20px)',
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: hovered
          ? 'linear-gradient(90deg, transparent, rgba(5, 191, 219, 0.5), transparent)'
          : 'transparent',
        transition: 'all 0.5s',
      }} />

      {/* Tag */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '1rem',
        zIndex: 10,
        padding: '0.3rem 0.8rem',
        borderRadius: '50px',
        background: tc.bg,
        color: tc.text,
        fontSize: '0.65rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      }}>
        {watch.tag}
      </div>

      {/* 3D Watch */}
      <div style={{
        height: '260px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Canvas
          camera={{ position: [0, 1.5, 5], fov: 35 }}
          dpr={[1, 1.5]}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <MiniWatch
              caseColor={watch.caseColor}
              dialColor={watch.dialColor}
              bandColor={watch.bandColor}
            />
          </Suspense>
        </Canvas>

        {/* Hover glow */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: '40%',
          background: `radial-gradient(ellipse at bottom, rgba(5, 191, 219, ${hovered ? 0.12 : 0}) 0%, transparent 70%)`,
          transition: 'all 0.5s',
          pointerEvents: 'none',
        }} />
      </div>

      {/* Info */}
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{
          fontSize: '1.1rem',
          fontWeight: 600,
          marginBottom: '0.5rem',
          letterSpacing: '0.02em',
        }}>
          {watch.name}
        </h3>
        <StarRating rating={watch.rating} />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '1rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <span style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #D4A574, #E8C9A0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {watch.price}
          </span>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(5, 191, 219, 0.3)' }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #088395, #05BFDB)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              color: '#fff',
              lineHeight: 1,
            }}
          >
            +
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedCollection() {
  return (
    <section id="collection" style={{
      padding: '8rem 0',
      position: 'relative',
      background: 'linear-gradient(180deg, #088395 0%, #0A0A0A 30%)',
    }}>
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
            border: '1px solid rgba(5, 191, 219, 0.3)',
            background: 'rgba(5, 191, 219, 0.08)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#05BFDB',
            marginBottom: '1.5rem',
          }}>
            Featured Collection
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 400,
            marginBottom: '1rem',
          }}>
            Crafted for the{' '}
            <span style={{ fontStyle: 'italic', color: '#D4A574' }}>extraordinary</span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.5)',
            maxWidth: '500px',
            margin: '0 auto',
            fontWeight: 300,
          }}>
            Each timepiece is a masterpiece of engineering and artistry, 
            designed to accompany your most memorable summer moments.
          </p>
        </motion.div>

        <div className="watch-grid">
          {watches.map((watch, i) => (
            <WatchCard key={watch.id} watch={watch} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        .watch-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        @media (max-width: 1024px) {
          .watch-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .watch-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
