# Portfolio Lab - règles du projet

Ces règles s'appliquent à tout le dépôt. Elles priment sur les habitudes par défaut.
En cas de doute sur une règle, demander plutôt que deviner.

## 1. Vision

- alexandrebbr.com = portfolio lisible par un recruteur + lab d'expériences web "one shot" (jeux, outils, art, quantique, IA...).
- Ton libre et décalé dans le lab, mais chaque expérience doit montrer une compétence réelle.
- Tout est servi par le même site, sur Vercel. Pas d'autre serveur.

## 2. Structure du dépôt

```
src/                 coquille du portfolio (accueil, à propos, projets, contact, page Lab)
src/data/            contenu du portfolio
src/locales/{fr,en}/ textes de la coquille uniquement
labs/<slug>/         une expérience = un dossier autonome
api/                 fonctions serverless Vercel (seulement si indispensable)
public/              assets de la coquille uniquement
```

Dossier d'une expérience :

```
labs/<slug>/
  README.md     résumé pour Claude (40 lignes max, à jour)
  meta.js       fiche : titre et accroche fr/en, catégorie, technos, vignette, statut
  index.jsx     point d'entrée chargé à la demande
  locales/      fr.json et en.json propres à l'expérience
  assets/       images, sons, modèles de l'expérience
  native/       sources Rust / C++ / Python éventuelles
```

- `slug` en kebab-case anglais, court, stable (il devient l'URL `/lab/<slug>`).
- La page Lab découvre les expériences toute seule via `import.meta.glob("labs/*/meta.js")` : pas de registre central à modifier.
- Une expérience n'importe jamais le code d'une autre. Le code partagé va dans `src/lab-kit/` seulement s'il sert à au moins deux expériences.
- Catégories : `games`, `tools`, `art`, `quantum`, `ai`, `misc`. En ajouter une se décide avec l'utilisateur.
- Statuts : `draft` (caché en prod), `live`, `archived`.
- Nouvelle expérience : copier `labs/_template/`. Les dossiers qui commencent par `_` sont ignorés par le Lab.

### Architecture mixte : dans ce dépôt ou dans un dépôt à part

Par défaut, une expérience vit dans `labs/<slug>/` de ce dépôt. Elle part dans son propre dépôt si au moins un de ces points est vrai :

- chaîne de build native lourde (Rust ou C++ compilés, build de plus de quelques minutes) ;
- assets qui dépasseraient le budget de 5 Mo par expérience ;
- gros projet qui mérite d'exister seul sur GitHub (vitrine pour les recruteurs) ;
- besoin d'un backend ou d'un hébergement propre.

**La décision se prend avec l'utilisateur au début de chaque projet** : Claude propose l'option et la raison, l'utilisateur tranche. Un projet peut migrer vers un dépôt à part plus tard s'il grossit.

Projet dans un dépôt à part :

- Dépôt public `AlexandreBbr/lab-<slug>`, avec son propre projet Vercel et, si besoin, un build par GitHub Actions (le `.wasm` n'est alors plus commité).
- Son `CLAUDE.md` reprend les règles de ce fichier qui s'appliquent à une expérience (budgets, optimisation, langues, qualité, tokens, git, style).
- Il reste une fiche dans ce dépôt : `labs/<slug>/` avec seulement `meta.js` (champ `external: { url: "/x/<slug>/", repo }`) et un `README.md` qui pointe vers le dépôt.
- Il est servi sur le même domaine via une rewrite dans `vercel.json` : `/x/<slug>/:path*` vers son déploiement Vercel, placée avant la rewrite générale vers `index.html`.
- La page `/lab/<slug>` l'affiche dans une iframe, avec la même barre de navigation et le même bouton retour. L'expérience lit la langue dans `?lang=en|fr` et fonctionne sous le chemin `/x/<slug>/`.
- La prise en charge de `external` dans `src/lab/registry.js` et `LabExperiment.jsx` se code au premier projet externe.

## 3. Langages et technos

- Par défaut : JS/JSX + React, Tailwind pour l'interface, Canvas/WebGL/WebGPU pour le rendu.
- Rust : WebAssembly via `wasm-pack`, sortie optimisée (`wasm-opt -Oz`).
- C++ : WebAssembly via Emscripten (`-O3`, ou `-Oz` si la taille prime).
- Python : Pyodide, chargé seulement à l'ouverture de l'expérience, jamais dans la coquille.
- Dans ce dépôt, Vercel ne compile ni Rust ni C++ : le `.wasm` compilé est commité dans `labs/<slug>/wasm/` avec ses sources dans `native/`, et le README indique la commande pour le recompiler.
- Toute nouvelle dépendance npm se justifie en une ligne dans le README de l'expérience. Préférer une petite lib ciblée à un framework.

## 4. Budgets (stockage et performance)

| Élément | Limite |
|---|---|
| JS initial de la coquille | 150 Ko gzip |
| JS d'une expérience au chargement | 300 Ko gzip (hors wasm et Pyodide) |
| Un fichier `.wasm` | 2 Mo |
| Total d'un dossier `labs/<slug>/` | 5 Mo |
| Une image | 200 Ko, en WebP ou AVIF |
| Une vignette du Lab | 40 Ko, 640x360 |
| Un son | OGG/Opus, 500 Ko |

- Dépassement = en parler avant de commiter, pas après.
- Pas de vidéo dans git. Pas de fichier > 5 Mo dans git, jamais.
- Ce qui peut être généré (textures procédurales, niveaux, sons simples) est généré dans le code plutôt que stocké.
- Tout le code d'une expérience est chargé à la demande (`React.lazy` / import dynamique) : ouvrir le portfolio ne télécharge aucune expérience.
- Les boucles de rendu se mettent en pause quand l'onglet est caché ou quand on quitte la page.

## 5. Optimisation et fluidité

Chaque expérience est optimisée aux petits oignons, surtout les plus lourdes (3D, simulation, IA). La fluidité passe avant la qualité visuelle, mais on cherche le juste milieu : on ne dégrade que ce qui coûte vraiment.

**Config de référence** : PC portable d'environ 5 ans avec GPU intégré (Intel UHD), 8 Go de RAM, et un smartphone milieu de gamme. Cible 60 fps, plancher 30 fps stables sur cette config. Une expérience qui n'y arrive pas n'est pas `live`.

**Qualité adaptative (obligatoire pour la 3D et le temps réel)**
- Presets `low` / `medium` / `high` choisis automatiquement au démarrage (GPU, cœurs, mémoire, mobile ou non).
- Ajustement dynamique pendant l'exécution selon le temps de frame : baisse de la résolution de rendu d'abord, puis des effets.
- Le visiteur peut toujours forcer un preset dans un menu de réglages.

**Techniques par défaut**
- `devicePixelRatio` plafonné (1 en `low`, 1.5 max sinon).
- Instancing, LOD, frustum culling, atlas de textures, peu de draw calls.
- Textures compressées (KTX2 / Basis), modèles compressés (Draco / Meshopt).
- Ombres, post-processing et particules réglables, coupés en `low`.
- Aucune allocation dans la boucle de rendu (pools d'objets, buffers réutilisés) pour éviter les pauses du ramasse-miettes.
- Calcul lourd hors du thread principal : Web Worker, WebAssembly, ou compute shader.
- Chargement progressif avec écran de progression ; l'expérience démarre avant que tout soit chargé quand c'est possible.

**Mesurer avant et après**
- Un mode `?debug` affiche fps, temps de frame et draw calls.
- On profile avant d'optimiser, et on note les résultats (fps par preset et par config testée) dans le README de l'expérience.

**Quand demander à l'utilisateur**
- Une optimisation sans perte visible se fait directement.
- Dès qu'un gain de performance coûte quelque chose de visible ou de ressenti (qualité, gameplay, précision d'un calcul) et que le bon choix n'est pas évident, on s'arrête et on demande, en donnant les options avec leurs chiffres : fps gagnés, ce qu'on perd, sur quelle config.

## 6. Serveur et IA

- Le site est statique par défaut. Une fonction dans `api/` seulement si l'expérience ne peut vraiment pas tourner dans le navigateur.
- Aucune clé d'API côté client. Les clés vivent dans les variables d'environnement Vercel et ne sont lues que dans `api/`.
- Toute fonction qui appelle une IA payante a une limite de requêtes par visiteur et une taille max de requête.
- Pas de base de données sans accord explicite de l'utilisateur.

## 7. Langues

- Tout texte visible est toujours écrit en anglais ET en français, sans exception (coquille, expériences, fiches `meta.js`, messages d'erreur, balises meta SEO).
- L'anglais est la langue par défaut partout : au premier chargement, en `fallbackLng`, dans `<html lang>` et les balises meta de `index.html`. Le français s'affiche seulement si le visiteur le choisit, et ce choix est mémorisé.
- Une clé ajoutée dans une langue est ajoutée dans l'autre dans le même commit.

### Ton des textes

Les textes doivent sonner comme Alexandre qui parle, pas comme une IA ou une plaquette commerciale.

- Simple et direct, à la première personne. Phrases courtes, mots de tous les jours.
- Ton neutre envers le visiteur : jamais de "tu" ni de "vous" en français, ni de "you" en anglais. Tourner les phrases autrement ("ce PC", "le navigateur", "la RAM", tournures impersonnelles).
- Chaque langue s'écrit naturellement dans cette langue : pas de français qui sent la traduction de l'anglais, et inversement.
- À éviter : formules marketing ("plongez dans", "découvrez", "au-delà de"), deux-points à répétition, énumérations de trois par réflexe, une blague par phrase, superlatifs, listes à puces partout.
- Le ton d'Alexandre, à imiter : décontracté et autodérision, avec des petites touches comme "(enfin)", "... hum..." ou "parce qu'il en faut bien un peu". Exemples écrits par lui : "Des petits projets qui me passent par la tête. Certains peuvent servir à quelque chose, et d'autres sont... hum... présents." / "Des jeux (enfin) optimisés." / "Des outils qui peuvent servir ou pas."
- Pas de texte qui s'adresse aux recruteurs ou qui explique ce que le projet "démontre" : le projet parle de lui-même.
- L'humour est permis mais léger, une touche par bloc au plus.
- Avant de valider un texte : est-ce qu'une vraie personne l'écrirait comme ça ? Sinon, le réécrire plus simplement.

## 8. Qualité minimale de chaque expérience

- Fonctionne au clavier, respecte `prefers-reduced-motion`.
- Sur mobile : fonctionne, ou affiche un message clair qui explique pourquoi pas.
- Un bouton retour vers le Lab et un lien vers le code source.
- Si l'expérience lit des infos de l'appareil (RAM, GPU...), rien ne quitte le navigateur.

**Identité visuelle libre** : chaque expérience peut avoir son propre style (typo, fond, couleurs, ambiance), sans suivre celui du site. Seul le cadre autour reste celui du site : barre de navigation, bouton retour et titre.

- Le style d'une expérience ne fuit jamais hors d'elle : classes Tailwind, CSS Modules, ou CSS sous une classe racine propre à l'expérience. Pas de règle globale sur `body`, `html` ou des balises nues.
- Une police spécifique est auto-hébergée dans `assets/`, en WOFF2, avec un sous-ensemble de caractères (latin) et `font-display: swap`. Elle compte dans le budget de l'expérience et ne se charge qu'avec elle.
- Contraste lisible et focus clavier visible, quel que soit le style.

## 9. Économie de tokens (règles pour Claude)

- Pour travailler sur une expérience, lire d'abord son `README.md`, puis uniquement les fichiers de son dossier.
- Ne jamais lire `node_modules/`, `dist/`, `package-lock.json`, les `.wasm`, les images, ni les sorties de build.
- Chercher avec Grep/Glob avant d'ouvrir un fichier, et lire des plages de lignes plutôt que des fichiers entiers.
- Fichiers de code de 300 lignes max : au-delà, découper.
- Mettre à jour le `README.md` de l'expérience à la fin de chaque session de travail dessus : état, décisions, commandes, prochaines étapes.
- Pas de relecture d'un fichier qu'on vient d'éditer. Pas de longs récapitulatifs du code dans les réponses.
- Une expérience = une conversation quand c'est possible.

## 10. Git et déploiement

- Une branche par chantier : `lab/<slug>` pour une expérience, `shell/<sujet>` pour la coquille, `chore/<sujet>` pour l'outillage.
- On part toujours de `main` à jour. On merge sur `main` seulement après validation de l'utilisateur.
- Chaque push crée une preview Vercel : la tester avant de proposer le merge.
- Messages de commit en anglais, courts, à l'impératif.
- Ne jamais commiter de secrets ni de fichier `.env`.

## 11. Style

- Jamais de tiret cadratin ni demi-cadratin, nulle part : utiliser `-`.
- Tout ce qui vit dans le dépôt est en anglais, même si la conversation se fait en français : variables, fonctions, fichiers, dossiers, commentaires, messages de commit, noms de branches, README des expériences, logs et messages console. Seuls les textes traduits affichés aux visiteurs existent aussi en français (voir section 7).
- Pas de commentaire dans le code, sauf s'il est vraiment nécessaire : expliquer un choix non évident, un contournement, une contrainte de performance ou une formule. Jamais de commentaire qui répète ce que le code dit déjà. Un commentaire nécessaire est court.
- Un nom clair vaut mieux qu'un commentaire : renommer plutôt que commenter.
