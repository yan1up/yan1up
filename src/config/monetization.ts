/**
 * Publicité, commandites, affiliation et infolettre.
 *
 * Prototype : tout est éteint ou « prêt à brancher ». Le site montre alors
 * un emplacement discret, jamais une fausse annonce.
 *
 * Pour activer Google AdSense :
 * 1. Passe `adsense.actif` à true.
 * 2. Mets ton identifiant éditeur (`ca-pub-...`) dans `clientId`.
 * 3. Colle l'identifiant de chaque bloc dans `emplacements`.
 * L'identifiant éditeur AdSense est public (il finit dans la page), mais
 * ne mets jamais ici une clé secrète, un jeton ou un mot de passe.
 *
 * Priorité d'un emplacement :
 * 1. Annonce AdSense, si elle est activée ET que le bloc a un identifiant.
 * 2. Sinon la bannière commanditaire, si `commanditaire.actif` est true.
 * 3. Sinon l'aperçu élégant du prototype.
 */

export const monetization = {
  adsense: {
    actif: false,
    clientId: '',
    emplacements: {
      accueil: '',
      article: '',
    },
  },
  commanditaire: {
    actif: false,
    etiquette: 'Commanditaire',
    titre: '',
    texte: '',
    /** Adresse https de la campagne. Laissée vide tant qu'il n'y a pas de partenaire. */
    url: '',
    /** Chemin public optionnel, par exemple /couvertures/partenaire.svg */
    image: '',
  },
  affiliation: {
    /**
     * Affiche l'encart « Où se procurer le jeu » seulement si l'article
     * a un lien https dans son front matter.
     */
    actif: true,
    titre: 'Où se procurer le jeu',
    sansAffiliation:
      'Page officielle pour te procurer le jeu. Ce lien n’est pas affilié : Yan1Up ne touche rien.',
    avecAffiliation:
      'Lien affilié. Si tu passes par ici, Yan1Up peut recevoir une petite commission, sans changer le prix ni la note.',
  },
  infolettre: {
    actif: true,
    /**
     * L’adresse du formulaire n’est pas ici.
     * Elle se branche en une ligne dans src/config/site.ts : `infolettreAction`.
     */
    titre: 'Un courriel par semaine',
    texte:
      'Les nouvelles critiques publiées sur Yan1Up, et les meilleurs rabais de la semaine dans le monde des jeux vidéo : Nintendo, PlayStation, Xbox, PC, Steam et les boutiques. Chaque rabais indique son pays. On commence par le Canada et la France.',
    etiquetteCourriel: 'Ton courriel',
    etiquetteBouton: 'Je m’inscris',
    messageEnAttente:
      'Pas encore branché. Dans src/config/site.ts, colle l’adresse https du formulaire sur la ligne infolettreAction. Beehiiv, Brevo ou Buttondown font l’affaire, et ils sont gratuits pour commencer. Une seule ligne, et les inscriptions partent.',
    mentionPrototype: 'Aucun courriel n’est envoyé tant que cette ligne est vide.',
  },
  emplacements: {
    apercuTitre: 'Espace commanditaire',
    apercuTexte:
      'Cet emplacement peut accueillir Google AdSense ou une bannière partenaire. Il s’active dans src/config/monetization.ts, sans toucher à la mise en page.',
  },
} as const;

export type NomEmplacement = keyof typeof monetization.adsense.emplacements;

export function adsensePret(emplacement: NomEmplacement): boolean {
  const { actif, clientId, emplacements } = monetization.adsense;
  return actif && clientId.startsWith('ca-pub-') && emplacements[emplacement].length > 0;
}

export function commanditairePret(): boolean {
  const { actif, titre, url } = monetization.commanditaire;
  return actif && titre.length > 0 && url.startsWith('https://');
}
