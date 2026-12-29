import { books, bookPath } from "./libros/books";
import type { MetadataRoute } from "next";
import caseStudies from "@/content/case-studies.json";
import type { CaseStudyRecord } from "@/lib/cms/types";
import { getSoftwareArticle } from "@/lib/software-articles";
import { spanishSoftwareArticleSlug } from "@/lib/additional-software-article-routes";
import { SOFTWARE_ARTICLE_PATHS } from "@/lib/custom-software-article-route";
import { HUMAN_ARTICLE_SLUG, humanArticlePath } from "@/lib/human-article";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { getAbsoluteUrl, getCaseStudyPath, shouldIndexCaseStudy } from "@/lib/seo";

export const dynamic = "force-static";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/projects/", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/projects/personal-portfolio/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/projects/venezuelan-coloring-books/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/projects/venezuelan-mug-shop/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/services/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/resume/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact/", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/classical-word/", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/social-media-diagnostic/", priority: 0.4, changeFrequency: "monthly" as const },
  { path: "/social-growth-agent/", priority: 0.4, changeFrequency: "monthly" as const },
  { path: "/blog/", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/privacy/", priority: 0.2, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyRoutes = (caseStudies as CaseStudyRecord[])
    .filter(shouldIndexCaseStudy)
    .map((caseStudy) => ({
      url: getAbsoluteUrl(getCaseStudyPath(caseStudy)),
      lastModified: caseStudy.updated_at ? new Date(caseStudy.updated_at) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const blogRoutes = BLOG_POSTS.filter((post) => post.published).map((post) => ({
    url: getAbsoluteUrl(`/blog/${post.slug}/`),
    lastModified: new Date(`${post.publishedAt}T12:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    ...(post.slug === HUMAN_ARTICLE_SLUG ? { alternates: { languages: { en: getAbsoluteUrl(humanArticlePath("en")), es: getAbsoluteUrl(humanArticlePath("es")) } } } : {}),
  }));

  const staticEntries = staticRoutes.map((route) => ({
    url: getAbsoluteUrl(route.path),
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const bookEntries = [
    {es:"/libros/",en:"/libros/en/"},
    ...books.map(book=>({es:bookPath(book),en:bookPath(book,"en")})),
  ].flatMap(paths=>[paths.es,paths.en].map(path=>({url:getAbsoluteUrl(path),changeFrequency:"monthly" as const,priority:0.7,alternates:{languages:{es:getAbsoluteUrl(paths.es),en:getAbsoluteUrl(paths.en)}}})));
  const softwareArticleEntries = SOFTWARE_ARTICLE_PATHS.map(path => {
    const slug = path.slice("/blog/".length);
    return {url:getAbsoluteUrl(path+"/"),lastModified:new Date(getSoftwareArticle(slug).publishedAt+"T12:00:00.000Z"),changeFrequency:"monthly" as const,priority:0.7,alternates:{languages:{en:getAbsoluteUrl(path+"/"),es:getAbsoluteUrl("/es/blog/"+spanishSoftwareArticleSlug(slug)+"/")}}};
  });
  return [...staticEntries, ...bookEntries, ...softwareArticleEntries, ...blogRoutes, ...caseStudyRoutes];
}
