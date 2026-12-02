(function () {
  const D = window.Desynia;
  if (!D.require()) return;
  const id = +new URLSearchParams(location.search).get('d');
  const d = window.DESIGNERS[id];
  if (!d) { location.replace('index.html#catalog'); return; }
  document.title = d.n + ' — Desynia';
  const first = d.n.split(' ')[0];
  const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>';
  const tiles = [
    '<div class="tile" style="background:#d82058"><svg viewBox="0 0 320 230"><path fill="#ffccfd" d="M160 10c4 60 40 96 100 105-60 9-96 45-100 105-4-60-40-96-100-105 60-9 96-45 100-105z"/></svg></div>',
    '<div class="tile" style="background:#ffccfd"><svg viewBox="0 0 320 230"><circle cx="205" cy="140" r="38" fill="#c79ad8"/><rect x="95" y="40" width="85" height="85" rx="22" fill="#9460ae"/></svg></div>',
    '<div class="tile" style="background:#9460ae"><svg viewBox="0 0 320 230"><path fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" d="M30 130C70 60 110 70 160 130S250 160 300 30"/></svg></div>',
    '<div class="tile" style="background:#fff"><svg viewBox="0 0 320 230"><circle cx="160" cy="115" r="76" fill="#d82058"/></svg></div>',
    '<div class="tile" style="background:#3b1f4d"><svg viewBox="0 0 320 230"><path fill="#9460ae" d="M70 20c2 22 15 34 36 38-21 4-34 16-36 38-2-22-15-34-36-38 21-4 34-16 36-38z"/><path fill="#ce96e8" d="M215 50c4 38 28 62 70 66-42 4-66 28-70 66-4-38-28-62-70-66 42-4 66-28 70-66z"/></svg></div>',
    '<div class="tile" style="background:#ce96e8"><svg viewBox="0 0 320 230"><rect x="90" y="40" width="70" height="70" rx="20" fill="#9460ae"/><circle cx="195" cy="125" r="52" fill="#7a3f96"/></svg></div>',
  ];
  const rev = [
    ['Daria L.', 'Founder, Bloomly', 'We found a brand designer in two days. The portfolios made the choice obvious.'],
    ['Marek P.', 'Product lead, Stackly', 'Holding the payment until approval gave us peace of mind. The result was spot on.'],
    ['Anya S.', 'Art director, Nordic Co', 'Clear communication and fast revisions. Everything arrived a day ahead of schedule.'],
    ['Tom R.', 'CEO, Fieldnote', 'Great eye for detail and very easy to work with. We will hire again.'],
    ['Lena K.', 'Marketing lead, Plume', 'The brief was understood instantly and the style was exactly what we wanted.'],
    ['Pavlo D.', 'Founder, Orbit', 'Fair price, polished result, and every file organized for handoff.'],
  ];
  const stars = '<span class="rs">' + '<svg><use href="#i-star"/></svg>'.repeat(5) + '</span>';
  const revCard = (r, i) => `<blockquote class="rv ${i % 2 ? 'rp' : 'rl'} reveal"><div>${stars}<p>“${r[2]}”</p></div><cite><b>${r[0]}</b> · ${r[1]}</cite></blockquote>`;
  const tileList = (n) => { const o = []; for (let i = 0; i < n; i++) o.push(tiles[(i + id) % 6]); return o; };
  const similar = window.DESIGNERS.filter((x) => x.id !== id).sort((a, b) => (b.c === d.c) - (a.c === d.c) || b.r - a.r).slice(0, 3);
  const saved = () => D.liked().includes(id);
  const lang = (l) => `<div><b>${l[0]}</b> <em class="lv">${l[1]}</em><small>${l[2]}</small></div>`;

  document.getElementById('profile').innerHTML = `
    <a class="back" href="index.html#catalog"><svg><use href="#i-back"/></svg>All designers</a>
    <section class="pf-head reveal"><div class="pf-av">${D.initials(d.n)}</div>
      <div><h1>${d.n}</h1><p class="pf-meta">${d.l} · $${d.p}/hr · ★ ${d.r.toFixed(1)} · ${d.j} jobs</p><div class="pf-tags">${d.s.map((s) => `<span class="tag">${s}</span>`).join('')}</div></div>
      <p class="pf-desc">${d.t}</p>
      <div class="pf-btns"><button class="btn-c" id="collabBtn" type="button">Start collaboration</button><a class="btn-o" href="chat.html?d=${id}">Chat</a><button class="btn-o save-btn${saved() ? ' on' : ''}" id="saveBtn" type="button">${heart}<span>${saved() ? 'Saved' : 'Save'}</span></button></div>
    </section>
    <section class="stats">${[[d.st[0], 'Response time'], [d.st[1], 'On-time delivery'], [d.st[2], 'Repeat clients'], [d.j, 'Jobs done']].map((s, i) => `<div class="stat reveal" style="--d:${i * 0.08}s"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</section>
    <section class="pf-row pr-a"><div class="pcard reveal"><h3>Specialization</h3><div class="pf-tags"><span class="tag">${d.spec}</span></div></div>
      <div class="pcard reveal" style="--d:.1s"><h3>Skills and tools</h3><div class="pf-tags">${d.tools.map((t) => `<span class="tag">${t}</span>`).join('')}</div></div></section>
    <section class="pf-row pr-b"><div class="pcard reveal"><h3>Education and course</h3><ul class="edu">${d.edu.map((e) => `<li><b>${e[0]}</b><small>${e[1]}</small></li>`).join('')}</ul></div>
      <div class="pcard reveal" style="--d:.1s"><h3>Languages</h3><div class="langs">${d.langs.map(lang).join('')}</div></div></section>
    <h2 class="sec-t reveal">Portfolio</h2><p class="sec-s reveal">Selected cases by ${first}.</p>
    <div class="tiles" id="tiles">${tileList(6).join('')}</div>
    <div class="vm"><button class="btn-outline" id="moreTiles" type="button">View more <svg><use href="#i-arrow"/></svg></button></div>
    <h2 class="sec-t reveal">Client <em>reviews</em></h2>
    <div class="revs" id="revs">${[0, 1].map((i) => revCard(rev[(id + i) % 6], i)).join('')}</div>
    <div class="vm"><button class="btn-outline" id="moreRevs" type="button">View more <svg><use href="#i-arrow"/></svg></button></div>
    <h2 class="sec-t reveal">Similar <em>designers</em></h2>
    <div class="grid sim">${similar.map((x, k) => D.card(x, { delay: k * 0.1 })).join('')}</div>`;

  document.querySelector('.sim').addEventListener('click', (e) => {
    const h = e.target.closest('.heart');
    if (h) h.classList.toggle('on', D.toggleLike(+h.dataset.id));
  });
  const save = document.getElementById('saveBtn');
  save.addEventListener('click', () => { const on = D.toggleLike(id); save.classList.toggle('on', on); save.lastChild.textContent = on ? 'Saved' : 'Save'; });
  document.getElementById('collabBtn').addEventListener('click', () => D.toast(`Request sent to ${first}`));
  let tilesMore = false, revMore = false;
  document.getElementById('moreTiles').addEventListener('click', function () {
    tilesMore = !tilesMore;
    document.getElementById('tiles').innerHTML = tileList(tilesMore ? 12 : 6).join('');
    this.firstChild.textContent = tilesMore ? 'Show less ' : 'View more ';
  });
  document.getElementById('moreRevs').addEventListener('click', function () {
    revMore = !revMore;
    document.getElementById('revs').innerHTML = [0, 1].concat(revMore ? [2, 3] : []).map((i) => revCard(rev[(id + i) % 6], i)).join('');
    D.reveal(document.getElementById('revs'));
    this.firstChild.textContent = revMore ? 'Show less ' : 'View more ';
  });
  D.reveal();
})();
