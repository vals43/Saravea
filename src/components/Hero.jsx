import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen pt-24 md:pt-32 bg-brand-primary flex items-center overflow-hidden">
      
      {/* BACKGROUND TEXT */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none hidden lg:block">
        <motion.h2 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.02 }}
          transition={{ duration: 2 }}
          className="text-[250px] font-serif font-bold leading-none text-brand-secondary"
        >
          SARAVEA
        </motion.h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
        
        {/* TEXT CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
          
          {/* Top label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-8 h-[1px] bg-brand-accent" />
            <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-brand-accent font-medium">
              Artisanat de Madagascar
            </span>
          </motion.div>

          {/* Title */}
          <div className="relative mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-brand-secondary leading-[1.1] md:leading-[0.95] tracking-tight"
            >
              L'Âme du <br />
              <span className="italic font-light text-brand-accent block sm:inline sm:pl-10 md:pl-12">
                Cuir.
              </span>
            </motion.h1>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-sm md:text-base text-brand-secondary/60 max-w-md font-light leading-relaxed mb-10 tracking-wide"
          >
            Plus qu'un accessoire, une pièce d'exception façonnée par le temps et la main de l'homme. Découvrez notre collection signature.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full sm:w-auto"
          >

            {/* PRIMARY BUTTON */}
            <button className="group relative w-full sm:w-auto px-6 sm:px-8 md:px-10 py-4 border border-brand-secondary/20 overflow-hidden rounded-sm">
              
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-md" />

              {/* Slide background */}
              <div className="absolute inset-0 bg-brand-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

              {/* Light sweep */}
              <div className="absolute top-0 left-[-120%] w-[120%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[120%] transition-all duration-1000" />

              <span className="relative z-10 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-brand-secondary group-hover:text-brand-primary transition-colors duration-500 whitespace-nowrap">
                Explorer
              </span>
            </button>

            {/* SECONDARY BUTTON */}
            <button className="relative group w-full sm:w-auto text-[10px] sm:text-xs uppercase tracking-[0.3em] text-brand-secondary font-medium pb-2">
              Notre Histoire
              <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-brand-accent transition-all duration-500 group-hover:w-full" />
            </button>

          </motion.div>
        </div>

        {/* IMAGE */}
        <div className="w-full lg:w-5/12 relative mt-12 lg:mt-0 group">
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 aspect-[4/5] overflow-hidden rounded-tr-[100px] shadow-2xl"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=2070&auto=format&fit=crop"
              alt="Saravea Craftsmanship"
              className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-[1200ms]"
              whileHover={{ scale: 1.07 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>

          {/* Border deco */}
          <motion.div 
            initial={{ x: 40, y: 40, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.2 }}
            className="absolute -bottom-6 -right-6 w-full h-full border border-brand-accent/20 -z-10 rounded-tr-[100px]"
          />

          {/* Rotating badge */}
          <div className="absolute left-96 bottom-12 hidden md:block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 border border-brand-accent/30 rounded-full flex items-center justify-center p-2 text-center bg-brand-primary/40 backdrop-blur-sm"
            >
              <span className="text-[8px] uppercase tracking-widest text-brand-accent font-medium">
                Handmade • Madagascar •
              </span>
            </motion.div>
          </div>

        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[9px] uppercase tracking-[0.5em] text-brand-secondary/40 rotate-90 mb-8">
          Scroll
        </span>
        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent"
        />
      </div>

    </section>
  );
}