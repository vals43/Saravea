import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-brand-primary pt-32 pb-12 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      {/* 1. CHANGEMENT DE TEXTURE : On oublie le carbone (trop tech). 
          On utilise un grain de cuir ou un dégradé radial pour créer un point focal.
      */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,rgba(197,160,89,0.05),transparent)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* 2. ESPACEMENT : On augmente le padding top (pt-32) pour laisser 
            respirer la fin du contenu précédent.
        */}
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-brand-accent text-[10px] tracking-[0.8em] uppercase block mb-4">L'Artisanat Éternel</span>
            <h3 className="text-3xl md:text-5xl font-serif text-brand-secondary font-light">
              Le luxe du cuir, <span className="italic">façonné à la main.</span>
            </h3>
          </motion.div>

          <motion.a 
            href="https://wa.me/2613XXXXXXXX" 
            className="group relative inline-block px-16 py-6 border border-brand-accent/30 overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <span className="relative z-10 text-brand-accent text-[10px] uppercase tracking-[0.5em] group-hover:text-brand-primary transition-colors duration-500">
              Contacter l'Atelier
            </span>
            <div className="absolute inset-0 bg-brand-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </motion.a>
        </div>

        {/* 3. HIÉRARCHIE : On utilise brand-secondary (ton blanc soie) 
            avec des opacités variables pour éviter l'effet "bloc gris".
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20 border-t border-white/5 pt-20">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-8">
            <h4 className="text-[11px] uppercase tracking-[0.5em] text-brand-accent font-bold">La Maison</h4>
            <p className="text-sm leading-relaxed max-w-xs font-light italic text-brand-secondary/40">
              "Porter Saravéa, c'est porter l'excellence d'un savoir-faire qui ne connaît pas de compromis."
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-8">
            <h4 className="text-[11px] uppercase tracking-[0.5em] text-brand-accent font-bold">Collections</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-[0.3em] text-brand-secondary/60">
              <li><a href="#" className="hover:text-brand-accent transition-all duration-300">Sacs à Main</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-all duration-300">Petite Maroquinerie</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-all duration-300">Commandes Spéciales</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-8">
            <h4 className="text-[11px] uppercase tracking-[0.5em] text-brand-accent font-bold">Contact</h4>
            <div className="flex gap-8 text-brand-secondary/60">
              <a href="#" className="text-[10px] tracking-widest hover:text-brand-accent transition-colors">INSTAGRAM</a>
              <a href="#" className="text-[10px] tracking-widest hover:text-brand-accent transition-colors">FACEBOOK</a>
            </div>
            <p className="text-[9px] text-brand-secondary/20 tracking-[0.4em] uppercase">Antananarivo, Madagascar</p>
          </div>
        </div>

        {/* 4. FOOTER BOTTOM : Très discret pour finir le scroll proprement */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5">
          <p className="text-[8px] uppercase tracking-[0.4em] text-brand-secondary/20">© {currentYear} SARAVÉA MAROQUINERIE</p>
          <div className="h-[1px] w-12 bg-brand-accent/20 hidden md:block" />
          <p className="text-[8px] uppercase tracking-[0.4em] text-brand-secondary/20 font-bold">
            Digital Architecture by <span className="text-brand-secondary/40">Teddy</span>
          </p>
        </div>
      </div>
    </footer>
  )
}