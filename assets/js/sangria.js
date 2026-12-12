/* SANGRIA · blog. Os posts ficam em data/sangria.js e abrem no Substack */
(function () {
  const { esc, t, ui } = GB, SG = GB.S.sangria;
  const drops = `<svg class="drops eyeball" data-rx="5" data-ry="2" viewBox="0 0 200 150" aria-hidden="true"><path fill="currentColor" d="M52 8C40 40 14 62 14 92a38 38 0 0 0 76 0C90 62 64 40 52 8z"/><path fill="currentColor" d="M134 8c-12 32-38 54-38 84a38 38 0 0 0 76 0c0-30-26-52-38-84z"/><circle cx="160" cy="124" r="15" fill="var(--bg)" stroke="currentColor" stroke-width="2.5"/><ellipse cx="160" cy="124" rx="9" ry="5.5" fill="none" stroke="currentColor" stroke-width="2.5"/><circle class="pp" cx="160" cy="124" r="2.8" fill="currentColor"/></svg>`;
  GB.render = function () {
    document.title = 'Sangria · Gabi Canena';
    const posts = window.GB_POSTS || [];
    const sub = GB.S.substack ? `<a class="btn" href="${esc(GB.S.substack)}" target="_blank" rel="noopener">${ui('subscribe')}</a>` : '';
    let h = `<header class="hero"><div class="wrap">
      <div class="crumb"><span class="label">GBCNN</span><span class="label">/</span><span class="label">${ui('blog')}</span></div>
      <div class="sg-head"><div><h1 class="sg-title">Sangria</h1><div class="sg-sub">${esc(t(SG.sub))}</div>${sub ? `<div class="actions">${sub}</div>` : ''}</div>
        <div class="sg-side">${drops}${GB.dict()}</div></div>
    </div></header>`;
    if (posts.length) h += `<section><div class="wrap"><div class="sh"><h2>${ui('latest')}</h2><span class="count">(${String(posts.length).padStart(2, '0')})</span></div>${GB.posts(posts, true)}</div></section>`;
    document.getElementById('main').innerHTML = h;
  };
})();
