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

## Architecture

```
pays-bootstrap/
├── app/
│   ├── layout.tsx              # Structure commune : navbar, contenu, Bootstrap
│   ├── page.tsx                # Accueil : liste de tous les pays
│   ├── not-found.tsx           # Page 404 personnalisée
│   ├── globals.css             # Styles propres au projet (taille des drapeaux)
│   ├── region/[region]/
│   │   ├── page.tsx            # Pays d'une région
│   │   └── loading.tsx         # Message affiché pendant le chargement
│   └── pays/[code]/
│       ├── page.tsx            # Détail d'un pays et ses voisins
│       └── loading.tsx         # Message affiché pendant le chargement
├── components/
│   ├── Navbar.tsx              # Menu de navigation (liens vers les régions)
│   ├── CountryCard.tsx         # Carte d'un pays : drapeau, nom, population
│   ├── CountryGrid.tsx         # Grille responsive de cartes
│   └── CountrySearch.tsx       # Recherche et bouton « Afficher plus »
├── lib/
│   ├── countries.ts            # Appels à l'API et conversion vers nos types
│   └── regions.ts              # Liste des 5 régions
└── docs/                       # Captures d'écran du README
```

Les appels à l'API sont tous regroupés dans `lib/countries.ts`. Les pages
ne connaissent que nos propres types (`Country`, `CountrySummary`) et
jamais le format brut de l'API : si l'API change, on ne modifie qu'un
seul fichier.

Les pages sont des composants serveur, ce qui permet de garder la clé
d'API côté serveur. Seul `CountrySearch` est un composant client, car il
a besoin d'un état (le texte tapé et le nombre de pays affichés).

## API

L'application utilise l'API [REST Countries v5](https://restcountries.com).
Tous les appels passent par `lib/countries.ts` et sont faits **côté
serveur** : la clé d'API n'est jamais envoyée au navigateur.

Base : `https://api.restcountries.com/countries/v5`

| Endpoint | Utilisé pour | Fonction | Page |
| --- | --- | --- | --- |
| `/` | Tous les pays | `getCountries` | Accueil `/` |
| `/region/{Region}` | Pays d'une région | `getCountriesByRegion` | `/region/[region]` |
| `/codes.alpha_3/{code}` | Détail d'un pays | `getCountry` | `/pays/[code]` |
| `/borders/{code}` | Pays voisins | `getNeighbors` | `/pays/[code]` |

Pour alléger les réponses, chaque appel limite les champs demandés avec
le paramètre `response_fields` (par exemple seulement le nom, le code, le
drapeau, la population et la région pour les listes). Les réponses sont
mises en cache (`"use cache"`, durée « days ») : on évite de rappeler
l'API à chaque visite, ce qui accélère le site et respecte la limite de
requêtes de l'API gratuite.## Architecture

```
pays-bootstrap/
├── app/
│   ├── layout.tsx              # Structure commune : navbar, contenu, Bootstrap
│   ├── page.tsx                # Accueil : liste de tous les pays
│   ├── not-found.tsx           # Page 404 personnalisée
│   ├── globals.css             # Styles propres au projet (taille des drapeaux)
│   ├── region/[region]/
│   │   ├── page.tsx            # Pays d'une région
│   │   └── loading.tsx         # Message affiché pendant le chargement
│   └── pays/[code]/
│       ├── page.tsx            # Détail d'un pays et ses voisins
│       └── loading.tsx         # Message affiché pendant le chargement
├── components/
│   ├── Navbar.tsx              # Menu de navigation (liens vers les régions)
│   ├── CountryCard.tsx         # Carte d'un pays : drapeau, nom, population
│   ├── CountryGrid.tsx         # Grille responsive de cartes
│   └── CountrySearch.tsx       # Recherche et bouton « Afficher plus »
├── lib/
│   ├── countries.ts            # Appels à l'API et conversion vers nos types
│   └── regions.ts              # Liste des 5 régions
└── docs/                       # Captures d'écran du README
```

Les appels à l'API sont tous regroupés dans `lib/countries.ts`. Les pages
ne connaissent que nos propres types (`Country`, `CountrySummary`) et
jamais le format brut de l'API : si l'API change, on ne modifie qu'un
seul fichier.

Les pages sont des composants serveur, ce qui permet de garder la clé
d'API côté serveur. Seul `CountrySearch` est un composant client, car il
a besoin d'un état (le texte tapé et le nombre de pays affichés).

## API

L'application utilise l'API [REST Countries v5](https://restcountries.com).
Tous les appels passent par `lib/countries.ts` et sont faits **côté
serveur** : la clé d'API n'est jamais envoyée au navigateur.

Base : `https://api.restcountries.com/countries/v5`

| Endpoint | Utilisé pour | Fonction | Page |
| --- | --- | --- | --- |
| `/` | Tous les pays | `getCountries` | Accueil `/` |
| `/region/{Region}` | Pays d'une région | `getCountriesByRegion` | `/region/[region]` |
| `/codes.alpha_3/{code}` | Détail d'un pays | `getCountry` | `/pays/[code]` |
| `/borders/{code}` | Pays voisins | `getNeighbors` | `/pays/[code]` |

Pour alléger les réponses, chaque appel limite les champs demandés avec
le paramètre `response_fields` (par exemple seulement le nom, le code, le
drapeau, la population et la région pour les listes). Les réponses sont
mises en cache (`"use cache"`, durée « days ») : on évite de rappeler
l'API à chaque visite, ce qui accélère le site et respecte la limite de
requêtes de l'API gratuite.