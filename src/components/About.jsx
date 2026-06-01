import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="w-full py-24 md:py-48 px-6 md:px-12 bg-brand-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <motion.div
          className="mb-20 md:mb-32"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-brand-secondary mb-6 tracking-tight">
            L'Âme du               
            <span className="italic font-light text-brand-accent block sm:inline sm:pl-y2">
              Cuir.
            </span>
          </h2>
          <div className="w-20 h-[1px] bg-brand-accent" />
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">

          {/* Image Left */}
          <motion.div
            className="order-2 md:order-1 relative group"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* Overlay décoratif discret pour le luxe */}
            <div className="absolute inset-0 border border-brand-accent/20 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            <img
              src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop"
              alt="Artisanat Saravéa"
              className="w-full h-[500px] object-cover shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Text Right */}
          <motion.div
            className="order-1 md:order-2 md:pl-12 space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div className="space-y-6">
              <p className="text-xl md:text-2xl font-light text-brand-secondary/90 leading-relaxed">
                Saravéa incarne l'excellence de la maroquinerie malgache. Chaque pièce est une œuvre d'art, façonnée à la main à Antananarivo.
              </p>
              <p className="text-base text-brand-secondary/60 font-light leading-relaxed">
                Nous sélectionnons les plus beaux cuirs locaux pour créer des accessoires intemporels. Nous perpétuons un héritage de luxe éthique et de précision artisanale.
              </p>
            </div>

            {/* Key Stats - Version Dark Clean */}
            <div className="grid grid-cols-3 gap-8 py-10 border-y border-white/5">
              {[
                { val: "12", label: "Heures main" },
                { val: "100%", label: "Cuir local" },
                { val: "Unique", label: "Pièces" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl md:text-3xl font-serif text-brand-accent mb-1">{stat.val}</div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-secondary/40">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-lg italic font-light text-brand-secondary/70 border-l border-brand-accent/30 pl-6">
              "La perfection n'est pas un détail, mais chaque détail mène à la perfection."
            </p>

            <motion.button
              className="mt-8 px-12 py-4 bg-transparent border border-brand-accent text-brand-accent text-xs uppercase tracking-[0.4em] hover:bg-brand-accent hover:text-brand-primary transition-all duration-500"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Découvrir l'Atelier
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}