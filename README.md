# Fri Lingua - Site statique

Site vitrine statique pour démontrer l'UX et le redesign avant intégration WordPress.

## Structure

```
/
  index.html
  langues.html
  langue.html
  pays.html
  ville.html
  pourquoi-nous.html
  rabais.html
  bons-cadeaux.html
  faq.html
  actualites.html
  contact.html
/assets/
  css/styles.css
  js/main.js
  img/placeholders/
```

## Visualisation

### Option 1 : Ouvrir directement dans le navigateur

Double-cliquez sur `index.html` dans le Finder, ou ouvrez-le depuis votre navigateur.

**Note** : Certaines fonctionnalités (comme les requêtes AJAX) peuvent nécessiter un serveur HTTP.

### Option 2 : Serveur HTTP local (recommandé)

#### Avec Python 3
```bash
cd /Volumes/www/frilingua
python3 -m http.server 8000
```
Puis ouvrez : http://localhost:8000

#### Avec Python 2
```bash
cd /Volumes/www/frilingua
python -m SimpleHTTPServer 8000
```

#### Avec PHP
```bash
cd /Volumes/www/frilingua
php -S localhost:8000
```

#### Avec Node.js (http-server)
```bash
npx http-server /Volumes/www/frilingua -p 8000
```

## Fonctionnalités

- Navigation mobile avec menu hamburger
- Modal de rendez-vous (Calendly)
- Chatbot placeholder
- FAQ en accordéon
- Pré-remplissage du formulaire depuis les pages de navigation
- Lazy loading des images
- Accessibilité WCAG 2.1 AA
- Responsive mobile-first

## Notes

- Les images sont des placeholders (à remplacer par de vraies images)
- Le formulaire de contact est statique (pas d'envoi backend)
- La modal Calendly utilise un iframe placeholder

