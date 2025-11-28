# Couleurs du site frilingua.ch

Pour identifier les couleurs exactes du site actuel, utilisez un outil comme ColorZilla ou l'inspecteur de navigateur.

## Instructions pour extraire les couleurs

1. Ouvrez https://www.frilingua.ch dans votre navigateur
2. Utilisez l'outil de développement (F12) ou une extension comme ColorZilla
3. Identifiez les couleurs principales :
   - Couleur principale (bleu) : 
   - Couleur secondaire (vert/orange) : 
   - Couleur de fond header : 
   - Couleur de fond footer : 
   - Couleur de texte : 

## Mise à jour

Une fois les couleurs identifiées, mettez à jour les variables CSS dans `/assets/css/styles.css` :

```css
:root {
  --brand-blue: #XXXXXX;  /* Couleur principale */
  --brand-blue-dark: #XXXXXX;  /* Version foncée */
  --brand-green: #XXXXXX;  /* Couleur secondaire */
  --brand-green-dark: #XXXXXX;  /* Version foncée */
}
```

