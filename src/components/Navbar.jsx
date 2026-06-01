import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useMotionTemplate } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const lastScrollY = useRef(0)
  const { scrollY } = useScroll()

  // Desktop Animations - On passe d'une barre plein écran à une "pill" flottante
  const scale = useTransform(scrollY, [0, 150], [1, 0.98])
  const blur = useTransform(scrollY, [0, 150], [0, 16])
  const opacity = useTransform(scrollY, [0, 150], [0, 0.85]) // Fond plus sombre au scroll
  const borderRadius = useTransform(scrollY, [0, 120], ['0px', '100px'])
  const marginTop = useTransform(scrollY, [0, 120], ['0px', '16px'])
  const maxWidth = useTransform(scrollY, [0, 120], ['100%', '85%'])

  const blurValue = useMotionTemplate`blur(${blur}px)`
  // Utilisation du noir Ebony (brand-primary : #101010 approx) pour le fond
  const bgValue = useMotionTemplate`rgba(16, 16, 16, ${opacity})`

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      setShowNavbar(current < lastScrollY.current || current < 100)
      lastScrollY.current = current
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Collection', href: '#collection' },
    { name: 'Savoir-faire', href: '#artisanat' },
    { name: 'Engagement', href: '#ethique' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <>
      {/* DESKTOP */}
      <motion.header
        style={{ scale, maxWidth, borderRadius, marginTop, left: '50%', x: '-50%' }}
        animate={{ y: showNavbar ? 0 : -120 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:block fixed top-0 z-[100] w-full"
      >
        <motion.div
          style={{ backdropFilter: blurValue, backgroundColor: bgValue, borderRadius }}
          className="flex h-20 items-center px-12 justify-between border-b border-white/5 shadow-2xl"
        >
          {/* Logo avec espacement luxueux */}
          <a href="/" className="text-xl font-serif font-bold tracking-[0.4em] text-brand-secondary">
            SARAVÉA
          </a>

          {/* Navigation avec effet Or au survol */}
          <nav className="flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-[10px] tracking-[0.3em] uppercase text-brand-secondary/70 hover:text-brand-accent transition-colors duration-500 group"
              >
                {link.name}
                <motion.span 
                  className="absolute -bottom-1 left-0 h-[1px] bg-brand-accent w-0 group-hover:w-full transition-all duration-500"
                />
              </a>
            ))}
          </nav>

          {/* Call to Action discret */}
          <button className="text-[9px] px-6 py-2 border border-brand-accent/30 text-brand-accent uppercase tracking-widest hover:bg-brand-accent hover:text-brand-primary transition-all duration-500 rounded-full">
            Atelier
          </button>
        </motion.div>
      </motion.header>

      {/* MOBILE - Adapté au thème Ebony */}
      <header className="md:hidden fixed inset-x-0 top-0 z-[100] bg-brand-primary/90 backdrop-blur-xl border-b border-white/5">
        <div className="flex h-16 items-center justify-between px-6">
          <span className="font-serif font-bold tracking-[0.2em] text-brand-secondary">SARAVÉA</span>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex flex-col gap-1.5 items-end group"
          >
            <div className={`h-[1px] bg-brand-accent transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-8'}`} />
            <div className={`h-[1px] bg-brand-accent transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-6'}`} />
            <div className={`h-[1px] bg-brand-accent transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-4'}`} />
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute w-full bg-brand-primary px-8 py-12 flex flex-col gap-8 shadow-2xl"
            >
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsOpen(false)} 
                  className="text-lg font-serif italic text-brand-secondary border-l border-brand-accent/20 pl-4"
                >
                  {link.name}
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}