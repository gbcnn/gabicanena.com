/* Home */
(function () {
  const { esc, t, ui } = GB, S = GB.S;

  const eyeSvg = `<svg class="hh-eye eyeball" data-rx="95" data-ry="34" viewBox="-420 -330 840 730" aria-hidden="true">
    <circle class="d" r="390"/>
    <ellipse class="c" cx="0" cy="-120" rx="315" ry="185"/><ellipse class="c" cx="0" cy="120" rx="315" ry="185"/>
    <circle class="c" r="252"/><line class="h" x1="0" y1="-392" x2="0" y2="392"/>
    <path class="e" fill-rule="evenodd" d="M-255 0a255 147 0 1 0 510 0a255 147 0 1 0-510 0zM-178 0a178 103 0 1 0 356 0a178 103 0 1 0-356 0z"/>
    <circle class="p pp" r="62"/>
    <line class="h" x1="-358" y1="-147" x2="358" y2="-147"/><line class="h" x1="-358" y1="147" x2="358" y2="147"/>
    <circle class="hd" cx="-358" cy="-147" r="4"/><circle class="hd" cx="358" cy="-147" r="4"/><circle class="hd" cx="-358" cy="147" r="4"/><circle class="hd" cx="358" cy="147" r="4"/>
    <rect class="hd" x="-5" y="-152" width="10" height="10"/><rect class="hd" x="-5" y="142" width="10" height="10"/>
  </svg>`;

  const drops0 = `<svg class="drops eyeball" data-rx="5" data-ry="2" viewBox="0 0 200 150" aria-hidden="true"><path fill="currentColor" d="M52 8C40 40 14 62 14 92a38 38 0 0 0 76 0C90 62 64 40 52 8z"/><path fill="currentColor" d="M134 8c-12 32-38 54-38 84a38 38 0 0 0 76 0c0-30-26-52-38-84z"/><circle cx="160" cy="124" r="15" fill="var(--bg)" stroke="currentColor" stroke-width="2.5"/><ellipse cx="160" cy="124" rx="9" ry="5.5" fill="none" stroke="currentColor" stroke-width="2.5"/><circle class="pp" cx="160" cy="124" r="2.8" fill="currentColor"/></svg>`;

  let ti = 0, timer;
  GB.render = function () {
    document.title = 'Gabi Canena · ' + (GB.lang === 'pt' ? 'Designer e diretora de arte' : 'Designer and art director');
    const H = S.hero;
    let h = `<header class="hero home"><div class="wrap">
      <div class="hh">${eyeSvg}<p class="hh-desc">${t(H.desc)}</p><h1 class="hh-name"><span>Gabi</span><span>Canena</span></h1></div>
      <div class="meta">${H.meta.map(m => `<div><span class="label">${esc(t(m.k))}</span><b>${esc(t(m.v))}</b></div>`).join('')}</div>
    </div></header>`;

    /* resultado + números */
    const I = S.impact;
    h += `<section><div class="wrap"><div class="split">
      ${GB.ph(t(I.image.label), 'assets/img/' + I.image.file, '', GB.homeImg(I.image.file))}
      <div><span class="label">● ${ui('driven')}</span><h2 style="margin-top:18px">${esc(t(I.title))} <span>${esc(t(I.accent))}</span></h2></div>
    </div></div></section>`;
    const cn = S.counters.map(x => ({ ...x, n: x.n === 'auto-clients' ? String(GB.clientsCount()) : x.n }));
    h += `<div class="nums c4"><div class="wrap">${cn.map((x, i) => `<div class="n"><div class="dots">${cn.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="big">${GB.bigNum(x.n)}</div><p>${esc(t(x.label))}</p><p style="margin-top:6px;font-weight:400;opacity:.75;font-size:14px">${esc(t(x.sub))}</p></div>`).join('')}</div></div>`;

    /* sobre */
    const A = S.about;
    h += `<section id="about"><div class="wrap"><div class="sh"><h2>${ui('aboutT')}</h2><span class="count">(01)</span></div>
      <div class="about"><div class="txt"><p>${esc(t(A.lead))}</p><p>${esc(t(A.body))}</p>
        <div class="actions"><a class="btn" href="about.html">${ui('moreabout')}</a><a class="btn ghost" href="works.html">${ui('viewall')}</a></div></div>
        ${GB.ph(t(A.image.label), 'assets/img/' + A.image.file, '', GB.homeImg(A.image.file))}</div></div></section>`;

    /* destaques */
    const feat = S.featured.map(GB.byId).filter(Boolean);
    const SR = S.showreel;
    const reel = SR && SR.drive ? `<figure class="reel"><div class="vbox vh"><iframe src="https://drive.google.com/file/d/${esc(SR.drive)}/preview" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe></div>${SR.caption ? `<figcaption class="label">${esc(t(SR.caption))}</figcaption>` : ''}</figure>` : '';
    h += `<section><div class="wrap"><div class="sh"><h2>${ui('featured')}</h2><span class="count">(02)</span></div>
      <div class="cards c3">${feat.map(c => GB.card(c)).join('')}</div>${reel}
      <div class="actions" style="margin-top:40px"><a class="btn ghost" href="works.html">${ui('viewall')}</a></div></div></section>`;

    /* serviços (bloco invertido) */
    const SV = S.services;
    h += `<section class="inv"><div class="grid" aria-hidden="true"><div></div></div><div class="wrap">
      <span class="label">● ${ui('services')} (0${SV.items.length})</span>
      <div class="svc-h"><h2 style="margin-top:18px;font-size:clamp(40px,6.4vw,88px)">${esc(t(SV.title))}</h2><p>${esc(t(SV.desc))}</p></div>
      <div class="svc">${SV.items.map((s, i) => `<div class="svc-r">
        <div class="no">0${i + 1}/</div>
        <div><h3>${esc(t(s.title))}</h3><p class="sub">${esc(t(s.sub))}</p></div>
        <div><div class="pills">${s.tags.filter(k => GB.TAGS[k]).map(k => GB.pill(k)).join('')}</div></div>
        <div>${GB.ph(t(s.title), 'assets/img/' + s.image, '', GB.homeImg(s.image))}</div>
      </div>`).join('')}</div></div></section>`;

    /* depoimentos */
    const tst = S.testimonials.map(GB.byId).filter(c => c && c[GB.lang].quote);
    h += `<section><div class="wrap center"><span class="label">● ${ui('testimonials')} (${String(tst.length).padStart(2, '0')})</span>
      <h2 style="margin-top:18px"><span>${ui('words1')}</span><br>${ui('words2')}</h2>
      <div class="tw"><div class="tbox"><div class="tq" id="tq" aria-live="polite"></div>
        <div class="tnav"><button id="tp">${ui('prev')}</button><button id="tn">${ui('nextb')}</button></div></div></div></div></section>`;

    /* clientes */
    const clients = S.clients;
    const row = clients.map(c => `<span>${esc(c)}</span>`).join('');
    h += `<section><div class="wrap"><div class="sh"><h2>${ui('clients')}</h2><span class="count">(${clients.length})</span></div>
      <div class="marq" aria-label="${esc(clients.join(', '))}"><div aria-hidden="true">${row}${row}</div></div></div></section>`;

    /* abordagem */
    h += `<section><div class="wrap"><div class="sh"><h2>${ui('approachT')}</h2><span class="count">(03)</span></div>
      <div class="steps c4">${S.approach.map((s, i) => `<div class="step"><div class="no">0${i + 1}</div><h3>${esc(t(s.t))}</h3><p>${esc(t(s.d))}</p></div>`).join('')}</div></div></section>`;

    /* reconhecimentos */
    const rec = S.recognitions.map(r => ({ c: GB.byId(r.id), h: r.h })).filter(r => r.c && r.c[GB.lang].highlights[r.h]);
    h += `<section class="rec"><div class="wrap"><div class="sh"><h2>${ui('recognitionT')}</h2><span class="count">(04)</span></div>
      ${rec.map(({ c, h: k }) => { const L = c[GB.lang], x = L.highlights[k];
        return `<a class="row" href="${GB.caseUrl(c.id)}"><span>${esc(L.overview.year)}</span><b>${esc(x.text || x.n + ' ' + x.label)}</b><em>${esc(L.client)}</em></a>` }).join('')}</div></section>`;

    /* sangria */
    const posts = (window.GB_POSTS || []).slice(0, 3);
    h += `<section class="sg sg-teaser"><div class="wrap">
      <div class="sg-head"><div><div class="sg-title">Sangria</div><div class="sg-sub">${esc(t(S.sangria.sub))}</div>
        <div class="actions"><a class="btn" href="sangria.html">${ui('readmore')} →</a></div></div>
        <div class="sg-side">${drops0}${GB.dict()}</div></div>
      ${posts.length ? GB.posts(posts, false) : ''}
    </div></section>`;

    /* faq */
    h += `<section><div class="wrap"><div class="faqgrid"><div><h2>${ui('faqT')}</h2></div>
      <div class="faq">${S.faq.map(f => `<div class="item"><button class="q" aria-expanded="false">${esc(t(f.q))}</button><div class="a">${esc(t(f.a))}</div></div>`).join('')}</div></div></div></section>`;

    document.getElementById('main').innerHTML = h;

    /* interações */
    document.querySelectorAll('.faq .q').forEach(b => b.onclick = () => { const it = b.parentElement, o = it.classList.toggle('open'); b.setAttribute('aria-expanded', o) });
    const tq = document.getElementById('tq');
    const show = i => {
      ti = (i + tst.length) % tst.length; const c = tst[ti], L = c[GB.lang];
      tq.innerHTML = `<blockquote>${GB.q(L.quote.text)}</blockquote>${GB.eye()}<cite class="label">${esc(L.quote.cite)}</cite>
        <a class="label" href="${GB.caseUrl(c.id)}">${esc(GB.title(c).full)} →</a>
        <div class="tdots">${tst.map((_, j) => `<button aria-label="${j + 1}" class="${j === ti ? 'on' : ''}" data-j="${j}"></button>`).join('')}</div>`;
      tq.querySelectorAll('.tdots button').forEach(b => b.onclick = () => { show(+b.dataset.j); auto() });
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(ti + 1), 8000) };
    document.getElementById('tp').onclick = () => { show(ti - 1); auto() };
    document.getElementById('tn').onclick = () => { show(ti + 1); auto() };
    tq.closest('.tbox').onmouseenter = () => clearInterval(timer);
    tq.closest('.tbox').onmouseleave = auto;
    if (tst.length) { show(ti); auto() }

  };
})();
