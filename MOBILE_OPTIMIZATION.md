# 📱 Guide d'Optimisation Mobile - SAKATIA

SAKATIA est conçu pour la 4G malgache. Voici comment maintenir la performance.

## ⚡ Performance Checklist

### Poids des Images
- **Hero image**: < 200 KB (actuellement ~150 KB)
- **Gallery images**: < 150 KB chacune
- **Total page**: < 2 MB

### Temps de Chargement Cible
- First Contentful Paint (FCP): < 2s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1

---

## 🖼️ Optimisation des Images

### Avant de déployer, compressez vos images:

#### Avec TinyPNG (gratuit)
1. Allez sur https://tinypng.com
2. Uploadez vos images JPG
3. Téléchargez les versions compressées

#### Avec ImageOptim (Mac/Linux)
```bash
brew install imageoptim-cli
imageoptim --quality high public/*.jpg
```

#### Avec ImageMagick
```bash
convert input.jpg -quality 80 -strip output.jpg
convert input.jpg -resize 1920x1080 -quality 80 output.jpg
```

#### Format WebP (meilleur compression)
```bash
cwebp -q 80 input.jpg -o output.webp
```

### Utiliser WebP avec fallback HTML

Changez dans vos composants:

```jsx
<picture>
  <source srcSet="/image.webp" type="image/webp" />
  <img src="/image.jpg" alt="Description" />
</picture>
```

---

## 🚀 Optimisations Vite

### Vite config pour mobile

```js
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'framer-motion': ['framer-motion'],
        },
      },
    },
    // Lazy load chunks
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
}
```

### Réduire Framer Motion

Utilisez seulement les animations essentielles:

```jsx
// ❌ Éviter trop d'animations
<motion.div
  animate={{ x: 100, y: 50, scale: 1.2, rotate: 45 }}
/>

// ✅ Préférer animation simple
<motion.div
  animate={{ opacity: 1, y: 0 }}
/>
```

---

## 📉 Bundle Size

### Vérifier la taille du bundle

```bash
npm install --save-dev vite-plugin-visualizer

# Ajouter à vite.config.js:
import { visualizer } from "rollup-plugin-visualizer";

export default {
  plugins: [visualizer()],
}

# Générer le rapport
npm run build
# Ouvre stats.html dans le navigateur
```

### Réduire Framer Motion

Framer Motion est lourd. Vous pouvez:

**Option 1**: Utiliser seulement les animations critiques
**Option 2**: Remplacer par CSS animations (plus léger)
**Option 3**: Utiliser une alternative: `react-spring`, `motion`, ou du CSS pur

### Exemple: CSS animation à la place de Framer Motion

```css
/* src/index.css */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.6s ease-out;
}
```

```jsx
// Utiliser la classe CSS
<h1 className="fade-in text-6xl">SAKATIA</h1>
```

---

## 🌐 Connexion Réseau 4G

### Tester la connexion 4G dans DevTools

1. Ouvrez Chrome DevTools (F12)
2. Onglet "Network"
3. Sélectionnez "4G" ou "4G Slow" en haut

![Network throttling](https://user-images.githubusercontent.com/...)

### Code: Détecter la connexion lente

```jsx
// utils/useConnectionSpeed.js
export function useConnectionSpeed() {
  const [speed, setSpeed] = useState('4g')
  
  useEffect(() => {
    const connection = navigator.connection
    if (!connection) return
    
    const updateSpeed = () => {
      const effectiveType = connection.effectiveType // '4g', '3g', '2g'
      setSpeed(effectiveType)
    }
    
    connection.addEventListener('change', updateSpeed)
    updateSpeed()
    
    return () => connection.removeEventListener('change', updateSpeed)
  }, [])
  
  return speed
}
```

Utilisez-le pour adapter les animations:

```jsx
function Hero() {
  const speed = useConnectionSpeed()
  
  return (
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: speed === '4g' ? 1.2 : 0.6, // Plus rapide sur slow 4G
      }}
    >
      SAKATIA
    </motion.h1>
  )
}
```

---

## 🎬 Réduire les Animations

### Respecter prefers-reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

```jsx
// Vérifier la préférence dans Framer Motion
function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    const handler = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])
  
  return prefersReducedMotion
}

// Utilisation
function Hero() {
  const prefersReducedMotion = useReducedMotion()
  
  return (
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 1.2,
      }}
    >
      SAKATIA
    </motion.h1>
  )
}
```

---

## 💾 Lazy Loading

### Charger les images au scroll

```jsx
// Installer intersection-observer
npm install react-intersection-observer

// Composant
import { useInView } from 'react-intersection-observer'

export function LazyImage({ src, alt }) {
  const { ref, inView } = useInView({ triggerOnce: true })
  
  return (
    <img
      ref={ref}
      src={inView ? src : '/placeholder.jpg'}
      alt={alt}
      className="w-full"
    />
  )
}
```

---

## 🔍 Audit PageSpeed

### Google PageSpeed Insights

1. Allez sur https://pagespeed.web.dev
2. Entrez votre URL
3. Vérifiez les score (90+)

### Principaux problèmes à corriger

**LCP (Largest Contentful Paint)**
- ❌ Images non optimisées
- ✅ Solution: Compresser les images

**CLS (Cumulative Layout Shift)**
- ❌ Images sans dimensions définies
- ✅ Solution: Ajouter width/height aux images

**FID (First Input Delay)**
- ❌ Trop de JavaScript
- ✅ Solution: Réduire les animations

---

## 📊 Monitoring Réel

### Sentry (Error Tracking)

```bash
npm install @sentry/react
```

```jsx
// main.jsx
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: "https://your-sentry-dsn@sentry.io/...",
  environment: "production",
  tracesSampleRate: 1.0,
})

const App = Sentry.withProfiler(AppComponent)
```

### Gtag/Analytics

```jsx
// Mesurer les animations
useEffect(() => {
  gtag.event('animation_viewed', {
    animation_name: 'hero_fade_in',
    duration: 1200,
  })
}, [])
```

---

## ✅ Optimisation Finale

### Avant le déploiement

```bash
# 1. Build et test
npm run build
npm run preview

# 2. Vérifier la taille
du -h dist/

# 3. Lancer les tests PageSpeed
# - Desktop
# - Mobile
# - 4G throttling

# 4. Nettoyer les dépendances inutilisées
npm prune --production

# 5. Vérifier les bundle duplicates
npm ls | grep duplicates
```

---

## 🌍 Conseils Spécifiques Madagascar

1. **Compressez agressivement** - 4G peut être instable
2. **Offrez une image de secours** - Bas débit?
3. **Utilisez service workers** pour le cache
4. **Testez sur des vrais appareils** - Brandy Y5, Samsung A12, etc.
5. **Limitez les requêtes réseau** - Chaque requête compte

### Service Worker pour Cache

```js
// public/sw.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('sakatia-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/assets/main.css',
      ])
    })
  )
})
```

Enregistrez-le dans `main.jsx`:

```jsx
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
}
```

---

## 📞 Tools Recommandés

- **WebPageTest**: https://www.webpagetest.org
- **Lighthouse**: Intégré à Chrome DevTools
- **GTmetrix**: https://gtmetrix.com
- **Speedcurve**: https://speedcurve.com
- **Sentry**: https://sentry.io (Erreurs)

---

**Performance = Utilisateurs heureux** 🚀
