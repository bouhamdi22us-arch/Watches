import { useState, useCallback, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { motion } from 'framer-motion'
import WatchModel from './WatchModel'

function WatchScene({ mouseX, mouseY }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <spotLight
        position={[-5, 5, 0]}
        intensity={0.8}
        angle={0.3}
        penumbra={1}
        color="#05BFDB"
      />
      <WatchModel
        mouseX={mouseX}
        mouseY={mouseY}
        scale={0.8}
        autoRotate={true}
        caseColor="#C0C0C0"
        dialColor="#0A4D68"
        bandColor="#1a1a2e"
      />
      <ContactShadows
        position={[0, -1.8, 0]}
        opacity={0.4}
        scale={8}
        blur={2.5}
        far={4}
      />
      <Environment preset="city" />
    </>
  )
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1
    const y = -(e.clientY / window.innerHeight) * 2 + 1
    setMousePos({ x, y })
  }, [])

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2 + i * 0.2,
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  }

  return (
    <section
      className="hero-section"
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #0A0A0A 0%, #062C43 40%, #0A4D68 70%, #088395 100%)',
      }}
    >
      {/* Animated background orbs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(5, 191, 219, 0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{
            x: [0, -30, 20, 0],
            y: [0, 20, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '10%',
            right: '10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212, 165, 116, 0.12) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <motion.div
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '40%',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 107, 53, 0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      <div className="container hero-grid">
        {/* Left - Text content */}
        <div className="hero-text">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{
              display: 'inline-block',
              padding: '0.4rem 1.2rem',
              borderRadius: '50px',
              border: '1px solid rgba(5, 191, 219, 0.3)',
              background: 'rgba(5, 191, 219, 0.08)',
              marginBottom: '2rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#05BFDB',
            }}
          >
            Summer 2026 Collection
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em',
            }}
          >
            Time moves{' '}
            <span style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #05BFDB, #D4A574)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              differently
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.6)',
              maxWidth: '480px',
              marginBottom: '2.5rem',
              fontWeight: 300,
            }}
          >
            Discover watches designed for your summer moments. 
            Where precision meets the warmth of endless golden days.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="hero-buttons"
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(5, 191, 219, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '1rem 2.5rem',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #088395, #05BFDB)',
                color: '#fff',
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Explore Collection
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, borderColor: 'rgba(212, 165, 116, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '1rem 2.5rem',
                borderRadius: '50px',
                background: 'transparent',
                color: '#D4A574',
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                border: '1px solid rgba(212, 165, 116, 0.4)',
              }}
            >
              Shop Now
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="hero-stats"
            style={{
              display: 'flex',
              gap: '3rem',
              marginTop: '3.5rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {[
              { num: '50+', label: 'Designs' },
              { num: '12K', label: 'Happy Clients' },
              { num: '98%', label: 'Satisfaction' },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: '#05BFDB',
                  marginBottom: '0.2rem',
                }}>
                  {stat.num}
                </div>
                <div style={{
                  fontSize: '0.75rem',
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

        {/* Right - 3D Watch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="hero-watch"
          style={{ height: '70vh', minHeight: '500px', position: 'relative' }}
        >
          <Canvas
            camera={{ position: [0, 2, 6], fov: 35 }}
            shadows
            dpr={[1, 2]}
            style={{ cursor: 'grab' }}
          >
            <Suspense fallback={null}>
              <WatchScene mouseX={mousePos.x} mouseY={mousePos.y} />
            </Suspense>
          </Canvas>

          {/* Glow effect behind watch */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(5, 191, 219, 0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
            zIndex: -1,
          }} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span style={{
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)',
        }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '30px',
            background: 'linear-gradient(to bottom, rgba(5, 191, 219, 0.6), transparent)',
          }}
        />
      </motion.div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          padding-top: 80px;
          position: relative;
          z-index: 2;
          width: 100%;
        }
        .hero-text {
          padding: 2rem 0;
        }

        @media (max-width: 968px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 2rem;
          }
          .hero-text {
            padding: 1rem 0 0;
          }
          .hero-text p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-stats {
            justify-content: center;
          }
        }
        @media (max-width: 768px) {
          .hero-watch {
            height: 50vh !important;
            min-height: 350px !important;
          }
          .hero-stats {
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
