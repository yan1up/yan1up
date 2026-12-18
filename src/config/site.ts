/**
 * Configuration centrale de Yan1Up.
 *
 * Textes, navigation, auteur, annonce et couleurs partent d'ici.
 * Pour changer le look, modifie `theme` : les variables CSS sont injectées
 * dans chaque page. Les fichiers de polices, eux, sont importés dans
 * `src/styles/global.css` (latin seulement, pour rester léger).
 *
 * Garde des valeurs CSS sûres : couleurs hex (`#E60012`) et piles de polices.
 * L'adresse du site sert aussi au sitemap et au RSS via astro.config.mjs.
 */

export const IDS_CATEGORIES = [
  'Nintendo',
  'Critiques',
  'Impressions',
  'Rétro',
  'Indie',
  'Multiplateforme',
] as const;

export type IdCategorie = (typeof IDS_CATEGORIES)[number];

export interface Categorie {
  id: IdCategorie;
  slug: string;
  description: string;
}

export const categories: readonly Categorie[] = [
  {
    id: 'Nintendo',
    slug: 'nintendo',
    description:
      'Mario, Zelda et toute la grande famille. Les jeux qui nous accompagnent depuis le sous-sol.',
  },
  {
    id: 'Critiques',
    slug: 'critiques',
    description:
      'Une note sur 10, les points forts, les points faibles, et le mot de la fin sans détour. Une seule critique a le droit de dépasser.',
  },
  {
    id: 'Impressions',
    slug: 'impressions',
    description:
      'Les parties pas encore finies. Pas de note finale tant que le générique n’a pas défilé.',
  },
  {
    id: 'Rétro',
    slug: 'retro',
    description:
      'Les classiques qui vieillissent bien, et les raisons très concrètes pour lesquelles on y revient.',
  },
  {
    id: 'Indie',
    slug: 'indes',
    description:
      'Les jeux plus petits qui frappent fort, souvent loin des grosses bandes-annonces.',
  },
  {
    id: 'Multiplateforme',
    slug: 'multiplateforme',
    description:
      'Des jeux qui nous suivent, que ce soit sur la console du salon, en mode portable ou sur l’ordi.',
  },
];

export const site = {
  nom: 'Yan1Up',
  url: 'https://yan1up.ca',
  langue: 'fr-CA',
  localeOg: 'fr_CA',
  /** Slogan officiel, repris dans l’en-tête, le sous-titre de l’accueil et la meta description. */
  slogan: 'Du 8-bit aux sorties du jour.',
  titre: 'Yan1Up — Du 8-bit aux sorties du jour.',
  description:
    'Du 8-bit aux sorties du jour. Le blogue de Yan-Erik : critiques, coups de cœur Nintendo, classiques rétro et jeux indépendants, en français québécois.',
  auteur: {
    nom: 'Yan-Erik',
    role: 'Joueur passionné, plume du blogue',
    bio: 'Yan-Erik aime à peu près tous les jeux vidéo, et Nintendo — Mario en particulier — un cran au-dessus du reste. Il écrit comme il joue : avec le cœur, sans se prendre pour un communiqué de presse.',
    signature:
      'Pour les sauts bien placés, les musiques qui restent dans la tête, et les parties qui finissent trop tard.',
  },
  cadeau: {
    de: 'Nicolas Morin',
    lien: 'beau-frère',
    occasion: 'Noël',
  },
  courriel: 'bonjour@yan1up.ca',
  /**
   * Infolettre — Beehiiv (fournisseur actuel).
   * Identifiant du formulaire d’inscription Beehiiv (attribut data-beehiiv-form
   * du code d’intégration <script src="https://subscribe-forms.beehiiv.com/v3/loader.js">).
   * Tant qu’il est rempli, le vrai formulaire Beehiiv s’affiche sur l’accueil et sur /infolettre/.
   * Pour changer de fournisseur : vide ce champ et utilise infolettreAction ci-dessous.
   */
  beehiivFormId: 'd06fee1e-70b8-4350-a6a4-dd3df80cb0dc',
  /**
   * Autre fournisseur d’infolettre (Brevo, Buttondown…) : adresse https du formulaire,
   * utilisée seulement si beehiivFormId est vide. Si les deux sont vides, le site l’explique.
   */
  infolettreAction: '',
  annonce: {
    actif: true,
    texte: 'Joyeux Noël, Yan-Erik. Ce blogue est pour toi, de la part de Nicolas.',
  },
  navigation: [
    { href: '/', libelle: 'Accueil' },
    { href: '/critiques/', libelle: 'Critiques' },
    { href: '/categories/', libelle: 'Catégories' },
    { href: '/infolettre/', libelle: 'Infolettre' },
    { href: '/a-propos/', libelle: 'À propos' },
  ],
} as const;

const clair = {
  papier: '#F6F7F9',
  surface: '#FFFFFF',
  encre: '#111827',
  douce: '#4B5563',
  ligne: '#111827',
  filet: '#E5E7EB',
  vert: '#16A34A',
  vif: '#E60012',
  foret: '#E60012',
  rouge: '#E60012',
  'rouge-hover': '#C4000F',
  or: '#FFD000',
  creme: '#F6F7F9',
  ombre: 'rgba(17, 24, 39, 0.08)',
  encart: '#F6F7F9',
  alerte: '#FFF1F2',
  soleil: '#FFFFFF',
  'bouton-encre': '#FFFFFF',
};

const sombre = {
  papier: '#0D0F14',
  surface: '#161922',
  encre: '#F9FAFB',
  douce: '#9CA3AF',
  ligne: '#F4F5F7',
  filet: '#2A3142',
  vert: '#22C55E',
  vif: '#FF2A3B',
  foret: '#FF2A3B',
  rouge: '#FF2A3B',
  'rouge-hover': '#FF5563',
  or: '#FFD000',
  creme: '#161922',
  ombre: 'rgba(0, 0, 0, 0.35)',
  encart: '#1C2030',
  alerte: '#3A1520',
  soleil: '#161922',
  'bouton-encre': '#FFFFFF',
};

export const theme = {
  clair,
  sombre,
  /** Pile utilisée pour les titres. Le fichier de police est dans global.css. */
  policeTitre: '"Outfit", "Avenir Next", "Segoe UI", sans-serif',
  /** Pile utilisée pour le texte courant, choisie pour rester lisible longtemps. */
  policeTexte: '"Source Sans 3", "Segoe UI", sans-serif',
  rayon: '4px',
  relief: '0px',
};

function bloc(selecteur: string, valeurs: Record<string, string>): string {
  const declarations = Object.entries(valeurs)
    .map(([cle, valeur]) => `--${cle}:${valeur}`)
    .join(';');
  return `${selecteur}{${declarations}}`;
}

/** CSS injecté dans le <head>. Changer `theme` recolorie tout le site. */
export function cssDuTheme(): string {
  return [
    bloc(':root', theme.clair),
    bloc('html.dark', theme.sombre),
    `:root{--font-titre:${theme.policeTitre};--font-texte:${theme.policeTexte};--rayon:${theme.rayon};--relief:${theme.relief}}`,
  ].join('');
}

export function categorieParId(id: string): Categorie | undefined {
  return categories.find((categorie) => categorie.id === id);
}

export function categorieParSlug(slug: string): Categorie | undefined {
  return categories.find((categorie) => categorie.slug === slug);
}
