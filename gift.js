/* Gift page (prototype). Not linked from any menu or footer; each person gets gift#their-code.
   Each gift is one entry in GIFTS. In the live version the entries are encrypted with the code. */
{
const GIFTS = {
  'aarav-2026': {
    name: 'Aarav',
    note: 'You teach maths better than anyone I know, and very few people outside your classroom have seen it. So I made you a place where they can.',
    site: { url: 'aaravteaches.in', brand: 'Aarav Teaches', title: 'Maths, without the fear.', text: 'Class 8 to 10 maths in small batches, taught in the language you think in.', button: 'Book a free class', strip: ['Small batches', 'English and Kannada', 'Weekly parent notes'] },
    grid: [
      { c: '', t: 'Hi, I teach maths.', k: 'Introduction', cap: 'I teach maths to students who were told they are bad at maths.\n\nMost of them were never bad at it. They were only rushed.\n\nFollow along if you want maths to feel simple.' },
      { c: 'l q', t: '“Sir, I am weak in maths.”', k: 'Story', cap: 'I hear this in the first class of every batch.\n\nMy answer is the same each time: show me where you got stuck, not where you got it wrong.\n\nWho told you that you were weak in maths?' },
      { c: 'n r', t: 'Why minus × minus is plus', k: 'Teach one thing', cap: 'Take away a debt of ₹50 and you are ₹50 richer.\n\nThat is minus times minus.\n\nSave this for the next time someone asks.' },
      { c: 'n', t: '3 ways to start a hard sum', k: 'Tips', cap: '1. Write what you know.\n2. Write what they are asking for.\n3. Draw it, even badly.\n\nHalf the sum is done before you calculate anything.' },
      { c: 'w r', t: 'My classroom at 6 AM', k: 'Behind the scenes', cap: 'Board cleaned, chai in hand, eleven minutes before the first student.\n\nThis is my favourite part of the day. What is yours?' },
      { c: '', t: 'Stop learning formulas first', k: 'Opinion', cap: 'A formula is the last page of a story.\n\nIf you start there, you have to memorise it. If you start from page one, you can write it yourself.' },
      { c: 'l', t: 'One question a day', k: 'Challenge', cap: 'Seven days. One question each day. No timer.\n\nWrite your answer in the comments and I will reply to each one.' },
      { c: 'q', t: 'What my worst student taught me', k: 'Story', cap: 'He failed three tests in a row and still came early to class.\n\nI changed how I taught, not how he studied.\n\nMarks tell you about the test. Effort tells you about the person.' },
      { c: 'n r', t: 'Parents, ask this instead', k: 'For parents', cap: 'Not “How many marks?”\n\nAsk “What did you understand today that you did not yesterday?”\n\nTry it tonight.' }
    ],
    reads: [
      { t: 'What to say in your first line', b: ['Say who you help and what changes for them. Leave your degrees for later.', 'Compare “M.Sc. Mathematics, 12 years experience” with “I help Class 10 students stop fearing maths”. A parent remembers the second one.', 'Test yours on someone outside your field. If they can repeat it an hour later, keep it.'] },
      { t: 'What to post when you have no idea', b: ['Open your last week and answer these four questions. Each answer is a post.'], l: ['What did someone ask me twice?', 'What did I explain that made a face light up?', 'What do people in my field get wrong?', 'What did I do badly this week, and what did I change?'] },
      { t: 'What to do when nobody comments', b: ['Reply to other people first. Spend ten minutes on five accounts your students or their parents already follow, and write comments that add something.', 'End your own posts with a question that can be answered in three words. Long questions get no answers.', 'Give one format six weeks before you judge it.'] }
    ],
    support: [['Your bio', 'Written again, so a stranger gets it in five seconds.'], ['Your profile look', 'Photo, highlights and colours that match your website.'], ['Your first 9 posts', 'The grid above, ready to put up.'], ['One talk with me', 'We go through it together and fix what feels off.']]
  }
};
const $ = id => document.getElementById(id);
const clean = s => s.trim().toLowerCase().replace(/\s+/g, '-');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const add = (p, ...k) => { p.append(...k); return p; };
const onGiftPage = !!$('gate');
const form = $('giftForm'), input = $('giftCode'), msg = $('giftMsg');
let current = null;

form?.addEventListener('submit', e => {
  e.preventDefault();
  const code = clean(input.value), btn = form.querySelector('button'), lbl = btn.querySelector('span');
  if (!code) { msg.textContent = 'Type the code from my message first.'; input.focus(); return; }
  btn.setAttribute('aria-busy', 'true'); lbl.textContent = 'Checking…'; msg.textContent = '';
  setTimeout(() => {
    btn.removeAttribute('aria-busy'); lbl.textContent = 'Open my gift';
    if (!GIFTS[code]) { msg.textContent = 'This code doesn’t match a gift. Check the spelling in my message.'; input.focus(); return; }
    wrapFor(code); try { history.replaceState(null, '', '#' + code); } catch (_) {}
  }, 450);
});
const root = document.documentElement, themeBtn = $('themeBtn');
themeBtn?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next); try { localStorage.setItem('rb-theme', next); } catch (_) {}
});

function wrapFor(code) {
  current = GIFTS[code];
  $('stillBox').hidden = true; $('codeArea').hidden = true; $('tapBox').hidden = false; $('tapMsg').hidden = false;
  $('gateTitle').textContent = current.name + ', I want to do your personal branding.';
  $('gateLead').textContent = 'I’ve already started. Tap the box to see it.';
  $('tapBox').focus({ preventScroll: true });
}
function render(g) {
  const root = $('opened'); root.textContent = '';
  const hero = el('div', 'ghero'), hw = el('div', 'wrap'), ht = el('div'), ul = el('ul', 'glist');
  add(ht, el('h1', '', 'For ' + g.name + '.'), el('p', '', g.note), el('p', 'sig', 'Rishi'));
  [['Your website', 'g-site'], ['Your social media grid', 'g-grid'], ['Things to read', 'g-read'], ['Social media support', 'g-support']].forEach(([t, id]) => {
    const a = el('a', '', t); a.href = '#' + id;
    a.addEventListener('click', e => { e.preventDefault(); $(id).scrollIntoView({ block: 'start' }); });
    a.insertAdjacentHTML('beforeend', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>');
    add(ul, add(el('li'), a));
  });
  add(root, add(hero, add(hw, ht, ul)));
  const sec = (id, h, sub) => { const s = el('section', 'gsec'), w = el('div', 'wrap'); s.id = id; add(w, el('h2', '', h), el('p', 'gsub', sub)); add(root, add(s, w)); return w; };

  let w = sec('g-site', 'Your website.', 'Designed and ready. Tell me if a word doesn’t sound like you.');
  const f = el('div', 'frame'), bar = add(el('div', 'fbar'), el('i'), el('i'), el('i'), el('span', '', g.site.url));
  const ft = add(el('div', 'ft'), el('div', 'fn', g.site.brand), el('h3', '', g.site.title), el('p', '', g.site.text), el('span', 'fb', g.site.button));
  const fp = el('div', 'fp'); fp.append($('faceTpl').content.cloneNode(true));
  const strip = el('div', 'fstrip'); g.site.strip.forEach(t => add(strip, el('div', '', t)));
  add(w, add(f, bar, add(el('div', 'fsite'), ft, fp), strip));

  w = sec('g-grid', 'Your social media grid.', 'Nine posts that look like one set. Tap a post to read its caption and copy it.');
  const split = el('div', 'gsplit'), grid = el('div', 'gridp'), cap = el('div', 'pcap');
  const kind = el('div', 'kind'), ch = el('h3'), cp = el('p'), acts = el('div', 'gacts'), cb = el('button', 'btn primary', 'Copy caption');
  cb.type = 'button'; cap.setAttribute('aria-live', 'polite'); add(cap, kind, ch, cp, add(acts, cb));
  const pick = i => { [...grid.children].forEach((t, j) => t.setAttribute('aria-pressed', String(i === j))); const p = g.grid[i]; kind.textContent = p.k; ch.textContent = p.t; cp.textContent = p.cap; cb.textContent = 'Copy caption'; };
  g.grid.forEach((p, i) => { const b = add(el('button', 'tile ' + p.c), el('span', '', p.t)); b.type = 'button'; b.addEventListener('click', () => { pick(i); if (matchMedia('(max-width:900px)').matches) cap.scrollIntoView({ block: 'nearest' }); }); add(grid, b); });
  cb.addEventListener('click', () => {
    cb.textContent = 'Copying…';
    Promise.resolve().then(() => navigator.clipboard.writeText(cp.textContent)).then(() => cb.textContent = 'Copied', () => {
      const r = document.createRange(); r.selectNodeContents(cp); const s = getSelection(); s.removeAllRanges(); s.addRange(r); cb.textContent = 'Selected, now press copy';
    });
  });
  pick(0); add(w, add(split, grid, cap));

  w = sec('g-read', 'Things to read.', 'Three short reads, written for where you are now.');
  const rd = el('div', 'gread');
  g.reads.forEach((r, i) => { const d = el('details'), b = el('div', 'rd'); d.open = i === 0; r.b.forEach(t => add(b, el('p', '', t))); if (r.l) { const o = el('ol'); r.l.forEach(t => add(o, el('li', '', t))); add(b, o); } add(rd, add(d, el('summary', '', r.t), b)); });
  add(w, rd);

  w = sec('g-support', 'Social media support.', 'What I’ll help you set up.');
  const su = el('ul', 'gsup'); g.support.forEach(([a, b]) => add(su, add(el('li'), el('b', '', a), el('span', '', b)))); add(w, su);

  const end = el('div', 'wrap gend'), ea = el('div', 'gacts');
  const mail = el('a', 'btn primary', 'Tell me what you think'); mail.href = 'mailto:rishibawankule@gmail.com?subject=' + encodeURIComponent('My gift');
  const again = el('button', 'btn ghost', 'Wrap it again'); again.type = 'button';
  again.addEventListener('click', () => { root.hidden = true; $('gate').hidden = false; $('gate').classList.remove('gopen'); $('tapBox').disabled = false; $('tapMsg').textContent = ''; scrollTo(0, 0); });
  add(end, el('h2', '', 'It’s yours now.'), add(ea, mail, again), el('p', 'gnote', 'Sample gift: Aarav, the website and the posts are made up to show how this will look.'));
  add(root, end);
}
$('tapBox')?.addEventListener('click', () => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  $('tapBox').disabled = true; $('gate').classList.add('gopen'); $('tapMsg').textContent = 'Opening…';
  setTimeout(() => { render(current); $('gate').hidden = true; $('opened').hidden = false; scrollTo({ top: 0, behavior: 'instant' }); }, calm ? 100 : 1500);
});
if (onGiftPage) {
  const start = () => {
    let c = clean(decodeURIComponent(location.hash.slice(1)));
    if (!c) c = document.body.dataset.demo || '';
    if (GIFTS[c]) wrapFor(c);
  };
  start(); addEventListener('hashchange', start);
}
}
