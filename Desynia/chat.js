(function () {
  const D = window.Desynia;
  if (!D.require()) return;
  const $ = (s) => document.querySelector(s);
  const u = D.user(), KEY = 'desynia_chat';
  const store = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  const short = (n) => { const p = n.split(' '); return p[0] + ' ' + (p[1] ? p[1][0] + '.' : ''); };
  const ini = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2);
  const contacts = [['Mila Hart'], ['Oleksa Brandt'], ['Nika Vasylenko'], ['Artem Volt'], ['Sofia L.'], ['Ivo K.']].map((c) => ({ full: c[0], id: c[0] }));
  const seed = {
    'Mila Hart': [[0, `Hi ${u.first}! I’ve reviewed your brief for the mobile app.`], [0, 'Do you have brand colors, or should I propose a palette?'], [1, 'We have a logo, but the palette is open.'], [0, 'Great, I’ll send two palette options by tomorrow. ✦']],
    'Oleksa Brandt': [[0, 'Hi! Thanks for reaching out.']],
  };
  const want = new URLSearchParams(location.search).get('d');
  let active = 0;
  if (want !== null && window.DESIGNERS[+want]) {
    const nm = window.DESIGNERS[+want].n;
    let i = contacts.findIndex((c) => c.full === nm);
    if (i < 0) { contacts.unshift({ full: nm, id: nm }); i = 0; }
    active = i;
  }
  const msgs = (c) => (seed[c.id] || []).concat((store()[c.id] || []).map((t) => [1, t]));
  function renderList() {
    $('#contacts').innerHTML = contacts.map((c, i) => {
      const m = msgs(c), last = m.length ? m[m.length - 1][1] : 'Say hello';
      return `<button class="ct${i === active ? ' on' : ''}" data-i="${i}" type="button"><span class="cav">${ini(c.full)}</span><span><b>${short(c.full)}</b><small>${last}</small></span></button>`;
    }).join('');
  }
  function renderChat(animateLast) {
    const c = contacts[active];
    $('#chName').textContent = c.full; $('#chIni').textContent = ini(c.full);
    const m = msgs(c);
    $('#msgs').innerHTML = m.map((x, i) => `<div class="bub${x[0] ? ' me' : ''}${animateLast && i === m.length - 1 ? ' new' : ''}">${String(x[1]).replace(/</g, '&lt;')}</div>`).join('');
    const box = $('#msgs'); box.scrollTop = box.scrollHeight;
  }
  $('#contacts').addEventListener('click', (e) => { const b = e.target.closest('.ct'); if (!b) return; active = +b.dataset.i; renderList(); renderChat(); });
  $('#sendForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#msgIn').value.trim();
    if (!v) return;
    const s = store(), id = contacts[active].id;
    (s[id] = s[id] || []).push(v);
    save(s);
    $('#msgIn').value = '';
    renderList(); renderChat(true);
  });
  renderList(); renderChat(); D.reveal();
})();
