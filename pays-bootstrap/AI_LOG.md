# AI_LOG

Outil : Claude (Anthropic), en conversation. J'ai demandé à l'IA de
m'expliquer le code et de me guider pas à pas : les modifications ont été
faites par moi dans mon projet issu du TD.

**Transparence :** les entrées 1 à 3 correspondent à des échanges menés au
fil du projet. Leur spécification a été reconstituée après coup à partir
de mes objectifs de l'époque et de l'historique de la conversation. À
partir de l'entrée 4, la spécification est rédigée avant le prompt.

## Entrée 1 — Couche d'accès à l'API (`lib/countries.ts`)

### 1. Spécification
- **Objectif :** récupérer les pays, les pays d'une région, le détail d'un
  pays et ses voisins depuis l'API REST Countries.
- **Comportement responsive :** sans objet (couche de données).
  - Justification des seuils : sans objet.
- **Contraintes :** clé d'API uniquement côté serveur ; types précis sans
  `any` ; au moins 3 endpoints ; pas de rappel inutile de l'API.
- **Critères d'acceptation :** les pays s'affichent avec leurs vraies
  données ; `npm run build` passe ; la clé n'apparaît jamais dans git.

### 2. Prompt
> Je souhaite utiliser l'API restcountries.com : sur l'accueil des pays à
> la place des villes du TD, et dans un pays le drapeau, la monnaie et le
> nombre d'habitants.

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Ancienne API v3.1 sans clé | Rejeté | Dépréciée (réponse `version_deprecated`) ; remplacée par la v5 |
| Clé envoyée en `Bearer` et lue dans `process.env` côté serveur | Conservé | La clé n'est jamais envoyée au navigateur |
| Boucle de pagination (`limit` = 100) | Conservé | L'offre gratuite limite chaque réponse à 100 pays |
| Paramètre `response_fields` | Conservé | Réponses plus légères, seulement les champs utiles |
| Types écrits d'après la documentation | Corrigé | Ajustés d'après de vraies réponses collées (`names.common`, `flag.url_svg`, monnaies sous forme de tableau) |
| Données factices (mock) du début | Rejeté | Utiles pour avancer, retirées une fois la vraie API branchée |
| `"use cache"` + `cacheLife("days")` | Conservé | Cohérent avec Cache Components activé dans le projet ; évite de dépasser la limite de requêtes |

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px (sans objet)
- [ ] Testé au clavier (sans objet)
- [ ] Testé avec agrandissement à 200 % (sans objet)
- [x] `npm run build` sans erreur
- Autres : réponses réelles de l'API vérifiées avec `curl.exe` ;
  `npm run lint` sans erreur ; `git status` ne montre jamais `.env.local`.

## Entrée 2 — Page d'un pays et cas limites

### 1. Spécification
- **Objectif :** afficher pour un pays son drapeau, sa population, sa
  monnaie, sa capitale et ses voisins, même quand une donnée manque.
- **Comportement responsive :**
  - Petit écran : tout en une colonne.
  - Moyen écran : drapeau à gauche, informations à droite.
  - Grand écran : même disposition, voisins sur 4 colonnes.
  - Justification des seuils : `md` (768 px) laisse assez de place pour
    placer le drapeau à côté des chiffres.
- **Contraintes :** types sans `any` ; code d'URL invalide géré proprement ;
  texte alternatif sur les images.
- **Critères d'acceptation :** aucune erreur dans la console ; un pays sans
  drapeau ou sans frontière s'affiche correctement ; `/pays/xyz` affiche la
  page 404.

### 2. Prompt
> J'ai un pays sans drapeau mais sinon tout est ok. (capture de
> l'Abkhazie) — et erreur console : « two children with the same key ».

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Drapeau obligatoire dans le type `ApiCountry` | Corrigé | Certains territoires n'en ont pas ; le champ est devenu optionnel |
| Texte « Drapeau indisponible » à la place de l'image | Conservé | Évite une image cassée et reste lisible |
| Filtre `isCountryCode` sur le code à 3 lettres | Conservé | Des codes vides créaient des clés React en double |
| `<img>` plutôt que `next/image` | Conservé | Drapeaux SVG hébergés par l'API ; commentaire ESLint qui justifie le choix |
| `notFound()` si le code est invalide | Conservé | Affiche ma page 404 personnalisée |
| Message « Aucune frontière terrestre » | Conservé | Cas du Japon : une liste vide ne doit pas laisser un trou |

### 4. Vérification
- [x] Testé à 320px, 768px, 1280px
- [x] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : cas Abkhazie, Japon et `/pays/xyz` vérifiés à la main ;
  console sans erreur.

## Entrée 3 — Cartes de pays et grille responsive

### 1. Spécification
- **Objectif :** afficher les pays en cartes de taille régulière, avec un
  drapeau à la bonne proportion, cliquables en entier.
- **Comportement responsive :**
  - Petit écran : 2 colonnes.
  - Moyen écran : 3 colonnes.
  - Grand écran : 4 colonnes.
  - Justification des seuils : `md` (768 px) pour la tablette, `lg`
    (992 px) pour que la navbar et 4 cartes tiennent confortablement.
- **Contraintes :** images chargées en différé ; pas de défilement
  horizontal ; focus visible au clavier.
- **Critères d'acceptation :** drapeaux jamais déformés, cartes alignées,
  carte entière cliquable.

### 2. Prompt
> Ils sont bizarres mes drapeaux, et ça fait rien quand je clique dessus.
> (capture des cartes avec des drapeaux étirés)

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Grille `row-cols-2 row-cols-md-3 row-cols-lg-4` | Conservé | Reprend les breakpoints Bootstrap, sans CSS à écrire |
| `.flag-thumb` sans `height: auto` | Corrigé | Erreur de l'IA : les drapeaux étaient étirés ; ajout de `height: auto` |
| `aspect-ratio: 3/2` + `object-fit: contain` | Conservé | Cartes alignées, drapeaux non déformés |
| Lien `stretched-link` sur le nom | Conservé | Toute la carte est cliquable et reste atteignable au clavier |
| `loading="lazy"` sur les drapeaux | Conservé | Moins de ressources chargées au départ |

### 4. Vérification
- [x] Testé à 320px, 768px, 1280px
- [x] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : `npm run lint` sans erreur ni avertissement.