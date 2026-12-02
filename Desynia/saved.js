(function () {
  const D = window.Desynia;
  if (!D.require()) return;
  const root = document.getElementById('savedRoot');
  const star = '<svg class="sv-star" viewBox="0 0 140 140"><defs><linearGradient id="svg1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c98ee6"/><stop offset="1" stop-color="#e8c3f5"/></linearGradient></defs><path fill="url(#svg1)" d="M0 0Q70 36 130 6Q100 70 138 138Q70 104 6 134Q36 70 0 0Z"/></svg>';
  function render() {
    const ids = D.liked().filter((i) => window.DESIGNERS[i]);
    if (!ids.length) {
      root.innerHTML = `<section class="sv-banner reveal in"><h1 class="pt">Saved <em>designers</em></h1><p class="psub">Your shortlist will live here.</p><i class="sv-arch"></i>${star}</section>
      <section class="sv-empty reveal in"><svg class="sv-heart" viewBox="0 0 24 24"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d81e5b"/><stop offset="1" stop-color="#8d1c4f"/></linearGradient></defs><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="none" stroke="url(#hg)" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-12 12 12)"/></svg>
      <h3>No saved designers yet</h3><p>Tap the heart on any designer to build your shortlist.</p><a class="btn-c" href="index.html#catalog">Browse designers</a></section>`;
    } else {
      root.innerHTML = `<h1 class="pt reveal in">Saved <em>designers</em></h1><div class="grid" id="savedGrid">${ids.map((id, k) => D.card(window.DESIGNERS[id], { in: true, delay: (k % 3) * 0.08 })).join('')}</div><a class="browse-wide" href="index.html#catalog">Browse designers</a>`;
    }
    D.reveal(root);
  }
  root.addEventListener('click', (e) => {
    const h = e.target.closest('.heart');
    if (!h) return;
    D.toggleLike(+h.dataset.id);
    const card = h.closest('.card');
    card.classList.add('gone');
    setTimeout(render, 380);
  });
  render();
})();
