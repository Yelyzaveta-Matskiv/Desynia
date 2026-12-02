(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.Desynia;
  const ic = (id) => `<svg><use href="#i-${id}"/></svg>`;
  const views = { role: 'v-role', client: 'v-client', 'login-client': 'v-login-client', designer: 'v-designer', 'login-designer': 'v-login-designer' };
  const STEPS = ['Basics', 'Specialization', 'Resume and portfolio', 'Skills', 'About you', 'Hourly rate', 'Languages', 'Education and courses'];
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native'];
  const skills = ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe inDesign', 'After Effects', 'Premiere Pro', 'ProCreate', 'Blender', 'Web flow', 'Framer', 'Sketch', 'Canva', 'HTML and CSS', 'Branding', 'Typography', 'UX research', 'Prototyping', 'Illustration', 'Motion graphics', '3d Modeling'];
  const opts = [['Upload a file', 'PDF or DOC'], ['Import from LinkedIn', 'Paste your profile link'], ['Fill in manually', 'Add a portfolio link']];
  const st = { step: 1, spec: new Set(), skills: new Set(), langs: [], edu: [], opt: 2 };

  /* ---------- panes 2-8 ---------- */
  const pane = (n, body, sub) => `<div class="pane" data-s="${n}"><p class="slabel">Step ${n} of 8 - ${STEPS[n - 1]}</p><h3 class="ft">${STEPS[n - 1]}</h3>${sub ? `<div class="ssub">${sub}</div>` : ''}<div class="pbody">${body}</div><div class="prow"><button class="btn-o" data-back type="button">${ic('back')}Back</button><button class="btn-c" data-next type="button">${n === 8 ? 'Create me profile' : 'Continue'} ${ic('arrow')}</button></div></div>`;
  const chip = (t, sel) => `<button class="pchip${sel ? ' on' : ''}" type="button">${t}</button>`;
  const lvl = (id) => `<span class="sel"><select id="${id}">${levels.map((l) => `<option>${l}</option>`).join('')}</select></span>`;
  const html = [
    pane(2, `<div class="chips-w" id="specChips">${['Graphic', 'Web', 'Motion', '3D', 'UI/UX', 'Illustration'].map((c) => chip(c)).join('')}</div>`, '<span>Choose every direction you work in.</span>'),
    pane(3, `<div class="opts">${opts.map((o, i) => `<button class="opt${i === 2 ? ' on' : ''}" type="button" data-o="${i}"><b>${o[0]}</b><small>${o[1]}</small></button>`).join('')}</div><label class="fld"><span>Portfolio link</span><input id="d-link" placeholder="https://"></label><p class="hint">You can add cases to your profile later.</p>`, '<span>Show clients what you have made.</span>'),
    pane(4, `<div class="chips-w" id="skillChips">${skills.map((c) => chip(c)).join('')}</div><div class="addrow"><input id="skillIn" placeholder="Add another skill"><button class="btn-o" id="skillAdd" type="button">Add</button></div>`, '<span>Pick at least 1 and as many as you need</span><b id="skCount">0 selected</b>'),
    pane(5, `<label class="fld"><span>About me</span><textarea id="d-about" maxlength="500" placeholder="Tell clients about your experience, style, and the projects you love"></textarea></label><p class="hint" id="aboutHint">0/500 · this text appears on your profile card</p>`),
    pane(6, `<label class="fld"><span>Hourly rate (USD)</span></label><div class="rate"><b>$</b><input id="d-rate" inputmode="numeric" placeholder="45"><b>/hr</b></div><p class="hint">Clients see this rate on your card, so choose one that matches your experience.</p>`),
    pane(7, `<div class="lang-req"><b>English</b><em>Required</em><span class="sel"><select id="enLvl"><option value="">Select level</option>${levels.map((l) => `<option>${l}</option>`).join('')}</select></span></div><div class="addrow"><input id="langIn" placeholder="Add a language">${lvl('langLvl')}<button class="btn-o" id="langAdd" type="button">Add</button></div><div class="litems" id="langList"></div>`),
    pane(8, `<div class="edurow"><input id="eduA" placeholder="Course or degree"><input id="eduB" placeholder="School or platform"><input id="eduC" class="yr" placeholder="Year"><button class="btn-o" id="eduAdd" type="button">Add</button></div><div class="litems" id="eduList"></div><label class="agree"><input type="checkbox"><i></i><span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span></label>`),
  ].join('');
  $('#panes').insertAdjacentHTML('beforeend', html);

  /* ---------- stepper / progress ---------- */
  function renderStep(dir) {
    const n = st.step;
    $('#stepper').innerHTML = STEPS.map((t, i) => {
      const k = i + 1, cls = k < n ? 'done' : k === n ? 'cur' : '';
      return `<li class="${cls}"><span class="sn">${k < n ? ic('check') : k}</span>${t}</li>`;
    }).join('');
    $('#bar').style.width = (n / 8) * 100 + '%';
    $$('.pane').forEach((p) => {
      const on = +p.dataset.s === n;
      p.classList.toggle('active', on);
      p.classList.remove('from-r', 'from-l');
      if (on && dir) p.classList.add(dir > 0 ? 'from-r' : 'from-l');
    });
  }
  const go = (d) => { st.step = Math.min(8, Math.max(1, st.step + d)); renderStep(d); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  /* ---------- user data ---------- */
  const val = (id, d) => (($('#' + id) || {}).value || '').trim() || d || '';
  function finish(role, extra) {
    const prev = D.user() || {};
    const p = role === 'client' ? 'c' : 'd';
    const u = Object.assign({}, prev, {
      role,
      first: val(p + '-first', prev.first || 'Yelyzaveta'),
      last: val(p + '-last', prev.last || 'Matskiv'),
      email: val(p + '-email', prev.email || 'yelyzavetamatskiv@gmail.com'),
      country: val(p + '-country', prev.country || 'Ukraine'),
      city: val(p + '-city', prev.city || 'Lviv'),
    }, extra || {});
    D.save(u);
    location.href = 'index.html';
  }
  function login(role, mailId) {
    const prev = D.user() || {};
    const u = Object.assign({ first: 'Yelyzaveta', last: 'Matskiv' }, prev, { role });
    if (mailId && val(mailId)) u.email = val(mailId);
    D.save(u);
    location.href = 'index.html';
  }

  /* ---------- terms check ---------- */
  function terms(scope) {
    const cb = $('.agree input', scope);
    if (!cb || cb.checked) return true;
    const l = cb.closest('.agree');
    l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake');
    D.modal('Accept the terms', 'Please accept the Terms of Service and Privacy Policy to create your account.', '<button class="btn-c" type="button" data-close>Got it</button>');
    return false;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('[data-next]')) {
      const n = st.step;
      if ((n === 1 || n === 8) && !terms($('.pane[data-s="' + n + '"]'))) return;
      if (n === 8) return finishDesigner();
      go(1); return;
    }
    if (t.closest('[data-back]')) { go(-1); return; }
    const oa = t.closest('[data-oauth]');
    if (oa) {
      const pane = oa.closest('.pane');
      if (pane) { if (terms(pane)) go(1); return; }
      if (oa.closest('#v-client')) { if (terms($('#v-client'))) finish('client'); return; }
      login(oa.dataset.oauth); return;
    }
    const lg = t.closest('[data-login]');
    if (lg) { login(lg.dataset.login, lg.dataset.mail); return; }
    if (t.closest('#clientCreate')) { if (terms($('#v-client'))) finish('client'); return; }
    const eye = t.closest('.eye');
    if (eye) { const i = eye.previousElementSibling; const show = i.type === 'password'; i.type = show ? 'text' : 'password'; eye.classList.toggle('on', show); return; }
    const pc = t.closest('.pchip');
    if (pc) {
      const wrap = pc.parentElement, set = wrap.id === 'specChips' ? st.spec : st.skills, k = pc.textContent;
      set.has(k) ? set.delete(k) : set.add(k);
      pc.classList.toggle('on', set.has(k));
      if (set === st.skills) $('#skCount').textContent = set.size + ' selected';
      return;
    }
    const op = t.closest('.opt');
    if (op) { st.opt = +op.dataset.o; $$('.opt').forEach((x) => x.classList.toggle('on', x === op)); return; }
    if (t.closest('#skillAdd')) { addSkill(); return; }
    if (t.closest('#langAdd')) { addItem('langs', [val('langIn'), $('#langLvl').value], 'langIn'); return; }
    if (t.closest('#eduAdd')) { addItem('edu', [val('eduA'), val('eduB'), val('eduC')], 'eduA'); return; }
    const rm = t.closest('[data-rm]');
    if (rm) { const [k, i] = rm.dataset.rm.split(':'); st[k].splice(+i, 1); renderLists(); }
  });
  $('#skillIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') addSkill(); });
  $('#d-about').addEventListener('input', (e) => { $('#aboutHint').textContent = `${e.target.value.length}/500 · this text appears on your profile card`; });
  $('#d-rate').addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });

  function addSkill() {
    const v = val('skillIn');
    if (!v || skills.concat([...st.skills]).some((s) => s.toLowerCase() === v.toLowerCase())) { $('#skillIn').value = ''; return; }
    st.skills.add(v);
    $('#skillChips').insertAdjacentHTML('beforeend', chip(v, true));
    $('#skillIn').value = '';
    $('#skCount').textContent = st.skills.size + ' selected';
  }
  function addItem(k, row, focusId) {
    if (!row[0]) return;
    st[k].push(row);
    (k === 'langs' ? ['langIn'] : ['eduA', 'eduB', 'eduC']).forEach((id) => { $('#' + id).value = ''; });
    renderLists();
    $('#' + focusId).focus();
  }
  function renderLists() {
    $('#langList').innerHTML = st.langs.map((l, i) => `<span class="li"><b>${l[0]}</b> ${l[1]}<button type="button" data-rm="langs:${i}" aria-label="Remove">×</button></span>`).join('');
    $('#eduList').innerHTML = st.edu.map((l, i) => `<span class="li"><b>${l[0]}</b> ${[l[1], l[2]].filter(Boolean).join(' · ')}<button type="button" data-rm="edu:${i}" aria-label="Remove">×</button></span>`).join('');
  }
  function finishDesigner() {
    finish('designer', {
      spec: [...st.spec], skills: [...st.skills], about: val('d-about'), rate: +val('d-rate') || 45,
      portfolio: val('d-link'), langs: [['English', val('enLvl') || 'C1']].concat(st.langs), edu: st.edu,
    });
  }

  /* ---------- routing ---------- */
  function route() {
    const key = (location.hash || '#role').slice(1);
    const id = views[key] || views.role;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === id));
    if (id === 'v-designer') { st.step = 1; renderStep(); }
    window.scrollTo({ top: 0 });
  }
  window.addEventListener('hashchange', route);
  route();
})();
