# Yan1Up

Blogue de jeux vidéo de **Yan-Erik**, en français québécois. Critiques, dossiers rétro, sélections indépendantes. Le site est statique (Astro), prêt pour GitHub et Cloudflare Pages, et branchable à Pages CMS.

Adresse prévue : [https://yan1up.ca](https://yan1up.ca).

## Lancer en local

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm run dev
```

Le site s’ouvre sur `http://localhost:4321`.

Vérifier les types :

```bash
npm run check
```

Produire le site statique, puis le prévisualiser :

```bash
npm run build
npm run preview
```

Le build écrit le dossier `dist/`. C’est ce dossier que Cloudflare Pages publie.

## Où modifier quoi

| Envie | Fichier |
| --- | --- |
| Nom, textes, navigation, auteur, annonce de Noël, couleurs | `src/config/site.ts` |
| AdSense, bannière commanditaire, affiliation, textes de l’infolettre | `src/config/monetization.ts` |
| Adresse du formulaire d’infolettre (une ligne) | `site.infolettreAction` dans `src/config/site.ts` |
| Mise en page et petits détails visuels | `src/styles/global.css` et `src/components/` |
| Un article | `src/content/articles/*.md` |
| Le formulaire du CMS | `.pages.yml` |

`site.ts` injecte les couleurs dans chaque page. Changer un hex recolorie le site au prochain chargement. Les fichiers de polices (Outfit pour les titres, Source Sans 3 pour le texte) sont importés dans `src/styles/global.css`.

L’annonce en haut du site (`site.annonce`) se ferme d’un clic et reste fermée dans le navigateur. Passe `actif` à `false` après les Fêtes si tu veux la retirer pour de bon.

## Écrire un article

Chaque fichier `.md` dans `src/content/articles/` est un article. Le nom du fichier, sans `.md`, devient l’adresse :

`super-mario-bros-wonder.md` → `/articles/super-mario-bros-wonder/`

Le haut du fichier (front matter) contient le titre, la date, les catégories, les plateformes, la note sur 10 s’il y en a une (11 seulement pour une exception assumée), les points forts, les points faibles, le résumé, la couverture, le lien pour se procurer le jeu, et le statut.

- `statut: publié` — l’article est en ligne, dans le sitemap et dans le flux RSS.
- `statut: brouillon` — il reste dans le dépôt, mais le site ne le génère pas.

S’il y a une `note`, la boîte Verdict s’affiche toute seule, avec la note visuelle, les points forts, les points faibles et la phrase `verdict`. Sans note, pas de boîte : c’est un dossier ou une sélection, pas une critique.

Les couvertures sont des photos dans `public/couvertures/` (JPG ou WebP, format paysage). Dans l’article :

```yaml
couverture: /couvertures/mon-image.jpg
couvertureAlt: "Décris la photo pour quelqu’un qui ne la voit pas."
credit: "Auteur, licence, via Wikimedia Commons"
creditUrl: "https://commons.wikimedia.org/wiki/File:Exemple.jpg"
```

Le résumé sert à la fois de chapô, de meta description et de texte dans les cartes. Vise deux phrases, autour de 140 à 160 caractères.

Les images de partage (Open Graph) sont des PNG dans `public/og/`. Pour les régénérer après un nouveau titre :

```bash
python3 scripts/generer-og.py
```

Il faut [Pillow](https://pypi.org/project/pillow/) (`pip install pillow`). Le script ne fait pas partie du build.

## Pages CMS

Le fichier `.pages.yml`, à la racine, décrit la collection `articles` pour [Pages CMS](https://pagescms.org/).

1. Pousse ce dépôt sur GitHub.
2. Sur Pages CMS, connecte le dépôt. Le fichier `.pages.yml` est détecté.
3. La collection **Articles** permet de modifier le titre, la date, les catégories, les plateformes, la note (0 à 11), les points forts, les points faibles, le résumé, l’image de couverture, le lien affilié optionnel, le statut brouillon ou publié, et le corps en Markdown.
4. Enregistre. Pages CMS crée un commit. Cloudflare Pages reconstruit le site.

Les images téléversées dans le CMS vont dans `public/couvertures/` et sont enregistrées avec un chemin du genre `/couvertures/photo.png`.

Le nom du fichier est proposé à partir du titre. Tu peux le raccourcir au moment de créer l’article : c’est lui qui décide de l’adresse publique. Un titre très long donne une adresse très longue.

## Activer la pub, les commandites et l’affiliation

Tout se passe dans `src/config/monetization.ts`. Au départ, le site montre un emplacement discret. Ce n’est pas une fausse annonce.

### Google AdSense

1. Passe `adsense.actif` à `true`.
2. Mets ton identifiant éditeur dans `clientId` (`ca-pub-...`).
3. Colle l’identifiant de chaque bloc dans `emplacements.accueil` et `emplacements.article`.

L’identifiant AdSense est public : il est fait pour être dans la page. Ne mets jamais ici une clé secrète, un jeton ou un mot de passe.

### Bannière commanditaire

Passe `commanditaire.actif` à `true`, puis remplis `titre`, `texte` et une `url` en `https://`. S’il n’y a pas d’annonce AdSense pour cet emplacement, la bannière prend la place.

Priorité : AdSense si le bloc est complet, sinon la bannière, sinon l’aperçu.

### Liens « Où se procurer le jeu »

`affiliation.actif` est déjà à `true`. L’encart s’affiche seulement si l’article a un bloc `affiliation` dont l’adresse commence par `https://`.

```yaml
affiliation:
  etiquette: "Voir sur le Nintendo eShop"
  url: "https://exemple.com/jeu"
  marchand: "Nintendo eShop"
  affilie: false
```

`affilie: false` dit clairement que le lien n’est pas affilié. Passe-le à `true` seulement quand c’est vraiment un lien de commission. Le texte de la mention se change dans `monetization.affiliation`.

### Infolettre

L’encart est sur l’accueil, et la page `/infolettre/` montre en plus un aperçu d’édition (critiques + rabais, avec le pays). Tant que `infolettreAction` est vide dans `src/config/site.ts`, le bouton n’envoie rien : il l’explique en français. Quand tu as une adresse https (Beehiiv, Brevo ou Buttondown), colle-la sur cette seule ligne. Le formulaire fera alors un vrai envoi vers ce fournisseur.

## Déployer sur Cloudflare Pages

Le site est 100 % statique. Aucun serveur à garder allumé.

1. Pousse le dépôt sur GitHub.
2. Dans Cloudflare Pages : **Créer un projet** → connecte le dépôt GitHub.
3. Réglages de build :
   - Framework : Astro
   - Commande : `npm run build`
   - Dossier de sortie : `dist`
   - Node.js : 22
4. Déploie. Cloudflare te donne une adresse `*.pages.dev`.
5. Ajoute le domaine personnalisé `yan1up.ca` dans les domaines du projet, puis suis les enregistrements DNS indiqués par Cloudflare.

L’adresse canonique, le sitemap (`/sitemap-index.xml`) et le flux RSS (`/rss.xml`) utilisent `https://yan1up.ca`, défini dans `src/config/site.ts` et repris par `astro.config.mjs`. Si le domaine change, modifie-le là, puis reconstruis.

## Ce qu’il y a dans le prototype

Des articles de départ, pour que le blogue ait déjà une voix :

- *Paper Mario* à la une, seul 11 sur 10 ;
- *Ocarina of Time 3D*, le remake de 2011, 10 sur 10 ;
- *Super Mario Odyssey*, 9,5 sur 10 ;
- *GTA VI*, premières impressions, sans note ;
- *Super Mario Bros. Wonder*, 9,5 sur 10 ;
- un dossier sur les classiques de la Super Nintendo.

Yan-Erik peut les réécrire, les garder, ou les passer en brouillon. Les couvertures sont des visuels officiels Nintendo et Rockstar. Le logo du site est original : aucun sprite copié. Les noms de jeux restent les noms de jeux, parce qu’un blogue de jeux vidéo en parle.

Yan1Up est un cadeau de Noël de Nicolas Morin pour son beau-frère Yan-Erik.
