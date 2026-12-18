import rss from '@astrojs/rss';
import { site } from '../config/site';
import { articlesPublies, lienArticle } from '../lib/articles';

export async function GET(context: { site?: string | URL }) {
  const articles = await articlesPublies();

  return rss({
    title: site.titre,
    description: site.description,
    site: context.site ?? site.url,
    customData: `<language>fr-ca</language>`,
    items: articles.map((article) => ({
      title: article.data.titre,
      description: article.data.resume,
      pubDate: article.data.date,
      link: lienArticle(article.id),
      categories: [...article.data.categories],
    })),
  });
}
