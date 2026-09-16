# GymRat CRM

## Lancer l'application

L'application peut être ouverte directement avec `index.html` grâce au chargement classique des composants séparés. Le mode HTTP reste recommandé pour le développement.

Depuis ce dossier :

```powershell
node server.js
```

Puis ouvrir : [http://localhost:5500](http://localhost:5500)

Alternative : double-cliquer sur `index.html` pour une ouverture locale directe. Dans ce mode, les fonctionnalités JavaScript principales restent disponibles sans serveur.

Pour arrêter le serveur : `Ctrl+C`.

## Structure

- `index.html` : point d'entrée HTML
- `app.js` : assemblage de l'application et navigation
- `components/` : composants et vues JavaScript
- `data/mock-data.js` : données fictives tunisiennes
- `css/` : styles séparés par responsabilité
- `styles.css` : manifeste qui importe les fichiers CSS
- `server.js` : serveur statique local sans dépendance
