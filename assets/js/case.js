/* Página de case, gerada a partir de data/cases.js */

  GB.partners = function (html) {
    const P = window.GB_PARTNERS || []; if (!html || !P.length) return html;
    const map = {}; const keys = [];
    P.forEach(p => [p.name].concat(p.aliases || []).forEach(k => { map[k] = p; keys.push(k); }));
    keys.sort((a, b) => b.length - a.length);
    const re = new RegExp('\\b(' + keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'g');
    return html.replace(re, k => { const p = map[k]; return `<a class="plink" href="${GB.esc(p.url)}" target="_blank" rel="noopener">${GB.esc(p.name)}</a>`; });
  };
(function () {
  const { esc, t, ui } = GB;
  const id = new URLSearchParams(location.search).get('p');
  const idx = Math.max(0, GB.CASES.findIndex(c => c.id === id));
  const C = GB.CASES[idx];

  /* lê o plano de imagens do doc ("Opening with X. The project with Y and Z. ...") */
  function plan(text) {
    const out = {};
    const keys = { opening: /^(opening|abertura) com|^opening with/i, project: /^(the project|o projeto) (with|com)/i,
      deliverables: /^(deliverables|entregáveis) (with|com)/i, results: /^(results|resultados) (with|com)/i };
    (text || '').split(/\.\s+|\.$/).map(s => s.trim()).filter(Boolean).forEach(s => {
      for (const k in keys) if (keys[k].test(s)) {
        const body = s.replace(/^.*?\b(with|com)\s+/i, '');
        out[k] = body.split(/,\s*|\s+and\s+|\s+e\s+/).map(x => x.trim()).filter(Boolean);
        out[k + 'Full'] = body;
      }
    });
    return out;
  }
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

  GB.render = function () {
    const L = C[GB.lang], T = C.tags, img = (GB.IMGS[C.id] || {}), P = plan(L.images);
    const dir = C.id + '/';
    const TT = GB.title(C);
    document.title = `${TT.full} · Gabi Canena`;
    let n = 0; const num = () => `(${String(++n).padStart(2, '0')})`;
    const row = (label, html) => html ? `<div class="row"><span>${label}</span><div>${html}</div></div>` : '';
    const pills = (arr, filled) => arr.length ? `<div class="pills">${arr.map(k => GB.pill(k, filled)).join('')}</div>` : '';

    /* hero */
    const crumbTag = T.type[0] ? `<span class="label">/</span><a class="label" href="${GB.tagUrl(T.type[0])}">${esc(GB.tag(T.type[0]))}</a>` : '';
    const h1 = TT.b ? `${esc(TT.a)}<br><em>${esc(TT.b)}</em>` : `<em>${esc(TT.a)}</em>`;
    const meta = [[ui('client'), L.overview.client], [ui('year'), L.overview.year], [ui('role'), L.role.role], [ui('engagement'), L.role.engagement]]
      .filter(x => x[1]);
    const metaHtml = meta.length ? `<div class="meta m${meta.length}">${meta.map(([k, v]) => `<div><span class="label">${k}</span><b>${esc(v)}</b></div>`).join('')}</div>` : '';
    let h = `<header class="hero"><div class="wrap">
      <div class="crumb"><a class="label" href="works.html">${ui('works')}</a>${crumbTag}</div>
      <h1${TT.full.length > 30 ? ' class="long"' : ''}>${h1}</h1>
      <p class="lead">${esc(L.summary)}</p>${metaHtml}
      <div class="triad">${GB.ph(cap(P.openingFull) || ui('opening'), dir + 'opening.jpg', 'wide', img.opening)}</div>
    </div></header>`;

    /* números ou frases curtas */
    if (L.highlights.length) {
      h += `<div class="nums c${L.highlights.length}"><div class="wrap">${L.highlights.map(x => x.n
        ? `<div class="n"><div class="big">${GB.bigNum(x.n)}</div><p>${esc(x.label)}</p></div>`
        : `<div class="n"><div class="big txt">${esc(x.text)}</div></div>`).join('')}</div></div>`;
    }
    if (L.quote) h += `<div class="wrap"><div class="quote">${GB.eye()}<div><blockquote>${GB.q(L.quote.text)}</blockquote>${L.quote.cite ? `<cite class="label">${esc(L.quote.cite)}</cite>` : ''}</div></div></div>`;

    /* visão geral */
    const proj = row(ui('context'), esc(L.overview.context)) + row(ui('type'), pills(T.type, true)) + row(ui('industry'), pills(T.industry, false));
    const role = row(ui('scope'), esc(L.role.scope)) + row(ui('team'), GB.partners(esc(L.role.team))) + row(ui('tools'), esc(L.role.tools));
    h += `<section><div class="wrap"><div class="sh"><h2>${ui('overview')}</h2><span class="count">${num()}</span></div>
      <div class="spec"><div><h3>${ui('project')}</h3>${proj}</div><div><h3>${ui('myrole')}</h3>${role}</div></div>
      <div class="pair sq hl">${[0, 1].map(i => GB.ph(cap((P.project || [])[i] || (GB.lang === 'pt' ? 'Destaque ' : 'Highlight ') + (i + 1)), `${dir}project-${i + 1}.jpg`, '', (img.project || [])[i])).join('')}</div></div></section>`;

    /* o projeto */
    if (L.project.length) {
      h += `<section><div class="wrap"><div class="sh"><h2>${ui('theproject')}</h2><span class="count">${num()}</span></div>
        <div class="steps${L.project.length === 2 ? ' c2' : ''}">${L.project.map((s, i) => `<div class="step"><div class="no">${String(i + 1).padStart(2, '0')}</div><h3>${esc(s.label)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>
</div></section>`;
    }

    /* entregáveis */
    const dl = L.deliverables.map(g => (g.title ? `<h3 class="dlh">${esc(g.title)}</h3>` : '') + (g.items.length ? `<ul class="dl">${g.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : '')).join('');
    h += `<section><div class="wrap"><div class="sh"><h2>${ui('deliverables')}</h2><span class="count">${num()}</span></div>
      ${dl}${T.deliverables.length ? `<div class="pills" style="margin-top:32px">${T.deliverables.map(k => GB.pill(k)).join('')}</div>` : ''}
</div></section>`;

    /* bloco extra (ex. w meet Summit) */
    if (L.extra) {
      const tx = L.extra.text;
      h += `<section class="extra"><div class="wrap"><div class="sh"><h2>${esc(L.extra.title)}</h2><span class="count">${num()}</span></div>
        ${tx[0] ? `<p class="big">${esc(tx[0])}</p>` : ''}
        ${L.extra.items.length ? `<ul class="dl">${L.extra.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        ${tx.slice(1).map(p => `<p style="margin-top:28px">${esc(p)}</p>`).join('')}</div></section>`;
    }

    /* vídeos (data/videos.js + links de vídeo do próprio case) */
    h += `<section class="vsec" hidden><div class="wrap"><div class="sh"><h2>${GB.lang === 'pt' ? 'Vídeos' : 'Videos'}</h2><span class="count">${num()}</span></div><div class="vids" data-slug="${C.id}"></div></div></section>`;

    /* resultados e feedback */
    const shown = new Set(GB.caseVideos(C.id).map(v => v.key));
    const links = L.links.filter(l => { const v = GB.parseVideo(l.url, C.id); return !(v && shown.has(v.key)) });
    const linkBtns = links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))} ↗</a>`).join('');
    if (L.results.length || L.quotes.length || links.length) {
      const list = L.results.length ? `<ul>${L.results.map(r => `<li>${esc(r).replace(/^([+]?[\d.,]+[%+]?)/, '<b>$1</b>')}</li>`).join('')}</ul>` : '';
      const actions = linkBtns ? `<div class="actions">${linkBtns}</div>` : '';
      const quotes = L.quotes.map(g => `<div class="group">${g.paras.map(p => `<p>${p.label ? `<span class="label ql">${esc(p.label)}</span>` : ''}${GB.q(p.text.replace(/ \/ /g, '\n'))}</p>`).join('')}${g.cite ? `<cite class="label">${esc(g.cite)}</cite>` : ''}</div>`).join('');
      const one = !L.quotes.length || !(list || actions);
      const left = list + actions, right = quotes;
      const label = L.results.length || L.quotes.length ? ui('results') : ui('links');
      h += `<section><div class="wrap"><div class="sh"><h2>${label}</h2><span class="count">${num()}</span></div>
        <div class="res${one ? ' one' : ''}">${one ? (left ? `<div>${left}</div>` : `<div class="quotes">${right}</div>`) : `<div>${left}</div><div class="quotes">${right}</div>`}</div>
</div></section>`;
    }

    /* galeria livre em mosaico (data em assets/img/<id>/gallery.js) */
    h += `<section class="gsec" hidden><div class="wrap"><div class="sh"><h2>${GB.lang === 'pt' ? 'Galeria' : 'Gallery'}</h2><span class="count">${num()}</span></div><div class="gal" data-slug="${C.id}"></div></div></section>`;

    /* anterior / próximo */
    const nx = GB.CASES[(idx + 1) % GB.CASES.length];
    h += `<div class="wrap"><div class="next">
      <a href="works.html"><span class="label">${ui('back')}</span><b>${ui('allworks')}</b></a>
      <a href="${GB.caseUrl(nx.id)}"><span class="label">${ui('next')}</span><b>${esc(GB.title(nx).full)}</b></a>
    </div></div>`;
    document.getElementById('main').innerHTML = h;
    GB.loadGallery(C.id);
    GB.drawVideos(C.id);
  };

  /* ---------- galeria ---------- */
  const G = window.GB_GALLERY = window.GB_GALLERY || {};
  const ratios = {};
  GB.loadGallery = function (slug) {
    if (G[slug]) return GB.drawGallery(slug);
    const sc = document.createElement('script');
    sc.src = `assets/img/${slug}/gallery.js?v=${Date.now()}`;
    sc.onload = () => GB.drawGallery(slug);
    sc.onerror = () => probe(slug, 1, []);
    document.head.appendChild(sc);
  };
  /* sem gallery.js: procura gallery-01, gallery-02... em sequência */
  function probe(slug, n, found) {
    const base = `assets/img/${slug}/gallery-${String(n).padStart(2, '0')}`, ex = ['webp', 'jpg', 'png'];
    const tryExt = k => { if (k >= ex.length) { G[slug] = found; return GB.drawGallery(slug) }
      const im = new Image(); im.onload = () => { found.push(`gallery-${String(n).padStart(2, '0')}.${ex[k]}`); probe(slug, n + 1, found) }; im.onerror = () => tryExt(k + 1); im.src = `${base}.${ex[k]}` };
    tryExt(0);
  }
  const cols = () => innerWidth >= 1000 ? 3 : innerWidth >= 600 ? 2 : 1;
  /* imagem de destaque da galeria (assets/img/<id>/gallery-hero), larga, antes do mosaico */
  const heroSrc = {};
  function probeHero(slug, cb) {
    const ex = ['webp', 'jpg', 'png'];
    const t = k => { if (k >= ex.length) { heroSrc[slug] = null; return cb() }
      const u = `assets/img/${slug}/gallery-hero.${ex[k]}`, im = new Image();
      im.onload = () => { heroSrc[slug] = u; cb() }; im.onerror = () => t(k + 1); im.src = u };
    t(0);
  }
  GB.drawGallery = function (slug) {
    const box = document.querySelector(`.gal[data-slug="${slug}"]`); if (!box) return;
    if (heroSrc[slug] === undefined) return probeHero(slug, () => GB.drawGallery(slug));
    const list = (G[slug] || []).slice(), editing = document.documentElement.classList.contains('editing');
    const hero = heroSrc[slug] || editing ? `<div class="ghero">${GB.ph(GB.lang === 'pt' ? 'Imagem de destaque da galeria (opcional)' : 'Gallery hero image (optional)', `${slug}/gallery-hero.jpg`, 'wide', editing ? '' : heroSrc[slug])}</div>` : '';
    box.closest('.gsec').hidden = !list.length && !editing && !heroSrc[slug];
    Promise.all(list.map(name => new Promise(res => {
      const src = GB.galSrc?.[slug + '/' + name] || `assets/img/${slug}/${name}`;
      if (ratios[src]) return res({ name, src, r: ratios[src] });
      const im = new Image(); im.onload = () => { ratios[src] = im.naturalHeight / im.naturalWidth; res({ name, src, r: ratios[src] }) }; im.onerror = () => res(null); im.src = src;
    }))).then(items => {
      items = items.filter(Boolean);
      const fixed = (window.GB_GALLERY_COLS || {})[slug], n = Math.max(1, Math.min(fixed || cols(), items.length || 1)), col = Array.from({ length: n }, () => ({ h: 0, html: '' }));
      items.forEach((it, i) => {
        const c = col.reduce((a, b) => b.h < a.h - 0.01 ? b : a);
        c.h += it.r;
        c.html += `<figure class="gi" data-name="${GB.esc(it.name)}" data-i="${list.indexOf(it.name)}"><span class="tag">${GB.esc(slug + '/' + it.name)}</span><i></i><i></i><i></i><i></i>
          <img src="${GB.esc(it.src)}" alt="" loading="lazy" style="aspect-ratio:${(1 / it.r).toFixed(4)}">
          ${editing ? `<div class="gctl"><button data-a="left" title="←">←</button><button data-a="right" title="→">→</button><button data-a="del" title="Remover">×</button></div>` : ''}</figure>`;
      });
      const add = editing ? `<div class="gadd" role="button" tabindex="0"><b>+</b><span>${GB.lang === 'pt' ? 'Arraste as imagens do mosaico aqui' : 'Drop the mosaic images here'}</span><small>${GB.lang === 'pt' ? 'ou clique para escolher várias de uma vez' : 'or click to pick several at once'}</small></div>` : '';
      box.innerHTML = hero + (items.length ? `<div class="gcols">${col.map(c => `<div class="gcol">${c.html}</div>`).join('')}</div>` : '') + add;
      box.dataset.n = n;
    });
  };
  let lastN = cols();
  addEventListener('resize', () => { const n = cols(); if (n !== lastN) { lastN = n; GB.drawGallery(C.id) } });
  /* ---------- vídeos ---------- */
  /* aceita YouTube (normal ou shorts), Instagram (post ou reel), Vimeo, Google Drive ou arquivo .mp4/.webm salvo na pasta do case */
  GB.parseVideo = function (raw, slug) {
    const v = typeof raw === 'string' ? { url: raw } : Object.assign({}, raw);
    const u = (v.url || '').trim(); let m;
    if ((m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/))) {
      return Object.assign(v, { kind: 'yt', id: m[1], vert: /\/shorts\//.test(u) || !!v.vertical, key: 'yt:' + m[1] });
    }
    if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/))) {
      return Object.assign(v, { kind: 'ig', id: m[2], path: m[1] === 'p' ? 'p' : 'reel', vert: true, key: 'ig:' + m[2] });
    }
    if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return Object.assign(v, { kind: 'vm', id: m[1], vert: !!v.vertical, key: 'vm:' + m[1] });
    if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/))) return Object.assign(v, { kind: 'gd', id: m[1], vert: !!v.vertical, key: 'gd:' + m[1] });
    if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)) {
      const src = /^(https?:|assets\/|\.?\/)/.test(u) ? u : `assets/img/${slug}/${u}`;
      return Object.assign(v, { kind: 'file', src, vert: !!v.vertical, key: 'file:' + src });
    }
    return null;
  };
  GB.caseVideos = function (slug) {
    const own = ((window.GB_VIDEOS || {})[slug] || []).map((x, i) => { const v = GB.parseVideo(x, slug); return v && Object.assign(v, { i }) }).filter(Boolean);
    const c = GB.byId(slug), seen = new Set(own.map(v => v.key)), auto = [];
    if (!own.length) ((c && c[GB.lang].links) || []).forEach(l => { const v = GB.parseVideo({ url: l.url, title: l.label }, slug); if (v && v.kind !== 'file' && !seen.has(v.key)) { seen.add(v.key); auto.push(Object.assign(v, { auto: true })) } });
    return own.concat(auto);
  };
  const playIcon = '<span class="vplay" aria-hidden="true"></span>';
  function videoHtml(v, editing) {
    const local = location.protocol === 'file:';
    let inner = '';
    if (v.kind === 'yt') {
      const url = `https://www.youtube.com/watch?v=${v.id}`;
      inner = `<button class="vface" type="button" data-yt="${v.id}" data-url="${url}" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)" aria-label="Play">${playIcon}</button>`;
    } else if (v.kind === 'vm') {
      inner = `<iframe src="https://player.vimeo.com/video/${v.id}?dnt=1" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else if (v.kind === 'gd') {
      inner = `<iframe src="https://drive.google.com/file/d/${v.id}/preview" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    } else if (v.kind === 'ig') {
      inner = `<iframe src="https://www.instagram.com/${v.path}/${v.id}/embed/" loading="lazy" scrolling="no" allowtransparency="true"></iframe>`;
    } else {
      inner = `<video src="${GB.esc(GB.vidSrc?.[v.src] || v.src)}" controls playsinline preload="metadata"></video>`;
    }
    const cls = v.kind === 'ig' ? 'vig' : v.vert ? 'vv' : 'vh';
    const ctl = editing ? (v.auto ? `<div class="vctl"><span>${GB.lang === 'pt' ? 'link do texto do case' : 'link from the case text'}</span></div>`
      : `<div class="vctl">${v.kind !== 'ig' ? `<button data-a="rot" title="${GB.lang === 'pt' ? 'em pé / deitado' : 'vertical / horizontal'}">${v.vert ? '▭' : '▯'}</button>` : ''}<button data-a="left" title="←">←</button><button data-a="right" title="→">→</button><button data-a="del" title="Remover">×</button></div>`) : '';
    const title = v.title && typeof v.title === 'object' ? (v.title[GB.lang] || v.title.pt || v.title.en) : v.title;
    return `<figure class="vi" data-i="${v.auto ? '' : v.i}"><div class="vbox ${cls}">${inner}</div>${title ? `<figcaption class="label">${GB.esc(title)}</figcaption>` : ''}${v.credit ? `<p class="vnote">${GB.partners(GB.esc(typeof v.credit === 'object' ? (v.credit[GB.lang] || v.credit.pt) : v.credit))}</p>` : ''}${ctl}</figure>`;
  }
  GB.drawVideos = function (slug) {
    const box = document.querySelector(`.vids[data-slug="${slug}"]`); if (!box) return;
    const editing = document.documentElement.classList.contains('editing'), list = GB.caseVideos(slug);
    box.closest('.vsec').hidden = !list.length && !editing;
    const wide = list.filter(v => v.kind !== 'ig' && !v.vert), tall = list.filter(v => v.kind === 'ig' || v.vert);
    const add = editing ? `<div class="vadd"><b>+</b><div><span>${GB.lang === 'pt' ? 'Cole o link de um vídeo do YouTube, Instagram, Vimeo ou Google Drive' : 'Paste a YouTube, Instagram, Vimeo or Google Drive link'}</span>
      <form class="vform"><input type="url" placeholder="https://..." required><label class="vvert"><input type="checkbox"> ${GB.lang === 'pt' ? 'vídeo em pé (9:16)' : 'vertical video (9:16)'}</label><button class="btn" type="submit">${GB.lang === 'pt' ? 'Adicionar' : 'Add'}</button></form>
      <small>${GB.lang === 'pt' ? 'ou clique aqui para escolher um arquivo .mp4 (ideal até 20 MB)' : 'or click here to pick an .mp4 file (ideally under 20 MB)'}</small></div></div>` : '';
    const credit = list.some(v => !v.own) ? `<p class="vcredit">${GB.lang === 'pt' ? 'Vídeos de registro produzidos por outras equipes.' : 'Event footage produced by other teams.'}</p>` : '';
    box.innerHTML = wide.map(v => videoHtml(v, editing)).join('') + (tall.length ? `<div class="vrow">${tall.map(v => videoHtml(v, editing)).join('')}</div>` : '') + credit + add;
  };
  /* YouTube: carrega o player só no clique. Aberto direto do computador (file://) o YouTube recusa o player, então abre no site dele */
  document.addEventListener('click', e => {
    const f = e.target.closest('.vface'); if (!f || document.documentElement.classList.contains('editing') && e.target.closest('.vctl')) return;
    if (location.protocol === 'file:') { window.open(f.dataset.url, '_blank', 'noopener'); return }
    f.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  });
})();
