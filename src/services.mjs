const fig = (cap, html, cls = '') => `<figure class="${cls}">${html}<figcaption>${cap}</figcaption></figure>`;

const strategyFig = fig('The order matters: each stage settles a question the next one depends on.', `<ol class="path">
<li><b>Assess</b><span>What is on the page now, and what is missing?</span></li>
<li><b>Position</b><span>Who is it for, and where does it sit on the shelf?</span></li>
<li><b>Blueprint</b><span>What is the structure, length and format?</span></li>
<li><b>Produce</b><span>Who writes, edits, designs and approves?</span></li>
<li><b>Launch</b><span>How will readers find it, and what happens after?</span></li></ol>`);

const ghostFig = fig('Sample written for this site. The facts and the speaker’s phrasing stay; the shape changes.', `<div class="pair">
<div><h3>From the interview</h3><p>“So the shop, it was my uncle’s first, and he, well, he never locked it. Never. People would just leave money on the counter. And when I took over, first thing I did, I bought a lock. I think about that a lot.”</p></div>
<div><h3>On the page</h3><p class="serif">My uncle never locked the shop. If he was out, people took what they needed and left money on the counter. The first thing I bought when it became mine was a lock. I have thought about that lock more than anything I ever sold.</p></div></div>`);

const editFig = fig('Work from the top down. Polishing sentences in a chapter you later cut is money spent twice.', `<ol class="ladder">
<li><b>Developmental</b><span>Structure, argument, plot, character, pacing</span></li>
<li><b>Line</b><span>Voice, rhythm, clarity, scene-craft</span></li>
<li><b>Copy</b><span>Grammar, usage, consistency, Chicago style</span></li>
<li><b>Proof</b><span>Last errors, checked in the laid-out pages</span></li></ol>`);

const lines = (x, y, w, n) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * 13}" width="${i === n - 1 ? w * .55 : w}" height="4" rx="1" fill="#35132f" opacity=".32"/>`).join('');
const formatFig = fig('A two-page spread. The inside margin grows with the page count so text never disappears into the binding.', `<div class="scroll" tabindex="0" role="group" aria-label="Diagram"><svg viewBox="0 0 640 400" role="img" aria-label="Diagram of a book spread showing the running head, outside margin, inside margin, folio and chapter opening">
<rect x="70" y="40" width="250" height="320" fill="#fff"/><rect x="320" y="40" width="250" height="320" fill="#fff"/>
<path d="M320 40V360" stroke="#35132f" stroke-width="2"/><rect x="284" y="40" width="72" height="320" fill="#f6c7cf" opacity=".75"/>
<g font-family="Hanken Grotesk,sans-serif" font-size="15" fill="#35132f">
<rect x="100" y="62" width="90" height="4" fill="#35132f" opacity=".6"/>${lines(100, 92, 176, 17)}<rect x="100" y="332" width="14" height="5" fill="#35132f"/>
<text x="364" y="142" font-family="Newsreader,serif" font-size="30">Chapter One</text>${lines(364, 172, 176, 11)}<rect x="526" y="332" width="14" height="5" fill="#35132f"/>
<g stroke="#2540d8" stroke-width="1.5" fill="none"><path d="M145 56V24M320 34V26M107 344V374M556 200H586M450 112V24"/></g>
<g fill="#2540d8"><text x="145" y="18" text-anchor="middle">Running head</text><text x="320" y="20" text-anchor="middle">Inside margin</text><text x="450" y="18" text-anchor="middle">Chapter opening</text><text x="107" y="391" text-anchor="middle">Folio</text><text x="582" y="222">Outside</text><text x="582" y="239">margin</text></g></g></svg></div>`, 'tint');

const childFig = fig('Sample spread and brief created for this site.', `<div class="scroll" tabindex="0" role="group" aria-label="Diagram"><svg viewBox="0 0 800 400" role="img" aria-label="Sample picture-book spread: a child’s lantern-lit tent on a hill under a large moon, with quiet sky kept clear for text">
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2b2a78"/><stop offset="1" stop-color="#8d6cc0"/></linearGradient><clipPath id="hc"><path d="M0 330C180 250 380 330 520 270S720 210 800 240V400H0Z"/></clipPath></defs>
<rect width="800" height="400" fill="url(#sk)"/><circle cx="640" cy="104" r="62" fill="#fff1d6"/><path d="M640 42a62 62 0 0 1 0 124 78 78 0 0 0 0-124Z" fill="#f3d9b4"/><circle cx="616" cy="92" r="9" fill="#f3d9b4"/><circle cx="634" cy="126" r="6" fill="#f3d9b4"/>
<g fill="#fff1d6">${[[60, 60], [150, 36], [260, 74], [350, 30], [450, 80], [520, 40], [740, 50], [90, 190], [470, 170], [760, 170]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.6 + i % 3}"/>`).join('')}</g>
<path d="M0 280C120 210 230 260 330 230S560 160 800 220V400H0Z" fill="#5a478f"/><path d="M0 330C180 250 380 330 520 270S720 210 800 240V400H0Z" fill="#35306b"/><path clip-path="url(#hc)" d="M0 372C240 300 480 390 800 290V400H0Z" fill="#292556"/>
<path d="M510 292L590 170 690 284Z" fill="#f2a65a"/><path d="M590 170L690 284 620 290Z" fill="#d97b46"/><path d="M590 170L562 290 612 290Z" fill="#fff1c4"/><path d="M583 290v-22a8 8 0 0 1 16 0v22Z" fill="#35306b"/><circle cx="591" cy="252" r="9" fill="#35306b"/><path d="M590 170l-4-16" stroke="#fff1d6" stroke-width="3"/>
<g fill="#292556"><path d="M60 330l24-92 26 88Z"/><path d="M104 326l18-66 20 60Z"/></g>
<text x="70" y="130" font-family="Newsreader,serif" font-size="25" fill="#fff"><tspan x="70">The dark was very big.</tspan><tspan x="70" dy="34">So Noor made it a room.</tspan></text>
<path d="M400 0V400" stroke="#fff" stroke-dasharray="6 7" opacity=".55"/></svg></div>
<dl class="brief"><div><dt>Spread</dt><dd>Pages 14–15, the turn from fear to play</dd></div><div><dt>Focus</dt><dd>One warm light; everything else recedes</dd></div><div><dt>Text zone</dt><dd>Upper left, quiet sky, clear of the gutter</dd></div><div><dt>Page turn</dt><dd>A second shadow appears beside Noor’s</dd></div></dl>`, 'tint');

const marketFig = fig('Sample blurb written for this site.', `<div class="pair">
<div><h3>Summary, not a blurb</h3><p>This book is about a woman named Clara who inherits a ferry from her grandmother and learns a lot about herself and her family’s secrets along the way. It is a story everyone will love.</p></div>
<div><h3>Back-cover copy</h3><p class="serif">Clara Voss has inherited a ferry she can’t steer, a crew that won’t speak to her, and a passenger list with one name crossed out every year since 1961. The last crossing of the season is in nine days. This year, the name is hers.</p></div></div>`);

const webFig = fig('Sample author, invented for this site. A page that answers one question clearly gives people and search tools the same thing to quote.', `<div class="serp"><p class="q">What order should I read the Harbor Light novels in?</p>
<p class="serif">Start with <i>The Ninth Crossing</i>, then <i>Low Water</i>. Each novel stands alone, but the second gives away the ending of the first.</p>
<ul><li>Question as the heading</li><li>Answer in the first sentence</li><li>Detail after the answer</li><li>Matching book and author markup</li></ul></div>`);

export const services = [
{ slug: 'book-strategy', short: 'Book strategy', title: 'Book Strategy and Manuscript Assessment', h1: 'Book strategy and manuscript assessment',
  desc: 'An honest structural assessment of your manuscript and a clear blueprint for writing, editing, publishing and marketing your book.',
  answer: 'A manuscript assessment is a professional reading of your book that explains what works, what doesn’t and what to fix first. We pair it with a blueprint covering structure, length, format and publishing route, so you know the scope of the project before you pay for editing or design.',
  fig: strategyFig, get: ['A written assessment of structure, voice, pacing and market fit', 'A chapter-by-chapter outline, or a revised one', 'Recommended length, trim size and format', 'A sequenced roadmap from draft to launch', 'A single consolidated list of questions for you to answer'],
  who: 'This suits you if you have an idea without an outline, a draft that has stalled, or a finished manuscript and conflicting advice about what comes next.',
  how: ['Start with the reader', 'We begin with who the book is for and what they will expect from it. A family history written for grandchildren and a memoir meant for bookstores need different structures, even when the events are identical.'],
  how2: ['Plain findings, with a fix', 'If a manuscript is too short for its format, or the real beginning is in chapter four, we say so. Every problem comes with a reason and a recommended repair, in priority order.'],
  faq: [['Do I need a finished manuscript?', 'No. Notes, recordings, a partial draft or a one-page idea are enough to plan from. A complete draft allows a more detailed structural assessment.'],
    ['How is an assessment different from developmental editing?', 'An assessment diagnoses the manuscript in a report. Developmental editing goes further and works through the manuscript itself, with detailed notes and suggested changes. Many authors take the assessment first, revise, and then book editing.'],
    ['Will you tell me if my book isn’t ready?', 'Yes. Publishing too early is expensive to undo, so you will get a direct answer, the reasons for it and the steps that would make the book ready.']], rel: ['book-editing', 'ghostwriting'] },

{ slug: 'ghostwriting', short: 'Ghostwriting', title: 'Ghostwriting Services for Memoir and Nonfiction', h1: 'Ghostwriting that still sounds like you',
  desc: 'Ghostwriting for memoir, faith-based books, nonfiction, fiction and scripts. Your story and your voice, shaped into a book readers finish.',
  answer: 'Ghostwriting means a professional writer drafts your book from your interviews, notes and documents, and you are credited as the author. We write memoir, nonfiction, faith-based books, fiction and scripts, working chapter by chapter so you can correct the facts and the voice while changes are still easy.',
  fig: ghostFig, get: ['An agreed outline before drafting begins', 'A sample chapter to settle voice and tone', 'Chapters delivered in stages for your review', 'Notes marking every detail that needs your confirmation', 'A complete manuscript ready for editing'],
  who: 'This suits people with a story or expertise and not enough time, distance or confidence to write it alone. It also suits authors with a partial draft that needs to be finished.',
  how: ['Your voice comes first', 'We listen for how you actually talk: the phrases you repeat, what you find funny, where you go quiet. Those habits belong in the book. Polishing them away is how ghostwritten books end up sounding alike.'],
  how2: ['Care with difficult material', 'Memoir often involves trauma, faith, family and people who never agreed to appear in a book. We handle that material respectfully and flag real names, private details and possible defamation so you can take legal advice before publishing.'],
  faq: [['Will anyone know I used a ghostwriter?', 'Only if you choose to tell them. Credit and confidentiality are settled in the written agreement before work starts.'],
    ['Who owns the finished manuscript?', 'Ownership should always be set out in writing. Ask any ghostwriter, including us, for an agreement that states when the rights pass to you.'],
    ['What if a chapter doesn’t sound like me?', 'Tell us, and we revise it. The sample chapter exists to catch this early, and reviewing chapters in stages keeps the voice on course.'],
    ['Do you invent details to fill gaps in a memoir?', 'Never silently. If a scene needs a detail you haven’t given us, we mark it clearly so you can supply the truth or cut it.']], rel: ['book-editing', 'book-strategy'] },

{ slug: 'book-editing', short: 'Book editing', title: 'Book Editing Services: Developmental to Proofread', h1: 'Book editing, from structure to final proof',
  desc: 'Developmental editing, line editing, copyediting and proofreading for authors. Stronger pages, your voice intact and every change explained.',
  answer: 'Book editing has four levels: developmental editing for structure, line editing for style, copyediting for correctness and proofreading for final errors. Most manuscripts need more than one, in that order. We recommend the levels your pages need after reading them, and preserve your voice throughout.',
  fig: editFig, get: ['Edits made with tracked changes in Microsoft Word', 'Margin comments that explain significant changes', 'An editorial letter covering patterns, not just instances', 'A style sheet for names, spelling and usage', 'A clear flag on any change that could alter meaning'],
  who: 'This suits first-time authors preparing to publish, experienced authors who want a second pair of eyes, and publishers who need dependable, consistent copy.',
  how: ['An editor’s job is restraint', 'Good editing removes what stands between your reader and your meaning. We keep dialect, cultural context and deliberate rule-breaking. When a sentence is unusual but working, it stays.'],
  how2: ['Consistent to a standard', 'We follow <cite>The Chicago Manual of Style</cite>, the usual reference for US book publishing, unless you or your publisher specify another. Decisions are recorded, so book two matches book one.'],
  faq: [['Which type of editing do I need?', 'If you doubt the structure, start with developmental editing. If the structure is sound but the prose feels flat, choose line editing. If the writing is finished, choose copyediting, then proofread after layout.'],
    ['Can one editor do every level in a single pass?', 'It is rarely a good idea. Structural changes create new sentences, and new sentences create new errors. Separate passes catch what a combined pass misses.'],
    ['Will you change my writing style?', 'No. We strengthen the style you have. Changes are tracked, so you can accept or reject any of them.'],
    ['Do you edit books by authors who write in English as an additional language?', 'Yes. The aim is clear, natural English that keeps your perspective and cultural references instead of flattening them.']], rel: ['book-formatting', 'book-strategy'] },

{ slug: 'book-formatting', short: 'Book formatting', title: 'Book Formatting for KDP and IngramSpark', h1: 'Book formatting for KDP, IngramSpark and beyond',
  desc: 'Print-ready interiors and ebooks for KDP, IngramSpark, Lulu and Barnes & Noble, with correct margins, front matter and contents pages.',
  answer: 'Book formatting turns an edited manuscript into files a printer or ebook store will accept. We set the trim size, margins, typography, chapter openings, page numbers, contents, and front and back matter, then export to the requirements of KDP, IngramSpark, Lulu or Barnes & Noble.',
  fig: formatFig, get: ['A print-ready interior PDF at your chosen trim size', 'A reflowable ebook file', 'Title page, copyright page, contents and back matter', 'Running heads, folios and consistent chapter openings', 'A file check against each platform’s current guidelines'],
  who: 'This suits authors with a finished, edited manuscript, and authors whose upload has been rejected or whose proof copy looks wrong.',
  how: ['Readable first', 'Type size, line length and spacing decide whether someone keeps reading at eleven at night. We choose them for your genre and page count, and avoid stretching a short book with oversized type.'],
  how2: ['Built for the platform', 'Each platform has its own rules for bleed, margins and color, and those rules change. We check the current guidelines at export. See our <a href="kdp-vs-ingramspark.html">comparison of KDP and IngramSpark</a>.'],
  faq: [['Should formatting happen before or after editing?', 'After. Format only when the text is final, then proofread the laid-out pages. Editing a formatted book costs more and introduces layout errors.'],
    ['Can one PDF work for both KDP and IngramSpark?', 'Sometimes the interior can, if trim size and paper match. The cover usually can’t, because spine width depends on each printer’s paper. Check both proofs before publishing.'],
    ['Can I use Word to format my own book?', 'Yes, for a simple text-only book. Illustrated books, tables, footnotes and complex layouts are safer in dedicated layout software.']], rel: ['book-editing', 'book-marketing'] },

{ slug: 'childrens-books', short: 'Children’s books', title: 'Children’s Book Writing, Editing and Art Direction', h1: 'Children’s books planned page by page',
  desc: 'Children’s book writing, editing and illustration briefs. We pace text, pictures and page turns for the right age and page count.',
  answer: 'A picture book is planned as a sequence of page turns, not as a short story with pictures added. We write or edit the text for its reading age, map it across the page count and prepare illustration briefs that tell the artist what each spread must show.',
  fig: childFig, get: ['Text written or edited for a specific age range', 'A page-by-page storyboard with page turns marked', 'An illustration brief for every spread and the cover', 'Character notes that keep the art consistent', 'Read-aloud checks for rhythm and rhyme'],
  who: 'This suits parents, teachers, faith leaders and first-time authors with a story for children, and illustrators who need a text that leaves them room.',
  how: ['Leave room for the pictures', 'If the art shows a red boat, the words don’t need to. We cut what the illustration will carry, which usually makes the text shorter and the book better.'],
  how2: ['The right length for the format', 'Very short texts can leave a book too thin to print well, and long ones crowd the art. Our guide to <a href="picture-book-length.html">picture-book length</a> shows how 32 pages are used.'],
  faq: [['How many words should a picture book have?', 'Around 500 is a common target for fiction, and publishers often advise staying under 1,000. The right number depends on the age of the reader and the amount of story the pictures carry.'],
    ['Do you illustrate the book?', 'We provide the storyboard, visual direction and illustration briefs. These can go to an illustrator you have chosen, or help you compare illustrators before hiring one.'],
    ['Should my children’s book rhyme?', 'Only if the rhyme is effortless. Forced rhyme bends the story to fit the last word of a line. We will tell you honestly whether prose would serve the book better.']], rel: ['book-formatting', 'book-strategy'] },

{ slug: 'book-marketing', short: 'Book marketing', title: 'Book Marketing Services for Authors', h1: 'Book marketing that starts with the right reader',
  desc: 'Book marketing for authors: blurbs, Amazon listings, A+ content, press releases, editorial reviews, trailer scripts and social calendars.',
  answer: 'Book marketing helps the right readers find your book and decide to buy it. We prepare the back-cover blurb, Amazon listing and A+ content, press release, editorial reviews, trailer script and social calendar, all working from one clear description of who the book is for.',
  fig: marketFig, get: ['Back-cover blurb and short, medium and long descriptions', 'Amazon listing copy, keywords and category suggestions', 'A+ content copy and image briefs', 'Press release, author bio and media kit text', 'Video trailer script and a social content calendar'],
  who: 'This suits authors with a launch ahead, and authors whose published book is good but isn’t being found or isn’t converting visitors into readers.',
  how: ['Fix the page before buying traffic', 'Advertising sends people to your listing. If the cover, blurb and first pages don’t persuade them, more visitors only cost more. We put the listing right first.'],
  how2: ['Honest about results', 'No one can promise a bestseller, a review score or media coverage, and you should be wary of anyone who does. We commit to the quality of the work and the logic of the plan.'],
  faq: [['When should book marketing begin?', 'Begin about three months before publication if you can. That leaves time for the listing, advance readers and press outreach. A published book can still be relaunched with better copy.'],
    ['Can you get reviews for my book?', 'We can write an editorial review and help you approach advance readers properly. We don’t sell or trade customer reviews, because Amazon prohibits it and it puts your account at risk.'],
    ['What is Amazon A+ content?', 'A+ content is the section of images and formatted text on an Amazon product page. Authors can use it to show the inside of a book, compare a series or introduce themselves.']], rel: ['author-websites', 'book-formatting'] },

{ slug: 'author-websites', short: 'Author websites', title: 'Author Website Copy, SEO and AI Search Content', h1: 'Author websites people and search engines understand',
  desc: 'Author website copy, page planning, SEO meta tags, FAQs and structured data, written so readers, search engines and AI assistants understand you.',
  answer: 'An author website is the one place online where you control how your name and books are described. We plan the pages, write the copy, and add the titles, meta descriptions, FAQs and structured data that help search engines and AI assistants identify you and your work correctly.',
  fig: webFig, get: ['Site structure and page-by-page copy', 'SEO titles, meta descriptions and heading structure', 'FAQs written around questions readers ask', 'Structured data for the author, books and pages', 'A consistent author bio to use everywhere online'],
  who: 'This suits authors building a first website, authors whose site no longer reflects their work, and personal brands whose book supports a speaking or consulting practice.',
  how: ['SEO, AEO and GEO share one foundation', 'Search, answer-engine and generative-engine optimization have different names but depend on the same things: accessible pages, clear answers, consistent facts and original content. Our guide to <a href="author-seo-ai-search.html">author SEO and AI search</a> explains each.'],
  how2: ['Written for a person first', 'Pages stuffed with keywords read badly and don’t earn trust. We use the words your readers use, once, in the place they expect to find them.'],
  faq: [['Does an author need a website if they have an Amazon page?', 'It helps. Amazon controls that page and can change it. Your own site holds your full biography, mailing list, media kit and every book, wherever it is sold.'],
    ['What pages should an author website have?', 'Start with a home page, a page for each book, an about page and a contact page. Add a media kit, events and articles when you have something real to put there.'],
    ['Can you guarantee a first-page ranking?', 'No, and no one can. Search engines and AI assistants choose what they show. We make your pages clear, accurate, fast and easy to cite, which gives them the best chance.']], rel: ['book-marketing', 'book-strategy'] }
];
