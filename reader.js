(() => {
const TOTAL = 85;
const TOC = [['Start', [['Cover',1],['Index',2]]],
 ['Role models and relatable people', [['1. The Future in Mind',5],['2. Role Models and Returns to Education',17],['3. Female Leadership Raises Aspirations',26]]],
 ['Personal branding, career and values', [['4. Personal Branding: Systematic Review',37],['5. Get Noticed to Get Ahead',45],['6. LinkedIn(to) Job Opportunities',51],['7. Personal Branding and Financing Ventures',60]]],
 ['Trust, giving and reaching others', [['8. B2B Thought Leadership Impact Report',69],['9. Cooperative Behaviour Cascades',78],['10. Cooperation and Contagion',79]]],
 ['End', [['Citations',84]]]];
const $ = i => document.getElementById(i), root = document.documentElement, body = document.body;
const store = { get(k){ try { return localStorage.getItem(k) } catch (e) { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch (e) {} } };
const small = matchMedia('(max-width:900px)');
$('total').textContent = TOTAL;
$('toc').innerHTML = TOC.map(([h,l]) => `<h2>${h}</h2>` + l.map(([t,p]) => `<a href="#${p}" data-p="${p}"><span>${t}</span><span>${p}</span></a>`).join('')).join('');
const links = [...$('toc').querySelectorAll('a')], pages = [];
for (let n = 1; n <= TOTAL; n++) {
  const d = document.createElement('div'); d.className = 'pgx'; d.dataset.n = n; if (n > 68 && n < 78) d.style.aspectRatio = '842/595';
  d.innerHTML = '<div class="st" role="status">Loading page ' + n + '…</div>';
  $('pages').append(d); pages.push(d);
}
let ext = 'avif', okOnce = false;
const src = d => 'gb-pages/p' + d.dataset.n + '.' + ext + '?v=21';
const load = d => {
  if (d.dataset.on) return; d.dataset.on = 1;
  const im = new Image(), st = d.querySelector('.st'); im.alt = 'Page ' + d.dataset.n + ' of the guidebook';
  st.textContent = 'Loading page ' + d.dataset.n + '…';
  im.onload = () => { okOnce = true; d.classList.add('ok'); d.append(im) };
  im.onerror = () => { if (!okOnce && im.src.includes('.avif')) { ext = 'webp'; im.src = src(d); return } d.dataset.on = ''; st.textContent = 'This page did not load.'; const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = () => load(d); st.append(b) };
  im.decoding = 'async'; im.src = src(d);
};
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && load(e.target)), { rootMargin: '600px 0px' });
pages.forEach(p => io.observe(p));
let cur = 0;
const mark = () => {
  const y = innerHeight * .4; let n = 1;
  for (const p of pages) { if (p.getBoundingClientRect().top <= y) n = +p.dataset.n; else break; }
  if (n === cur) return; cur = n;
  if (document.activeElement !== $('pg')) $('pg').value = n;
  $('prog').style.transform = `scaleX(${n / TOTAL})`; store.set('rb-gb-page', n);
  let a = null; links.forEach(l => { l.removeAttribute('aria-current'); if (+l.dataset.p <= n) a = l }); a && a.setAttribute('aria-current', 'true');
};
const go = n => { n = Math.min(TOTAL, Math.max(1, n | 0)); scrollTo(0, scrollY + pages[n-1].getBoundingClientRect().top - document.querySelector('.rbar').offsetHeight - 12); mark() };
const toc = open => { body.classList.toggle('no-toc', !open); $('tocBtn').setAttribute('aria-expanded', open) };
toc(!small.matches);
$('tocBtn').onclick = () => { const c = cur; toc(body.classList.contains('no-toc')); if (!small.matches) go(c) };
$('shade').onclick = () => toc(false);
links.forEach(l => l.onclick = e => { e.preventDefault(); if (small.matches) toc(false); go(+l.dataset.p) });
$('goForm').onsubmit = e => { e.preventDefault(); const n = parseInt($('pg').value, 10); $('pg').blur(); n ? go(n) : 0; $('pg').value = cur };
$('pg').onfocus = () => $('pg').select(); $('pg').onblur = () => { $('pg').value = cur };
let z = 1; const zoom = d => { const c = cur; z = Math.min(2.5, Math.max(.5, Math.round((z + d) * 4) / 4)); $('pages').style.setProperty('--z', z); go(c) };
$('zi').onclick = () => zoom(.25); $('zo').onclick = () => zoom(-.25);
$('th').onclick = () => { const t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', t); store.set('rb-theme', t) };
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'Escape' && small.matches) toc(false) });
addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
addEventListener('hashchange', () => +location.hash.slice(1) && go(+location.hash.slice(1)));
history.scrollRestoration = 'manual';
const start = +location.hash.slice(1) || +store.get('rb-gb-page') || 1;
start > 1 ? go(start) : mark();
})();
