/* Página Sobre + currículo (data/about.js) */
(function () {
  const { esc, t, ui } = GB, A = window.GB_ABOUT;
  GB.render = function () {
    const pt = GB.lang === 'pt';
    document.title = (pt ? 'Sobre' : 'About') + ' · Gabi Canena';
    const cvs = `<a class="btn" href="${esc(GB.S.cv.en)}" target="_blank" rel="noopener">CV EN ↓</a><a class="btn ghost" href="${esc(GB.S.cv.pt)}" target="_blank" rel="noopener">CV PT-BR ↓</a>`;
    let n = 0; const num = () => `(${String(++n).padStart(2, '0')})`;
    let h = `<header class="hero"><div class="wrap">
      <div class="crumb"><span class="label">GBCNN</span><span class="label">/</span><span class="label">${ui('about')}</span></div>
      <h1>Gabi<br><em>Canena</em></h1>
      <p class="lead">${esc(t(A.title))}</p>
      <div class="meta">${A.meta.map(m => `<div><span class="label">${esc(t(m.k))}</span><b>${esc(t(m.v))}</b></div>`).join('')}</div>
    </div></header>`;

    h += `<section><div class="wrap"><div class="sh"><h2>${ui('aboutT')}</h2><span class="count">${num()}</span></div>
      <div class="about"><div class="txt bio">${t(A.bio).map((p, i) => `<p${i ? '' : ' class="hi"'}>${esc(p)}</p>`).join('')}
        <div class="actions">${cvs}</div></div>
        ${GB.ph(pt ? 'Retrato' : 'Portrait', 'assets/img/home/portrait.jpg', '', GB.homeImg('home/portrait.jpg'))}</div></div></section>`;

    h += `<section><div class="wrap"><div class="steps">${A.quotes.map(q => `<div class="step aq">${GB.eye()}<p>${GB.q(t(q.t))}</p><cite class="label">${esc(t(q.c))}</cite></div>`).join('')}</div></div></section>`;

    h += `<section class="rec"><div class="wrap"><div class="sh"><h2>${pt ? 'Principais conquistas' : 'Key achievements'}</h2><span class="count">${num()}</span></div>
      ${A.achievements.map(x => `<div class="row"><span>${esc(t(x.k))}</span><b>${esc(t(x.v))}</b></div>`).join('')}</div></section>`;

    h += `<section><div class="wrap"><div class="sh"><h2>${pt ? 'Competências' : 'Skills'}</h2><span class="count">${num()}</span></div>
      <div class="sk">${A.skills.map(s => `<div><span class="label">${esc(t(s.s))}</span><h3>${esc(t(s.t))}</h3><p>${esc(t(s.d))}</p></div>`).join('')}
        <div><span class="label">${pt ? 'Competências principais' : 'Core competencies'}</span><div class="pills" style="margin-top:14px">${t(A.core).map(c => `<span class="pill o">${esc(c)}</span>`).join('')}</div></div></div></div></section>`;

    h += `<section class="xp"><div class="wrap"><div class="sh"><h2>${pt ? 'Experiência' : 'Experience'}</h2><span class="count">${num()}</span></div>
      ${A.experience.map(x => `<div class="row"><span>${esc(t(x.when))}<br>${esc(t(x.where))}</span>
        <div><b>${esc(t(x.co))}</b>${t(x.sub) ? `<em>${esc(t(x.sub))}</em>` : ''}<small class="label">${esc(t(x.role))}</small></div><p>${esc(t(x.d))}</p></div>`).join('')}</div></section>`;

    h += `<section><div class="wrap"><div class="sh"><h2>${pt ? 'Formação e ferramentas' : 'Education & tools'}</h2><span class="count">${num()}</span></div>
      <div class="spec edu">${A.education.map(g => `<div><h3>${esc(t(g.g))}</h3>${g.items.map(i => `<div class="row"><span>●</span><div>${esc(t(i))}</div></div>`).join('')}</div>`).join('')}</div>
      <div class="tools">${A.tools.map(x => `<div class="row"><span>${esc(t(x.g))}</span><div>${esc(x.v)}</div></div>`).join('')}</div>
      <p class="refs">${esc(t(A.refs))}</p><div class="actions">${cvs}</div></div></section>`;
    document.getElementById('main').innerHTML = h;
  };
})();
