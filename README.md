# Rida Content Marketing website

A fast static site: 17 indexable pages plus a 404, no cookies, no trackers, no dependencies.

| Path | What it holds |
| --- | --- |
| `docs/` | The finished site. Publish this folder. Don't edit it by hand. |
| `site.config.json` | Business name, web address, contact email, form endpoint, social links |
| `src/services.mjs`, `src/guides.mjs` | Service pages, guides and FAQs |
| `src/build.mjs` | Page templates, home/about/contact copy, SEO tags and structured data |
| `src/static/` | Styles, script, fonts and icons |
| `brand/` | Logo files (SVG, and PNG in `brand/png/`) |

Rebuild after any change:

    node src/build.mjs

## Before launch

1. Set `contactEmail` or `formEndpoint` (for example a Formspree address) in `site.config.json`. Until then the contact form prepares a brief but cannot send it.
2. Set `siteUrl` to the final domain. Canonical links, the sitemap and structured data use it.
3. Add profile links to `socialProfiles`.
4. Rebuild, then publish. On GitHub: Settings > Pages > Deploy from a branch > `/docs`.
5. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

`robots.txt` only takes effect at the root of a domain, so it is ignored on a `github.io/repository` address.

## Brand colors

Plum `#35132f`, rose `#f6c7cf`, blue pencil `#2540d8`, blush `#fdeef0`. Type: Newsreader and Hanken Grotesk (SIL Open Font License).
