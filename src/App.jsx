
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Commitments from './components/Commitments'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Navbar from './components/Navbar'
import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1800); 
  }, []);

  return (
    <div className="w-full bg-cream overflow-hidden">
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Commitments />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
