/* Shows at once that a tap was taken; ignores a second tap while busy. */
(() => {
const inApp = /Instagram|FBAN|FBAV|Line\/|Snapchat/i.test(navigator.userAgent);
const wait = ms => new Promise(r => setTimeout(r, ms));
document.querySelectorAll('[data-busy]').forEach(a => {
  const lab = a.querySelector('[data-label]'); let first = '';
  const say = t => { if (lab) lab.textContent = t; else a.setAttribute('aria-label', t) };
  const on = t => { first = lab ? lab.textContent : a.getAttribute('aria-label'); a.style.minWidth = a.offsetWidth + 'px'; a.classList.add('busy'); a.setAttribute('aria-busy', 'true'); say(t) };
  const off = () => { if (!first) return; a.classList.remove('busy', 'done'); a.removeAttribute('aria-busy'); a.style.minWidth = ''; say(first); first = '' };
  addEventListener('pageshow', off);
  a.addEventListener('click', async e => {
    if (first) return e.preventDefault();
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a.dataset.busy === 'open') { on('Opening…'); setTimeout(off, 8000); return }
    on('Downloading…');
    if (inApp) { setTimeout(off, 4000); return }
    e.preventDefault();
    try {
      const [r] = await Promise.all([fetch(a.href), wait(500)]); if (!r.ok) throw 0;
      const u = URL.createObjectURL(await r.blob()), l = document.createElement('a');
      l.href = u; l.download = a.getAttribute('download') || 'guidebook.pdf'; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
      a.classList.remove('busy'); a.classList.add('done'); say('Downloaded'); await wait(2500); off();
    } catch (err) { off(); location.href = a.href }
  });
});
})();
