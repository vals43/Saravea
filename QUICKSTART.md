# 🚀 Démarrage Rapide - SAKATIA Landing Page

5 minutes pour commencer. Suivez ce guide étape par étape.

---

## ✨ Sommaire Rapide

```
1. Installer les dépendances    (1 min)
2. Lancer le serveur de dev    (30 sec)
3. Customiser le contenu       (2 min)
4. Voir en live                 (1 min)
5. Déployer                     (30 sec)
```

---

## 1️⃣ Installation

### Prérequis
- ✅ Node.js 16+ installé ([nodejs.org](https://nodejs.org))
- ✅ Accès au terminal/cmd

### Installation des dépendances

```bash
# Naviguez dans le dossier du projet
cd sakatia-landing

# Installez les dépendances (choisissez l'une des 3 options)
npm install        # npm
pnpm install       # pnpm (plus rapide, recommandé)
yarn install       # yarn
```

✅ **Fait!** Les librairies (React, Vite, Tailwind, Framer Motion) sont installées.

---

## 2️⃣ Lancer le Serveur de Développement

```bash
npm run dev
# ou
pnpm dev
```

Vous devriez voir:
```
VITE v4.3.9  ready in 245 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

🎉 **Votre site est live!** Ouvrez http://localhost:5173 dans le navigateur.

---

## 3️⃣ Customiser (Les 3 Choses Importantes)

### A) Changer le numéro WhatsApp

**Fichier**: `src/components/WhatsAppButton.jsx`

```jsx
// Ligne 5, remplacez:
const whatsappNumber = '+261347050000'

// Par votre numéro (ex: Madagascar)
const whatsappNumber = '+261340000000'  // ← votre numéro
```

### B) Remplacer les images

**Dossier**: `public/`

Remplacez ces fichiers par VOS images de sacs:
- ✏️ `hero-bag.jpg` → Photo hero/banner
- ✏️ `story.jpg` → Photo artisans
- ✏️ `lilaia-1.jpg`, `lilaia-2.jpg` → Collection LILAIA
- ✏️ `vahinala-1.jpg`, `vahinala-2.jpg` → Collection VAHINALA

**Conseil**: Compressez avec [TinyPNG](https://tinypng.com) (< 200 KB chacune)

### C) Changer les textes

**Fichier**: `src/components/Hero.jsx` (ligne ~23)

```jsx
<h1>SAKATIA</h1>           // Changez le titre
<p>Artisanal Luxury...</p>  // Changez la description
```

**Pareil pour:**
- `src/components/About.jsx` (section histoire)
- `src/components/Gallery.jsx` (noms collections)
- `src/components/Footer.jsx` (liens, description)

---

## 4️⃣ Voir les Changements en Direct

Sauvegardez votre fichier (Ctrl+S) → Le navigateur se met à jour automatiquement ✨

**Hot Module Replacement = Zéro refresh!**

---

## 5️⃣ Déployer (Gratuit et Facile)

### Option A: Vercel (RECOMMANDÉ) ⭐

```bash
npm install -g vercel
vercel
```

Suivez le wizard. Vercel déploiera en 30 secondes.

**Avantages:**
- Gratuit
- Performance optimale
- Déploiement auto à chaque push Git
- Domaine personnalisé inclus

### Option B: Netlify

```bash
npm run build
# Drag & drop le dossier 'dist' sur netlify.com
```

### Option C: GitHub Pages

```bash
git push
# Configure GitHub Actions pour auto-déployer
```

---

## 📝 Structure des Fichiers Clés

```
sakatia-landing/
├── public/                  ← Remplacez les images ici
│   ├── hero-bag.jpg
│   ├── story.jpg
│   └── lilaia-1.jpg, lilaia-2.jpg, vahinala-1.jpg, vahinala-2.jpg
│
├── src/
│   ├── components/
│   │   ├── Hero.jsx        ← Changez le titre/description hero
│   │   ├── About.jsx       ← Section "Paroles Tissées"
│   │   ├── Gallery.jsx     ← Collection LILAIA/VAHINALA
│   │   ├── Footer.jsx      ← Liens sociaux, contact
│   │   └── WhatsAppButton.jsx ← Numéro WhatsApp
│   │
│   ├── App.jsx             ← Composant racine
│   ├── main.jsx            ← Point d'entrée
│   └── index.css           ← Styles globaux
│
├── index.html              ← Meta tags SEO
├── package.json            ← Dépendances
├── tailwind.config.js      ← Couleurs, polices
├── vite.config.js          ← Configuration Vite
└── README.md               ← Documentation complète
```

---

## 🎨 Personnalisations Rapides

### Changer les couleurs

**Fichier**: `tailwind.config.js`

```js
colors: {
  cream: '#FDFCF9',    // Fond blanc cassé
  charcoal: '#1A1A1A', // Texte noir
  gold: '#C5A059',     // Accent doré
}
```

Exemples de couleurs alternatives:
- Bleu classique: `#2E5984`
- Vert nature: `#3D5A3D`
- Rose luxe: `#C44569`

### Changer les polices

**Fichier**: `tailwind.config.js` (ligne ~33)

```js
fontFamily: {
  serif: ['Cormorant Garamond', 'serif'],  // Titres
  sans: ['Montserrat', 'sans-serif'],      // Texte
}
```

Remplacez par:
- Playfair Display, Bodoni Moda (titres)
- Inter, Raleway, Work Sans (corps)

### Réduire les animations

**Fichier**: `src/components/Hero.jsx`

Changez `duration: 8` en `duration: 2` pour des animations plus rapides.

---

## 🐛 Troubleshooting Rapide

### Q: Erreur "Cannot find module"
```bash
# Solution: Réinstallez les dépendances
rm -rf node_modules package-lock.json
npm install
```

### Q: Les images ne s'affichent pas
- ✅ Vérifiez que les fichiers sont dans `public/`
- ✅ Vérifiez les noms exacts (respect casse)

### Q: Le bouton WhatsApp ne marche pas
- ✅ Vérifiez le numéro (+261...)
- ✅ Vérifiez que WhatsApp est installé

### Q: Blanc écran au déploiement
- ✅ Ouvrez DevTools (F12) → Console
- ✅ Vérifiez les erreurs

---

## 🚀 Prochaines Étapes

### Après le déploiement

1. **Ajouter un domaine personnalisé**
   - Chez votre registrar (GoDaddy, Namecheap)
   - Pointerez vers Vercel/Netlify

2. **Configurer Google Analytics**
   - Allez sur google.com/analytics
   - Ajoutez le code dans `index.html`

3. **Soumettre à Google Search Console**
   - Allez sur search.google.com/search-console
   - Soumettez votre sitemap

4. **Ajouter un formulaire de contact**
   - Utilisez Formspree, Netlify Forms ou Mailjet

5. **Optimiser les images**
   - Compressez avec TinyPNG
   - Convertissez en WebP

---

## 📚 Documentation Complète

Pour plus de détails, consultez:

- **README.md** → Vue générale du projet
- **CUSTOMIZE.md** → Guide complet de personnalisation
- **DEPLOY.md** → Guide de déploiement détaillé
- **MOBILE_OPTIMIZATION.md** → Optimisation 4G Madagascar

---

## 💡 Conseils Pro

### 1️⃣ Utilisez Git
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/sakatia-landing.git
git push -u origin main
```

### 2️⃣ Activez les pré-commit checks
```bash
npm install --save-dev husky lint-staged
npx husky install
```

### 3️⃣ Testez sur mobile
```bash
npm run preview
# Ouvrez sur votre téléphone: http://votre-ip:5173
```

### 4️⃣ Mesurez les performances
Utilisez Chrome DevTools → Lighthouse (F12)

---

## 🎯 Checklist 5-Min Setup

- [ ] ✅ `npm install`
- [ ] ✅ `npm run dev`
- [ ] ✅ Changer WhatsApp number
- [ ] ✅ Remplacer images
- [ ] ✅ Customiser textes
- [ ] ✅ Vérifier en local
- [ ] ✅ `npm run build`
- [ ] ✅ Déployer sur Vercel/Netlify

**Fait!** 🎉

---

## 🌐 URL de Déploiement

Après déploiement:
```
Vercel:  https://sakatia-landing.vercel.app
Netlify: https://sakatia-landing.netlify.app
GitHub:  https://username.github.io/sakatia-landing
```

---

## 📞 Support Rapide

**Erreur?** Vérifiez la console (F12 → Console tab)

**Questions?** Consultez:
- Vite Docs: vitejs.dev
- React Docs: react.dev
- Tailwind Docs: tailwindcss.com
- Framer Motion: framer.com/motion

---

**Vous êtes prêt! Lancez votre site SAKATIA! 🚀**

*Made with ❤️ for SAKATIA*
