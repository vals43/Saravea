# 📦 Installation Complète - SAKATIA Landing Page

Guide étape par étape pour installer et configurer le projet SAKATIA.

---

## ✅ Prérequis

Avant de commencer, vérifiez que vous avez:

1. **Node.js** (v16 ou plus)
   - Téléchargez: https://nodejs.org
   - Vérifiez: `node --version` dans le terminal
   - Devrait afficher: `v18.x.x` ou `v20.x.x`

2. **npm, pnpm ou yarn**
   - npm: Inclus avec Node.js
   - pnpm: `npm install -g pnpm`
   - yarn: `npm install -g yarn`

3. **Git** (optionnel mais recommandé)
   - Téléchargez: https://git-scm.com
   - Vérifiez: `git --version`

4. **Un éditeur de code**
   - VS Code: https://code.visualstudio.com (recommandé)
   - Sublime Text, Atom, WebStorm, etc.

---

## 🚀 Installation Complète

### Étape 1: Cloner ou télécharger le projet

#### Option A: Avec Git
```bash
git clone <repo-url> sakatia-landing
cd sakatia-landing
```

#### Option B: Sans Git
1. Téléchargez le ZIP du repo
2. Décompressez-le
3. Ouvrez le terminal dans ce dossier

### Étape 2: Installer les dépendances

Exécutez **UNE SEULE** des commandes suivantes:

```bash
# Option 1: npm (standard)
npm install

# Option 2: pnpm (plus rapide, recommandé)
pnpm install

# Option 3: yarn (alternative)
yarn install
```

**⏳ Ça peut prendre 2-5 minutes** selon votre connexion Internet.

Vous devriez voir:
```
added XXX packages in XX.XXs
```

### Étape 3: Vérifier l'installation

```bash
npm --version
node --version
```

Continuez si tout affiche un numéro de version.

---

## 🎮 Lancer le serveur de développement

```bash
npm run dev
# ou
pnpm dev
```

Vous devriez voir:
```
  VITE v4.3.9  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ **Succès!** Le site tourne maintenant.

---

## 🌐 Accéder au site en local

### Sur votre ordinateur

1. Ouvrez votre navigateur (Chrome, Firefox, Safari, Edge)
2. Allez sur: http://localhost:5173
3. Vous devriez voir la landing page SAKATIA

### Sur votre téléphone

1. Trouvez votre IP locale:
   ```bash
   # macOS/Linux
   ipconfig getifaddr en0
   
   # Windows
   ipconfig
   ```
   Vous verrez quelque chose comme: `192.168.x.x`

2. Sur votre téléphone, allez sur: `http://192.168.x.x:5173`

---

## ✏️ Customisation de Base

Avant de déployer, faites ces 3 changements essentiels:

### 1. Changer le numéro WhatsApp

**Fichier**: `src/components/WhatsAppButton.jsx`
- Ligne ~5
- Remplacez `+261347050000` par votre numéro

### 2. Remplacer les images

**Dossier**: `public/`
- `hero-bag.jpg`
- `story.jpg`
- `lilaia-1.jpg`, `lilaia-2.jpg`
- `vahinala-1.jpg`, `vahinala-2.jpg`

### 3. Mettre à jour les textes

**Fichiers**:
- `src/components/Hero.jsx` (titre, description)
- `src/components/About.jsx` (histoire)
- `src/components/Gallery.jsx` (noms collections)
- `src/components/Footer.jsx` (liens, description)

---

## 🏗️ Structure du Projet

```
sakatia-landing/
│
├── public/                      # Fichiers statiques
│   ├── hero-bag.jpg            # Image hero
│   ├── story.jpg               # Image story
│   └── lilaia-*.jpg, vahinala-*.jpg  # Galerie
│
├── src/                         # Code source
│   ├── components/
│   │   ├── Hero.jsx            # Section hero
│   │   ├── About.jsx           # Section histoire
│   │   ├── Gallery.jsx         # Galerie masonry
│   │   ├── Footer.jsx          # Footer
│   │   └── WhatsAppButton.jsx  # Bouton WhatsApp
│   │
│   ├── App.jsx                 # Composant principal
│   ├── main.jsx                # Point d'entrée
│   └── index.css               # Styles globaux
│
├── index.html                  # Template HTML
├── package.json                # Dépendances
├── tailwind.config.js          # Configuration Tailwind
├── vite.config.js              # Configuration Vite
├── postcss.config.js           # Configuration PostCSS
│
├── README.md                   # Doc générale
├── QUICKSTART.md               # Démarrage rapide
├── CUSTOMIZE.md                # Guide personnalisation
├── DEPLOY.md                   # Guide déploiement
├── MOBILE_OPTIMIZATION.md      # Optimisation mobile
└── INSTALL.md                  # Ce fichier

```

---

## 🛠️ Développement

### Commandes principales

```bash
# Lancer le serveur de dev
npm run dev

# Builder pour la production
npm run build

# Prévisualiser le build
npm run preview

# Arrêter le serveur
Ctrl + C (ou Cmd + C sur Mac)
```

### Hot Module Replacement (HMR)

Lorsque vous modifiez un fichier:
1. Sauvegardez (Ctrl+S)
2. Le navigateur se met à jour **automatiquement**
3. Aucun refresh manuel requis!

---

## 📦 Gestion des Dépendances

### Installer une nouvelle dépendance

```bash
npm install nom-du-package

# Exemple: Ajouter une nouvelle librairie
npm install axios
```

### Mettre à jour les dépendances

```bash
npm update

# Voir les dépendances qui ont des mises à jour
npm outdated
```

### Supprimer une dépendance

```bash
npm uninstall nom-du-package
```

---

## 🐛 Dépannage

### Problème: "npm command not found"

**Solution**: Node.js n'est pas installé
- Téléchargez Node.js: https://nodejs.org
- Redémarrez votre terminal après installation
- Vérifiez: `node --version`

### Problème: Port 5173 déjà utilisé

```bash
# Utiliser un autre port
npm run dev -- --port 5174
```

### Problème: Modules corrompus

```bash
# Supprimer et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Problème: Changements non visibles

```bash
# Arrêter le serveur (Ctrl+C)
# Nettoyer le cache
npm run dev --reset-cache
```

### Problème: Erreur lors du build

```bash
# Nettoyer et rebuilder
rm -rf dist
npm run build

# Si ça ne marche pas:
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 🔍 Vérifier le Projet

### Vérifier la structure

```bash
ls -la                # Linux/macOS
dir                   # Windows
```

### Vérifier les dépendances

```bash
npm list              # Voir toutes les dépendances
npm list --depth=0    # Voir seulement les principales
```

### Vérifier la version de Node

```bash
node --version
npm --version
pnpm --version
```

---

## 📝 Fichier `.env` (Optionnel)

Créez un fichier `.env` à la racine pour les variables:

```bash
# .env
VITE_WHATSAPP_NUMBER=+261347050000
VITE_SITE_NAME=SAKATIA
```

Utilisez dans les composants:
```jsx
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER
```

---

## 🚀 Préparer le Déploiement

### Étape 1: Créer le build de production

```bash
npm run build
```

Cela crée un dossier `dist/` optimisé et minifié.

### Étape 2: Tester le build localement

```bash
npm run preview
```

Cela simule le site en production sur http://localhost:5173

### Étape 3: Vérifier la taille du bundle

```bash
du -h dist/          # macOS/Linux
diruse dist/         # Windows (PowerShell)
```

Devrait être < 5 MB (recommandé < 2 MB)

### Étape 4: Déployer

Choisissez votre plateforme:
- **Vercel** (recommandé): https://vercel.com/new
- **Netlify**: https://app.netlify.com
- **GitHub Pages**: Intégration GitHub Actions

Consultez `DEPLOY.md` pour les instructions complètes.

---

## 🔒 Bonnes Pratiques

### 1. Utilisez Git pour versionner

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/sakatia-landing.git
git push -u origin main
```

### 2. Activez .gitignore

Le fichier `.gitignore` est déjà configuré pour ignorer:
- `node_modules/`
- `dist/`
- `.env.local`

### 3. Utilisez une branche pour les modifications

```bash
git checkout -b feature/add-new-page
# Apportez vos changements
git commit -m "Add new feature"
git push origin feature/add-new-page
```

### 4. Revue avant déploiement

```bash
npm run build
npm run preview
# Vérifiez sur http://localhost:5173
```

---

## 📚 Ressources d'Apprentissage

### Documentation Officielle

- **Vite**: https://vitejs.dev
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **Node.js**: https://nodejs.org/docs

### Tutoriels

- **React Hooks**: https://react.dev/reference/react
- **Tailwind Utilities**: https://tailwindcss.com/docs
- **Framer Animations**: https://www.framer.com/motion/examples

### Outils Recommandés

- **VS Code Extensions**:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - Prettier - Code formatter
  - Thunder Client (API testing)

---

## ✅ Checklist Finale

Avant de déployer, vérifiez:

- [ ] Node.js installé (`node --version`)
- [ ] Dépendances installées (`npm list`)
- [ ] Serveur de dev fonctionne (`npm run dev`)
- [ ] Site accessible sur http://localhost:5173
- [ ] WhatsApp number changé
- [ ] Images remplacées
- [ ] Textes customisés
- [ ] Build successful (`npm run build`)
- [ ] Build preview fonctionne (`npm run preview`)
- [ ] Aucune erreur dans la console (F12)

---

## 🎉 Vous Êtes Prêt!

Continuez avec:
1. **QUICKSTART.md** pour les 5 premières minutes
2. **CUSTOMIZE.md** pour personnaliser complètement
3. **DEPLOY.md** pour déployer en production

---

## 📞 Support

Besoin d'aide?

- Consultez la documentation du projet
- Vérifiez votre console (F12 → Console)
- Cherchez sur Stack Overflow (tag: vite, react, tailwindcss)
- Ouvrez un issue sur GitHub

---

**Happy Coding! 🚀**

*Made with ❤️ for SAKATIA Madagascar*
