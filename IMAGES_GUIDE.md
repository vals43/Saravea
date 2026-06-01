# 📷 Images Guide - SAKATIA Landing Page

Guide complet des images du site et comment les remplacer.

---

## 📍 Où Sont les Images?

Toutes les images sont dans le dossier: **`public/`**

```
public/
├── hero-bag.jpg          ← Hero section (1920x1080+)
├── story.jpg             ← About section (800x600+)
├── lilaia-1.jpg          ← Gallery item 1 (400x400+)
├── lilaia-2.jpg          ← Gallery item 2 (400x600+)
├── vahinala-1.jpg        ← Gallery item 3 (400x400+)
└── vahinala-2.jpg        ← Gallery item 4 (400x400+)
```

---

## 🎭 1. HERO IMAGE - `hero-bag.jpg`

### Utilisation
```
src/components/Hero.jsx, ligne ~20
<motion.img
  src="/hero-bag.jpg"
  alt="SAKATIA luxury raffia bag on ocean"
  ...
/>
```

### Spécifications
- **Aspect Ratio**: 16:9 (landscape)
- **Recommandé**: 1920x1080 (ou plus grand)
- **Taille fichier**: 150-200 KB
- **Format**: JPG optimisé
- **Objet**: Sac raphia sur l'océan (ou similar luxury shot)
- **Style**: Photo produit haute couture, éclairage natural, couleurs chaudes/froides

### Conseils
✅ Beau contraste entre le sac et le fond  
✅ Couleurs vibrantes (bleu océan, sac coloré)  
✅ Composition équilibrée  
✅ Pas trop d'éléments (minimaliste)  
❌ Éviter: Fond blanc simple (trop plat)

### Comment remplacer
1. Préparerer votre image (1920x1080 minimum)
2. Optimisez avec TinyPNG (< 200 KB)
3. Enregistrez sous le nom exact: `hero-bag.jpg`
4. Placez dans le dossier `public/`
5. Actualisez le navigateur (F5)

---

## 📖 2. STORY IMAGE - `story.jpg`

### Utilisation
```
src/components/About.jsx, ligne ~46
<img
  src="/story.jpg"
  alt="Madagascar artisan crafting raffia bags"
  ...
/>
```

### Spécifications
- **Aspect Ratio**: 4:3 ou 1:1
- **Recommandé**: 800x600 ou 800x800
- **Taille fichier**: 100-150 KB
- **Format**: JPG optimisé
- **Objet**: Artisans tissant des sacs (documentaire)
- **Style**: Photo authentique, mains au travail, lumière naturelle

### Conseils
✅ Montre le processus créatif  
✅ Personnes authentiques  
✅ Lumière chaude et naturelle  
✅ Détails visibles du travail  
❌ Éviter: Image de stock générique

### Quoi montrer
- Mains tissant le raphia
- Atelier traditionnel
- Artisan concentré
- Détails du métier
- Environnement Madagascar (nature)

---

## 🖼️ 3-6. GALLERY IMAGES

### 3. LILAIA - Item 1 (`lilaia-1.jpg`)

```
src/components/Gallery.jsx, ligne ~35
id: 1,
image: '/lilaia-1.jpg',
title: 'LILAIA',
subtitle: 'Timeless Elegance',
size: 'col-span-1 row-span-1'  ← Carré normal
```

**Specs**: 400x400 min, < 150 KB  
**Objet**: Sac LILAIA (photo produit)  
**Style**: Studio professionnel, fond clean

### 4. LILAIA - Item 2 (`lilaia-2.jpg`)

```
src/components/Gallery.jsx, ligne ~43
id: 2,
image: '/lilaia-2.jpg',
title: 'LILAIA',
subtitle: 'Heritage Craft',
size: 'col-span-1 md:col-span-1 row-span-2'  ← 2x plus grand (vertical)
```

**Specs**: 400x800 min, < 150 KB (portrait)  
**Objet**: Sac LILAIA (variante)  
**Style**: Portrait/vertical pour Masonry

### 5. VAHINALA - Item 1 (`vahinala-1.jpg`)

```
src/components/Gallery.jsx, ligne ~51
id: 3,
image: '/vahinala-1.jpg',
title: 'VAHINALA',
subtitle: 'Natural Beauty',
size: 'col-span-1 row-span-1'  ← Carré normal
```

**Specs**: 400x400 min, < 150 KB  
**Objet**: Sac VAHINALA  
**Style**: Vue directe, bonne présentation

### 6. VAHINALA - Item 2 (`vahinala-2.jpg`)

```
src/components/Gallery.jsx, ligne ~59
id: 4,
image: '/vahinala-2.jpg',
title: 'VAHINALA',
subtitle: 'Artisan Touch',
size: 'col-span-1 row-span-1'  ← Carré normal
```

**Specs**: 400x400 min, < 150 KB  
**Objet**: Sac VAHINALA (détails/variante)  
**Style**: Détails du tissage, texture visible

---

## 🎯 Recommandations par Produit

### LILAIA Collection
Collection élégante et intemporelle
- Couleurs: Naturels, crèmes, or
- Style: Classique, sophistiqué
- Position: Items 1-2 (gauche/haut de la galerie)
- Thème: Heritage, tradition

### VAHINALA Collection
Collection naturelle et authentique
- Couleurs: Natifs, verts, naturels
- Style: Organique, brut
- Position: Items 3-4 (droite/bas de la galerie)
- Thème: Beauté naturelle, artisanat

---

## 🔄 Processus de Remplacement

### Étape 1: Préparer l'Image

```
┌──────────────────────────────────┐
│ 1. Prendre la photo              │
│    - Bonne lumière               │
│    - Composition nette           │
│    - Aspect ratio correct        │
│                                  │
│ 2. Éditer (optionnel)            │
│    - Couleurs                    │
│    - Contraste                   │
│    - Crop/dimensions             │
│                                  │
│ 3. Renommer                      │
│    - Exemple: hero-bag.jpg       │
│    - Exactement le bon nom       │
│    - Vérifier la casse           │
│                                  │
│ 4. Compresser                    │
│    - Utiliser TinyPNG ou similar │
│    - Objectif: < 200 KB          │
│    - Vérifier la qualité         │
│                                  │
│ 5. Placer dans public/           │
│    - Localisation: /public/      │
│    - Recharger le navigateur     │
│    - Vérifier l'affichage        │
│                                  │
└──────────────────────────────────┘
```

### Étape 2: Optimiser (IMPORTANT!)

#### Option A: TinyPNG (en ligne, gratuit)
1. Allez sur https://tinypng.com
2. Uploadez votre image
3. Téléchargez la version optimisée
4. Renommez (ex: `hero-bag.jpg`)

#### Option B: ImageMagick (CLI)
```bash
convert input.jpg -quality 80 -strip hero-bag.jpg
```

#### Option C: ImageOptim (macOS/Linux)
```bash
brew install imageoptim-cli
imageoptim public/hero-bag.jpg
```

#### Option D: HEIC to JPG (si nécessaire)
```bash
# macOS
sips -s format jpg "input.heic" --out "hero-bag.jpg"

# Ou en ligne: https://convertio.co/heic-jpg/
```

### Étape 3: Placer dans `/public/`

```bash
# Placer vos fichiers
cp hero-bag.jpg /path/to/project/public/
cp story.jpg /path/to/project/public/
cp lilaia-1.jpg /path/to/project/public/
# ... etc
```

### Étape 4: Vérifier

```bash
# Démarrer le serveur
npm run dev

# Visitez http://localhost:5173
# Vérifiez que les images s'affichent correctement
```

---

## 📊 Résolution Recommandée

```
HERO IMAGE (hero-bag.jpg)
├─ Minimum: 1920x1080
├─ Idéal: 2560x1440 (2K)
├─ Rapport: 16:9 (landscape)
└─ Fichier: 150-200 KB JPG

STORY IMAGE (story.jpg)
├─ Minimum: 800x600
├─ Idéal: 1200x900 (3:2)
├─ Rapport: 4:3 ou 1:1
└─ Fichier: 100-150 KB JPG

GALLERY ITEMS (lilaia-*, vahinala-*)
├─ Minimum: 400x400
├─ Idéal: 800x800
├─ Items hauts: Carré ou paysage
├─ Items hauts (2x): Portrait (800x1200)
└─ Fichier: 100-150 KB JPG chacun
```

---

## 🎨 Style & Branding

### Cohérence Visuelle
✅ Même style photo partout  
✅ Même palette de couleurs  
✅ Même type d'éclairage  
✅ Même style de composition  

### Conseils Photographiques

**Lumière:**
- Préférez la lumière naturelle (fenêtre)
- Évitez les ombres dures
- Golden hour (sunrise/sunset) = meilleur

**Composition:**
- Rule of thirds (diviser en 9 cases)
- Espace libre (breathing room)
- Focus sur le sujet principal
- Pas de distractions en arrière-plan

**Produits (sacs):**
- Montrez la texture du raphia
- Détails des coutures
- Dimensionnalité (3D)
- Usages (sur l'épaule, tenu en main)

**Personnes:**
- Authenticité (vrais artisans)
- Mains au travail
- Concentration et fierté
- Environnement Madagascar

---

## 🚀 Alternatives Rapides

Si vous n'avez pas d'images immédiatement:

### Stock Photos Gratuits
- **Pexels**: https://pexels.com (gratuit, qualité haute)
- **Unsplash**: https://unsplash.com (gratuit, large choix)
- **Pixabay**: https://pixabay.com (gratuit, pas de crédits)

**Cherchez**: "raffia bags", "Madagascar artisan", "woven luxury"

### Générer des Images (AI)
- **Midjourney**: https://midjourney.com (payant, très bon)
- **DALL-E**: https://openai.com/dall-e (payant)
- **Stable Diffusion**: https://stablediffusionweb.com (gratuit)

**Prompt exemple:**
```
"Luxury handwoven raffia tote bag in cream color, 
artisanal Madagascar craftsmanship, professional 
product photography, high-end fashion, studio lighting, 
white background"
```

---

## 📝 Checklist Images

- [ ] **Hero image** (hero-bag.jpg)
  - [ ] 1920x1080+ pixels
  - [ ] < 200 KB
  - [ ] Renommé correctement
  - [ ] Placé dans `public/`
  - [ ] Affichage vérifié

- [ ] **Story image** (story.jpg)
  - [ ] 800x600+ pixels
  - [ ] < 150 KB
  - [ ] Renommé correctement
  - [ ] Placé dans `public/`
  - [ ] Affichage vérifié

- [ ] **Gallery images** (lilaia-1, lilaia-2, vahinala-1, vahinala-2)
  - [ ] 400x400+ pixels (400x800 pour item haut)
  - [ ] < 150 KB chacun
  - [ ] Renommés correctement
  - [ ] Placés dans `public/`
  - [ ] Affichage vérifié
  - [ ] Cohérence visuelle

---

## 🔧 Dépannage Images

### Q: L'image ne s'affiche pas
**A:**
1. Vérifiez le nom (casse sensible: `hero-bag.jpg` pas `Hero-bag.JPG`)
2. Vérifiez le chemin (`/public/` et chemins en `/hero-bag.jpg`)
3. Rechargez le navigateur (Ctrl+F5 hard refresh)
4. Vérifiez la console (F12 → Console)

### Q: L'image est floue
**A:**
1. Utilisez une résolution plus grande (minimum 2x)
2. Vérifiez la compression TinyPNG

### Q: L'image met du temps à charger
**A:**
1. Réduisez la taille fichier (TinyPNG)
2. Utilisez WebP au lieu de JPG
3. Testez sur réseau lent (DevTools → Network throttling)

### Q: Les couleurs ne sont pas bonnes
**A:**
1. Vérifiez le profil couleur (sRGB)
2. Éditez dans un vrai éditeur (Photoshop, Lightroom)
3. Testez sur plusieurs navigateurs

---

## 💡 Optimisation Bonus

### Format WebP (Plus petit, meilleure qualité)
```jsx
// Dans le composant (optionnel)
<picture>
  <source srcSet="/hero-bag.webp" type="image/webp" />
  <img src="/hero-bag.jpg" alt="..." />
</picture>
```

Convertir JPG → WebP:
```bash
cwebp -q 80 hero-bag.jpg -o hero-bag.webp
```

### Lazy Loading (Optionnel)
```jsx
<img
  src="/story.jpg"
  loading="lazy"  // ← Charge au scroll
  alt="..."
/>
```

---

## 📚 Ressources Images

### Édition Gratuite
- **Canva**: https://canva.com (design simple)
- **GIMP**: https://gimp.org (Photoshop gratuit)
- **Pixlr**: https://pixlr.com (en ligne)

### Compression
- **TinyPNG**: https://tinypng.com (meilleur)
- **Compressor.io**: https://compressor.io
- **Squoosh**: https://squoosh.app (Google)

### Conversion Formats
- **CloudConvert**: https://cloudconvert.com
- **FFmpeg**: https://ffmpeg.org (CLI)

---

## ✅ Final Checklist

Avant de déployer:

- [ ] Toutes 6 images remplacées ✅
- [ ] Tailles correctes (min specs) ✅
- [ ] Fichiers < 200 KB ✅
- [ ] Noms exacts (casse sensible) ✅
- [ ] Dans `public/` folder ✅
- [ ] S'affichent correctement ✅
- [ ] Pas de "404 not found" errors ✅
- [ ] Pas d'images cassées en console ✅
- [ ] Performance Lighthouse > 90 ✅

---

**Images Guide Complete!**

🎯 **Prochaines Étapes:**
1. Préparer vos 6 images
2. Optimiser avec TinyPNG
3. Placer dans `/public/`
4. Tester localement
5. Déployer!

---

*High-quality images = High-quality brand 📸*
