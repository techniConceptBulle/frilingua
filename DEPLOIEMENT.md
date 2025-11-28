# Guide de déploiement - Fri Lingua

Ce guide vous explique comment mettre en ligne le site statique pour le montrer à votre client.

## 🚀 Option 1 : Netlify (Recommandé - Le plus simple)

**Avantages :** Gratuit, très simple, URL personnalisée, HTTPS automatique

### Méthode A : Drag & Drop (2 minutes)

1. Allez sur [netlify.com](https://www.netlify.com)
2. Créez un compte gratuit (avec GitHub, Google ou email)
3. Sur la page d'accueil, glissez-déposez le dossier `/Volumes/www/frilingua` dans la zone "Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"
4. Netlify génère automatiquement une URL (ex: `https://random-name-123.netlify.app`)
5. Partagez cette URL avec votre client !

### Méthode B : Netlify CLI (plus professionnel)

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer depuis le dossier du projet
cd /Volumes/www/frilingua
netlify deploy

# Pour un déploiement en production (URL permanente)
netlify deploy --prod
```

**Personnalisation de l'URL :**
- Dans le dashboard Netlify : Site settings → Change site name
- Vous pouvez choisir un nom comme `frilingua-demo.netlify.app`

---

## 🌐 Option 2 : Vercel (Alternative excellente)

**Avantages :** Gratuit, très rapide, excellent pour les sites statiques

### Méthode A : Via le site web

1. Allez sur [vercel.com](https://vercel.com)
2. Créez un compte (avec GitHub recommandé)
3. Cliquez sur "Add New Project"
4. Glissez-déposez le dossier du projet
5. Vercel génère une URL automatiquement

### Méthode B : Via CLI

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
cd /Volumes/www/frilingua
vercel

# Pour production
vercel --prod
```

---

## 📦 Option 3 : GitHub Pages (Gratuit, nécessite Git)

**Avantages :** Gratuit, intégré à GitHub, URL : `username.github.io/repo-name`

### Étapes :

1. Créez un repository GitHub (public ou privé)
2. Initialisez Git dans votre projet :

```bash
cd /Volumes/www/frilingua
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/frilingua.git
git push -u origin main
```

3. Sur GitHub : Settings → Pages
4. Source : "Deploy from a branch" → choisir `main` et `/ (root)`
5. Votre site sera disponible sur : `https://VOTRE-USERNAME.github.io/frilingua`

---

## ⚡ Option 4 : Surge.sh (Ultra simple, ligne de commande)

**Avantages :** Gratuit, très rapide, simple

```bash
# Installer Surge
npm install -g surge

# Déployer
cd /Volumes/www/frilingua
surge

# Surge vous demandera :
# - Email (pour créer un compte)
# - Mot de passe
# - Nom de domaine (ex: frilingua-demo.surge.sh)
```

---

## 🔥 Option 5 : Firebase Hosting (Google)

**Avantages :** Gratuit, CDN global, très performant

```bash
# Installer Firebase CLI
npm install -g firebase-tools

# Se connecter
firebase login

# Initialiser (dans le dossier du projet)
cd /Volumes/www/frilingua
firebase init hosting

# Répondre aux questions :
# - What do you want to use as your public directory? → . (point)
# - Configure as a single-page app? → No
# - Set up automatic builds? → No

# Déployer
firebase deploy
```

---

## 📋 Comparaison rapide

| Solution | Difficulté | Temps | URL personnalisée | Gratuit |
|----------|-----------|-------|-------------------|---------|
| **Netlify** | ⭐ Facile | 2 min | ✅ Oui | ✅ Oui |
| **Vercel** | ⭐ Facile | 2 min | ✅ Oui | ✅ Oui |
| **GitHub Pages** | ⭐⭐ Moyen | 5 min | ⚠️ Partielle | ✅ Oui |
| **Surge.sh** | ⭐⭐ Moyen | 3 min | ✅ Oui | ✅ Oui |
| **Firebase** | ⭐⭐⭐ Moyen | 5 min | ✅ Oui | ✅ Oui |

---

## 🎯 Recommandation pour une démo client

**Pour une démo rapide :** Utilisez **Netlify** (Option 1, Méthode A - Drag & Drop)
- Le plus simple
- URL professionnelle
- HTTPS automatique
- Fonctionne immédiatement

**Pour un déploiement plus permanent :** Utilisez **Vercel** ou **Netlify** avec un nom de domaine personnalisé

---

## 🔒 Notes importantes

1. **Chemins absolus** : Votre site utilise des chemins absolus (`/assets/css/styles.css`), ce qui fonctionne parfaitement avec tous ces hébergeurs.

2. **Images externes** : Certaines images pointent vers `https://www.frilingua.ch/uploads/...` - ces images continueront de fonctionner.

3. **HTTPS** : Tous ces services fournissent HTTPS automatiquement (important pour le SEO et la sécurité).

4. **Domaine personnalisé** : Vous pouvez ajouter votre propre domaine (ex: `demo.frilingua.ch`) dans les paramètres de chaque service.

---

## 🚨 En cas de problème

Si certaines pages ne se chargent pas correctement, vérifiez :
- Que tous les fichiers HTML sont présents
- Que les chemins dans les liens sont corrects
- La console du navigateur pour les erreurs (F12)

---

## 📞 Support

Pour toute question sur le déploiement, consultez la documentation officielle :
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Pages Docs](https://docs.github.com/en/pages)

