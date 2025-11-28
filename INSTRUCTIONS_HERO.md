# Instructions pour l'image du Hero

## Image de fond du Hero

L'image de fond du hero est définie dans `/assets/css/styles.css` dans la section `.hero::before`.

### Pour changer l'image :

1. **Option 1 : Image locale**
   - Placez votre image dans `/assets/img/placeholders/hero-sejours-linguistiques.jpg`
   - Ou modifiez le chemin dans le CSS

2. **Option 2 : Image depuis le site actuel**
   - Remplacez l'URL dans le CSS par l'URL de l'image depuis frilingua.ch
   - Exemple : `url('https://www.frilingua.ch/uploads/1/2/2/2/122272991/published/hero-image.jpg')`

3. **Option 3 : Image inline dans le HTML**
   - Vous pouvez aussi ajouter une balise `<img>` dans le HTML et ajuster le CSS en conséquence

### Ajustements possibles :

- **Opacité** : Modifiez `opacity: 0.4;` pour rendre l'image plus ou moins visible
- **Overlay** : L'overlay coloré est défini dans `.hero::after` - ajustez l'opacité si nécessaire
- **Position** : Modifiez `background-position: center;` pour repositionner l'image

### Recommandations pour l'image :

- Format : JPG ou WebP
- Dimensions recommandées : 1920x1080px ou plus
- Poids : Optimisé pour le web (< 500KB)
- Contenu : Image représentant des séjours linguistiques, étudiants, voyages, etc.





