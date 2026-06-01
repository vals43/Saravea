import { motion } from 'framer-motion'

export default function Commitments() {
  const commitments = [
    {
      id: "01",
      title: 'Séries Limitées',
      description: 'Chaque design est produit en quantité restreinte. L’exclusivité n’est pas une option, c’est notre exigence pour garantir un contrôle qualité absolu.'
    },
    {
      id: "02",
      title: 'Maîtres Artisans',
      description: 'Chaque pièce porte l’empreinte de l’artisan. Nous valorisons un savoir-faire malgache d’exception par une rémunération juste et un respect du temps de création.'
    },
    {
      id: "03",
      title: 'Matières Nobles',
      description: 'Sélection rigoureuse de fibres naturelles et de cuirs locaux. Un tannage responsable pour des créations qui défient les décennies.'
    }
  ]

  return (
    <section className="relative w-full py-24 md:py-40 bg-brand-primary overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.04),transparent_60%)]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-20 md:mb-32 text-center md:text-left"
        >
          <span className="text-[9px] sm:text-[10px] tracking-[0.5em] md:tracking-[0.6em] text-brand-accent uppercase block mb-6">
            Nos Valeurs
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-brand-secondary leading-tight">
            L'Engagement du <br />
            <span className="italic font-light text-brand-accent">
              temps long.
            </span>
          </h2>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative space-y-20 md:space-y-32">
          
          {/* vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 w-[1px] h-full bg-white/5 -translate-x-1/2" />

          {commitments.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.15 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-20 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              
              {/* NUMBER */}
              <div className="relative flex-shrink-0">
                <span className="text-5xl sm:text-6xl md:text-8xl font-serif font-extralight text-brand-secondary/5 tracking-tight">
                  {item.id}
                </span>

                {/* accent line */}
                <div className="absolute top-1/2 left-1/2 w-6 h-[1px] bg-brand-accent -translate-x-1/2 -translate-y-1/2" />
              </div>

              {/* CONTENT */}
              <motion.div 
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                className="max-w-md group"
              >
                <h3 className="text-xl sm:text-2xl font-serif text-brand-secondary mb-4 tracking-wide">
                  {item.title}
                </h3>

                <p className="text-sm md:text-base text-brand-secondary/50 leading-relaxed tracking-wide">
                  {item.description}
                </p>

                {/* subtle underline hover */}
                <div className="mt-4 w-0 h-[1px] bg-brand-accent transition-all duration-500 group-hover:w-16" />
              </motion.div>

            </motion.div>
          ))}
        </div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-24 md:mt-32 pt-16 md:pt-24 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-12"
        >
          
          {/* TEXT */}
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-brand-accent mb-4">
              Certification d'Authenticité
            </h4>

            <p className="text-sm text-brand-secondary/40 font-light max-w-lg leading-relaxed italic">
              "Chaque création Saravea est livrée avec un certificat unique, témoignant de son origine et de l'excellence de sa confection."
            </p>
          </div>
          
          {/* SEAL PREMIUM */}
          <div className="relative group flex items-center justify-center">

            {/* glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl rounded-full" />

            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 border border-brand-accent/20 rounded-full flex items-center justify-center bg-ui-surface shadow-2xl relative overflow-hidden">
              
              {/* rotating ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 opacity-10 flex items-center justify-center"
              >
                <div className="w-[80%] h-[80%] border border-dashed border-brand-accent rounded-full" />
              </motion.div>

              {/* TEXT */}
              <span className="text-[7px] sm:text-[8px] md:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.3em] md:tracking-[0.4em] text-brand-accent text-center leading-tight px-2 relative z-10 font-medium">
                Qualité <br /> Supérieure
              </span>

            </div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}