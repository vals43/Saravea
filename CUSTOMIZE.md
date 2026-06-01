# ✏️ Guide de Personnalisation - SAKATIA

Ce guide explique comment customiser tous les éléments de votre landing page SAKATIA.

---

## 🎨 1. Changer les Couleurs

### Palette de base

Modifiez `tailwind.config.js`:

```js
colors: {
  cream: '#FDFCF9',      // Fond principal
  charcoal: '#1A1A1A',   // Texte principal
  gold: '#C5A059',       // Accent
}
```

### Exemples de palettes alternatives

**Palette Sombre Luxe**
```js
cream: '#0A0A0A',        // Noir profond
charcoal: '#F5F5F5',     // Blanc cassé
gold: '#D4AF37',         // Or brillant
```

**Palette Tropicale**
```js
cream: '#FFFEF0',        // Beige chaud
charcoal: '#1A3A2A',     // Vert forêt
gold: '#E8B84B',         // Or tropical
```

**Palette Océan**
```js
cream: '#F0F8FF',        // Bleu très pâle
charcoal: '#001F3F',     // Bleu foncé
gold: '#00B4D8',         // Cyan
```

---

## 📝 2. Changer les Textes

### Titres et descriptions

#### Hero Section (`src/components/Hero.jsx`)

```jsx
<h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
  SAKATIA  {/* Changez ici */}
</h1>

<p className="text-lg md:text-2xl text-white/90 font-sans font-light tracking-wide mb-12">
  Artisanal Luxury Woven from Madagascar  {/* Et ici */}
</p>

<button>
  Discover Our Collections  {/* Et le bouton */}
</button>
```

#### Section About (`src/components/About.jsx`)

```jsx
<h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-charcoal mb-6">
  Paroles Tissées  {/* Titre */}
</h2>

<p className="text-lg md:text-xl font-sans text-charcoal/80 leading-relaxed">
  In the heart of Madagascar...  {/* Paragraphes */}
</p>
```

#### Gallery Section (`src/components/Gallery.jsx`)

```jsx
<h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-charcoal mb-6">
  Our Collections  {/* Titre */}
</h2>

// Collections:
const galleryItems = [
  {
    id: 1,
    title: 'LILAIA',        // Nom collection
    subtitle: 'Timeless Elegance',  // Description
  },
  // ...
]
```

#### Footer (`src/components/Footer.jsx`)

```jsx
<h3 className="text-3xl md:text-4xl font-serif font-bold text-gold mb-4">
  SAKATIA  {/* Nom brand */}
</h3>

<p className="font-sans text-cream/70 text-sm leading-relaxed">
  Ethical luxury crafted in Madagascar...  {/* Description */}
</p>

// Liens de navigation
<li><a href="#">LILAIA</a></li>
<li><a href="#">VAHINALA</a></li>
```

---

## 🖼️ 3. Remplacer les Images

### Où aller les chercher

- **Photos produits**: Utilisez vos vraies images de sacs SAKATIA
- **Image hero**: Une belle photo en paysage (1920x1080 min)
- **Image story**: Photo des artisans/processus
- **Images galerie**: 4+ photos de produits

### Comment remplacer

#### Étape 1: Préparer les images

Optimisez avec TinyPNG ou ImageOptim (< 200 KB chacune)

#### Étape 2: Placer dans `/public`

```
public/
├── hero-bag.jpg          ← À remplacer
├── story.jpg             ← À remplacer
├── lilaia-1.jpg          ← À remplacer
├── lilaia-2.jpg          ← À remplacer
├── vahinala-1.jpg        ← À remplacer
└── vahinala-2.jpg        ← À remplacer
```

#### Étape 3: Les images sont automatiquement utilisées

Les chemins sont fixes dans les composants. Remplacez juste les fichiers.

### Ajouter plus d'images à la galerie

Modifiez `src/components/Gallery.jsx`:

```jsx
const galleryItems = [
  {
    id: 1,
    image: '/lilaia-1.jpg',
    title: 'LILAIA',
    subtitle: 'Timeless Elegance',
    size: 'col-span-1 row-span-1'
  },
  {
    id: 2,
    image: '/lilaia-2.jpg',
    title: 'LILAIA',
    subtitle: 'Heritage Craft',
    size: 'col-span-1 md:col-span-1 row-span-2'  // Plus grand (2x)
  },
  {
    id: 5,
    image: '/lilaia-3.jpg',  // Nouvelle image
    title: 'LILAIA',
    subtitle: 'New Design',
    size: 'col-span-1 row-span-1'
  },
  // ...
]
```

---

## 🔗 4. Mettre à Jour les Liens

### WhatsApp (`src/components/WhatsAppButton.jsx`)

```jsx
const whatsappNumber = '+261347050000'  // Votre numéro

const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hello%20SAKATIA,%20I%20would%20like%20to%20know%20more%20about%20your%20collections.`
```

### Liens Sociaux (`src/components/Footer.jsx`)

```jsx
<a href="https://instagram.com/sakatia.madagascar" target="_blank">
  IG
</a>

<a href="https://facebook.com/sakatia" target="_blank">
  FB
</a>

<a href="https://twitter.com/sakatia" target="_blank">
  TW
</a>
```

### Email de contact

Ajoutez dans le Footer:

```jsx
<a href="mailto:contact@sakatia.com">
  contact@sakatia.com
</a>
```

---

## 🎯 5. Ajouter des Pages Supplémentaires

### Ajouter une page "À Propos"

#### Créer le composant

```jsx
// src/components/FullStory.jsx
export default function FullStory() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-cream">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl font-serif text-charcoal mb-12">
          Notre Histoire
        </h1>
        
        <div className="prose prose-lg">
          <p>Contenu détaillé sur SAKATIA...</p>
        </div>
      </div>
    </section>
  )
}
```

#### Utiliser dans App.jsx

```jsx
import FullStory from './components/FullStory'

export default function App() {
  return (
    <div>
      <Hero />
      <About />
      <FullStory />  {/* Nouvelle page */}
      <Gallery />
      <Footer />
    </div>
  )
}
```

---

## 🎬 6. Modifier les Animations

### Changer les vitesses

`src/components/Hero.jsx`:

```jsx
animate={{ scale: 1.05 }}
transition={{
  duration: 8,  // ← Changez ici (en secondes)
  repeat: Infinity,
  repeatType: 'reverse',
  ease: 'easeInOut'
}}
```

Options de durée:
- `duration: 4` → Plus rapide
- `duration: 8` → Normal
- `duration: 12` → Plus lent

### Désactiver les animations

Remplacez `<motion.div>` par `<div>`:

```jsx
// Avant (avec animation)
<motion.h1 animate={{ opacity: 1 }}>
  SAKATIA
</motion.h1>

// Après (sans animation)
<h1>
  SAKATIA
</h1>
```

### Ajouter une animation custom

```jsx
import { motion } from 'framer-motion'

<motion.button
  animate={{ rotate: 360 }}  // Rotation
  transition={{ duration: 2 }}
>
  Click me
</motion.button>

<motion.div
  animate={{ x: 100, y: 50 }}  // Position
  transition={{ type: 'spring', stiffness: 300 }}
>
  Spring effect
</motion.div>
```

---

## 🎨 7. Modifier les Polices

### Changer les polices Google

`index.html`:

```html
<!-- Avant -->
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- Après - Playfair Display pour titres, Lato pour body -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lato:wght@400;700&display=swap" rel="stylesheet">
```

`tailwind.config.js`:

```js
fontFamily: {
  serif: ['Playfair Display', 'serif'],      // Titres
  sans: ['Lato', 'sans-serif'],              // Body
}
```

### Autres polices Google élégantes

**Titres (Serif)**
- `Cormorant Garamond` (actuel)
- `Playfair Display`
- `Bodoni Moda`
- `Faustina`
- `Libre Baskerville`

**Body (Sans-serif)**
- `Montserrat` (actuel)
- `Inter`
- `Lato`
- `Raleway`
- `Work Sans`

---

## 🌐 8. Configurer le Domaine

### Meta tags (`index.html`)

```html
<title>SAKATIA - Luxury Raffia Bags from Madagascar</title>
<meta name="description" content="Handcrafted luxury raffia bags...">

<!-- Open Graph (partage sur réseaux) -->
<meta property="og:title" content="SAKATIA">
<meta property="og:description" content="Luxury bags...">
<meta property="og:image" content="/og-image.jpg">

<!-- Canonical URL -->
<link rel="canonical" href="https://sakatia.com">
```

---

## 📱 9. Optimiser pour Mobile

### Test sur mobile

```bash
npm run build
npm run preview
# Ouvrez sur votre téléphone: http://192.168.x.x:5173
```

### Espacement mobile

Réduisez le padding sur petit écran:

```jsx
// Avant
<section className="py-32 md:py-48">

// Après
<section className="py-16 md:py-32 lg:py-48">
```

### Taille des polices mobile

```jsx
// Avant
<h1 className="text-6xl md:text-7xl lg:text-8xl">

// Après - Plus lisible sur mobile
<h1 className="text-4xl md:text-6xl lg:text-8xl">
```

---

## 🔐 10. Ajouter des Formulaires

### Formulaire contact simple

```jsx
// src/components/ContactForm.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Envoyer à un service (Netlify Forms, Formspree, etc.)
    const response = await fetch('https://formspree.io/f/YOUR_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    
    if (response.ok) {
      alert('Message envoyé!')
      setFormData({ name: '', email: '', message: '' })
    }
  }

  return (
    <section className="py-32 px-6 bg-cream">
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border-2 border-charcoal"
        />
        
        <input
          type="email"
          name="email"
          placeholder="Votre email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border-2 border-charcoal"
        />
        
        <textarea
          name="message"
          placeholder="Votre message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          className="w-full px-4 py-2 border-2 border-charcoal"
        />
        
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          className="w-full py-3 bg-charcoal text-cream font-sans font-semibold"
        >
          Envoyer
        </motion.button>
      </form>
    </section>
  )
}
```

Service Formspree (gratuit):
1. Allez sur https://formspree.io
2. Créez un projet
3. Copiez l'ID dans le form
4. Fini!

---

## ✅ Checklist de Customisation

- [ ] Changer les couleurs (palette)
- [ ] Remplacer les images
- [ ] Mettre à jour les textes
- [ ] Configurer WhatsApp
- [ ] Ajouter les liens sociaux
- [ ] Changer les polices (optionnel)
- [ ] Configurer le domaine
- [ ] Tester sur mobile
- [ ] Ajouter analytics (Google)
- [ ] Préparer le déploiement

---

**Vous êtes prêt pour lancer! 🚀**
