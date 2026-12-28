(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.body.dataset.root;
  // The small puzzle: six screws, three plates, two boxes. The same rules as the game, without the tray.
  const g = $('.game'), hero = $('.hero'), toy = $('.toy', g), say = $('.sign', g), next = $('.next', g), T = JSON.parse(g.dataset.toys), W = JSON.parse(g.dataset.words);
  let n = 0, left = 6, timer = 0;
  const plates = $$('.plate', g), home = plates.map(p => p.innerHTML), tell = t => { say.textContent = t; };
  const symbol = c => `<svg viewBox="-1 -1 2 2">${c === 'r' ? '<path d="M0-1 .29-.4.95-.31.48.15.59.81 0 .5-.59.81-.48.15-.95-.31-.29-.4z"/>' : '<path d="M0-1C.35-.45.7-.05.7.32a.7.7 0 0 1-1.4 0C-.7-.05-.35-.45 0-1z"/>'}</svg>`;
  const move = (el, kf, o) => (calm || !el.animate ? Promise.resolve() : el.animate(kf, o).finished.catch(() => {}));
  function ready() {
    const t = T[n % T.length]; left = 6; clearInterval(timer); hero.style.setProperty('--bg', t.bg); toy.className = 'toy'; toy.style.backgroundImage = ''; const i = $('img', toy); i.src = `${root}i/${t.id}.webp`; i.alt = t.alt; next.hidden = true;
    $$('.box', g).forEach(b => { b.classList.remove('full'); $$('i', b).forEach(h => h.classList.remove('on')); });
    plates.forEach((p, k) => { p.innerHTML = home[k]; p.hidden = false; p.dataset.left = 2; }); tell(n ? W.left.replace('#', 6) : W.start); new Image().src = `${root}i/${t.id}-dance.webp`;
  }
  g.addEventListener('click', async e => {
    const s = e.target.closest('.screw'); if (!s || s.disabled) return; const c = s.classList.contains('r') ? 'r' : 'b', p = s.parentElement, hole = $(`.box.${c} i:not(.on):not([data-wait])`, g); if (!hole) return;
    s.disabled = true; hole.dataset.wait = 1; const a = s.getBoundingClientRect(), b = hole.getBoundingClientRect(), f = s.cloneNode(true); f.classList.remove('hint'); f.classList.add('fly'); f.style.cssText = `left:${a.x}px;top:${a.y}px`; s.classList.add('go'); left--;
    if (!calm) document.body.append(f);
    const dx = b.x + b.width / 2 - a.x - a.width / 2, dy = b.y + b.height / 2 - a.y - a.height / 2;
    if (--p.dataset.left === 0 || +p.dataset.left === 0) { const under = p.classList.contains('v') && $('.plate.h .screw.u', g); if (under) { under.disabled = false; } move(p, [{}, { transform: 'translateY(20px) rotate(7deg)', offset: .25 }, { transform: 'translateY(70vh) rotate(38deg)', opacity: 0 }], { duration: 800, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' }).then(() => { p.hidden = true; p.getAnimations?.().forEach(x => x.cancel()); }); }
    tell(left ? W[left === 1 ? 'one' : 'left'].replace('#', left) : W.left.replace('#', 0));
    await move(f, [{}, { transform: 'scale(1.3) rotate(-200deg)', offset: .3 }, { transform: `translate(${dx}px,${dy}px) scale(.9) rotate(-420deg)` }], { duration: 620, easing: 'cubic-bezier(.4,0,.3,1)' });
    f.remove(); delete hole.dataset.wait; hole.classList.add('on'); const box = hole.parentElement; if (!$('i:not(.on)', box)) box.classList.add('full');
    if (!$('.box i:not(.on)', g)) free();
  });
  function free() {
    const t = T[n % T.length]; tell(W.free.replace('#', t.name)); next.hidden = false; if (calm) return;
    const img = new Image(); img.onload = () => { toy.style.backgroundImage = `url(${img.src})`; toy.classList.add('dance'); let k = 0; const show = () => { toy.style.backgroundPosition = `${(k % 12) / 11 * 100}% 0`; if (++k > 96) { clearInterval(timer); toy.classList.remove('dance'); toy.style.backgroundImage = ''; } }; clearInterval(timer); show(); timer = setInterval(show, 104); }; img.src = `${root}i/${t.id}-dance.webp`;
  }
  next.addEventListener('click', () => { n++; ready(); $('.screw', g).focus({ preventScroll: true }); });
  $$('[data-s]', g).forEach(x => { x.innerHTML = symbol(x.dataset.s); }); plates.forEach((p, k) => { home[k] = p.innerHTML; }); ready();
  // worlds
  const ws = $('.worlds'), pk = $('.pick'), on = $('.pick [aria-pressed=true]'); pk.scrollLeft = on.offsetLeft - pk.offsetLeft - (pk.clientWidth - on.offsetWidth) / 2; $('.pick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('.pick button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.world').forEach(x => { x.hidden = x.id !== 'w-' + b.dataset.w; }); ws.style.setProperty('--bg', b.dataset.c); });
  // paints
  $('.pots').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('.pots button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.dr img').forEach(x => { if (x.dataset.k === b.dataset.k && x.dataset.src) { x.src = x.dataset.src; delete x.dataset.src; } x.classList.toggle('on', x.dataset.k === b.dataset.k); }); $('.paint').style.setProperty('--p', b.dataset.bg); });
  const cp = $('.copy'); cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText('hello@b29technology.com'); cp.textContent = cp.dataset.ok; } catch { getSelection().selectAllChildren($('#mail')); } });
})();
