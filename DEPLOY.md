# 🚀 Guide de Déploiement - SAKATIA Landing Page

Ce guide vous accompagne pour déployer votre landing page SAKATIA sur différentes plateformes.

## 📦 Préparer le build

```bash
npm run build
```

Cela génère un dossier `dist/` optimisé pour la production.

---

## 🎯 Déploiement Vercel (Recommandé)

Vercel est le meilleur choix pour les projets Vite - déploiement automatique, performance optimale.

### Option 1: Via CLI

```bash
npm install -g vercel
vercel
```

Suivez les instructions interactives. Vercel détectera automatiquement Vite et configurera tout.

### Option 2: Via GitHub

1. Poussez votre code sur GitHub
2. Connectez votre repo à Vercel: https://vercel.com/new
3. Vercel déploiera automatiquement à chaque push

### Variables d'Environnement

Dans Vercel Settings → Environment Variables, ajoutez:

```
VITE_WHATSAPP_NUMBER=+261347050000
```

---

## 🌐 Déploiement Netlify

```bash
# Build le projet
npm run build

# Installer Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Ou connectez directement votre repo GitHub à Netlify.

### Configuration Netlify (netlify.toml)

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[env]
  VITE_WHATSAPP_NUMBER = "+261347050000"
```

---

## 🌬️ Déploiement AWS Amplify

```bash
# Installer Amplify CLI
npm install -g @aws-amplify/cli

# Initialiser
amplify init

# Deploy
amplify publish
```

---

## 📀 Déploiement GitHub Pages

### Configuration package.json

```json
{
  "homepage": "https://username.github.io/sakatia-landing",
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### Installation et déploiement

```bash
npm install --save-dev gh-pages
npm run deploy
```

---

## 🐳 Déploiement Docker

### Dockerfile

```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Build et run

```bash
docker build -t sakatia-landing .
docker run -p 3000:3000 sakatia-landing
```

---

## 🖥️ Déploiement sur VPS/Server classique

### Via SSH

```bash
# Build localement
npm run build

# Transférer les fichiers
scp -r dist/* user@server.com:/var/www/sakatia/

# Sur le serveur - Configuration Nginx
sudo nano /etc/nginx/sites-available/sakatia
```

### Configuration Nginx

```nginx
server {
    listen 80;
    server_name sakatia.com www.sakatia.com;
    
    root /var/www/sakatia;
    index index.html;
    
    # Cache pour les assets
    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Redirection HTTPS
    listen 443 ssl;
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
}
```

Redémarrer Nginx:
```bash
sudo systemctl restart nginx
```

---

## 🔒 Configuration SSL/HTTPS

### Via Let's Encrypt (Nginx)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d sakatia.com -d www.sakatia.com
sudo certbot renew --dry-run  # Test auto-renewal
```

### Forcer HTTPS

Ajoutez à votre `.htaccess` (Apache) ou Nginx:

```nginx
# Nginx
if ($scheme != "https") {
    return 301 https://$server_name$request_uri;
}
```

---

## ⚡ Optimisations Post-Déploiement

### 1. Compression Gzip
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
gzip_min_length 1000;
```

### 2. Caching Headers
```nginx
add_header Cache-Control "public, max-age=31536000" for /assets;
add_header Cache-Control "public, max-age=3600" for HTML files;
```

### 3. Performance Headers
```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "SAMEORIGIN";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

---

## 📊 Monitoring & Analytics

### Google Analytics

Ajoutez dans `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Uptime Monitoring

- UptimeRobot: https://uptimerobot.com (gratuit)
- Statuspage.io: https://www.statuspage.io

---

## 🐛 Troubleshooting

### Problem: 404 errors on refresh
**Solution**: Assurez-vous que votre serveur redirige toutes les routes vers `index.html`

### Problem: Images brisées après déploiement
**Solution**: Vérifiez les chemins (commencez par `/`) et la capacité à servir les fichiers `public/`

### Problem: Slow performance
**Solution**: 
- Compressez les images (TinyPNG, ImageOptim)
- Minifiez CSS/JS (automatique en `npm run build`)
- Activez Gzip sur votre serveur
- Utilisez un CDN (Cloudflare gratuit)

### Problem: Blanc de la page
**Solution**: Vérifiez la console du navigateur pour les erreurs (F12)

---

## ✅ Checklist Pré-Déploiement

- [ ] Remplacer les images placeholder par les vraies
- [ ] Mettre à jour le numéro WhatsApp
- [ ] Configurer les liens sociaux Instagram
- [ ] Tester sur mobile/tablet/desktop
- [ ] Vérifier tous les liens internes
- [ ] Tester le bouton WhatsApp
- [ ] Ajouter Google Analytics
- [ ] Configurer le domaine personnalisé
- [ ] Ajouter un SSL/HTTPS
- [ ] Optimiser les images
- [ ] Tester la vitesse (PageSpeed Insights)

---

## 📞 Support

Pour des problèmes de déploiement, consultez:
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Vite Deploy: https://vitejs.dev/guide/static-deploy.html

Good luck! 🚀
