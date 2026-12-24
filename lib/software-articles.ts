import { softwareArticle, softwareArticleSummary, SOFTWARE_ARTICLE_DATE, SOFTWARE_ARTICLE_IMAGE, SOFTWARE_ARTICLE_SLUG, type ArticleCopy, type ArticleLocale } from "./custom-software-article";
import additionalArticles from "@/content/additional-software-articles.json";

export type ArticleBodyBlock = {kind:"heading"|"paragraph";text:string} | {kind:"list";items:string[]} | {kind:"table";headers:string[];rows:string[][]} | {kind:"image";src:string;alt:string;width:number;height:number};
type LocalizedInput = Pick<ArticleCopy,"title"|"description"|"intro"|"coverAlt"|"sections"> & {caption:string;metaTitle?:string;metaDescription?:string;keywords?:string[];bodyBlocks?:ArticleBodyBlock[]};
type ArticleInput = {slug:string;spanishSlug?:string;image:string;publishedAt?:string;time?:string;en:LocalizedInput;es:LocalizedInput};
type Article = {slug:string;image:string;width:number;height:number;copy:Record<ArticleLocale,ArticleCopy>;caption:Record<ArticleLocale,string>;keywords:Record<ArticleLocale,string[]>;publishedAt:string;time:string;metaTitle?:Record<ArticleLocale,string>;metaDescription?:Record<ArticleLocale,string>;bodyBlocks?:Record<ArticleLocale,ArticleBodyBlock[]>};
const projectDimensions: Record<string,[number,number]> = {
 "/images/projects/protecta/hero-banner.png":[1752,898],
 "/images/projects/nayya-ai-benefits/banners/nayya-guided-decision-modal.jpg":[3840,3204],
 "/images/projects/nayya-ai-benefits/hero/nayya-hero.png":[1774,887],
 "/images/projects/flock-accessibility-system/hero/flock-hero.png":[1805,871],
 "/images/projects/benefits-enrollment/hero/benefits-hero.png":[3926,880],
};
function localize(input:LocalizedInput,locale:ArticleLocale,date:string,time:string):ArticleCopy {
  const formattedDate = date === SOFTWARE_ARTICLE_DATE ? softwareArticle[locale].date : new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-ES", {year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(date+"T12:00:00Z"));
  return {...softwareArticle[locale],...input,date:formattedDate,time:locale==="en" ? time+" read" : time+" de lectura"};
}
const first:Article = {
 slug:SOFTWARE_ARTICLE_SLUG,image:SOFTWARE_ARTICLE_IMAGE,width:1752,height:898,copy:softwareArticle,publishedAt:SOFTWARE_ARTICLE_DATE,time:"5 min",
 caption:{en:"Protecta: a bilingual brand and website I researched, designed and developed.",es:"Protecta: una marca y una web bilingüe que investigué, diseñé y desarrollé."},
 keywords:{en:["custom software development in Fuengirola","product design","web development in Málaga"],es:["desarrollo de software a medida en Fuengirola","diseño de producto","desarrollo web en Málaga"]},
};
const others:Article[] = (additionalArticles as ArticleInput[]).map(item=>{
 const dimensions=projectDimensions[item.image];
 if (!dimensions) throw new Error("Missing approved local cover dimensions: "+item.image);
 const publishedAt=item.publishedAt ?? SOFTWARE_ARTICLE_DATE;
 const time=item.time ?? "3 min";
 return {slug:item.slug,image:item.image,width:dimensions[0],height:dimensions[1],publishedAt,time,
   copy:{en:localize(item.en,"en",publishedAt,time),es:localize(item.es,"es",publishedAt,time)},
   caption:{en:item.en.caption,es:item.es.caption},keywords:{en:item.en.keywords ?? [],es:item.es.keywords ?? []},
   metaTitle:item.en.metaTitle && item.es.metaTitle ? {en:item.en.metaTitle,es:item.es.metaTitle} : undefined,
   metaDescription:item.en.metaDescription && item.es.metaDescription ? {en:item.en.metaDescription,es:item.es.metaDescription} : undefined,
   bodyBlocks:item.en.bodyBlocks && item.es.bodyBlocks ? {en:item.en.bodyBlocks,es:item.es.bodyBlocks} : undefined};
});
export function getSoftwareArticle(slug:string):Article {
 const article=[first,...others].find(item=>item.slug===slug);
 if (!article) throw new Error("Unknown software article: "+slug);
 return article;
}
export const additionalSoftwareArticleSummaries = others.map(article=>({
 ...softwareArticleSummary,slug:article.slug,title:article.copy.en.title,time:article.time,publishedAt:article.publishedAt,date:article.copy.en.date,
 description:article.copy.en.description,cover:{src:article.image,alt:article.copy.en.coverAlt},
}));
export const allSoftwareArticleSummaries = [softwareArticleSummary,...additionalSoftwareArticleSummaries];
