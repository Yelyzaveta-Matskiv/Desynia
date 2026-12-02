/* Shared designer data + card template */
(function () {
  const base = [
    { n: 'Nika Vasylenko', l: 'Warsaw, Poland', c: 'illustration', p: 40, r: 5.0, j: 214, t: 'Illustrator creating editorial art, characters, and posters with bold color. Open to book covers, campaigns, and playful brand worlds.', s: ['Illustration design', 'Editorial', 'Characters'] },
    { n: 'Marco Bellini', l: 'Milan, Italy', c: 'graphic', p: 45, r: 4.9, j: 187, t: 'Graphic designer focused on packaging, posters, and print identities. Loves bold type, clean grids, and strong concepts.', s: ['Packaging', 'Posters', 'Print'] },
    { n: 'Olena Kravets', l: 'Lviv, Ukraine', c: 'web', p: 35, r: 4.8, j: 156, t: 'Web designer building fast, responsive landing pages and online stores that turn visitors into customers.', s: ['Landing pages', 'E-commerce', 'Webflow'] },
    { n: 'Liam Becker', l: 'Berlin, Germany', c: 'motion', p: 55, r: 4.9, j: 132, t: 'Motion designer creating logo animations, explainers, and social videos with a playful rhythm.', s: ['Logo animation', 'Explainers', 'After Effects'] },
    { n: 'Sofia Alvarez', l: 'Barcelona, Spain', c: '3d', p: 60, r: 5.0, j: 98, t: '3D artist making product renders, abstract scenes, and stylized characters for brands and games.', s: ['Product renders', 'Blender', 'Characters'] },
    { n: 'Emma Lindqvist', l: 'Stockholm, Sweden', c: 'ui', p: 52, r: 4.9, j: 241, t: 'Product designer crafting clear interfaces for mobile apps and SaaS dashboards, from research to handoff.', s: ['Mobile apps', 'SaaS', 'Design systems'] },
    { n: 'Yuki Tanaka', l: 'Tokyo, Japan', c: 'illustration', p: 48, r: 4.9, j: 173, t: 'Illustrator with a soft, dreamy style for children’s books, album covers, and editorial spreads.', s: ['Book covers', 'Editorial', 'Watercolor'] },
    { n: 'Pedro Santos', l: 'Lisbon, Portugal', c: 'graphic', p: 38, r: 4.7, j: 121, t: 'Brand and graphic designer creating logos, visual identities, and social media kits for small businesses.', s: ['Branding', 'Logos', 'Social media'] },
    { n: 'Anna Kowalska', l: 'Krakow, Poland', c: 'web', p: 42, r: 4.8, j: 109, t: 'Web designer delivering code-ready Figma files and sites with smooth, thoughtful interactions.', s: ['Web design', 'Figma', 'Interactions'] },
    { n: 'Omar Haddad', l: 'Dubai, UAE', c: 'motion', p: 58, r: 4.8, j: 87, t: 'Motion and video designer for product promos, app showcases, and kinetic typography.', s: ['Promo videos', 'Kinetic type', 'Cinema 4D'] },
    { n: 'Chloe Martin', l: 'Lyon, France', c: '3d', p: 65, r: 4.9, j: 76, t: '3D designer creating immersive scenes, packaging mockups, and eye-catching visuals for campaigns.', s: ['Mockups', 'Cinema 4D', 'Visuals'] },
    { n: 'Ivan Petrenko', l: 'Kyiv, Ukraine', c: 'ui', p: 45, r: 4.8, j: 164, t: 'UI/UX designer specializing in fintech and e-commerce flows, prototypes, and usability testing.', s: ['UX research', 'Fintech', 'Prototyping'] },
    { n: 'Mila Hart', l: 'London, UK', c: 'ui', p: 50, r: 4.9, j: 143, t: 'Product designer for mobile apps: research, wireframes, and polished UI screens ready for developers.', s: ['Mobile apps', 'Wireframes', 'Handoff'] },
    { n: 'Oleksa Brandt', l: 'Kyiv, Ukraine', c: 'graphic', p: 44, r: 4.8, j: 119, t: 'Brand designer building identities, logos, and guidelines that stay consistent everywhere.', s: ['Brand identity', 'Logos', 'Guidelines'] },
    { n: 'Artem Volt', l: 'Vilnius, Lithuania', c: 'motion', p: 56, r: 4.9, j: 94, t: 'Motion designer for launch animations, product teasers, and animated brand systems.', s: ['Launch videos', 'Teasers', 'Brand motion'] },
  ];
  const TOOLS = {
    illustration: ['Adobe Illustrator', 'Procreate', 'Adobe Photoshop', 'Character design', 'Typography', 'Editorial layout'],
    graphic: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe inDesign', 'Branding', 'Typography', 'Print design'],
    web: ['Figma', 'Webflow', 'HTML and CSS', 'Framer', 'Prototyping', 'UX research'],
    motion: ['After Effects', 'Premiere Pro', 'Cinema 4D', 'Motion graphics', 'Storyboarding', 'Lottie'],
    '3d': ['Blender', 'Cinema 4D', 'Substance Painter', '3d Modeling', 'Lighting', 'Rendering'],
    ui: ['Figma', 'Sketch', 'Prototyping', 'UX research', 'Design systems', 'Usability testing'],
  };
  const EDU = {
    illustration: [['Digital Illustration Course', 'Domestika · 2019'], ['MA in Illustration', 'Academy of Fine Arts · 2018']],
    graphic: [['Graphic Design Diploma', 'Art & Design College · 2017'], ['Brand Strategy Course', 'Skillshare · 2020']],
    web: [['Web Design Bootcamp', 'Hexlet · 2018'], ['UX Fundamentals', 'Coursera · 2020']],
    motion: [['Motion Design Course', 'School of Motion · 2019'], ['BA in Animation', 'Film Academy · 2017']],
    '3d': [['3D Art Course', 'CG Spectrum · 2019'], ['BA in Digital Arts', 'University of Arts · 2017']],
    ui: [['UX Design Certificate', 'Google · 2019'], ['BA in Interaction Design', 'Design University · 2016']],
  };
  const NATIVE = { Poland: 'Polish', Italy: 'Italian', Ukraine: 'Ukrainian', Germany: 'German', Spain: 'Spanish', Sweden: 'Swedish', Japan: 'Japanese', Portugal: 'Portuguese', UAE: 'Arabic', France: 'French', UK: 'English', Lithuania: 'Lithuanian' };
  const third = ['German', 'French', 'Italian', 'Spanish', 'Polish'];
  const enLvl = ['B2', 'C1', 'C1', 'B2', 'C2', 'B2'];
  const resp = ['<2h', '<1h', '<3h', '<2h', '<1h', '<4h'];
  const DESC = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper Intermediate', C1: 'Advanced', C2: 'Proficient' };
  const SPEC = { illustration: 'Illustration', graphic: 'Graphic design', web: 'Web design', motion: 'Motion design', '3d': '3D design', ui: 'UI/UX design' };
  const list = base.map((d, i) => {
    const country = d.l.split(', ')[1], nat = NATIVE[country] || 'English';
    const t = third[i % 5] === nat ? 'Spanish' : third[i % 5];
    const langs = [['English', enLvl[i % 6], DESC[enLvl[i % 6]]]];
    if (nat !== 'English') langs.push([nat, 'Native', 'Native speaker']);
    langs.push([t, 'A2', DESC.A2]);
    return Object.assign({ id: i }, d, { tools: TOOLS[d.c], edu: EDU[d.c], langs, spec: SPEC[d.c], st: [resp[i % 6], 94 + ((i * 3) % 6) + '%', 52 + ((i * 7) % 24) + '%'] });
  });
  window.DESIGNERS = list;

  const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>';
  window.Desynia = window.Desynia || {};
  window.Desynia.initials = (n) => n.split(' ').map((w) => w[0]).join('');
  window.Desynia.card = (d, o) => {
    o = o || {};
    const on = (window.Desynia.liked ? window.Desynia.liked() : []).includes(d.id);
    return `<article class="card${o.in ? ' in' : ''}" data-id="${d.id}" style="--d:${o.delay || 0}s">
      <button class="heart${on ? ' on' : ''}" type="button" data-id="${d.id}" aria-label="Save designer">${heart}</button>
      <div class="card-top"><div class="avatar">${window.Desynia.initials(d.n)}</div>
        <div class="who"><h4>${d.n}</h4><div class="loc">${d.l}</div><div class="meta">$${d.p}/hr · ★ ${d.r.toFixed(1)} · ${d.j} jobs</div></div></div>
      <p class="desc">${d.t}</p>
      <div class="tags"><div class="tag-row"><span class="tag">${d.s[0]}</span><span class="tag">${d.s[1]}</span></div><span class="tag">${d.s[2]}</span></div>
      <a class="btn-profile" data-profile href="designer.html?d=${d.id}">See profile</a></article>`;
  };
})();
