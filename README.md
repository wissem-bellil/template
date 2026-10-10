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

- `login.html` : page de connexion (authentification, accès démo, responsive)
- `login.js` : logique d'authentification, validation et persistance de session
- `index.html` : point d'entrée principal (CRM / Dashboard)
- `app.js` : assemblage de l'application, garde de session et navigation
- `components/` : composants et vues JavaScript
- `data/mock-data.js` : données fictives tunisiennes
- `css/` : styles séparés par responsabilité (dont `css/login.css`)
- `styles.css` : manifeste qui importe les fichiers CSS
- `server.js` : serveur statique local sans dépendance

## Fonctionnalités Clés

- **Authentification & Gestion de Session** : Page de connexion moderne (`login.html`), accès Démo 1-clic et garde de session.
- **Tableau de Bord Dynamique** : Salutation personnalisée au nom de l'utilisateur, KPIs temps réel, graphique SVG de revenus et flux d'activité.
- **Gestion Complète des Adhérents** : Fiches avec contact, formules d'abonnement, assiduité (nombre de séances), filtrage par statut et recherche instantanée.
- **Sections Métier Dédiées** :
  - **Coachs & Équipe** : Spécialités, disponibilités, élèves suivis et évaluations.
  - **Abonnements** : Grille tarifaire en Dinars Tunisiens (TND), durées et prestations incluses.
  - **Planning des Cours** : Séances collectives, jauges de réservation, salles et coachs.
  - **Réservations** : Suivi des participants par cours et pointage de présence.
  - **Encaissements & Facturation** : Gestion des reçus fiscaux, modes de paiement (Carte, Flouci, Espèces, Virement).
  - **Contrôle d'Accès** : Journal des pointages aux bornes RFID et QR codes.
- **Rapports & Analytique** : Répartition des forfaits par pourcentages, affluence par tranche horaire et taux de rétention.
- **Export CSV Réel** : Téléchargement automatique de fichiers `.csv` horodatés pour les membres, les coachs et les transactions financières.
- **Formulaires Modaux Adaptés** : Ajout dynamique de membres, coachs, séances et paiements avec mise à jour immédiate de l'affichage.

## Comptes de test (Démo)

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| **Administrateur** | `admin@gymrat.com` | `admin` |
| **Coach** | `coach@gymrat.com` | `coach` |

*Des boutons de connexion rapide 1-clic sont également disponibles directement sur la page de connexion.*
