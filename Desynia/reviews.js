(function () {
  const D = window.Desynia;
  if (!D.require()) return;
  const star = '<svg><use href="#i-star"/></svg>';
  const data = {
    D: ['From designers', '4.9', '128 reviews', [86, 11, 3, 0, 0], [
      ['Nika V.', 'Illustrator', 'Clear briefs, fast replies, and payment released the moment I delivered. Exactly how every project should go.'],
      ['Artem V.', 'Motion designer', 'Desynia makes it easy to meet clients who value the work. My profile gets steady requests every week.'],
      ['Oleksa B.', 'Brand designer', 'Payments arrive on time and clients actually read the brief.'],
      ['Yuki T.', 'Illustrator', 'My portfolio finally gets seen by the right people.'],
      ['Liam B.', 'Motion designer', 'Great tools to show my cases and set my own rates.'],
      ['Sofia A.', '3D artist', 'Secure payment means I can start work without worrying.'],
      ['Emma L.', 'Product designer', 'Verified clients, clear scope, and no endless back and forth.'],
      ['Pedro S.', 'Graphic designer', 'I doubled my repeat clients in three months.'],
    ]],
    C: ['From clients', '4.8', '212 reviews', [79, 16, 4, 1, 0], [
      ['Daria L.', 'Founder, Bloomly', 'We found a brand designer in two days. The portfolios made the choice obvious.'],
      ['Marek P.', 'Product lead, Stackly', 'Holding the payment until approval gave us peace of mind. The result was spot on.'],
      ['Anya S.', 'Art director, Nordic Co', 'The shortlist feature saved us hours of searching.'],
      ['Tom R.', 'CEO, Fieldnote', 'Every portfolio was verified, so hiring felt safe.'],
      ['Lena K.', 'Marketing lead, Plume', 'Fast replies and a polished result within a week.'],
      ['Pavlo D.', 'Founder, Orbit', 'Fair price, polished result, and every file organized for handoff.'],
      ['Ivan M.', 'Studio lead, Kite', 'Shortlisting designers took minutes instead of days.'],
      ['Olga R.', 'Head of brand, Fable', 'The portfolio filters pointed us to exactly the right style.'],
    ]],
  };
  const tilt = [-1.2, 0.9, -0.6, 1.3, -0.9, 0.7, -1.1, 0.8];
  Object.keys(data).forEach((k) => {
    const [label, score, count, bars, list] = data[k];
    document.getElementById('col' + k).innerHTML = `<p class="rlab">${label}</p>
      <div class="rtop"><span class="score">${score}</span><div><span class="rs">${star.repeat(5)}</span><small>${count}</small></div></div>
      <div class="bars">${bars.map((v, i) => `<div><span>${5 - i}★</span><i style="--w:${v}%"></i><span>${v}%</span></div>`).join('')}</div>
      ${list.map((r, i) => `<blockquote class="rcard reveal" style="--r:${tilt[i]}deg;--d:${(i % 2) * 0.1}s"><span class="qm">“</span><span class="rs">${star.repeat(5)}</span><p>${r[2]}</p><cite><b>${r[0]}</b> · ${r[1]}</cite></blockquote>`).join('')}`;
  });
  D.reveal();
})();
