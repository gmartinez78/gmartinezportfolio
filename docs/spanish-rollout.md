# Spanish portfolio rollout

The Spanish portfolio uses the existing page templates, local reviewed content, and /es equivalents for the 18 public non-blog pages. The original English blog remains unchanged. The selector only links to translated equivalents; private, draft, direct-link and password-protected pages do not gain a Spanish URL.

Run npm run build for the production export, or NEXT_PUBLIC_SPANISH_REVIEW=1 npm run build for a private, noindex review. The export validates that every indexable non-blog portfolio page has a counterpart, writes correct HTML language attributes, and adds reciprocal alternate-language URLs and Spanish sitemap entries in production only.

The blog is a separate future rollout. This build has no translation service, credentials, or billing dependencies.
