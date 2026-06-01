import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  const galleryItems = [
    {
      id: 1,
      image: 'https://res.cloudinary.com/djdd9mgvp/image/upload/q_auto/f_auto/v1775592989/Lilaia-rose_pmylrh.jpg',
      title: 'LILAIA ROSE',
      tagline: 'ÉDITION LIMITÉE',
      description: 'Un souffle d’azur, suspendu au creux des doigts.',
      pos: 'md:left-0 md:top-0',
      rotate: -3,
    },
    {
      id: 2,
      image: 'https://res.cloudinary.com/djdd9mgvp/image/upload/q_auto/f_auto/v1775592991/Lilaia-Black_xwutrw.jpg',
      title: 'LILAIA NOIR',
      tagline: 'INTEMPOREL',
      description: 'Une version plus secrète, plus intense.',
      pos: 'md:left-[25%] md:top-[12%]',
      rotate: 2,
    },
    {
      id: 3,
      image: 'https://res.cloudinary.com/djdd9mgvp/image/upload/q_auto/f_auto/v1775592990/Lilaia-Blue_qt7skw.png',
      title: 'LILAIA BLEU',
      tagline: 'ARTISANAL',
      description: 'Une ode à la nature et à l’artisanat malgache.',
      pos: 'md:left-[50%] md:top-[5%]',
      rotate: -1,
    },
    {
      id: 4,
      image: 'https://res.cloudinary.com/djdd9mgvp/image/upload/q_auto/f_auto/v1775592990/Vahinala_hxjjfz.png',
      title: 'VAHINALA',
      tagline: 'SIGNATURE',
      description: "Chaque maillage porte une touche de poésie.",
      pos: 'md:left-[75%] md:top-0',
      rotate: 4,
    },
  ]

  return (
    <section ref={ref} className="w-full py-32 bg-brand-primary overflow-hidden md:-mb-40">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="text-[10px] tracking-[0.6em] text-brand-accent uppercase block mb-6">L'Atelier Saravea</span>
          <h2 className="text-4xl md:text-6xl font-serif font-light text-brand-secondary">Pièces d'Exception</h2>
        </motion.div>

        {/* Gallery Stack */}
        <div className="relative flex flex-col items-center gap-16 md:block md:h-[700px] md:-mb-40">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`relative w-full max-w-[320px] md:absolute md:w-[22%] ${item.pos} group cursor-pointer bg-ui-surface p-3 border border-white/5 shadow-2xl z-10`}
              initial={{ opacity: 0, y: 80, rotate: item.rotate - 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: item.rotate } : {}}
              transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ 
                y: -30, rotate: 0, scale: 1.02, zIndex: 50,
                transition: { duration: 0.4 } 
              }}
            >
              {/* Image Wrapper */}
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-primary">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" 
                />
                
                {/* Overlay Desktop */}
                <div className="hidden md:flex absolute inset-0 bg-brand-primary/60 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex-col justify-end p-6">
                  <h3 className="text-lg font-serif text-brand-secondary italic mb-1">{item.title}</h3>
                  <p className="text-[8px] text-brand-accent tracking-widest uppercase mb-3">{item.tagline}</p>
                  <p className="text-[10px] text-brand-secondary/70 font-light leading-relaxed mb-2">{item.description}</p>
                </div>
              </div>

              {/* Mobile Info Display */}
              <div className="md:hidden mt-4 border-l border-brand-accent/40 pl-4 py-1">
                <h3 className="text-sm font-serif text-brand-secondary tracking-widest">{item.title}</h3>
                <p className="text-[10px] text-brand-secondary/50 font-light mt-1 italic">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
<motion.div 
  className="flex justify-center mt-24 md:mt-32"
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
>
  <button className="group relative w-fit mb-10 max-w-full px-6 sm:px-8 md:px-12 py-4 sm:py-5 border border-brand-accent/30 overflow-hidden rounded-sm">
    
    {/* Glow subtle */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-md" />

    {/* Sliding background */}
    <div className="absolute inset-0 bg-brand-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

    {/* Light sweep effect */}
    <div className="absolute top-0 left-[-120%] w-[120%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[120%] transition-all duration-1000 ease-in-out" />

    {/* Text */}
    <span className="relative z-10 block text-[10px] sm:text-xs md:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.35em] md:tracking-[0.45em] whitespace-nowrap text-brand-secondary group-hover:text-brand-primary transition-all duration-500">
      Voir la Collection
    </span>

    {/* Scale interaction */}
    <span className="absolute inset-0 group-hover:scale-[1.02] transition-transform duration-500" />
  </button>
</motion.div>
      </div>
    </section>
  )
}