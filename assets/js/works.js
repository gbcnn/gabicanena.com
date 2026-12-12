/* Página de trabalhos: filtros por tag + busca por palavra-chave */
(function () {
  const { esc, t, ui } = GB;
  const GROUPS = ['type', 'industry', 'role', 'engagement'];
  const GL = { type: ['Project type', 'Tipo de projeto'], industry: ['Industry', 'Setor'], role: ['Role', 'Função'], engagement: ['Engagement', 'Modalidade'] };
  const STOP = new Set('the and for with from that this into our your are is was a an of to in on at my we us i me need want looking new some about like de da do das dos e o a os as para com um uma que em no na nos nas por sou somos uma quero precisamos preciso procuro meu minha nosso nossa ou or'.split(' '));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const words = s => norm(s).split(/[^a-z0-9+]+/).filter(Boolean);

  /* índice de busca de cada case (EN + PT) */
  const index = GB.CASES.map(c => {
    const f = { tags: new Set(), title: new Set(), text: new Set() };
    ['en', 'pt'].forEach(l => {
      const L = c[l];
      c.tags.deliverables.forEach(k => words(GB.TAGS[k][l]).forEach(w => f.tags.add(w)));
      [...c.tags.type, ...c.tags.industry, ...c.tags.role].forEach(k => words(GB.TAGS[k]?.[l]).forEach(w => f.title.add(w)));
      words(L.heading + ' ' + L.overview.client).forEach(w => f.title.add(w));
      const txt = [L.summary, L.overview.context, L.role.scope, L.role.role, L.role.tools, L.role.team,
        ...L.deliverables.flatMap(g => [g.title, ...g.items]), ...L.project.map(p => p.text), ...L.results].join(' ');
      words(txt).forEach(w => f.text.add(w));
    });
    return f;
  });
  const hit = (set, tok) => { for (const w of set) if (w.startsWith(tok) || (w.length >= 4 && tok.startsWith(w))) return true; return false };
  function score(i, toks) {
    let s = 0, n = 0;
    toks.forEach(tok => {
      const f = index[i];
      const v = hit(f.tags, tok) ? 3 : hit(f.title, tok) ? 2 : hit(f.text, tok) ? 1 : 0;
      if (v) { s += v; n++ }
    });
    return { s, n };
  }
  const matchedTags = (c, toks) => c.tags.deliverables.filter(k => toks.some(tok => words(GB.TAGS[k].en + ' ' + GB.TAGS[k].pt).some(w => w.startsWith(tok) || (w.length >= 4 && tok.startsWith(w)))));

  /* estado vem da URL */
  const qs = new URLSearchParams(location.search);
  const state = { tags: new Set(qs.getAll('tag')), q: qs.get('q') || '', open: new Set(), show: qs.getAll('tag').length > 0 };
  // tag de entregável vinda de um case vira busca por palavra
  [...state.tags].filter(k => !GROUPS.includes(k.split('/')[0])).forEach(k => { state.tags.delete(k); state.q = state.q || (GB.TAGS[k]?.[GB.lang] || '') });

  function sync() {
    const p = new URLSearchParams();
    state.tags.forEach(k => p.append('tag', k));
    if (state.q) p.set('q', state.q);
    history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
  }

  function results() {
    const toks = [...new Set(words(state.q).filter(w => !STOP.has(w)).map(w => w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w))];
    let list = GB.CASES.map((c, i) => ({ c, i, ...score(i, toks) }));
    list = list.filter(({ c }) => GROUPS.every(g => {
      const sel = [...state.tags].filter(k => k.startsWith(g + '/'));
      return !sel.length || sel.some(k => c.tags[g].includes(k));
    }));
    if (toks.length) list = list.filter(x => x.n).sort((a, b) => b.s - a.s || b.n - a.n || a.i - b.i);
    return { list, toks };
  }

  function card({ c }, toks) {
    const mt = toks.length ? matchedTags(c, toks) : [];
    return GB.card(c, mt.length ? `<div class="hit">${ui('matched')} <b>${mt.map(k => esc(GB.tag(k))).join(', ')}</b></div>` : '');
  }

  function drawList() {
    const { list, toks } = results();
    document.getElementById('count').textContent = list.length;
    document.getElementById('clear').hidden = !(state.tags.size || state.q);
    const fc = document.getElementById('fcount'); fc.textContent = state.tags.size || ''; fc.hidden = !state.tags.size;
    document.getElementById('list').innerHTML = list.length
      ? `<div class="cards c3">${list.map(x => card(x, toks)).join('')}</div>`
      : `<div class="empty"><b>${ui('nomatch')}</b>${ui('nomatch2')}</div>`;
    document.querySelectorAll('.filters button.pill').forEach(b => { const on = state.tags.has(b.dataset.k); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) });
    sync();
  }

  function filterRow(g) {
    const counts = {};
    GB.CASES.forEach(c => c.tags[g].forEach(k => counts[k] = (counts[k] || 0) + 1));
    const keys = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || GB.tag(a).localeCompare(GB.tag(b)));
    const lim = 8, open = state.open.has(g) || keys.slice(lim).some(k => state.tags.has(k));
    const shown = open ? keys : keys.slice(0, lim);
    const more = keys.length > lim ? `<button class="linkbtn more" data-g="${g}">${open ? ui('showless') : ui('showmore') + ' (' + keys.length + ')'}</button>` : '';
    return `<div class="row"><span>${GL[g][GB.lang === 'pt' ? 1 : 0]}</span><div><div class="pills">${shown.map(k => `<button class="pill o" data-k="${k}">${esc(GB.tag(k))}<i>${counts[k]}</i></button>`).join('')}</div>${more}</div></div>`;
  }

  GB.render = function () {
    document.title = `${ui('works')} · Gabi Canena`;
    const pt = GB.lang === 'pt';
    const g3d = `<img class="g3d l" src="assets/img/brand/gbcnn-3d-light.svg" alt=""><img class="g3d d" src="assets/img/brand/gbcnn-3d-dark.svg" alt="">`;
    const ficon = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>`;
    document.getElementById('main').innerHTML = `
      <header class="hero whero"><div class="wrap">
        <div class="crumb"><span class="label">GBCNN</span><span class="label">/</span><span class="label">${ui('works')}</span></div>
        <div class="wh"><h1>${pt ? 'Meu<br><em>portfólio</em>' : 'My<br><em>portfolio</em>'}</h1>${g3d}</div>
        <p class="lead">${pt ? 'Trabalhos selecionados. Filtre por tipo de projeto, setor, função e modalidade, ou descreva seu projeto para ver os trabalhos mais próximos.' : 'Selected works. Filter by project type, industry, role and engagement, or describe your project to see the closest work.'}</p>
      </div></header>
      <section class="filters"><div class="wrap">
        <div class="sbar"><label class="search"><span class="sr">${ui('search')}</span>${GB.eye()}<input id="q" type="search" autocomplete="off" placeholder="${esc(ui('search'))}" value="${esc(state.q)}"></label>
        <button class="fbtn${state.show ? ' on' : ''}" id="ftog" aria-expanded="${state.show}">${ficon}<span>${ui('filters')}</span><b id="fcount" hidden></b></button></div>
        <div class="fpanel"${state.show ? '' : ' hidden'}>${GROUPS.map(filterRow).join('')}</div>
        <div class="fbar"><span><b id="count"></b> <span class="label">${ui('showing')}</span></span><button id="clear" class="linkbtn">${ui('clear')} ×</button></div>
      </div></section>
      <section class="list"><div class="wrap" id="list"></div></section>`;
    document.getElementById('ftog').onclick = () => { state.show = !state.show; GB.render() };
    const q = document.getElementById('q');
    q.oninput = () => { state.q = q.value; drawList() };
    document.querySelectorAll('.filters button.pill').forEach(b => b.onclick = () => { state.tags.has(b.dataset.k) ? state.tags.delete(b.dataset.k) : state.tags.add(b.dataset.k); drawList() });
    document.querySelectorAll('.filters .more').forEach(b => b.onclick = () => { const g = b.dataset.g; state.open.has(g) ? state.open.delete(g) : state.open.add(g); GB.render() });
    document.getElementById('clear').onclick = () => { state.tags.clear(); state.q = ''; GB.render() };
    drawList();
  };
})();
