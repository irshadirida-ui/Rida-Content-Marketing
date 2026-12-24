// The scroll-driven 3D book on the home page. Bundled into src/static/book.js (see README).
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const W = 1.5, H = 2.25, D = .27, B = .035, LEAVES = 6, SEG = 28;
const INK = '#1b0f1c', BLUE = '#2540d8', PAPER = '#fbf8f3';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);

/* ---------- page artwork, drawn to canvas ---------- */
const PW = 1024, PH = 1536;
function sheet(draw, side, bg = PAPER) {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, PW, PH); draw(g);
  if (side) { const x = side === 'r' ? 0 : PW, s = side === 'r' ? 1 : -1, l = g.createLinearGradient(x, 0, x + s * 260, 0); l.addColorStop(0, 'rgba(50,25,45,.38)'); l.addColorStop(.3, 'rgba(50,25,45,.11)'); l.addColorStop(1, 'rgba(50,25,45,0)'); g.fillStyle = l; g.fillRect(0, 0, PW, PH); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Wraps styled runs: [text, style]. style: '' | 'del' | 'ins'
function flow(g, runs, x, y, w, size, lead, fonts) {
  let cx = x, cy = y;
  for (const [text, st] of runs) for (const word of text.match(/\S+\s*|\s+/g)) {
    g.font = `${st === 'ins' ? 'italic ' : ''}500 ${size}px ${fonts}`; const bare = g.measureText(word.trimEnd()).width, full = g.measureText(word).width;
    if (cx + bare > x + w) { cx = x; cy += lead; }
    g.fillStyle = st === 'ins' ? BLUE : st === 'del' ? '#75636f' : INK; g.fillText(word, cx, cy); g.strokeStyle = g.fillStyle; g.lineWidth = st ? 1.2 : 2.6; g.strokeText(word, cx, cy);
    if (st === 'del') { g.fillStyle = BLUE; g.fillRect(cx - 3, cy - size * .3, full + 3, 5); }
    cx += full;
  }
  return cy;
}
const SERIF = 'Newsreader, Georgia, serif', MONO = '"Courier New", Courier, monospace';
const line = (g, t, x, y, f, c = INK, a = 'left') => { g.font = f; g.fillStyle = c; g.textAlign = a; g.fillText(t, x, y); g.strokeStyle = c; g.lineWidth = 1.8; g.strokeText(t, x, y); g.textAlign = 'left'; };
const bars = (g, y0, n, x = 150, w = 724) => { g.fillStyle = 'rgba(27,15,28,.3)'; for (let i = 0; i < n; i++) g.fillRect(x + (i % 7 === 0 ? 50 : 0), y0 + i * 48, (i % 7 === 6 ? w * .56 : w) - (i % 7 === 0 ? 50 : 0), 9); };
const pages = {
  title: g => { line(g, 'Untitled', 512, 620, `500 120px ${SERIF}`, INK, 'center'); line(g, 'a book by you', 512, 710, `italic 50px ${SERIF}`, INK, 'center'); },
  notes: g => { line(g, 'Before chapter one', 130, 250, `600 74px ${SERIF}`);
    ['Who is this book for?', 'What do they need by page ten?', 'Which story only you can tell?', 'Where does it really begin?'].forEach((q, i) => { const y = 430 + i * 230; line(g, q, 130, y, `italic 500 56px ${SERIF}`, BLUE); g.fillStyle = 'rgba(27,15,28,.22)'; g.fillRect(130, y + 62, 740, 4); g.fillRect(130, y + 122, 560 - i * 40, 4); }); },
  plan: g => { line(g, 'Contents', 150, 250, `600 74px ${SERIF}`);
    [['The station', 1], ['A shop with no lock', 23], ['What my uncle knew', 48], ['Winter accounts', 75], ['The first thing I bought', 102], ['Keys', 131], ['Open door', 160]].forEach(([t, p], i) => { const y = 410 + i * 140; line(g, t, 150, y, `500 52px ${SERIF}`); line(g, String(p), 884, y, `52px ${SERIF}`, INK, 'right'); g.fillStyle = 'rgba(27,15,28,.18)'; g.fillRect(150, y + 42, 734, 3); });
    g.strokeStyle = BLUE; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(112, 800); g.bezierCurveTo(40, 720, 40, 480, 104, 410); g.stroke(); g.beginPath(); g.moveTo(74, 424); g.lineTo(106, 406); g.lineTo(112, 446); g.stroke(); line(g, 'start here', 520, 862, `italic 46px ${SERIF}`, BLUE); },
  draft: g => { line(g, 'draft 1', 874, 170, `36px ${MONO}`, '#75636f', 'right'); flow(g, [['It was very cold the morning I left home. I was sad. My father drove me to the station and we did not talk much. He gave me his gloves.', '']], 130, 330, 760, 45, 104, MONO); },
  edit: g => { line(g, 'draft 2', 884, 170, `italic 42px ${SERIF}`, '#75636f', 'right');
    const y = flow(g, [['It was very cold the ', 'del'], ['The ', 'ins'], ['morning I left home', ''], ['. I was sad. My father drove me', 'del'], [', my father scraped a hole in the windshield just big enough to see through and drove me ', 'ins'], ['to the station ', ''], ['and we did not talk much. ', 'del'], ['We talked about the heater. ', 'ins'], ['He gave me his gloves. ', 'del'], ['On the platform he took off his gloves and put them in my coat pocket.', 'ins']], 150, 300, 740, 50, 90, SERIF);
    line(g, 'Show the cold. Don’t report it.', 150, y + 150, `italic 48px ${SERIF}`, BLUE); g.fillStyle = BLUE; g.fillRect(150, y + 172, 560, 5); },
  verso: g => { line(g, 'The First Thing I Bought', 512, 150, `italic 38px ${SERIF}`, INK, 'center'); bars(g, 250, 24, 140); line(g, '22', 140, 1450, `38px ${SERIF}`); },
  recto: g => { line(g, 'Chapter One', 512, 300, `500 84px ${SERIF}`, INK, 'center'); line(g, 'The Station', 512, 385, `italic 50px ${SERIF}`, INK, 'center');
    line(g, 'T', 146, 680, `500 212px ${SERIF}`, BLUE);
    flow(g, [['he morning I left home, my father scraped a hole in the', '']], 290, 580, 590, 48, 70, SERIF);
    flow(g, [['windshield just big enough to see through and drove me to the station. We talked about the heater. On the platform he took off his gloves and put them in my coat pocket, the way you would for a child.', '']], 150, 790, 730, 48, 70, SERIF); bars(g, 1290, 2, 150, 734); line(g, '1', 512, 1450, `38px ${SERIF}`, INK, 'center'); },
  text: g => { line(g, 'The First Thing I Bought', 512, 150, `italic 38px ${SERIF}`, INK, 'center'); bars(g, 250, 24); }
};

/* ---------- materials ---------- */
function noise(n, a, b) { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n); for (let i = 0; i < n * n; i++) { const x = i % n, y = i / n | 0, v = a + ((x % 4 < 2) !== (y % 4 < 2) ? b : 0) + Math.random() * 60; d.data.set([v, v, v, 255], i * 4); } g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; }
function edges() { const c = document.createElement('canvas'); c.width = 8; c.height = 256; const g = c.getContext('2d'); for (let y = 0; y < 256; y++) { const v = 214 + Math.random() * 36; g.fillStyle = `rgb(${v},${v - 4},${v - 11})`; g.fillRect(0, y, 8, 1); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
const MARK = ['M14 8H56a28 28 0 0 1 0 56H34V92H14ZM34 26V46H55a10 10 0 0 0 0-20Z', 'M40 69H70L79.2 75.5 87 92 69.5 89.5Z'];
function coverMask(title, sub) { const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, PW, PH); g.strokeStyle = g.fillStyle = '#fff';
  g.lineWidth = 7; g.strokeRect(74, 74, PW - 148, PH - 148); g.save(); g.translate(292, 230); g.scale(4.5, 4.5); g.fill(new Path2D(MARK[0]), 'evenodd'); g.fill(new Path2D(MARK[1])); g.restore();
  g.textAlign = 'center'; title.forEach((t, i) => { g.font = `600 ${title.length > 1 ? 100 : 120}px ${SERIF}`; g.fillText(t, 512, 950 + i * 112); }); g.font = `italic 56px ${SERIF}`; g.fillText(sub, 512, 1350);
  const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; }

export async function start(canvas, stage, { still = false } = {}) {
  await Promise.all(['500 40px Newsreader', '600 40px Newsreader', 'italic 40px Newsreader'].map(f => document.fonts.load(f)));
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 40), pm = new T.PMREMGenerator(R);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;
  const key = new T.DirectionalLight('#fff4ea', 1.9); key.position.set(-2.6, 4.2, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 }); key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.radius = 5; scene.add(key);
  const rim = new T.DirectionalLight('#ffc4d0', 1.1); rim.position.set(4, 1, -2.5); scene.add(rim);

  const cloth = noise(128, 120, 60); cloth.repeat.set(9, 13);
  const board = col => new T.MeshPhysicalMaterial({ color: col, roughness: .74, bumpMap: cloth, bumpScale: .5, sheen: .5, sheenColor: new T.Color('#9fb0ff'), sheenRoughness: .6 });
  const foil = mask => new T.MeshStandardMaterial({ color: '#ffdfe2', metalness: .35, roughness: .32, emissive: '#ffc9d0', emissiveIntensity: .3, alphaMap: mask, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, envMapIntensity: 2.4 });
  const edge = edges(), eMat = new T.MeshStandardMaterial({ map: edge, roughness: .95 }), eSide = eMat.clone(); eSide.map = edge.clone(); eSide.map.rotation = Math.PI / 2; eSide.map.needsUpdate = true;
  const pMat = map => new T.MeshStandardMaterial({ map, roughness: .92 });
  const add = (p, geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
  const X = Object.fromEntries(Object.entries({ title: 'r', notes: 'l', plan: 'r', draft: 'l', edit: 'r', verso: 'l', recto: 'r' }).map(([k, s]) => [k, sheet(pages[k], s)]));
  X.textR = sheet(pages.text, 'r'); X.textL = sheet(pages.text, 'l');
  const spreads = [[null, X.title], [X.notes, X.plan], [X.draft, X.edit], [X.verso, X.recto]], fill = [.02, .14, .4, .66];

  /* the hardcover */
  const root = new T.Group(), book = new T.Group(), left = new T.Group(); root.add(book); book.add(left); scene.add(root);
  const bGeo = new RoundedBoxGeometry(W + .07, H + .1, B, 3, .014), blue = board(BLUE);
  add(book, bGeo, blue, W / 2 + .02, 0, -D / 2 - B / 2);
  add(left, bGeo, blue, -W / 2 - .02, 0, -D / 2 - B / 2);                       // front cover, stored in its open position
  const endp = add(left, new T.PlaneGeometry(W, H), new T.MeshStandardMaterial({ color: '#f6c7cf', roughness: .9 }), -W / 2, 0, -D / 2 + .002);
  const art = add(left, new T.PlaneGeometry(W + .04, H + .07), foil(coverMask(['The book you', 'meant to write'], 'by you')), -W / 2 - .02, 0, -D / 2 - B - .0015); art.rotation.y = Math.PI; art.castShadow = false;
  const spine = add(book, new RoundedBoxGeometry(D + 2 * B, H + .1, B, 3, .014), blue);
  const block = (p, s) => { const m = new T.Mesh(new T.BoxGeometry(W, H, 1), [eMat, eMat, eSide, eSide, pMat(X.title), eMat].map(x => x)); m.position.x = s * W / 2; m.castShadow = m.receiveShadow = true; p.add(m); return m; };
  const rB = block(book, 1), lB = block(left, -1);

  /* turning leaves */
  const leaves = Array.from({ length: LEAVES }, () => {
    const g = new T.PlaneGeometry(W, H, SEG, 1); g.translate(W / 2, 0, 0); const back = g.clone(); { const uv = back.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); }
    const f = new T.Mesh(g, pMat(X.textR)), b = new T.Mesh(back, pMat(X.textL)); b.material.side = T.BackSide; f.castShadow = f.receiveShadow = b.receiveShadow = true; b.geometry.attributes.position = g.attributes.position; b.geometry.attributes.normal = g.attributes.normal; f.frustumCulled = b.frustumCulled = false; book.add(f, b); return { f, b, g };
  });
  function bend(L, t, zr, zl) {                     // t: 0 lying right, 1 lying left
    const p = L.g.attributes.position, k = Math.sin(Math.PI * t), n = SEG + 1; let x = 0, z = mix(zr, zl, ease(t)); const ds = W / SEG;
    for (let i = 0; i < n; i++) { p.setXYZ(i, x, H / 2, z); p.setXYZ(i + n, x, -H / 2, z); const s = i / SEG, a = Math.PI * t + k * (.95 * (.42 - s) + .35 * Math.sin(s * 3) * (.5 - t)); x += Math.cos(a) * ds; z += Math.sin(a) * ds; }
    p.needsUpdate = true; L.g.computeVertexNormals();
  }

  /* finished editions that join the hardcover at the end */
  const extra = new T.Group(); root.add(extra);
  const paper = new T.Group(); add(paper, new T.BoxGeometry(W * .94, H * .94, D * .7), eMat); const pc = board('#f3efe9'); add(paper, new RoundedBoxGeometry(W * .96, H * .955, .012, 2, .004), pc, 0, 0, D * .36); add(paper, new RoundedBoxGeometry(.012, H * .955, D * .73, 2, .004), pc, -W * .475, 0, 0);
  { const m = foil(coverMask(['The book you', 'meant to write'], 'by you')); m.color.set(BLUE); m.emissiveIntensity = 0; m.metalness = .1; m.roughness = .6; add(paper, new T.PlaneGeometry(W * .94, H * .94), m, 0, 0, D * .36 + .0075).castShadow = false; }
  const pad = new T.Group(); add(pad, new RoundedBoxGeometry(1.34, 1.86, .075, 5, .035), new T.MeshPhysicalMaterial({ color: '#1d1a20', roughness: .38, metalness: .5 })); add(pad, new T.PlaneGeometry(1.16, 1.58), new T.MeshStandardMaterial({ map: sheet(pages.recto), emissive: '#ffffff', emissiveMap: sheet(pages.recto), emissiveIntensity: .32, roughness: .6 }), 0, .05, .0385).castShadow = false;
  extra.add(paper, pad);

  /* poses: rx, ry, rz, x, y */
  const pose = [[.06, .56, -.05, 0, 0], [-.62, .16, .05, 0, -.02], [-.5, -.14, -.04, 0, -.02], [-.56, .12, .03, 0, -.02], [.04, .34, 0, -.02, -.06]];
  let cur = 0, target = 0, mx = 0, my = 0, tx = 0, ty = 0, spin = 0, drag = null, shown = -1;
  function layout(q) {
    const i = Math.min(3, Math.floor(q)), t = clamp((q - i - .12) / .76), e = ease(t);
    const o = i === 0 ? ease(clamp(t / .72)) : i === 3 ? 1 - ease(clamp(t / .85)) : 1;
    const s = i === 3 ? 3 : i, turning = i < 3, lt = i === 0 ? clamp((t - .3) / .7) : t;
    const p = turning ? mix(fill[i], fill[i + 1], ease(lt)) : fill[3], hr = D * (1 - p), hl = D * p, zr = -D / 2 + hr, zl = -D / 2 + hl;
    rB.scale.z = hr; rB.position.z = -D / 2 + hr / 2; lB.scale.z = Math.max(hl, .001); lB.position.z = -D / 2 + hl / 2;
    left.rotation.y = Math.PI * (1 - o);                 // folds the cover and left pages over the right
    const so = o * Math.PI / 2; spine.rotation.y = Math.PI / 2 - so; spine.position.set(mix(-B / 2 - .012, 0, o), 0, mix(0, -D / 2 - B * 1.3, o));
    book.position.x = mix(-W / 2, 0, o);
    const n = turning ? i + 1 : 3;
    if (shown !== n * 10 + (lt >= 1 || !turning ? 1 : 0)) { shown = n * 10 + (lt >= 1 || !turning ? 1 : 0); rB.material[4].map = spreads[n][1]; lB.material[4].map = (lt >= 1 || !turning ? spreads[n][0] : spreads[n - 1][0]) || X.textL;
      if (turning) leaves.forEach((L, k) => { L.f.material.map = k ? X.textR : spreads[i][1]; L.b.material.map = k === LEAVES - 1 ? spreads[n][0] : X.textL; }); }
    lB.visible = !(i === 0 && lt <= 0); endp.visible = i === 0;
    leaves.forEach((L, k) => { const v = turning && lt < 1; L.f.visible = L.b.visible = v; if (!v) return; const a = k / LEAVES * .5, u = ease(clamp((lt - a) / .5)); bend(L, u, zr + (LEAVES - k) * .0022, zl + (k + 1) * .0022); });
    const A = pose[i], Z = pose[i + 1] || A, m = A.map((v, k) => mix(v, Z[k], e));
    root.rotation.set(m[0] - my * .1, m[1] + mx * .2 + spin, m[2]); root.position.set(m[3], m[4], 0);
    const x = i === 3 ? ease(clamp((t - .35) / .65)) : 0; extra.visible = x > 0; book.scale.setScalar(mix(1, .84, x)); book.position.z = x * .35;
    paper.position.set(mix(0, -.98, x), .06 * x, mix(-.2, -.62, x)); paper.rotation.set(0, mix(0, .2, x), .03 * x); paper.scale.setScalar(mix(.7, .9, x));
    pad.position.set(mix(0, .98, x), mix(0, -.12, x), mix(-.2, .05, x)); pad.rotation.set(0, mix(0, -.62, x), -.02 * x); pad.scale.setScalar(mix(.6, .82, x));
  }
  function size() { const r = canvas.parentElement.getBoundingClientRect(); R.setPixelRatio(Math.min(devicePixelRatio, r.width < 600 ? 1.75 : 2)); R.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; const t = Math.tan(14 * Math.PI / 180); cam.position.set(0, 0, Math.max(3.05 / 2 / t, 3.55 / 2 / t / cam.aspect) + .5); cam.updateProjectionMatrix(); }
  const read = () => { const r = stage.getBoundingClientRect(); target = clamp(-r.top / ((r.height - innerHeight) / 4 || 1), 0, 4); };
  let live = true, last = 0, raf = 0;
  const tick = now => { raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; const f = still ? 1 : 1 - Math.exp(-dt * 7); cur += ((still ? Math.round(target) : target) - cur) * f; if (Math.abs(target - cur) < .0004 && !still) cur = target; mx += (tx - mx) * f * .6; my += (ty - my) * f * .6; if (!drag) spin *= Math.exp(-dt * 2.4);
    layout(cur); if (!still) { root.position.y += Math.sin(now / 1500) * .025; root.rotation.y += Math.sin(now / 2300) * .035; } R.render(scene, cam); if (live && !still) raf = requestAnimationFrame(tick); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  new ResizeObserver(() => { size(); read(); kick(); }).observe(canvas.parentElement);
  addEventListener('scroll', () => { read(); if (still) kick(); }, { passive: true });
  new IntersectionObserver(([e]) => { live = e.isIntersecting && !document.hidden; if (live) kick(); }).observe(canvas); document.addEventListener('visibilitychange', () => { live = !document.hidden; if (live) kick(); });
  if (!still) { addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } if (drag) spin = clamp(drag.s + (e.clientX - drag.x) / 170, -3.2, 3.2); });
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin }; canvas.classList.add('held'); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { drag = null; canvas.classList.remove('held'); }); }
  size(); read(); cur = still ? Math.round(target) : target; layout(cur); R.render(scene, cam); kick();
}
