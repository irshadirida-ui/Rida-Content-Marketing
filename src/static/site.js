{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Home: load the 3D book once the page is readable; the poster stays if it can't run.
  const canvas = document.getElementById('book');
  if (canvas) {
    const go = () => import('./book.js').then(m => m.start(canvas, document.getElementById('stage'), { still: calm })).then(() => canvas.parentElement.classList.add('ready')).catch(e => console.warn('3D view unavailable', e));
    document.readyState === 'complete' ? go() : addEventListener('load', go);
  }
  // Shelf: the book under the pointer or focus turns to face you.
  const shelf = document.getElementById('shelf');
  if (shelf) for (const li of shelf.children) for (const ev of ['pointerenter', 'focusin']) li.addEventListener(ev, () => { for (const x of shelf.children) x.classList.toggle('on', x === li); });
  // Blog: covers fan out in 3D; arrows, swipe, keyboard focus or a click bring one to the front.
  for (const box of document.querySelectorAll('.flow')) {
    const cards = [...box.querySelectorAll('li')], [prev, next] = box.querySelectorAll('button'); let at = cards.findIndex(c => c.classList.contains('on')), down = null, moved = false;
    const show = n => { at = Math.max(0, Math.min(cards.length - 1, n)); cards.forEach((c, i) => { c.style.setProperty('--o', i - at); c.classList.toggle('on', i === at); }); prev.disabled = !at; next.disabled = at === cards.length - 1; };
    prev.addEventListener('click', () => show(at - 1)); next.addEventListener('click', () => show(at + 1));
    box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { show(at + d); if (box.querySelector('ul').contains(e.target)) cards[at].firstElementChild.focus({ preventScroll: true }); e.preventDefault(); } });
    cards.forEach((c, i) => { c.addEventListener('click', e => { if (moved || i !== at) { e.preventDefault(); if (!moved) show(i); } }); c.addEventListener('focusin', () => { if (c.firstElementChild.matches(':focus-visible')) show(i); }); });
    box.addEventListener('pointerdown', e => { down = e.clientX; moved = false; });
    addEventListener('pointermove', e => { if (down === null || !e.buttons) return; const d = e.clientX - down; if (Math.abs(d) > 70) { show(at - Math.sign(d)); down = e.clientX; moved = true; } });
    for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { down = null; });
  }
  // Header books and the pop-up spread lean toward the pointer.
  const tilt = [...document.querySelectorAll('.b3in,.popin')];
  if (tilt.length && !calm) addEventListener('pointermove', e => { for (const t of tilt) { t.style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3)); t.style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3)); } }, { passive: true });

  const f = document.getElementById('brief');
  if (f) {
    const msg = document.getElementById('msg'), out = document.getElementById('out'), pick = new URLSearchParams(location.search).get('service');
    if (pick && [...f.service.options].some(o => o.value === pick)) f.service.value = pick;
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const text = `Name: ${f.elements.name.value}\nEmail: ${f.elements.email.value}\nStage: ${f.stage.value}\nService: ${f.service.selectedOptions[0].text}\n\n${f.about.value}`;
      const { endpoint, email } = f.dataset, show = m => { msg.textContent = m; out.value = text; out.hidden = false; };
      if (endpoint) {
        const btn = f.querySelector('button'); btn.disabled = true; msg.textContent = 'Sending…';
        try {
          const r = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) });
          if (!r.ok) throw r;
          f.reset(); msg.textContent = 'Thank you. Your project details have been sent.';
        } catch { show('That didn’t send. Please try again in a moment. Your answers are saved below so you can copy them.'); }
        btn.disabled = false;
      } else if (email) {
        location.href = `mailto:${email}?subject=${encodeURIComponent('Book project')}&body=${encodeURIComponent(text)}`;
        show(`Your email program should open with these details. If it doesn’t, copy them to ${email}.`);
      } else show('Your brief is ready to copy. It has not been sent, because this form isn’t connected to an inbox yet.');
    });
  }
}
