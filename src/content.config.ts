import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { IDS_CATEGORIES } from './config/site';

/**
 * Collection `articles`. Le nom du fichier (sans .md) devient l'adresse :
 * src/content/articles/super-mario-bros-wonder.md → /articles/super-mario-bros-wonder/
 *
 * Les brouillons (`statut: brouillon`) restent dans le dépôt pour Pages CMS,
 * mais ne sont pas générés, ni listés, ni inclus dans le sitemap ou le RSS.
 */
const articles = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
  }),
  schema: z.object({
    titre: z.string().min(1),
    date: z.coerce.date(),
    jeu: z.string().optional(),
    categories: z.array(z.enum(IDS_CATEGORIES)).min(1),
    plateformes: z.array(z.string()).default([]),
    note: z.number().min(0).max(11).optional(),
    pointsForts: z.array(z.string()).default([]),
    pointsFaibles: z.array(z.string()).default([]),
    resume: z.string().min(1),
    couverture: z.string().min(1),
    couvertureAlt: z.string().min(1),
    credit: z.string().optional(),
    creditUrl: z.url().optional(),
    affiliation: z
      .object({
        etiquette: z.string().min(1),
        url: z.string().startsWith('https://'),
        marchand: z.string().min(1),
        affilie: z.boolean().default(false),
      })
      .optional(),
    statut: z.enum(['brouillon', 'publié']).default('publié'),
    verdict: z.string().optional(),
    vedette: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
