# 🚀 Déploiement Rapide sur Render - Fri Lingua

Guide rapide pour déployer votre site en 5 minutes.

## Étapes rapides

### 1. Créer un compte Render
👉 Allez sur [render.com](https://render.com) et créez un compte gratuit

### 2. Préparer votre code sur GitHub (recommandé)

```bash
cd /Volumes/www/frilingua

# Si Git n'est pas encore initialisé
git init
git add .
git commit -m "Initial commit"

# Créez un repository sur GitHub, puis :
git remote add origin https://github.com/VOTRE-USERNAME/frilingua.git
git branch -M main
git push -u origin main
```

### 3. Créer le service sur Render

1. Dans Render, cliquez sur **"New +"** → **"Static Site"**
2. Connectez votre repository GitHub
3. Sélectionnez le repository `frilingua`
4. Configuration :
   - **Name** : `frilingua`
   - **Branch** : `main`
   - **Build Command** : *(laissez vide)*
   - **Publish Directory** : `.` (point)
5. Cliquez sur **"Create Static Site"**

### 4. C'est tout ! 🎉

Votre site sera disponible sur : `https://frilingua.onrender.com`

---

## Personnaliser l'URL

Dans les paramètres du service → **Settings** → Changez le nom pour avoir une URL plus courte.

---

## Déploiements automatiques

Chaque fois que vous faites un `git push`, Render déploie automatiquement les changements !

---

## Besoin d'aide ?

Consultez le guide complet : `DEPLOIEMENT_RENDER.md`

