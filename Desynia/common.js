/* Shared state (localStorage) + header account menu */
(function () {
  const KEY = 'desynia_user', LK = 'desynia_liked';
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const D = (window.Desynia = {
    user: () => get(KEY, null),
    save: (u) => set(KEY, u),
    logout() { try { [KEY, LK, 'desynia_chat'].forEach((k) => localStorage.removeItem(k)); } catch (e) {} },
    liked: () => get(LK, []).filter(Number.isInteger),
    toggleLike(id) { const a = D.liked(), i = a.indexOf(id); i < 0 ? a.push(id) : a.splice(i, 1); D.setLiked(a); return i < 0; },
    require() { if (!D.user()) { location.replace('auth.html#role'); return false; } return true; },
    setLiked(a) { set(LK, a); D.updateCount(); },
    name: (u) => `${u.last} ${u.first}`,
    ini: (u) => ((u.last || 'M')[0] + (u.first || 'Y')[0]).toUpperCase(),
    updateCount() { const el = document.getElementById('savedCount'); if (el) el.textContent = D.liked().length; },
  });

  function renderHeader() {
    let u = D.user();
    const su = document.querySelector('.nav .signup');
    if (!su || !u) return;
    const wrap = document.createElement('div');
    wrap.className = 'acct';
    su.replaceWith(wrap);
    const build = () => {
      const ini = D.ini(u), name = D.name(u);
      const row = (r) => `<button class="m-acc" data-r="${r}" type="button"><span class="av sm ${r}">${ini}</span><span class="m-t"><b>${name}</b><small>${r[0].toUpperCase() + r.slice(1)}</small></span>${u.role === r ? '<i class="ck">✓</i>' : ''}</button>`;
      const open = wrap.classList.contains('open');
      wrap.innerHTML = `<button class="av" type="button" aria-label="Account menu">${ini}</button>
      <div class="menu"><div class="m-top"><span class="av lg">${ini}</span><div class="m-t"><b>${name}</b><small>${u.role[0].toUpperCase() + u.role.slice(1)} account</small></div></div>
      <i class="m-line"></i>${row('client')}${row('designer')}
      <a class="m-add" href="auth.html#role"><span class="plus">+</span> Add or switch account</a>
      <i class="m-line"></i>
      <a class="m-it" href="chat.html">Chat</a><a class="m-it" href="saved.html">Saved designers (<span id="savedCount">${D.liked().length}</span>)</a><a class="m-it" href="collab.html">Active collaborations</a>
      <button class="so" type="button">Sign out</button></div>`;
      wrap.classList.toggle('open', open);
    };
    build();
    wrap.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target.closest('.av:not(.sm):not(.lg)') && e.target.closest('button.av')) wrap.classList.toggle('open');
      const acc = e.target.closest('.m-acc');
      if (acc) { u.role = acc.dataset.r; D.save(u); build(); }
      if (e.target.closest('.so')) { D.logout(); const here = location.pathname.split('/').pop(); if (!here || here === 'index.html') location.reload(); else location.href = 'index.html'; }
    });
    document.addEventListener('click', () => wrap.classList.remove('open'));
  }
  renderHeader();

  /* footer columns become accordions on mobile (CSS decides) */
  document.querySelectorAll('.foot-grid>div:nth-child(n+2)').forEach((col) => {
    const h = col.querySelector('h4');
    if (!h) return;
    col.classList.add('fcol');
    const wrap = document.createElement('div'), inner = document.createElement('div');
    wrap.className = 'fl'; inner.className = 'fl-in';
    [...col.children].filter((x) => x !== h).forEach((x) => inner.appendChild(x));
    wrap.appendChild(inner); col.appendChild(wrap);
    h.addEventListener('click', () => col.classList.toggle('open'));
  });

  const hd = document.querySelector('.header'), bg = document.querySelector('.burger');
  if (hd) {
    const setH = () => document.documentElement.style.setProperty('--hh', hd.offsetHeight + 'px');
    setH();
    window.addEventListener('resize', setH);
    window.addEventListener('load', setH);
    if (document.fonts) document.fonts.ready.then(setH);
  }
  if (hd && bg) {
    bg.addEventListener('click', (e) => { e.stopPropagation(); bg.setAttribute('aria-expanded', hd.classList.toggle('open')); });
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav-links')) { hd.classList.remove('open'); bg.setAttribute('aria-expanded', 'false'); } });
  }

  D.reveal = (root) => {
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
    (root || document).querySelectorAll('.reveal:not(.in), .card:not(.in)').forEach((el) => io.observe(el));
  };

  /* modal + toast */
  D.modal = (title, text, btns) => {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="mbox" role="dialog" aria-modal="true"><button class="mx" type="button" aria-label="Close">×</button><h3>${title}</h3><p>${text}</p><div class="mbtns">${btns || '<a class="btn-c" href="auth.html#role">Create account</a><a class="btn-o" href="auth.html#login-client">Log in</a>'}</div></div>`;
    document.body.appendChild(m);
    requestAnimationFrame(() => m.classList.add('show'));
    const close = () => { m.classList.remove('show'); setTimeout(() => m.remove(), 300); document.removeEventListener('keydown', esc); };
    const esc = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc);
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('.mx, [data-close]')) close(); });
  };
  D.toast = (msg) => {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2400);
  };
  /* saving / opening profiles needs an account */
  document.addEventListener('click', (e) => {
    const h = e.target.closest('.heart, .save-btn'), p = e.target.closest('a[data-profile]'), g = e.target.closest('a[data-auth]');
    if (g && !D.user()) { e.preventDefault(); e.stopPropagation(); D.modal('Sign in to read all reviews', 'Create an account or log in to see every review from designers and clients.'); return; }
    if ((h || p) && !D.user()) {
      e.preventDefault(); e.stopPropagation();
      h ? D.modal('Sign in to save designers', 'Create an account or log in to build your shortlist.')
        : D.modal('Sign in to view profiles', 'Create an account or log in to open designer profiles and start collaborating.');
    }
  }, true);
})();
