// Builds the site into docs/. Run: node src/build.mjs   (no dependencies)
import fs from 'node:fs';
import { services } from './services.mjs';
import { guides as older, faqs } from './guides.mjs';
import { posts, covers } from './posts.mjs';
const guides = [posts[0], older[0], posts[1], older[1], posts[2], older[2], posts[3], older[3]];
const C = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const OUT = process.env.OUT || 'docs', U = C.siteUrl.replace(/\/$/, '');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = h => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const url = f => f === 'index.html' ? U + '/' : `${U}/${f}`;
const S = Object.fromEntries(services.map(s => [s.slug, s]));
fs.rmSync(OUT, { recursive: true, force: true }); fs.cpSync('src/static', OUT, { recursive: true });
for (const f of ['logo.svg', 'logo-reversed.svg']) fs.copyFileSync('brand/' + f, `${OUT}/img/${f}`);

const ORG = { '@type': 'Organization', '@id': U + '/#organization', name: C.name, url: U + '/', logo: { '@type': 'ImageObject', url: U + '/img/icon-512.png', width: 512, height: 512 },
  description: 'Editing, ghostwriting, book formatting and book marketing for authors, publishers and personal brands.',
  knowsAbout: ['Developmental editing', 'Copyediting', 'Ghostwriting', 'Memoir', 'Children’s books', 'Book formatting', 'Amazon KDP', 'IngramSpark', 'Book marketing', 'Author websites', 'SEO'],
  ...(C.contactEmail && { email: C.contactEmail, contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: C.contactEmail } }),
  ...(C.socialProfiles.length && { sameAs: C.socialProfiles }) };
const ref = { '@id': ORG['@id'] }, SITE = { '@type': 'WebSite', '@id': U + '/#website', url: U + '/', name: C.name, publisher: ref, inLanguage: 'en-US' };
const faqLD = (list, f) => ({ '@type': 'FAQPage', '@id': url(f) + '#faq', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
const faqHTML = (list, tag = 'h3') => `<div class="faq">${list.map(([q, a]) => `<div><${tag}>${q}</${tag}><p>${a}</p></div>`).join('')}</div>`;
const ul = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
const nice = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const nav = [['services.html', 'Services'], ['blog.html', 'Blog'], ['about.html', 'About'], ['faq.html', 'FAQ']];
const cta = (h = 'Tell us where your book is now', p = 'A rough idea is as welcome as a finished manuscript. Share the stage you’re at, and we’ll recommend a sensible next step.') =>
  `<section class="band cta"><div class="in"><h2>${h}</h2><div><p>${p}</p><a class="btn" href="contact.html">Discuss your book</a></div></div></section>`;

const TONE = [['#1b0f1c', '#ffdfe2'], ['#8d2f55', '#fff'], ['#2540d8', '#fff'], ['#e4e1ea', '#1b0f1c'], ['#f0a35c', '#1b0f1c'], ['#0f5f78', '#fff'], ['#f3b9c4', '#1b0f1c']], TALL = [410, 440, 460, 400, 370, 430, 415];
const LINES = ['A clear plan before you spend on production.', 'Your story, drafted in your own voice.', 'Structure, style, accuracy and a final proof.', 'Print and ebook files that upload cleanly.', 'Words, page turns and illustration briefs.', 'Listings, blurbs and launches that find readers.', 'A site readers and search engines understand.'];
services.forEach((s, i) => { s.line = LINES[i]; s.i = i; });
// A CSS 3D book for page headers
const book3d = (title, i) => `<div class="b3" aria-hidden="true" style="--c:${TONE[i][0]};--t:${TONE[i][1]}"><div class="b3in"><div class="f">${'<svg viewBox="0 0 100 100"><path fill-rule="evenodd" d="M14 8H56a28 28 0 0 1 0 56H34V92H14ZM34 26V46H55a10 10 0 0 0 0-20Z"/><path d="M40 69H70L79.2 75.5 87 92 69.5 89.5Z"/></svg>'}<b>${title}</b></div><div class="s"></div><div class="e"></div><div class="tp"></div><div class="k"></div></div></div>`;
// The 3D cover carousel. Order and position are set by --o, the distance from the front cover.
const flow = `<div class="flow" role="group" aria-roledescription="carousel" aria-label="Blog articles"><ul>${guides.map((g, i) => { const [cat, c, t, art] = covers[g.slug]; return `<li style="--o:${i - 3};--c:${c};--t:${t}"${i === 3 ? ' class="on"' : ''}><a href="${g.slug}.html" draggable="false">${art}<small>${cat}</small><b>${g.title}</b><i>Read article</i></a></li>`; }).join('')}</ul><div class="turn"><button type="button" data-d="-1" aria-label="Previous article"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-d="1" aria-label="Next article"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
const made = [];
function page({ f, title, desc, body, crumbs = [], ld = [], type = 'website', noindex, art }) {
  const full = title.includes(C.name) ? title : `${title} | Rida`, trail = [['index.html', 'Home'], ...crumbs];
  const graph = [ORG, SITE, { '@type': 'WebPage', '@id': url(f) + '#webpage', url: url(f), name: full, description: desc, isPartOf: { '@id': SITE['@id'] }, inLanguage: 'en-US', dateModified: C.updated },
    ...(crumbs.length ? [{ '@type': 'BreadcrumbList', itemListElement: trail.map(([h, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url(h) })) }] : []), ...ld];
  const cur = h => f === h || crumbs.some(c => c[0] === h) ? ' aria-current="page"' : '';
  const links = nav.map(([h, n]) => `<a href="${h}"${cur(h)}>${n}</a>`).join('');
  fs.writeFileSync(`${OUT}/${f}`, `<!DOCTYPE html>
<html lang="en-US"><head><meta charset="utf-8">${f === '404.html' ? `<base href="${U}/">` : ''}
<title>${esc(full)}</title>${process.env.PREVIEW ? `<meta name="claude:search" content="${esc('A website for a book editing, ghostwriting and marketing studio: ' + desc)}">` : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large"><link rel="canonical" href="${url(f)}">`}
<meta name="theme-color" content="#1a0c1b">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="${C.name}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(f)}"><meta property="og:image" content="${U}/img/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${C.name}: editing, ghostwriting and book marketing for authors">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml"><link rel="icon" href="img/icon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="img/apple-touch-icon.png"><link rel="manifest" href="site.webmanifest">
<link rel="preload" href="fonts/newsreader-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="style.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top${f === 'index.html' ? ' over' : ''}"><a class="logo" href="index.html"><img src="img/logo-reversed.svg" alt="${C.name}, home" width="158" height="54"></a>
<nav aria-label="Main">${links}<a class="btn small" href="contact.html"${cur('contact.html')}>Discuss your book</a></nav>
<details class="menu"><summary>Menu</summary><nav aria-label="Mobile">${links}<a href="contact.html">Discuss your book</a></nav></details></header>
<main id="main">${(art ? body.replace(/<div class="in"><!--crumbs-->([\s\S]*?)<\/div>(?=<\/(section|header)>)/, (m, a) => `<div class="in with"><div><!--crumbs-->${a}</div>${art}</div>`) : body).replace('<!--crumbs-->', `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([h, n], i) => i === trail.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${h}">${n}</a></li>`).join('')}</ol></nav>`)}</main>
<footer class="band foot"><div class="in"><div><img src="img/logo-reversed.svg" alt="${C.name}" width="190" height="65"><p>Editing, ghostwriting, formatting and marketing for authors, publishers and personal brands.</p>${C.contactEmail ? `<p><a href="mailto:${C.contactEmail}">${C.contactEmail}</a></p>` : ''}</div>
<nav aria-label="Services"><h2>Services</h2>${services.map(s => `<a href="${s.slug}.html">${s.short}</a>`).join('')}</nav>
<nav aria-label="Blog"><h2>Blog</h2>${guides.map(g => `<a href="${g.slug}.html">${g.short}</a>`).join('')}</nav>
<nav aria-label="Company"><h2>Studio</h2><a href="about.html">About</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy</a></nav>
<small>© ${C.updated.slice(0, 4)} ${C.name}</small></div></footer>
<script src="site.js" defer></script></body></html>\n`);
  if (!noindex) made.push([f, full, desc]);
}

// Home
const stages = [
  ['I have an idea', 'Shape it before you write it, or have it written with you.', ['book-strategy', 'ghostwriting']],
  ['I have a draft', 'Find out what it needs, then fix it in the right order.', ['book-strategy', 'book-editing', 'childrens-books']],
  ['My manuscript is finished', 'Turn it into files that print and upload cleanly.', ['book-formatting', 'book-editing']],
  ['My book is published', 'Help the readers it was written for find it.', ['book-marketing', 'author-websites']]];
const homeFaq = faqs[0][1].slice(0, 4).concat([faqs[2][1][1]]);
page({ f: 'index.html', title: `Book Editing, Ghostwriting, Marketing | ${C.name}`, desc: 'Rida Content Marketing helps authors plan, write, edit, format and market their books, from first idea to published title. Voice kept, advice honest.', ld: [faqLD(homeFaq, 'index.html')],
body: `<div class="stage" id="stage"><div class="view"><img src="img/book-poster.webp" alt="Blue hardcover book titled The Book You Meant to Write" width="1000" height="1000" fetchpriority="high"><canvas id="book" aria-hidden="true"></canvas></div>
<div class="panels"><section class="hero"><h1>Your book, made properly from first idea to first reader</h1>
<p class="lead">Rida Content Marketing offers book editing, ghostwriting, formatting and book marketing for authors. One studio, every stage, and your voice kept intact.</p>
<p class="acts"><a class="btn" href="contact.html">Discuss your book</a><a class="more" href="services.html">See all services</a></p></section>
${stages.map(([h, p, l]) => `<section><h2>${h}</h2><p class="lead">${p}</p><p class="chips">${l.map(s => `<a href="${s}.html">${S[s].short}</a>`).join('')}</p></section>`).join('')}</div></div>
<section class="band"><div class="in"><div class="intro"><h2>Seven services, one shelf</h2><p>Take the one your book needs, or let us manage the whole set.</p></div>
<ul class="shelf" id="shelf">${services.map((s, i) => `<li${i === 2 ? ' class="on"' : ''} style="--c:${TONE[i][0]};--t:${TONE[i][1]};--h:${TALL[i]}px"><a href="${s.slug}.html"><span class="bk"><span class="sp"><b>${s.short}</b></span><span class="cv"><strong>${s.short}</strong><span>${s.line}</span><i>View service</i></span></span></a></li>`).join('')}</ul></div></section>
<section class="band mist"><div class="in"><div class="intro"><h2>What you can expect from us</h2><p>Many authors who need this help are publishing for the first time. You should always know what is happening to your book, and why.</p></div>
<dl class="terms"><div><dt>Your voice stays yours</dt><dd>We strengthen how you write instead of replacing it, and flag any change that affects your meaning.</dd></div><div><dt>You hear the truth early</dt><dd>If a book is too short, unfocused or not ready, we say so, explain why and suggest a repair.</dd></div><div><dt>Sensitive stories get care</dt><dd>Trauma, faith and family need respect on the page, and attention to privacy and legal risk.</dd></div><div><dt>No empty promises</dt><dd>We commit to the work and the plan. We don’t sell bestseller status or customer reviews.</dd></div></dl></div></section>
<section class="band"><div class="in"><div class="intro"><h2>How a project runs</h2><p>Clear steps, with your approval at each one.</p></div><ol class="path wide"><li><b>You tell us about the book</b><span>Genre, length, stage and what you want it to do.</span></li><li><b>We read a sample</b><span>It shows what the pages need, and what they don’t.</span></li><li><b>You get a written scope</b><span>Services, deliverables, review points and price.</span></li><li><b>Work arrives in stages</b><span>You review, answer one set of questions and approve.</span></li><li><b>You leave with files</b><span>Ready to publish, with notes on what comes next.</span></li></ol></div></section>
<section class="band dark blog"><div class="in"><div class="intro"><h2>From the blog</h2><p>Straight answers for authors, before you spend anything. <a class="more" href="blog.html">See all articles</a></p></div></div>${flow}</section>
<section class="band"><div class="in split"><div><h2>Questions authors ask first</h2><p><a class="more" href="faq.html">Read the full FAQ</a></p></div>${faqHTML(homeFaq)}</div></section>${cta()}` });

// Services
const sc = ['services.html', 'Services'];
page({ f: 'services.html', art: book3d('Services', 2), title: 'Book Publishing Services for Authors', desc: 'Seven services for authors: book strategy, ghostwriting, editing, formatting, children’s books, book marketing and author websites.', crumbs: [sc],
ld: [{ '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: url(s.slug + '.html'), name: s.h1 })) }],
body: `<section class="band dark head"><div class="in"><!--crumbs--><h1>Services for every stage of a book</h1><p class="lead">We offer seven services: strategy, ghostwriting, editing, formatting, children’s books, marketing and author websites. Book one on its own, or combine them into a single project with one point of contact.</p></div></section>
<section class="band"><div class="in rows">${services.map(s => `<article><h2><a href="${s.slug}.html">${s.short}</a></h2><p>${s.desc}</p>${ul(s.get.slice(0, 3))}</article>`).join('')}</div></section>${cta('Not sure which one you need?', 'Describe the book and what is worrying you about it. We’ll tell you which service fits, and which ones you can skip.')}` });
for (const s of services) { const f = s.slug + '.html';
  page({ f, art: book3d(s.short, s.i), title: s.title, desc: s.desc, crumbs: [sc, [f, s.short]], ld: [{ '@type': 'Service', '@id': url(f) + '#service', name: s.h1, serviceType: s.short, description: plain(s.answer), provider: ref, url: url(f), audience: { '@type': 'Audience', audienceType: 'Authors, publishers and personal brands' } }, faqLD(s.faq, f)],
  body: `<section class="band dark head"><div class="in"><!--crumbs--><h1>${s.h1}</h1><p class="lead">${s.answer}</p><p class="acts"><a class="btn" href="contact.html?service=${s.slug}">Discuss your book</a></p></div></section>
<section class="band"><div class="in">${s.fig}</div></section>
<section class="band dark"><div class="in split"><div><h2>What you receive</h2><p>${s.who}</p></div><div class="ticks">${ul(s.get)}</div></div></section>
<section class="band"><div class="in two"><div><h2>${s.how[0]}</h2><p>${s.how[1]}</p></div><div><h2>${s.how2[0]}</h2><p>${s.how2[1]}</p></div></div></section>
<section class="band line"><div class="in split"><div><h2>${s.short}: common questions</h2><p>Often booked with ${s.rel.map(r => `<a href="${r}.html">${S[r].short.toLowerCase()}</a>`).join(' and ')}.</p></div>${faqHTML(s.faq)}</div></section>${cta()}` }); }

// Guides
const gc = ['blog.html', 'Blog'];
page({ f: 'blog.html', title: 'Blog: Writing, Editing and Publishing Advice', desc: 'Practical articles for authors on editing, ghostwriting, memoir, picture books, KDP and IngramSpark, blurbs, book launches and author SEO.', crumbs: [gc],
ld: [{ '@type': 'Blog', '@id': url('blog.html') + '#blog', name: C.name + ' blog', publisher: ref, blogPost: guides.map(g => ({ '@type': 'BlogPosting', headline: g.h1, url: url(g.slug + '.html'), datePublished: C.updated })) }],
body: `<section class="band dark head blog"><div class="in"><!--crumbs--><h1>The author’s blog</h1><p class="lead">Practical answers to the questions that decide how much time and money a book costs. Every article opens with the answer.</p></div>${flow}</section><section class="band"><div class="in"><h2>All articles</h2><div class="rows posts">${guides.map(g => `<article><h3><a href="${g.slug}.html">${g.title}</a></h3><p>${g.desc}</p><p class="cat">${covers[g.slug][0]}</p></article>`).join('')}</div></div></section>${cta()}` });
for (const g of guides) { const f = g.slug + '.html';
  page({ f, art: `<div class="cover3" aria-hidden="true" style="--c:${covers[g.slug][1]};--t:${covers[g.slug][2]}"><div class="b3in"><div class="pg">${covers[g.slug][3]}<small>${covers[g.slug][0]}</small><b>${g.short}</b></div></div></div>`, title: g.title, desc: g.desc, crumbs: [gc, [f, g.short]], type: 'article', ld: [{ '@type': 'BlogPosting', headline: g.h1, description: g.desc, author: ref, publisher: ref, datePublished: C.updated, dateModified: C.updated, mainEntityOfPage: { '@id': url(f) + '#webpage' }, image: U + '/img/og.png', inLanguage: 'en-US' }],
  body: `<article><header class="band dark head"><div class="in"><!--crumbs--><h1>${g.h1}</h1><p class="lead">${g.answer}</p><p class="by">By ${C.name}. Updated <time datetime="${C.updated}">${nice(C.updated)}</time>.</p></div></header><div class="band"><div class="in prose">${g.body}</div></div></article><section class="band mist"><div class="in"><h2>Keep reading</h2><div class="glist">${[1, 2].map(k => guides[(guides.indexOf(g) + k) % guides.length]).map(n => `<a href="${n.slug}.html"><h3>${n.title}</h3><p>${n.desc}</p></a>`).join('')}</div></div></section>${cta('Want a second opinion on your book?', `See how we approach <a href="${g.related}.html">${S[g.related].short.toLowerCase()}</a>, or tell us about your project.`)}` }); }

// About, FAQ, contact, privacy, 404
page({ f: 'about.html', art: book3d('Our studio', 0 + 1), title: 'About Our Book Editing and Marketing Studio', desc: 'Rida Content Marketing is an editorial and book marketing studio for authors, publishers and personal brands. See how we work and what we believe.', crumbs: [['about.html', 'About']],
body: `<section class="band dark head"><div class="in"><!--crumbs--><h1>An editorial studio that stays with the book</h1><p class="lead">Rida Content Marketing is an editorial and book marketing studio for authors, publishers and personal brands. We work across strategy, writing, editing, formatting and promotion, so the people marketing your book have actually read it.</p></div></section>
<section class="band"><div class="in two"><div><h2>Why one studio</h2><p>Books are often passed from ghostwriter to editor to formatter to marketer, and each one starts again. Decisions get lost. The blurb describes a book the author didn’t write.</p><p>We keep a single record of the book’s purpose, reader, voice and style. The editor knows what the ghostwriter was told, and the blurb is written by someone who knows how it ends.</p></div>
<div><h2>Who we work with</h2><p>Memoirists, novelists, faith leaders, teachers, consultants and parents. Some have published before; many haven’t. We also support publishers who need reliable editorial and production help, and personal brands building authority through a book.</p><p>We are comfortable with stories rooted in cultures, faiths and Englishes of every kind, and careful not to sand them down.</p></div></div></section>
<section class="band dark"><div class="in split"><div><h2>Our editorial standards</h2><p>These apply to every project, whatever its size.</p></div><div class="ticks">${ul(['The author has the final say on every page.', 'Changes to meaning are flagged, never slipped in.', 'Invented or uncertain details are marked for confirmation.', 'Chicago style is the default, recorded in a style sheet.', 'Platform specifications are checked at the time of export.', 'Client names and unpublished work stay private without permission.'])}</div></div></section>${cta()}` });
page({ f: 'faq.html', art: book3d('Questions', 3), title: 'Book Editing and Publishing FAQ', desc: 'Answers about cost, timing, confidentiality, rights, real names in memoir, song lyrics, self-publishing accounts and book sales.', crumbs: [['faq.html', 'FAQ']], ld: [faqLD(faqs.flatMap(g => g[1]), 'faq.html')],
body: `<section class="band dark head"><div class="in"><!--crumbs--><h1>Frequently asked questions</h1><p class="lead">How we work, what happens to your manuscript, and what to expect from publishing. Each service page also answers questions about that service.</p></div></section>${faqs.map(([h, l]) => `<section class="band line"><div class="in split"><div><h2>${h}</h2></div>${faqHTML(l)}</div></section>`).join('')}${cta('Didn’t find your question?', 'Ask it. If you are wondering, another author probably is too.')}` });
const live = C.formEndpoint || C.contactEmail;
page({ f: 'contact.html', art: book3d('Your book', 2), title: 'Contact Us About Your Book', desc: 'Tell Rida Content Marketing about your book: the genre, length and stage it has reached. We’ll recommend the right next step.', crumbs: [['contact.html', 'Contact']], ld: [{ '@type': 'ContactPage', url: url('contact.html'), about: ref }],
body: `<section class="band dark head"><div class="in"><!--crumbs--><h1>Tell us about your book</h1><p class="lead">Five short questions are enough to start. Please don’t paste your full manuscript here; a description is all we need for now.</p></div></section>
<section class="band"><div class="in split"><div><h2>What happens next</h2><ol class="path tall"><li><b>We read your answers</b><span>And ask for a sample if we need one.</span></li><li><b>We recommend a starting point</b><span>Including the services you can skip.</span></li><li><b>You receive a written scope</b><span>With deliverables, review points and a price.</span></li></ol>${C.contactEmail ? `<p>Prefer email? Write to <a href="mailto:${C.contactEmail}">${C.contactEmail}</a>.</p>` : ''}</div>
<form id="brief" data-endpoint="${esc(C.formEndpoint)}" data-email="${esc(C.contactEmail)}">
<label for="name">Your name<input id="name" name="name" autocomplete="name" required></label><label for="email">Email address<input id="email" name="email" type="email" autocomplete="email" required></label>
<label for="stage">Where is your book now?<select id="stage" name="stage"><option>An idea or notes</option><option>A partial draft</option><option>A complete draft</option><option>An edited manuscript</option><option>Already published</option></select></label>
<label for="service">What do you need?<select id="service" name="service"><option value="unsure">I’m not sure yet</option>${services.map(s => `<option value="${s.slug}">${s.short}</option>`).join('')}</select></label>
<label for="about" class="full">Tell us about the book<textarea id="about" name="about" rows="6" required aria-describedby="hint"></textarea><small id="hint">Genre, approximate word count, who it is for and any deadline.</small></label>
<div class="full"><button class="btn">${C.formEndpoint ? 'Send project details' : C.contactEmail ? 'Open as an email' : 'Prepare my project brief'}</button><p id="msg" role="status"></p><textarea id="out" rows="8" readonly hidden aria-label="Your project brief"></textarea></div></form></div></section>` });
page({ f: 'privacy.html', title: 'Privacy Policy', desc: 'How this website handles your information: no tracking cookies, no advertising and no selling of personal details.', crumbs: [['privacy.html', 'Privacy']],
body: `<section class="band dark head"><div class="in"><!--crumbs--><h1>Privacy</h1><p class="lead">This website sets no cookies and has no analytics or advertising trackers.</p><p class="by">Updated ${nice(C.updated)}.</p></div></section><section class="band"><div class="in prose"><h2>What you send us</h2><p>${C.formEndpoint ? 'The contact form sends your name, email address and project details to us through a form-processing service. We use them only to reply to you and prepare a quote.' : C.contactEmail ? 'The contact form opens a message in your own email program. Nothing is sent until you send it. We use your details only to reply to you and prepare a quote.' : 'The contact form prepares a summary in your own browser. It does not send or store your answers.'}</p><h2>Your manuscript</h2><p>We treat unpublished work as confidential, and don’t name clients or show their work without permission.</p><h2>Hosting</h2><p>Like any web host, the company that serves this site may log technical details such as IP addresses for security.</p></div></section>` });
page({ f: '404.html', title: 'Page Not Found', desc: 'This page could not be found.', noindex: true, body: `<section class="band dark head"><div class="in"><h1>This page has been cut</h1><p class="lead">The link may be old, or the address mistyped. The rest of the site is where you left it.</p><p class="acts"><a class="btn" href="index.html">Go to the home page</a><a class="more" href="services.html">See all services</a></p></div></section>` });

// Machine-readable files
fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${made.map(([f]) => `<url><loc>${url(f)}</loc><lastmod>${C.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(`${OUT}/robots.txt`, `# Search engines and AI assistants are welcome.\nUser-agent: *\nAllow: /\n\nSitemap: ${U}/sitemap.xml\n`);
const L = (a, d) => a.map(x => `- [${x.h1}](${url(x.slug + '.html')}): ${plain(x[d])}`).join('\n');
fs.writeFileSync(`${OUT}/llms.txt`, `# ${C.name}\n\n> ${ORG.description}\n\n## Services\n\n${L(services, 'answer')}\n\n## Blog\n\n${L(guides, 'answer')}\n\n## About\n\n- [About](${url('about.html')})\n- [FAQ](${url('faq.html')})\n- [Contact](${url('contact.html')})\n`);
fs.writeFileSync(`${OUT}/site.webmanifest`, JSON.stringify({ name: C.name, short_name: 'Rida', start_url: './', display: 'browser', background_color: '#ffffff', theme_color: '#1a0c1b', icons: [192, 512].map(n => ({ src: `img/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }));
fs.writeFileSync(`${OUT}/.nojekyll`, '');
for (const [f, t, d] of made) if (t.length > 62 || d.length > 160 || d.length < 90) console.warn(`length: ${f} title ${t.length}, description ${d.length}`);
if (!live) console.warn('NOTE: set contactEmail or formEndpoint in site.config.json before launch; the contact form cannot deliver enquiries yet.');
console.log(made.length, 'pages built');
