import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedCollection from './components/FeaturedCollection'
import WhyChooseUs from './components/WhyChooseUs'
import SummerLifestyle from './components/SummerLifestyle'
import CustomerReviews from './components/CustomerReviews'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, #05BFDB, #D4A574, #FF6B35)',
        transformOrigin: '0%',
        scaleX,
        zIndex: 9999,
      }}
    />
  )
}

function CursorGlow() {
  useEffect(() => {
    // Only show cursor glow on desktop
    if (window.matchMedia('(hover: none)').matches) return

    const glow = document.createElement('div')
    glow.id = 'cursor-glow'
    Object.assign(glow.style, {
      position: 'fixed',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(5, 191, 219, 0.04) 0%, transparent 70%)',
      pointerEvents: 'none',
      zIndex: '9998',
      transform: 'translate(-50%, -50%)',
      transition: 'opacity 0.3s',
      opacity: '0',
    })
    document.body.appendChild(glow)

    const handleMouseMove = (e) => {
      glow.style.left = e.clientX + 'px'
      glow.style.top = e.clientY + 'px'
      glow.style.opacity = '1'
    }

    const handleMouseLeave = () => {
      glow.style.opacity = '0'
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (glow.parentNode) glow.parentNode.removeChild(glow)
    }
  }, [])

  return null
}

export default function App() {
  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <FeaturedCollection />
        <WhyChooseUs />
        <SummerLifestyle />
        <CustomerReviews />
        <Newsletter />
      </main>

      <Footer />
    </>
  )
}
