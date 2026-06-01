# 🎯 START HERE - SAKATIA Landing Page

Bienvenue! Voici votre guide complet pour démarrer.

---

## 📖 Qu'est-ce que C'est?

Une **landing page luxury** pour SAKATIA, marque de sacs en raphia artisanaux de Madagascar.

**Technos**: React + Vite + Tailwind CSS + Framer Motion  
**Déploiement**: Vercel (gratuit)  
**Temps de setup**: 5-10 minutes  

---

## 🚀 Démarrage Ultra-Rapide (5 min)

### 1. Installer
```bash
npm install
```

### 2. Lancer en local
```bash
npm run dev
```
→ Visitez http://localhost:5173

### 3. Customiser (3 choses essentielles)

#### ✏️ A) Numéro WhatsApp
**Fichier**: `src/components/WhatsAppButton.jsx` (ligne ~5)
```jsx
const whatsappNumber = '+261347050000'  // ← Changez ce numéro
```

#### 📷 B) Images
**Dossier**: `public/`  
Remplacez les 6 images JPG par les vôtres

#### 📝 C) Textes
**Fichiers**: `src/components/Hero.jsx`, `About.jsx`, `Gallery.jsx`, `Footer.jsx`  
Cherchez et remplacez le texte

### 4. Tester
```bash
npm run build
npm run preview
```

### 5. Déployer
```bash
npm install -g vercel
vercel
```

✅ **Fait! Votre site est en ligne.**

---

## 📚 Quelle Documentation Lire?

Choisissez selon votre besoin:

```
┌─ Je veux commencer rapidement
│  └→ QUICKSTART.md (5-10 min)
│
├─ Je veux installer complètement
│  └→ INSTALL.md (détail complet)
│
├─ Je veux customiser/modifier
│  └→ CUSTOMIZE.md (guide complet)
│
├─ Je veux déployer
│  └→ DEPLOY.md (tous les hébergeurs)
│
├─ Je veux optimiser pour mobile
│  └→ MOBILE_OPTIMIZATION.md (4G Madagascar)
│
├─ Je veux comprendre le projet
│  └→ PROJECT.md (architecture complète)
│
└─ Je veux voir tout
   └→ README.md (vue générale)
```

---

## 🎨 Design System (Couleurs, Polices)

### Palette
- **Crème**: #FDFCF9 (fond)
- **Charcoal**: #1A1A1A (texte)
- **Gold**: #C5A059 (accent)

### Polices
- **Titres**: Cormorant Garamond (serif)
- **Corps**: Montserrat (sans-serif)

**Où changer?** `tailwind.config.js`

---

## 📁 Fichiers Importants

```
À CUSTOMISER IMMÉDIATEMENT:
├── src/components/Hero.jsx      ← Titre, description hero
├── src/components/About.jsx     ← Section histoire
├── src/components/Gallery.jsx   ← Collections LILAIA/VAHINALA
├── src/components/Footer.jsx    ← Liens, description
├── src/components/WhatsAppButton.jsx ← Numéro WhatsApp
└── public/*.jpg                 ← Images (6 fichiers)

À MODIFIER POUR DEVOPS:
├── package.json                 ← Dépendances
├── tailwind.config.js           ← Couleurs, polices
├── vite.config.js               ← Configuration build
└── index.html                   ← Meta tags SEO
```

---

## ⚡ Commandes Principales

```bash
npm run dev       # Lancer serveur local (http://localhost:5173)
npm run build     # Créer build optimisé
npm run preview   # Prévisualiser le build
```

---

## 🌐 Structure du Site

```
🏠 HERO
└─ Titre "SAKATIA"
  └─ Image background avec zoom lent
  └─ Bouton "Discover"

📖 ABOUT ("Paroles Tissées")
└─ Image artisans (gauche)
└─ Texte story (droite, décalé)

🖼️ GALLERY
└─ LILAIA (2 images)
└─ VAHINALA (2 images)
└─ Masonry layout responsive

🔗 FOOTER
└─ Branding, liens, socials

🔴 WHATSAPP BUTTON
└─ Flottant en bas à droite
```

---

## 🎯 Checklist Pré-Launch

- [ ] `npm install` (dépendances)
- [ ] `npm run dev` (serveur local)
- [ ] Changer WhatsApp number
- [ ] Remplacer images (public/)
- [ ] Customiser textes (components/)
- [ ] Tester sur mobile
- [ ] `npm run build` (build final)
- [ ] `npm run preview` (test build)
- [ ] Déployer (vercel / netlify)

---

## ❓ Questions Fréquentes

### Q: Où changer le titre du site?
**A**: `src/components/Hero.jsx` ligne ~23

### Q: Où sont les images?
**A**: Dossier `public/` (remplacez hero-bag.jpg, story.jpg, lilaia-*.jpg, vahinala-*.jpg)

### Q: Comment ajouter ma collection?
**A**: Modifiez `src/components/Gallery.jsx` (variable `galleryItems`)

### Q: Comment changer les couleurs?
**A**: `tailwind.config.js` (section `colors`)

### Q: Comment déployer?
**A**: `DEPLOY.md` (tous les hébergeurs détaillés)

### Q: Comment optimiser les images?
**A**: `MOBILE_OPTIMIZATION.md` (guide complet)

---

## 🔗 Liens Utiles

### Hosting (Gratuit et facile)
- **Vercel** (Recommandé): https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com

### Documentation Projet
- README.md - Vue générale
- QUICKSTART.md - Démarrage 5 min
- CUSTOMIZE.md - Toutes modifications
- DEPLOY.md - Tous les déploiements

### Documentation Externe
- Vite: https://vitejs.dev
- React: https://react.dev
- Tailwind: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion

---

## 🎁 Bonus: Tips & Tricks

### Astuce 1: Tester sur téléphone
```bash
npm run dev
# Trouvez votre IP: ipconfig (Windows) ou ifconfig (Mac)
# Allez sur: http://192.168.x.x:5173 depuis le téléphone
```

### Astuce 2: Voir la taille du bundle
```bash
npm run build
du -h dist/  # macOS/Linux
```

### Astuce 3: Réinitialiser après erreur
```bash
rm -rf node_modules package-lock.json
npm install
```

### Astuce 4: Activer Git pour versionning
```bash
git init
git add .
git commit -m "Initial commit - SAKATIA landing"
git remote add origin https://github.com/YOUR_USERNAME/sakatia-landing.git
git push -u origin main
```

---

## 📞 Besoin d'Aide?

### Erreurs Courantes

**❌ "port 5173 already in use"**
```bash
npm run dev -- --port 5174  # Utiliser port 5174
```

**❌ "Module not found"**
```bash
rm -rf node_modules
npm install
```

**❌ "Images broken après déploiement"**
- Vérifiez les chemins (commencent par `/`)
- Vérifiez que les fichiers sont dans `public/`

### Support
- Lire les docs (README.md, CUSTOMIZE.md, etc.)
- Vérifier la console du navigateur (F12)
- Stack Overflow (search: react vite tailwindcss)

---

## 🎯 Prochaines Étapes

### Immédiate (1er jour)
1. ✅ Setup local (`npm install`, `npm run dev`)
2. ✅ Customiser base (WhatsApp, images, textes)
3. ✅ Tester en local

### Court Terme (1-2 jours)
4. ✅ Lire CUSTOMIZE.md pour plus de mods
5. ✅ Ajouter Google Analytics (optionnel)
6. ✅ Tester SEO (Google PageSpeed)

### Moyen Terme (1 semaine)
7. ✅ Déployer sur Vercel
8. ✅ Configurer domaine personnalisé
9. ✅ Ajouter HTTPS (auto avec Vercel)

### Long Terme (optionnel)
10. ✅ Ajouter formulaire de contact
11. ✅ Intégrer e-commerce
12. ✅ Ajouter blog

---

## 🌟 Highlights du Projet

✨ **Minimaliste luxe** - Design galerie d'art  
✨ **Mobile-first** - Parfait pour 4G  
✨ **Production-ready** - Deploy en 1 clic  
✨ **Animations fluides** - Framer Motion pro  
✨ **Personalisable** - Couleurs, polices, layout  
✨ **Documenté** - 7 guides complètes  
✨ **Performance** - Bundle < 2 MB  

---

## 📊 Feuille de Route

```
SAKATIA Landing Page Roadmap

Phase 1: Foundation (✅ DONE)
├─ React + Vite setup
├─ Tailwind CSS configured
├─ Framer Motion integrated
└─ 6 Images generated

Phase 2: Customization (⏳ YOUR TURN)
├─ Replace images
├─ Update texts
├─ Add WhatsApp number
├─ Configure colors
└─ Add social links

Phase 3: Launch (🚀 READY TO GO)
├─ npm run build
├─ npm run preview
├─ Deploy to Vercel
├─ Setup domain
└─ Add analytics

Phase 4: Growth (🌟 OPTIONAL)
├─ Contact form
├─ Newsletter signup
├─ Blog integration
└─ E-commerce
```

---

## ✅ Verification Finale

Assurez-vous que vous avez:

- [ ] Node.js installé (`node --version`)
- [ ] npm/pnpm fonctionnel (`npm --version`)
- [ ] Accès aux fichiers du projet
- [ ] Éditeur de code (VS Code recommandé)
- [ ] Navigateur web (Chrome/Firefox)
- [ ] Connexion Internet (pour dépendances)

---

## 🎉 Vous Êtes Prêt!

**Commencez par:**

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur
npm run dev

# 3. Ouvrir http://localhost:5173 dans le navigateur
```

Puis consultez:
- **QUICKSTART.md** pour les 5 prochaines minutes
- **CUSTOMIZE.md** pour tous les changements
- **DEPLOY.md** pour la mise en production

---

## 📝 Notes Importantes

> ⚠️ **Avant de Déployer:**
> - Remplacez les images placeholder
> - Mettez à jour le numéro WhatsApp
> - Testez sur mobile (F12 → Device toggle)
> - Vérifiez les liens sociaux

> 💡 **Conseil:**
> - Utilisez Git pour versionner
> - Déployez avec Vercel (le meilleur pour Vite)
> - Ajoutez Google Analytics (gratuit)

> ✨ **Performance:**
> - Images < 200 KB chacune
> - Build < 2 MB
> - FCP < 2s, LCP < 2.5s

---

## 🌍 Contact & Support

Besoin d'aide? Consultez:
- 📚 Documentations du projet (7 fichiers MD)
- 🔗 Documentation officielle (Vite, React, Tailwind)
- 🤔 Stack Overflow avec tags: react, vite, tailwindcss
- 🐛 GitHub Issues (si repo GitHub)

---

## 🚀 C'est Parti!

```bash
npm install && npm run dev
# Puis visitez http://localhost:5173
```

**Bon développement! 🎨**

---

**SAKATIA Landing Page**  
*Luxury Raffia Bags from Madagascar*  
Made with ❤️ for Ethical Fashion

**[→ QUICKSTART.md]** pour commencer immédiatement  
**[→ CUSTOMIZE.md]** pour personnaliser  
**[→ DEPLOY.md]** pour déployer
