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
