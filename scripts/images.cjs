// Rebuilds PNG logos, icons and the social sharing image. Needs Playwright. Run from the repository root.
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch(), rd = n => fs.readFileSync(`brand/${n}.svg`, 'utf8');
  const shot = async (html, w, h, path, omit = true) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto('file://' + process.cwd() + '/src/static/'); await p.setContent(`<style>body{margin:0}svg{display:block}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path, omitBackground: omit }); await p.close(); };
  const size = (s, w, h) => s.replace('<svg ', `<svg width="${w}" height="${h}" `);
  for (const n of ['logo', 'logo-reversed', 'logo-mono', 'logo-stacked', 'mark', 'mark-reversed', 'app-icon']) { const [, , w, h] = rd(n).match(/viewBox="([^"]+)"/)[1].split(' ').map(Number), W = w > h * 1.5 ? 2000 : 1200, H = Math.round(W * h / w); await shot(size(rd(n), W, H), W, H, `brand/png/${n}.png`); }
  for (const [n, s] of [['icon-32', 32], ['icon-192', 192], ['icon-512', 512]]) await shot(size(rd('app-icon'), s, s), s, s, `src/static/img/${n}.png`);
  await shot(size(rd('app-icon').replace('rx="20"', ''), 180, 180), 180, 180, 'src/static/img/apple-touch-icon.png');
  const font = f => fs.readFileSync('src/static/fonts/' + f).toString('base64');
  await shot(`<style>@font-face{font-family:H;src:url(data:font/woff2;base64,${font('hanken-grotesk-latin-wght-normal.woff2')});font-weight:100 900}body{background:radial-gradient(520px 520px at 900px 300px,#43203f,#1a0c1b);color:#fff;font:620 60px/1.06 H;letter-spacing:-.025em}div,img{position:absolute;left:72px}</style><div style="top:60px">${size(rd('logo-reversed'), 270, 92)}</div><div style="top:232px;width:600px">Your book, made properly from first idea to first reader</div><img style="left:610px;top:0;width:630px" src="data:image/webp;base64,${fs.readFileSync('src/static/img/book-poster.webp').toString('base64')}">`, 1200, 630, 'src/static/img/og.png', false);
  await b.close();
})();
