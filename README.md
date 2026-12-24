# Rida Content Marketing website

A fast static site: 21 indexable pages plus a 404, no cookies, no trackers. The only library is three.js (MIT), bundled in.

| Path | What it holds |
| --- | --- |
| `docs/` | The finished site. Publish this folder. Don't edit it by hand. |
| `site.config.json` | Business name, web address, contact email, form endpoint, social links |
| `src/services.mjs`, `src/posts.mjs`, `src/guides.mjs` | Service pages, blog articles, covers and FAQs |
| `src/build.mjs` | Page templates, home/about/contact copy, SEO tags and structured data |
| `src/static/` | Styles, script, fonts and icons |
| `src/three/book.js` | The 3D book on the home page; `scripts/bundle.sh` turns it into `src/static/book.js` |
| `brand/` | Logo files (SVG, and PNG in `brand/png/`) |

Rebuild after any change:

    node src/build.mjs

## Before launch

1. Set `contactEmail` or `formEndpoint` (for example a Formspree address) in `site.config.json`. Until then the contact form prepares a brief but cannot send it.
2. Set `siteUrl` to the final domain. Canonical links, the sitemap and structured data use it.
3. Add profile links to `socialProfiles`.
4. Rebuild, then publish. On Vercel, import the repository; `vercel.json` holds the settings.
5. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Brand colors

Night `#1a0c1b`, blue pencil `#2540d8`, rose `#ffc9d2`, mist `#f4f3f7`; logo plum `#35132f`. Type: Newsreader and Hanken Grotesk (SIL Open Font License).
