/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Fond principal : un noir légèrement bleuté/chaud, plus riche qu'un noir pur
          primary: '#0D0D0D',   
          // Le texte et les fonds clairs deviennent un blanc "soie"
          secondary: '#F5F5F5', 
          // L'or doit vibrer davantage sur le sombre
          accent: '#C5A059',    
          // Le cognac devient plus chaud pour rappeler le cuir patiné
          muted: '#A0522D',     
        },
        ui: {
          bg: '#0D0D0D',         
          // Les cartes et surfaces sont un peu plus claires pour le relief
          surface: '#161616',    
          // Bordures très subtiles pour ne pas briser l'immersion
          border: 'rgba(197, 160, 89, 0.1)', 
          text: {
            main: '#F5F5F5',     
            dimmed: '#999999',   
            light: '#0D0D0D',    
          }
        },
        // Grès nocturnes
        gray: {
          50: '#1A1A1A', 100: '#262626', 200: '#333333', 300: '#404040',
          400: '#525252', 500: '#737373', 600: '#A3A3A3', 700: '#D4D4D4',
          800: '#E5E5E5', 900: '#FAFAFA',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      // Ajout de gradients personnalisés pour l'effet "cuir/luxe"
      backgroundImage: {
        'gold-gradient': 'linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
      },
    },
  },
  plugins: [],
}