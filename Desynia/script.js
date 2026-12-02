(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const icon = (id) => `<svg><use href="#i-${id}"/></svg>`;

  /* --- ticker (running line with text) --- */
  const words = ['Branding', '3D', 'Illustration', 'Web design', 'UI/UX', 'Motion', 'Graphic'];
  $('#tickerTrack').innerHTML = words.map((w) => `<span>${w}</span>${icon('spark')}`).join('').repeat(4);
  $$('.stars').forEach((el) => (el.innerHTML = icon('star').repeat(5)));

  /* --- designers --- */
  const designers = window.DESIGNERS;
  const grid = $('#cards');
  const state = { f: 'all', sort: 'top', all: false };
  const sorters = {
    top: (a, b) => b.r - a.r || b.j - a.j,
    low: (a, b) => a.p - b.p,
    high: (a, b) => b.p - a.p,
    jobs: (a, b) => b.j - a.j,
  };
  const io = new IntersectionObserver(
    (en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }),
    { threshold: 0.12 }
  );
  function render() {
    let list = designers.slice();
    if (state.f !== 'all') list = list.filter((d) => d.c === state.f);
    list.sort(sorters[state.sort]);
    if (state.f === 'all' && !state.all) list = list.slice(0, 6);
    grid.innerHTML = list.map((d, k) => window.Desynia.card(d, { delay: (k % 3) * 0.12 })).join('');
    $$('.card', grid).forEach((c) => io.observe(c));
    $('.more-row').style.display = state.f === 'all' ? '' : 'none';
    $('.more-row .btn-outline').firstChild.textContent = state.all ? 'Show less ' : 'View more ';
  }
  render();

  grid.addEventListener('click', (e) => {
    const h = e.target.closest('.heart');
    if (!h) return;
    h.classList.toggle('on', window.Desynia.toggleLike(+h.dataset.id));
  });
  $('.more-row .btn-outline').addEventListener('click', () => { state.all = !state.all; render(); });

  /* --- category filter --- */
  function setFilter(f) {
    state.f = f;
    $$('#filters .chip').forEach((c) => c.classList.toggle('active', c.dataset.f === f));
    render();
  }
  $('#filters').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) setFilter(b.dataset.f); });

  /* --- sort dropdown --- */
  const wrap = $('#sortWrap');
  $('#sortBtn').addEventListener('click', (e) => { e.stopPropagation(); wrap.classList.toggle('open'); });
  $('#sortMenu').addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    $$('#sortMenu li').forEach((x) => x.classList.toggle('active', x === li));
    $('#sortLabel').textContent = li.textContent;
    state.sort = li.dataset.s;
    wrap.classList.remove('open');
    render();
  });
  document.addEventListener('click', () => wrap.classList.remove('open'));

  /* --- hero search: typing placeholder, auto-filter --- */
  const input = $('#searchInput');
  const hints = ['Graphic', 'UI/UX', 'Motion', 'Illustration', '3D', 'Web'];
  let hi = 0, ci = 0, del = false;
  function type() {
    if (document.activeElement === input || input.value) { setTimeout(type, 600); return; }
    const w = hints[hi];
    ci += del ? -1 : 1;
    input.placeholder = `Try “${w.slice(0, ci)}”`;
    let delay = del ? 50 : 110;
    if (!del && ci === w.length) { del = true; delay = 1400; }
    else if (del && ci === 0) { del = false; hi = (hi + 1) % hints.length; delay = 300; }
    setTimeout(type, delay);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) type(); else input.placeholder = 'Try “Graphic” or “UI/UX”';

  const keys = { graphic: 'graphic', branding: 'graphic', web: 'web', 'web design': 'web', motion: 'motion', '3d': '3d', 'ui/ux': 'ui', 'ui': 'ui', 'ux': 'ui', illustration: 'illustration' };
  function match(v) {
    v = v.trim().toLowerCase();
    if (v.length < 2) return null;
    const k = Object.keys(keys).find((k) => k === v || k.startsWith(v));
    return k ? keys[k] : null;
  }
  function go(f) {
    setFilter(f);
    $('#catalog').scrollIntoView({ behavior: 'smooth' });
  }
  let t, last = null;
  input.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => { const f = match(input.value); if (f && f !== last) { last = f; go(f); } if (!f) last = null; }, 600);
  });
  $('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); const f = match(input.value); go(f || 'all'); });
  $('#heroChips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (b) { input.value = b.textContent; last = match(b.textContent); go(last); }
  });

  /* --- scroll reveal --- */
  const rv = new IntersectionObserver(
    (en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); rv.unobserve(x.target); } }),
    { threshold: 0.15 }
  );
  $$('.reveal').forEach((el) => rv.observe(el));

  /* --- shared role (banner + pricing) --- */
  let role = 'designer';
  const subs = [];
  function setRole(r) { if (r === role) return; role = r; subs.forEach((f) => f(r)); }
  const copy = {
    designer: ['Are you a <em>designer ?</em>', 'Create a profile, showcase your cases, set your prices, and get requests from clients.', 'Join as a designer'],
    client: ['Need a <em>designer ?</em>', 'Describe your project, browse verified portfolios, and pay only when you love the result.', 'Join as a client'],
  };
  const bKnob = $('#roleToggle .knob'), tbtns = $$('#roleToggle button');
  const placeB = () => { const b = $('#roleToggle .on'); bKnob.style.width = b.offsetWidth + 'px'; bKnob.style.transform = `translateX(${b.offsetLeft}px)`; };
  subs.push((r) => {
    tbtns.forEach((x) => x.classList.toggle('on', x.dataset.role === r));
    placeB();
    $('.cta').dataset.role = r;
    const [h, p, btn] = copy[r], text = $('#ctaText');
    text.style.opacity = 0;
    setTimeout(() => { $('.cta h2').innerHTML = h; text.textContent = p; $('#ctaBtn').textContent = btn; $('#ctaBtn').href = 'auth.html#' + r; text.style.opacity = 1; }, 250);
  });
  tbtns.forEach((b) => b.addEventListener('click', () => setRole(b.dataset.role)));

  /* --- pricing --- */
  const plans = {
    designer: [
      { n: 'Pro', m: 20, b: 'Choose Pro', f: ['Verified profile badge', 'Up to 10 portfolio cases', 'Requests from clients', '10% commission', 'Basic profile analytics'] },
      { n: 'Studio', m: 40, b: 'Choose Studio', f: ['Everything in Pro', 'Unlimited portfolio cases', 'Featured placement in the catalog', '5% commission', 'Advanced analytics', 'Priority support'] },
    ],
    client: [
      { n: 'Plus', m: 15, b: 'Choose Plus', f: ['Unlimited messages with designers', 'Save up to 20 designers', '3 active projects at once', 'Secure payment protection', 'Email support'] },
      { n: 'Premium', m: 25, b: 'Choose Premium', f: ['Everything in Plus', 'Unlimited saved designers and projects', 'Personal matching manager', 'Team seats for up to 5 people', 'Reduced 2% service fee', 'Priority chat support'] },
    ],
  };
  const head = {
    designer: ['Plans for <em>designers</em>', 'Get found and get paid: a verified profile, more cases, lower commission. Switch to yearly billing and save 20%.'],
    client: ['Plans for <em>clients</em>', 'Hire with confidence: more projects, more saved designers, lower fees. Switch to yearly billing and save 20%.'],
  };
  const table = {
    designer: ['Designer plans', 'Pro', 'Studio', [['Verified profile badge', '✓', '✓'], ['Portfolio cases', 'Up to 10', 'Unlimited'], ['Requests from clients', '✓', '✓'], ['Commission', '10%', '5%'], ['Profile analytics', 'Basic', 'Advanced'], ['Featured placement in the catalog', '–', '✓'], ['Support', 'Email', 'Priority']]],
    client: ['Client plans', 'Plus', 'Premium', [['Messages with designers', 'Unlimited', 'Unlimited'], ['Saved designers', 'Up to 20', 'Unlimited'], ['Active projects', '3', 'Unlimited'], ['Secure payment protection', '✓', '✓'], ['Service fee', '5%', '2%'], ['Personal matching manager', '–', '✓'], ['Team seats', '–', 'Up to 5'], ['Support', 'Email', 'Priority chat']]],
  };
  const panel = $('#pricePanel'), box = $('#plans'), cmp = $('#cmp');
  let period = 'monthly';
  const prev = [0, 0];
  const price = (m) => (period === 'yearly' ? Math.round(m * 0.8) : m);
  function countTo(el, from, to) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || from === to) { el.textContent = '$' + to; return; }
    const t0 = performance.now();
    (function tick(t) {
      const k = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - k, 3);
      el.textContent = '$' + Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function renderPlans() {
    box.innerHTML = plans[role].map((p, i) => `<article class="plan p${i + 1}"><h3>${p.n}</h3><div class="pr"><b data-v="${price(p.m)}">$${price(p.m)}</b><span>/month</span></div><div class="bl">${period === 'yearly' ? `Billed yearly · $${price(p.m) * 12}/year` : 'Billed monthly'}</div><ul>${p.f.map((x) => `<li>${x}</li>`).join('')}</ul><a href="auth.html#${role}" class="choose">${p.b}</a></article>`).join('');
    $$('.pr b', box).forEach((b, i) => { const to = +b.dataset.v; countTo(b, prev[i] || to, to); prev[i] = to; });
  }
  function renderTable() {
    const [t, c1, c2, rows] = table[role];
    cmp.innerHTML = `<div class="cmp-row head"><div>${t}</div><div>${c1}</div><div>${c2}</div></div>` + rows.map((r) => `<div class="cmp-row"><div>${r[0]}</div><div>${r[1]}</div><div>${r[2]}</div></div>`).join('');
  }
  function renderRole() {
    panel.dataset.role = role;
    box.classList.add('out'); cmp.classList.add('out');
    setTimeout(() => {
      $('#priceTitle').innerHTML = head[role][0]; $('#priceSub').textContent = head[role][1];
      renderPlans(); renderTable();
      box.classList.remove('out'); cmp.classList.remove('out');
    }, 250);
  }
  $('#priceTitle').innerHTML = head[role][0]; $('#priceSub').textContent = head[role][1];
  renderPlans(); renderTable();
  subs.push(renderRole);

  /* sliding pill toggles inside pricing */
  $$('.tg').forEach((tg) => {
    const k = $('.knob', tg), bs = $$('button', tg);
    const place = () => { const b = $('.on', tg); k.style.width = b.offsetWidth + 'px'; k.style.transform = `translateX(${b.offsetLeft}px)`; };
    const mark = (v) => { bs.forEach((x) => x.classList.toggle('on', x.dataset.v === v)); place(); };
    bs.forEach((b) => b.addEventListener('click', () => {
      if (tg.dataset.tg === 'role') setRole(b.dataset.v);
      else { period = b.dataset.v; mark(period); panel.dataset.period = period; renderPlans(); }
    }));
    if (tg.dataset.tg === 'role') subs.push(mark);
    window.addEventListener('resize', place);
    window.addEventListener('load', place);
    if (document.fonts) document.fonts.ready.then(place);
    place();
  });
  window.addEventListener('load', placeB);
  window.addEventListener('resize', placeB);
  if (document.fonts) document.fonts.ready.then(placeB);


  /* --- reviews: show 3 more, then link to the full page --- */
  const more = {
    designer: [['Oleksa B.', 'Brand designer', 'Payments arrive on time and clients actually read the brief.'], ['Yuki T.', 'Illustrator', 'My portfolio finally gets seen by the right people.'], ['Liam B.', 'Motion designer', 'Great tools to show my cases and set my own rates.']],
    client: [['Anya S.', 'Art director, Nordic Co', 'The shortlist feature saved us hours of searching.'], ['Tom R.', 'CEO, Fieldnote', 'Every portfolio was verified, so hiring felt safe.'], ['Lena K.', 'Marketing lead, Plume', 'Fast replies and a polished result within a week.']],
  };
  $$('.panel').forEach((p, i) => {
    const btn = $('.btn-pill.wide', p), key = i ? 'client' : 'designer';
    let opened = false;
    btn.addEventListener('click', (e) => {
      if (opened) return;
      e.preventDefault();
      opened = true;
      btn.insertAdjacentHTML('beforebegin', more[key].map((r) => `<blockquote class="rev new"><div class="stars">${icon('star').repeat(5)}</div><p>“${r[2]}”</p><cite><b>${r[0]}</b> · ${r[1]}</cite></blockquote>`).join(''));
      btn.textContent = 'View more';
      btn.href = 'reviews.html';
      btn.setAttribute('data-auth', '');
    });
  });

  /* --- FAQ accordion --- */
  $$('.faq-q').forEach((q) => q.addEventListener('click', () => {
    const item = q.closest('.faq-item'), was = item.classList.contains('open');
    $$('.faq-item.open', item.parentElement).forEach((i) => i.classList.remove('open'));
    if (!was) item.classList.add('open');
  }));
})();
