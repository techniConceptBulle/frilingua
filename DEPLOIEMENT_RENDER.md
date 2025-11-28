# Guide de déploiement sur Render - Fri Lingua

Ce guide vous explique comment déployer votre site statique sur Render.

## 🎯 À propos de Render

**Render** est une plateforme cloud moderne qui permet de déployer facilement des sites statiques et des applications. Elle offre :
- ✅ Plan gratuit généreux
- ✅ HTTPS automatique
- ✅ URL personnalisée
- ✅ Déploiements automatiques depuis Git
- ✅ CDN global
- ✅ Interface simple et intuitive

---

## 🚀 Méthode 1 : Déploiement via l'interface web (Recommandé)

### Étape 1 : Créer un compte Render

1. Allez sur [render.com](https://render.com)
2. Cliquez sur **"Get Started for Free"**
3. Créez un compte avec :
   - GitHub (recommandé pour les déploiements automatiques)
   - GitLab
   - Bitbucket
   - Ou un email/mot de passe

### Étape 2 : Préparer votre code (si pas déjà sur Git)

Si votre code n'est pas encore sur Git, vous avez deux options :

#### Option A : Créer un repository GitHub (recommandé)

```bash
cd /Volumes/www/frilingua

# Initialiser Git si pas déjà fait
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit - Site Fri Lingua"

# Créer un repository sur GitHub (via github.com)
# Puis connecter :
git remote add origin https://github.com/VOTRE-USERNAME/frilingua.git
git branch -M main
git push -u origin main
```

#### Option B : Déployer sans Git (via ZIP)

Render permet aussi de déployer sans Git, mais c'est moins pratique pour les mises à jour.

### Étape 3 : Créer un nouveau service statique

1. Dans le dashboard Render, cliquez sur **"New +"**
2. Sélectionnez **"Static Site"**

### Étape 4 : Connecter votre repository

1. **Si vous utilisez GitHub/GitLab/Bitbucket :**
   - Render vous demandera de connecter votre compte
   - Autorisez l'accès à votre repository
   - Sélectionnez le repository `frilingua`
   - Sélectionnez la branche `main` (ou `master`)

2. **Si vous n'utilisez pas Git :**
   - Vous pouvez uploader un ZIP de votre site
   - Mais cette méthode ne permet pas les déploiements automatiques

### Étape 5 : Configurer le déploiement

Dans le formulaire de configuration :

- **Name** : `frilingua` (ou le nom de votre choix)
- **Branch** : `main` (ou `master`)
- **Root Directory** : Laissez vide (ou `.` si nécessaire)
- **Build Command** : Laissez vide (site statique, pas de build nécessaire)
- **Publish Directory** : Laissez vide (ou `.` car tout est à la racine)

### Étape 6 : Déployer

1. Cliquez sur **"Create Static Site"**
2. Render va automatiquement :
   - Cloner votre repository
   - Déployer les fichiers
   - Générer une URL (ex: `frilingua.onrender.com`)

### Étape 7 : Personnaliser l'URL (optionnel)

1. Dans les paramètres de votre service
2. Allez dans **"Settings"**
3. Section **"Custom Domain"** :
   - Vous pouvez changer le nom du service pour avoir une URL plus courte
   - Exemple : `frilingua-demo.onrender.com`
4. Vous pouvez aussi ajouter votre propre domaine personnalisé

---

## 🔧 Méthode 2 : Déploiement avec fichier render.yaml

Si vous avez créé le fichier `render.yaml` (déjà présent dans votre projet), Render le détectera automatiquement.

### Avantages :
- Configuration versionnée avec votre code
- Déploiement reproductible
- Headers de sécurité et cache configurés automatiquement

### Utilisation :

1. Le fichier `render.yaml` est déjà dans votre projet
2. Lors de la création du service sur Render :
   - Render détectera automatiquement le fichier
   - La configuration sera appliquée automatiquement

---

## 📋 Configuration manuelle (si nécessaire)

Si vous préférez configurer manuellement sans le fichier `render.yaml` :

### Paramètres de base :
- **Type** : Static Site
- **Build Command** : (vide)
- **Publish Directory** : `.` (point)

### Headers personnalisés (optionnel) :

Dans les paramètres du service → **"Headers"**, vous pouvez ajouter :

```
Path: /*
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin

Path: /assets/*
Cache-Control: public, max-age=31536000, immutable

Path: /*.jpg
Cache-Control: public, max-age=31536000, immutable
```

---

## 🔄 Déploiements automatiques

Une fois configuré avec Git :

- **Chaque push** sur la branche principale déclenche un nouveau déploiement
- Render affiche l'historique des déploiements
- Vous pouvez voir les logs en temps réel

### Déployer manuellement :

1. Dans le dashboard Render
2. Cliquez sur **"Manual Deploy"**
3. Sélectionnez la branche à déployer

---

## 🌐 Ajouter un domaine personnalisé

1. Dans les paramètres du service → **"Custom Domains"**
2. Cliquez sur **"Add Custom Domain"**
3. Entrez votre domaine (ex: `demo.frilingua.ch`)
4. Suivez les instructions pour configurer les DNS :
   - Ajoutez un enregistrement CNAME pointant vers votre service Render
   - Render fournira les instructions exactes

---

## 🔒 HTTPS automatique

- Render fournit **automatiquement HTTPS** pour tous les sites
- Les certificats SSL sont générés et renouvelés automatiquement
- Aucune configuration nécessaire

---

## 📊 Monitoring et logs

- **Logs** : Accessibles dans le dashboard pour chaque déploiement
- **Metrics** : Statistiques de performance disponibles
- **Notifications** : Configurez des alertes email pour les déploiements

---

## 💰 Plan gratuit

Le plan gratuit de Render inclut :
- ✅ Sites statiques illimités
- ✅ HTTPS automatique
- ✅ Déploiements automatiques
- ✅ 100 GB de bande passante par mois
- ⚠️ Les services peuvent "s'endormir" après 15 minutes d'inactivité (première requête peut être lente)

**Note** : Pour éviter le "sleep", vous pouvez passer au plan payant ou utiliser un service de "ping" pour maintenir le site actif.

---

## 🚨 Dépannage

### Le site ne se charge pas

1. Vérifiez les logs dans le dashboard Render
2. Vérifiez que tous les fichiers sont bien commités et pushés
3. Vérifiez que le "Publish Directory" est correct (`.` pour la racine)

### Les assets ne se chargent pas

1. Vérifiez que les chemins sont absolus (`/assets/css/styles.css` et non `assets/css/styles.css`)
2. Votre site utilise déjà des chemins absolus, donc cela devrait fonctionner ✅

### Erreur de build

- Pour un site statique, le "Build Command" doit être vide
- Vérifiez que vous avez sélectionné "Static Site" et non "Web Service"

---

## 📞 Support

- **Documentation Render** : [render.com/docs](https://render.com/docs)
- **Support** : Via le dashboard Render → Help & Support
- **Status** : [status.render.com](https://status.render.com)

---

## ✅ Checklist de déploiement

- [ ] Compte Render créé
- [ ] Repository Git créé et code pushé (si utilisation de Git)
- [ ] Service "Static Site" créé sur Render
- [ ] Repository connecté
- [ ] Configuration vérifiée (Build Command vide, Publish Directory = `.`)
- [ ] Premier déploiement réussi
- [ ] URL testée et fonctionnelle
- [ ] (Optionnel) Domaine personnalisé configuré

---

## 🎉 C'est prêt !

Une fois déployé, votre site sera accessible sur une URL du type :
`https://frilingua.onrender.com`

Vous pouvez partager cette URL avec votre client pour la démonstration !

