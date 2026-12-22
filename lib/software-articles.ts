import { softwareArticle, softwareArticleSummary, SOFTWARE_ARTICLE_DATE, SOFTWARE_ARTICLE_IMAGE, SOFTWARE_ARTICLE_SLUG, type ArticleCopy, type ArticleLocale } from "./custom-software-article";
import additionalArticles from "@/content/additional-software-articles.json";

type LocalizedInput = Pick<ArticleCopy,"title"|"description"|"intro"|"coverAlt"|"sections"> & {caption:string};
type ArticleInput = {slug:string;image:string;en:LocalizedInput;es:LocalizedInput};
type Article = {slug:string;image:string;width:number;height:number;copy:Record<ArticleLocale,ArticleCopy>;caption:Record<ArticleLocale,string>;keywords:Record<ArticleLocale,string[]>};
const projectDimensions: Record<string,[number,number]> = {
 "/images/projects/protecta/hero-banner.png":[1752,898],
 "/images/projects/nayya-ai-benefits/hero/nayya-hero.png":[1774,887],
 "/images/projects/flock-accessibility-system/hero/flock-hero.png":[1805,871],
 "/images/projects/benefits-enrollment/hero/benefits-hero.png":[3926,880],
};
function localize(input:LocalizedInput,locale:ArticleLocale):ArticleCopy {
  return {...softwareArticle[locale],...input,time:locale==="en" ? "3 min read" : "3 min de lectura"};
}
const first:Article = {
 slug:SOFTWARE_ARTICLE_SLUG,image:SOFTWARE_ARTICLE_IMAGE,width:1752,height:898,copy:softwareArticle,
 caption:{en:"Protecta: a bilingual brand and website I researched, designed and developed.",es:"Protecta: una marca y una web bilingüe que investigué, diseñé y desarrollé."},
 keywords:{en:["custom software development in Fuengirola","product design","web development in Málaga"],es:["desarrollo de software a medida en Fuengirola","diseño de producto","desarrollo web en Málaga"]},
};
const others:Article[] = (additionalArticles as ArticleInput[]).map(item=>{
 const dimensions=projectDimensions[item.image];
 if (!dimensions) throw new Error("Missing approved local cover dimensions: "+item.image);
 return {slug:item.slug,image:item.image,width:dimensions[0],height:dimensions[1],
   copy:{en:localize(item.en,"en"),es:localize(item.es,"es")},
   caption:{en:item.en.caption,es:item.es.caption},keywords:{en:[],es:[]}};
});
export function getSoftwareArticle(slug:string):Article {
 const article=[first,...others].find(item=>item.slug===slug);
 if (!article) throw new Error("Unknown software article: "+slug);
 return article;
}
export const additionalSoftwareArticleSummaries = others.map(article=>({
 ...softwareArticleSummary,slug:article.slug,title:article.copy.en.title,time:"3 min",
 description:article.copy.en.description,cover:{src:article.image,alt:article.copy.en.coverAlt},
}));
export const allSoftwareArticleSummaries = [softwareArticleSummary,...additionalSoftwareArticleSummaries];
