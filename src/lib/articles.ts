import { getCollection, type CollectionEntry } from 'astro:content';
import { categorieParId, site, type IdCategorie } from '../config/site';

export type Article = CollectionEntry<'articles'>;

/** Environ 220 mots à la minute, plancher d'une minute. */
export function minutesDeLecture(texte: string | undefined): number {
  const mots = (texte ?? '').trim().split(/\s+/).filter(Boolean).length;
  if (mots === 0) return 1;
  return Math.max(1, Math.round(mots / 220));
}

function commeDate(date: Date | string): Date {
  return date instanceof Date ? date : new Date(date);
}

export function formaterDate(date: Date | string): string {
  return new Intl.DateTimeFormat(site.langue, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(commeDate(date));
}

export function formaterNote(note: number): string {
  if (Number.isInteger(note)) return String(note);
  return note.toLocaleString(site.langue, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

export function jourIso(date: Date | string): string {
  return commeDate(date).toISOString().slice(0, 10);
}

/** Ajoute le / final, sauf pour l'accueil et les fichiers (.xml, .png, .svg). */
export function cheminDe(chemin: string): string {
  if (chemin === '/' || chemin === '') return '/';
  const absolu = chemin.startsWith('/') ? chemin : `/${chemin}`;
  if (/\.[a-z0-9]+$/i.test(absolu)) return absolu;
  return absolu.endsWith('/') ? absolu : `${absolu}/`;
}

export function urlAbsolue(chemin: string): string {
  return new URL(cheminDe(chemin), site.url).href;
}

export function lienArticle(id: string): string {
  return cheminDe(`/articles/${id}`);
}

export async function articlesPublies(): Promise<Article[]> {
  const tous = await getCollection('articles', ({ data }) => data.statut !== 'brouillon');
  return tous.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** La vedette la plus récente, sinon l'article le plus récent. */
export function choisirVedette(articles: Article[]): Article | undefined {
  const enVedette = articles.filter((article) => article.data.vedette);
  return enVedette[0] ?? articles[0];
}

export function dansCategorie(articles: Article[], id: IdCategorie): Article[] {
  return articles.filter((article) => article.data.categories.includes(id));
}

export function critiquesSeules(articles: Article[]): Article[] {
  return articles.filter((article) => typeof article.data.note === 'number');
}

export function suggerer(article: Article, articles: Article[], maximum = 3): Article[] {
  const siens = new Set(article.data.categories);
  return articles
    .filter((autre) => autre.id !== article.id)
    .map((autre) => ({
      autre,
      score: autre.data.categories.filter((categorie) => siens.has(categorie)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score || b.autre.data.date.getTime() - a.autre.data.date.getTime(),
    )
    .slice(0, maximum)
    .map((entree) => entree.autre);
}

export interface EntreeRecherche {
  titre: string;
  resume: string;
  categories: string[];
  tags: string[];
  url: string;
  note: string | null;
  date: string;
}

export function indexRecherche(articles: Article[]): EntreeRecherche[] {
  return articles.map((article) => ({
    titre: article.data.titre,
    resume: article.data.resume,
    categories: [...article.data.categories],
    tags: article.data.tags,
    url: lienArticle(article.id),
    note: typeof article.data.note === 'number' ? formaterNote(article.data.note) : null,
    date: formaterDate(article.data.date),
  }));
}

export function jsonSur(valeur: unknown): string {
  return JSON.stringify(valeur)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function etiquetteCategorie(id: string): string {
  return categorieParId(id)?.id ?? id;
}
