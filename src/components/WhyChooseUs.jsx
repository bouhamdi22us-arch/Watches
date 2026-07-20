import { motion } from 'framer-motion'

const features = [
  {
    icon: '◆',
    title: 'Luxury Materials',
    description: 'Crafted from the finest 316L surgical steel, sapphire crystal, and premium Italian leather — materials that endure.',
    gradient: 'linear-gradient(135deg, #D4A574, #E8C9A0)',
    glowColor: 'rgba(212, 165, 116, 0.1)',
  },
  {
    icon: '◎',
    title: 'Waterproof Technology',
    description: 'Engineered with advanced 200m water resistance. From pool parties to deep sea diving, your watch performs flawlessly.',
    gradient: 'linear-gradient(135deg, #088395, #05BFDB)',
    glowColor: 'rgba(5, 191, 219, 0.1)',
  },
  {
    icon: '✦',
    title: 'Premium Craftsmanship',
    description: 'Over 300 hours of meticulous hand-assembly by master horologists. Every detail examined under 10x magnification.',
    gradient: 'linear-gradient(135deg, #FF6B35, #FF8C5A)',
    glowColor: 'rgba(255, 107, 53, 0.1)',
  },
  {
    icon: '⟐',
    title: 'Fast Global Shipping',
    description: 'Complimentary express shipping worldwide with full insurance. Your timepiece arrives in 2-4 days in a signature case.',
    gradient: 'linear-gradient(135deg, #05BFDB, #0A4D68)',
    glowColor: 'rgba(5, 191, 219, 0.1)',
  },
]

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="feature-card"
      style={{
        position: 'relative',
        padding: '2.5rem',
        borderRadius: '24px',
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        backdropFilter: 'blur(10px)',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top gradient line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: feature.gradient,
        opacity: 0.5,
      }} />

      <div style={{
        width: '56px',
        height: '56px',
        borderRadius: '16px',
        background: feature.glowColor,
        border: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
      }}>
        <span style={{
          background: feature.gradient,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontSize: '1.5rem',
        }}>
          {feature.icon}
        </span>
      </div>

      <h3 style={{
        fontSize: '1.2rem',
        fontWeight: 600,
        marginBottom: '0.8rem',
        letterSpacing: '0.02em',
      }}>
        {feature.title}
      </h3>

      <p style={{
        color: 'rgba(255,255,255,0.45)',
        lineHeight: 1.7,
        fontSize: '0.9rem',
        fontWeight: 300,
      }}>
        {feature.description}
      </p>
    </motion.div>
  )
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" style={{
      padding: '8rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '-200px',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(5, 191, 219, 0.05) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div className="why-grid">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="why-text"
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
              Why Choose Us
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
              fontWeight: 400,
              lineHeight: 1.2,
              marginBottom: '1.5rem',
            }}>
              Where precision meets{' '}
              <span style={{ fontStyle: 'italic', color: '#05BFDB' }}>passion</span>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.8,
              fontSize: '1rem',
              fontWeight: 300,
              maxWidth: '450px',
            }}>
              Every AUREA timepiece is the culmination of decades of horological expertise 
              and a relentless pursuit of perfection. We don't just tell time — we elevate it.
            </p>
          </motion.div>

          {/* Right - Feature Cards */}
          <div className="feature-grid">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
        }
        .feature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        @media (max-width: 968px) {
          .why-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }
          .why-text p {
            margin: 0 auto;
          }
        }
        @media (max-width: 600px) {
          .feature-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
