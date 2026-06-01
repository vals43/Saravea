import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div 
      className="fixed inset-0 bg-brand-primary flex flex-col items-center justify-center z-[500]" 
      exit={{ 
        y: "-100%", 
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 } 
      }}
    >
      <div className="relative">
        {/* Container du Logo */}
        <div className="text-center overflow-hidden">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              duration: 1, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="text-3xl md:text-5xl font-serif tracking-[0.8em] text-brand-secondary font-light"
          >
            SARAVEA
          </motion.h1>
          
          <div className="overflow-hidden mt-6">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-[10px] uppercase tracking-[0.5em] text-brand-accent font-medium"
            >
              L'excellence du geste
            </motion.p>
          </div>
        </div>

        {/* Barre de progression minimaliste */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-40 h-[1px] bg-brand-secondary/10">
          <motion.div 
            className="h-full bg-brand-accent shadow-[0_0_8px_rgba(197,160,89,0.4)]"
            initial={{ width: 0, x: "-100%" }}
            animate={{ width: "100%", x: 0 }}
            transition={{ 
              duration: 2.5, 
              ease: [0.45, 0, 0.55, 1] 
            }}
          />
        </div>
      </div>

      {/* Détail décoratif en arrière-plan */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.02 }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <span className="text-[20vw] font-serif font-black uppercase select-none">
          Maroquinerie
        </span>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;