# MundiaApp

Démonstration Angular 19 réalisée à partir de la vidéo [Bases de Angular 19 - Demo et Concepts de base](https://www.youtube.com/watch?v=7cy5MMkoMTo).

## Étapes de la vidéo

### 1. Application Angular démarrée
L'application fonctionne sur `http://localhost:4200`.

![Application Angular démarrée](captures/Capture%20d'écran%202026-12-04%20001911.png)

### 2. Navigation principale
Les boutons **Home** et **Products** sont disponibles.

![Navigation principale](captures/Capture%20d'écran%202026-12-05%20190644.png)

### 3. Page Home
La route `/home` affiche le composant Home.

![Page Home](captures/Capture%20d'écran%202026-12-05%20193036.png)

### 4. Page Products
La route `/prods` affiche le composant Products.

![Page Products](captures/Capture%20d'écran%202026-12-05%20193052.png)

### 5. Liste des produits
Les produits sont affichés dans un tableau avec leur ID, nom, prix et statut sélectionné.

![Liste des produits](captures/Capture%20d'écran%202026-12-05%20212529.png)

### 6. Correction de l'erreur d'initialisation
La propriété `products` est initialisée dans le composant avant son utilisation.

![Erreur TypeScript](captures/Capture%20d'écran%202026-12-05%20212914.png)

### 7. Code du composant corrigé
La liste locale est ajoutée et les interfaces du composant sont correctement initialisées.

![Code corrigé](captures/Capture%20d'écran%202026-12-05%20212923.png)

### 8. Tableau rendu
Le tableau affiche les produits et les icônes correspondant à leur sélection.

![Tableau rendu](captures/Capture%20d'écran%202026-12-05%20220337.png)

### 9. Suppression d'un produit
Chaque ligne possède un bouton de suppression.

![Bouton de suppression](captures/Capture%20d'écran%202026-12-05%20220402.png)

### 10. Confirmation
Une boîte de confirmation demande avant la suppression.

![Confirmation de suppression](captures/Capture%20d'écran%202026-12-05%20220523.png)

### 11. Appel du service
Le dossier `services` contient le service qui communique avec l'API.

![Service Angular](captures/Capture%20d'écran%202026-12-05%20222104.png)

### 12. Produit supprimé
Après confirmation, la liste est actualisée depuis l'API.

![Liste après suppression](captures/Capture%20d'écran%202026-12-06%20002735.png)

## Lancement

```bash
npm install
npm start
```

Ouvrir `http://localhost:4200`.
