# Atlas des pays

Application web responsive pour découvrir les pays du monde : drapeau, monnaie et population de chaque pays, avec une recherche et un filtre par région.

🔗 **Site en ligne :** https://pays-bootstrap.vercel.app

## Présentation

Atlas des pays est une application web responsive qui permet de découvrir les pays du monde. La page d'accueil affiche tous les pays sous forme de cartes (drapeau, nom, population), avec une barre de recherche pour en trouver un rapidement. Le menu permet de filtrer par région : Afrique, Amériques, Asie, Europe ou Océanie.

En cliquant sur un pays, on arrive sur sa page : drapeau en grand, population, monnaie, capitale, et la liste des pays voisins.

## Stack

| Outil | Rôle |
| --- | --- |
| Next.js 16 (App Router) | Gère les pages et les routes (/, /region/..., /pays/...) et appelle l'API côté serveur |
| TypeScript | Décrit la forme des données de l'API (Country, CountrySummary) pour éviter les erreurs |
| Bootstrap 5 (CSS seul) | Fournit la grille responsive (2, 3 puis 4 colonnes selon l'écran), la navbar et les cartes, sans écrire tout le CSS à la main. Seul le CSS est utilisé, le menu mobile est géré par React. |
| API REST Countries v5 | Fournit les données : nom, drapeau, population, région, capitale, monnaies et pays voisins. 4 endpoints sont utilisés (voir la section API). |
| Vercel | Héberge le site en ligne. La clé d'API y est stockée dans une variable d'environnement, donc elle n'apparaît jamais dans le code ni sur GitHub. |

## Lancement

Prérequis : Node.js 20 ou plus.

1. Cloner le dépôt et entrer dans le dossier du projet :

```bash
git clone https://github.com/lola-edy/pays_bootstrap.git
cd pays_bootstrap/pays-bootstrap
```

2. Installer les dépendances :

```bash
npm install
```

3. Créer le fichier `.env.local` à partir de l'exemple, puis y mettre sa clé :

```bash
cp .env.example .env.local
```

Une clé d'API gratuite s'obtient en créant un compte sur
[restcountries.com](https://restcountries.com), puis en la copiant dans
`.env.local` à la place de la valeur vide :

    RESTCOUNTRIES_API_KEY=votre_cle_ici

Cette clé est personnelle : elle ne doit jamais être publiée sur GitHub.
C'est pourquoi `.env.local` est ignoré par git, et seul `.env.example`
(sans clé) est versionné.

4. Lancer le projet :

```bash
npm run dev
```

Le site est alors disponible sur http://localhost:3000.