export const SOFTWARE_ARTICLE_SLUG = "custom-software-development-fuengirola";
export const SOFTWARE_ARTICLE_PATH = "/blog/" + SOFTWARE_ARTICLE_SLUG;

import { additionalArticleSlugs } from "./additional-software-article-routes";
export const SOFTWARE_ARTICLE_SLUGS = [SOFTWARE_ARTICLE_SLUG, ...additionalArticleSlugs];
export const SOFTWARE_ARTICLE_PATHS = SOFTWARE_ARTICLE_SLUGS.map(slug => "/blog/" + slug);
