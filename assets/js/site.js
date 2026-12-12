/* GBCNN · base compartilhada: idioma, tema, menu, contato, rodapé e helpers */
(function () {
  const d = document.documentElement;
  const S = window.GB_SITE, CASES = window.GB_CASES || [], TAGS = window.GB_TAGS || {}, IMGS = window.GB_IMAGES || {};
  const TITLES = window.GB_TITLES || {}, OVR = window.GB_OVERRIDES || {};
  const save = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };

  /* aplica data/overrides.js por cima dos cases */
  CASES.forEach(c => { const o = OVR[c.id]; if (!o) return;
    ['en', 'pt'].forEach(l => Object.entries(o[l] || {}).forEach(([path, v]) => {
      const ks = path.split('.'); let t = c[l];
      for (let i = 0; i < ks.length - 1; i++) { t = t?.[ks[i]]; if (!t) return }
      t[ks[ks.length - 1]] = v;
    }));
  });

  const UI = {
    home: ["Home", "Home"], works: ["Portfolio", "Portfólio"], about: ["About", "Sobre"], sangria: ["Sangria", "Sangria"], cv: ["CV", "CV"],
    talk: ["Talk to me", "Fale comigo"], light: ["Light", "Claro"], dark: ["Dark", "Escuro"], menu: ["Menu", "Menu"],
    client: ["Client", "Cliente"], year: ["Year", "Ano"], role: ["Role", "Papel"], engagement: ["Engagement", "Modalidade"],
    context: ["Context", "Contexto"], type: ["Project type", "Tipo de projeto"], industry: ["Industry", "Setor"],
    scope: ["Scope", "Atuação"], team: ["Team", "Time"], tools: ["Tools", "Ferramentas"],
    overview: ["Overview", "Visão geral"], project: ["Project", "Projeto"], myrole: ["My role", "Minha função"],
    theproject: ["The project", "O projeto"], deliverables: ["Deliverables", "Entregáveis"], results: ["Results & feedback", "Resultados e feedback"],
    links: ["Links", "Links"], back: ["← Back", "← Voltar"], allworks: ["Full portfolio", "Portfólio completo"], next: ["Next →", "Próximo →"],
    contact: ["Contact", "Contato"], opening: ["Opening image", "Imagem de abertura"], see: ["See case →", "Ver case →"],
    search: ["Describe your project or search a skill (e.g. booth, rebrand, mascot)", "Descreva seu projeto ou busque uma habilidade (ex. estande, rebranding, mascote)"],
    showing: ["projects", "projetos"], clear: ["Clear filters", "Limpar filtros"], nomatch: ["No project matches", "Nenhum projeto encontrado"],
    nomatch2: ["Try another word or clear the filters.", "Tente outra palavra ou limpe os filtros."],
    matched: ["Matches", "Encontrado em"], showmore: ["Show all", "Ver todas"], showless: ["Show less", "Ver menos"],
    filters: ["Filters", "Filtros"], subscribe: ["Subscribe on Substack ↗", "Assine no Substack ↗"], read: ["Read on Substack", "Ler no Substack"],
    soon: ["Coming soon", "Em breve"], readmore: ["Read the blog", "Ler o blog"], latest: ["Latest posts", "Posts recentes"], blog: ["Blog", "Blog"],
    featured: ["Selected works", "Trabalhos em destaque"], services: ["Services", "Serviços"], testimonials: ["Testimonials", "Depoimentos"],
    words1: ["Words that", "Palavras que"], words2: ["carry weight", "têm peso"], prev: ["Prev", "Anterior"], nextb: ["Next", "Próximo"],
    clients: ["Clients", "Clientes"], approachT: ["How I work", "Como eu trabalho"], recognitionT: ["What the work got", "O que o trabalho rendeu"],
    faqT: ["Good to know", "Bom saber"], driven: ["Driven result", "Resultado"],
    viewall: ["View all works →", "Ver todos os trabalhos →"], aboutT: ["About me", "Sobre mim"], moreabout: ["More about me →", "Mais sobre mim →"],
    links2: ["Find me", "Me encontre"]
  };

  const EMO = /(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|‍(?:\p{Extended_Pictographic})|\p{Emoji_Modifier}|\p{Extended_Pictographic})*/gu;
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  const GB = window.GB = {
    S, CASES, TAGS, IMGS, UI,
    get lang() { return d.lang === 'pt-BR' ? 'pt' : 'en' },
    ui(k) { const v = UI[k]; return v ? v[GB.lang === 'pt' ? 1 : 0] : k },
    t(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[GB.lang] ?? o.en ?? '' },
    esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) },
    /* texto de citação: emoji nunca fica em itálico */
    q(s) { return GB.esc(s).replace(EMO, m => `<span class="emo">${m}</span>`) },
    tag(k) { const x = TAGS[k]; return x ? x[GB.lang] : k },
    byId(id) { return CASES.find(c => c.id === id) },
    caseUrl(id) { return 'case.html?p=' + encodeURIComponent(id) },
    tagUrl(k) { return 'works.html?tag=' + encodeURIComponent(k) },
    pill(k, filled) { return `<a class="pill${filled ? '' : ' o'}" href="${GB.tagUrl(k)}">${GB.esc(GB.tag(k))}</a>` },
    /* título de exibição (data/titles.js) */
    title(c) {
      const L = c[GB.lang], T = TITLES[c.id] || {}, raw = T[GB.lang] || (L.client ? L.client + '|' + L.title : L.title);
      const [a, b = ''] = raw.split('|'), full = (a + ' ' + b).trim();
      const sub = norm(full).includes(norm(L.title)) ? '' : L.title;
      return { a: a.replace(/:$/, ''), b, full, sub, kicker: T.kicker || L.client || '' };
    },
    /* olho do logo, a pupila segue o mouse */
    eye(cls = '') { return `<svg class="eye eyeball ${cls}" viewBox="-37 -22 74 44" data-rx="15" data-ry="4.6" aria-hidden="true"><path transform="translate(-151.28 -20.35)" d="M151.28 0.0136719C170.863 0.0137355 186.739 9.11969 186.739 20.3525C186.739 31.5854 170.863 40.6913 151.28 40.6914C131.697 40.6914 115.821 31.5854 115.821 20.3525C115.821 9.11965 131.697 0.0136719 151.28 0.0136719ZM151.366 5.90723C136.186 5.85168 123.855 12.2831 123.826 20.2725C123.797 28.2618 136.079 34.7833 151.26 34.8389C166.44 34.8944 178.77 28.463 178.8 20.4736C178.829 12.4843 166.546 5.96287 151.366 5.90723Z"/><circle class="pp" r="8.66"/></svg>` },
    logo: `<svg class="logo-svg eyeball" data-rx="13" data-ry="4.5" viewBox="0 0 388 41" role="img" aria-label="Gabi Canena"><path d="M28.9124 39.4312L28.7399 35.6375C27.8202 37.2469 26.3449 38.5115 24.314 39.4312C22.283 40.3125 19.9455 40.7532 17.3014 40.7532C14.6574 40.7532 12.2624 40.1976 10.1165 39.0863C8.00886 37.9367 6.18866 36.4231 4.65587 34.5454C3.16139 32.6294 2.01179 30.4452 1.20708 27.9927C0.402359 25.5019 0 22.9345 0 20.2904C0 17.493 0.402359 14.8681 1.20708 12.4156C2.01179 9.92485 3.19971 7.75978 4.77083 5.92043C6.34194 4.08107 8.29626 2.64407 10.6338 1.60944C12.9713 0.536479 15.692 0 18.7959 0C21.0568 0 23.1644 0.325719 25.1187 0.977158C27.1113 1.6286 28.8357 2.52911 30.2919 3.67871C31.7864 4.82831 32.9743 6.20783 33.8556 7.81726C34.7753 9.38838 35.3118 11.1319 35.4651 13.0479H27.4179C27.3029 12.1666 26.9964 11.3427 26.4982 10.5763C26.0001 9.77157 25.3678 9.08182 24.6014 8.50702C23.835 7.93222 22.9345 7.47238 21.8998 7.1275C20.9035 6.78262 19.8689 6.61018 18.7959 6.61018C15.577 6.61018 12.9904 7.81726 11.0361 10.2314C9.12014 12.6072 8.16214 16.0752 8.16214 20.6353C8.16214 22.2064 8.35374 23.7967 8.73694 25.4061C9.15846 26.9772 9.79073 28.4142 10.6338 29.7171C11.5151 30.9816 12.6264 32.0163 13.9676 32.821C15.3088 33.6257 16.8991 34.0281 18.7384 34.0281C20.0413 34.0281 21.2484 33.7981 22.3597 33.3383C23.5093 32.8785 24.5056 32.2462 25.3486 31.4415C26.1917 30.6368 26.8431 29.7171 27.3029 28.6824C27.8011 27.6095 28.0502 26.4791 28.0502 25.2911H19.6006V18.9109H35.5225V39.4312H28.9124Z"/><path d="M54.1577 9.82905H54.1002L49.2144 25.0037H58.9285L54.1577 9.82905ZM63.6419 39.4312L61.2277 31.5564H47.1451L44.4436 39.4312H35.9941L49.6168 1.26456H58.871L72.3213 39.4312H63.6419Z"/><path d="M90.7481 32.936C92.5875 32.936 94.0245 32.4186 95.0591 31.384C96.0937 30.3494 96.6111 29.0465 96.6111 27.4754C96.6111 25.7893 96.0937 24.5631 95.0591 23.7967C94.0628 23.0303 92.6641 22.6471 90.8631 22.6471H80.6317V32.936H90.7481ZM80.6317 7.87474V16.1518H90.6906C93.9095 16.1518 95.5189 14.7723 95.5189 12.0133C95.5189 10.5571 95.0974 9.50333 94.2544 8.8519C93.4497 8.20046 92.1085 7.87474 90.2308 7.87474H80.6317ZM72.9294 39.4312V1.26456H91.7253C95.4806 1.26456 98.3354 2.2034 100.29 4.08107C102.244 5.92042 103.221 8.44954 103.221 11.6684C103.221 13.3162 102.781 14.7915 101.899 16.0944C101.018 17.3589 99.9066 18.2594 98.5654 18.7959C99.3701 19.1025 100.117 19.5048 100.807 20.003C101.535 20.4628 102.148 21.0759 102.646 21.8423C103.183 22.5704 103.604 23.4518 103.911 24.4864C104.218 25.4827 104.371 26.6707 104.371 28.0502C104.371 31.5373 103.202 34.3155 100.865 36.3847C98.527 38.4157 94.9441 39.4312 90.1158 39.4312H72.9294Z"/><path d="M104.786 39.4312V1.26456H112.775V39.4312H104.786Z"/><path d="M223.823 26.3258C223.402 28.51 222.731 30.4835 221.811 32.2462C220.892 34.0089 219.723 35.5225 218.305 36.7871C216.926 38.0517 215.316 39.0288 213.477 39.7186C211.637 40.4083 209.606 40.7532 207.384 40.7532C204.893 40.7532 202.556 40.3317 200.371 39.4887C198.225 38.6456 196.367 37.3811 194.796 35.695C193.225 34.0089 191.979 31.9396 191.06 29.4872C190.178 26.9964 189.738 24.1032 189.738 20.8077C189.738 17.5888 190.14 14.6957 190.945 12.1282C191.788 9.52249 192.976 7.33826 194.508 5.57554C196.041 3.77451 197.9 2.39499 200.084 1.437C202.306 0.478999 204.778 0 207.499 0C209.875 0 212.021 0.364039 213.937 1.09212C215.891 1.78188 217.558 2.75903 218.937 4.02359C220.355 5.24983 221.466 6.70598 222.271 8.39206C223.114 10.0781 223.632 11.8792 223.823 13.7952H215.833C215.297 11.6109 214.262 9.92485 212.729 8.73694C211.197 7.5107 209.472 6.89758 207.556 6.89758C204.222 6.89758 201.77 8.10466 200.199 10.5188C198.628 12.8946 197.842 16.171 197.842 20.3479C197.842 24.6014 198.609 27.916 200.141 30.2919C201.713 32.6294 204.05 33.7981 207.154 33.7981C209.53 33.7981 211.427 33.1659 212.844 31.9013C214.301 30.5984 215.297 28.7399 215.833 26.3258H223.823Z"/><path d="M238.731 9.82905H238.674L233.788 25.0037H243.502L238.731 9.82905ZM248.215 39.4312L245.801 31.5564H231.718L229.017 39.4312H220.567L234.19 1.26456H243.444L256.895 39.4312H248.215Z"/><path d="M281.242 39.4312L264.918 13.7952V39.4312H257.503V1.26456H265.952L281.127 25.8085V1.26456H288.599V39.4312H281.242Z"/><path d="M290.313 39.4312V1.26456H318.364V7.93222H298.073V16.0944H316.754V22.8195H298.073V32.6486H319.283V39.4312H290.313Z"/><path d="M343.495 39.4312L327.171 13.7952V39.4312H319.756V1.26456H328.206L343.38 25.8085V1.26456H350.853V39.4312H343.495Z"/><path d="M369.581 9.82905H369.523L364.637 25.0037H374.352L369.581 9.82905ZM379.065 39.4312L376.651 31.5564H362.568L359.867 39.4312H351.417L365.04 1.26456H374.294L387.744 39.4312H379.065Z"/><path d="M151.28 0.0136719C170.863 0.0137355 186.739 9.11969 186.739 20.3525C186.739 31.5854 170.863 40.6913 151.28 40.6914C131.697 40.6914 115.821 31.5854 115.821 20.3525C115.821 9.11965 131.697 0.0136719 151.28 0.0136719ZM151.366 5.90723C136.186 5.85168 123.855 12.2831 123.826 20.2725C123.797 28.2618 136.079 34.7833 151.26 34.8389C166.44 34.8944 178.77 28.463 178.8 20.4736C178.829 12.4843 166.546 5.96287 151.366 5.90723Z"/><circle class="pp" cx="151.29" cy="20.35" r="8.66"/></svg>`,
    /* placeholder com alças. Procura a imagem pelo nome sugerido (jpg, webp, png) em assets/img/.
       alt = outros nomes para tentar depois (ex. a opening quando não há thumb). src = caminho fixo (data/images.js) */
    ph(label, file, cls = '', src = '', alt = []) {
      const tag = `<span class="tag">${GB.esc(file.replace(/^assets\/img\//, '').replace(/\.(jpe?g|png|webp)$/i, ''))}</span><i></i><i></i><i></i><i></i>`;
      const path = f => f.startsWith('assets/') ? f : 'assets/img/' + f;
      const cands = src ? [src] : [file, ...alt].flatMap(f => { const b = path(f).replace(/\.(jpe?g|png|webp)$/i, ''); return [b + '.webp', b + '.jpg', b + '.png'] });
      const base = path(file).replace(/\.(jpe?g|png|webp)$/i, '');
      return `<div class="ph ${cls}" data-f="${GB.esc(base)}">${tag}<img src="${GB.esc(cands[0])}" data-c="${GB.esc(cands.join('|'))}" data-i="0" alt="${GB.esc(label)}" loading="lazy" onload="this.parentNode.classList.add('has')" onerror="GB.imgNext(this)"><span>${GB.esc(label)}</span></div>`;
    },
    imgNext(el) { const c = el.dataset.c.split('|'), i = +el.dataset.i + 1; if (i < c.length) { el.dataset.i = i; el.src = c[i] } else { el.parentNode && el.parentNode.classList.add('miss'); el.remove() } },
    homeImg(file) { return (IMGS.home || {})[file] || '' },
    render: () => {},
    countUp(root = document) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; const el = e.target, end = +el.dataset.count; let t0 = null;
        const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1100, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step) };
        requestAnimationFrame(step); io.unobserve(el)
      }), { threshold: .6 });
      root.querySelectorAll('[data-count]').forEach(el => io.observe(el));
    },
    bigNum(n) {
      const m = String(n).match(/^(\D*)(\d+)(\D*)$/);
      if (m && m[2].length < 5) return `${GB.esc(m[1])}<span data-count="${m[2]}">0</span>${GB.esc(m[3])}`;
      return GB.esc(n);
    },
    clientsCount() { return new Set(CASES.map(c => c.en.overview.client || c.en.client).filter(Boolean)).size },
    card(c, extra = '') {
      const L = c[GB.lang], img = IMGS[c.id] || {}, T = GB.title(c);
      return `<a class="card" href="${GB.caseUrl(c.id)}">
        ${GB.ph(T.full, c.id + '/thumb.jpg', '', img.thumb || img.opening, [c.id + '/opening.jpg'])}
        <div class="cm"><span class="label">${GB.esc(T.kicker)}${L.overview.year ? ' · ' + GB.esc(L.overview.year) : ''}</span><span class="label">${GB.esc(L.role.role)}</span></div>
        <h3>${GB.esc(T.full)}</h3>${T.sub ? `<span class="label csub">${GB.esc(T.sub)}</span>` : ''}<p>${GB.esc(L.summary)}</p>${extra}</a>`;
    },
    /* SANGRIA: verbete de dicionário e blocos de posts */
    dict() {
      const SG = S.sangria;
      return `<div class="dict"><p class="dw"><b>san·gri·a</b> <span>/sɐ̃ˈɡɾi.ɐ/</span> <i>${GB.esc(GB.t(SG.cls))}</i></p>
        <ol>${SG.defs.map(x => `<li>${GB.esc(GB.t(x))}</li>`).join('')}</ol><p class="dn">${GB.esc(GB.t(SG.about))}</p></div>`;
    },
    posts(list, banners) {
      return `<div class="posts">${list.map((p, i) => {
        const dt = p.date ? new Date(p.date + 'T12:00:00').toLocaleDateString(GB.lang === 'pt' ? 'pt-BR' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : GB.ui('soon');
        const tagN = p.url ? 'a' : 'div', href = p.url ? ` href="${GB.esc(p.url)}" target="_blank" rel="noopener"` : '';
        const file = 'assets/img/sangria/' + (p.banner ? p.banner.split('/').pop() : `post-${String(i + 1).padStart(2, '0')}.jpg`);
        return `<${tagN} class="pb"${href}><div class="no">${String(i + 1).padStart(2, '0')}</div>
          ${banners ? GB.ph(GB.t(p.title), file, '', p.banner) : ''}
          <span class="label">${GB.esc(GB.t(p.tag))} · ${dt}</span><h3>${GB.esc(GB.t(p.title))}</h3>${p.url ? '<span class="arrow">↗</span>' : ''}</${tagN}>`;
      }).join('')}</div>`;
    }
  };

  /* ícones das redes */
  const IC = {
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    behance: '<path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h5.5a2.5 2.5 0 0 1 0 5H3zM3 7v10M14 14h7a3.5 3.5 0 1 0-1 2.5M15 8h5"/>',
    artstation: '<path d="M2 17l3 4h11l-3-4zM9 3h5l8 14-3 4zM6.5 15l4.5-8 4.5 8z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    link: '<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'
  };
  GB.icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || IC.link}</svg>`;

  /* ---------- nav e rodapé ---------- */
  const SUN = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
  const page = document.body.dataset.page;
  function chrome() {
    if (page === 'proposal') return GB.proposalChrome && GB.proposalChrome();
    const links = [['index.html', 'home', page === 'home'], ['works.html', 'works', page === 'works' || page === 'case'],
      ['about.html', 'about', page === 'about'], ['sangria.html', 'sangria', page === 'sangria']];
    const L = links.map(([h, k, on]) => `<a href="${h}"${on ? ' class="on" aria-current="page"' : ''}>${GB.ui(k)}</a>`).join('');
    const nav = document.querySelector('nav');
    const segs = `<div class="seg theme"><button data-v="light" aria-label="${GB.ui('light')}" title="${GB.ui('light')}">${SUN}</button><button data-v="dark" aria-label="${GB.ui('dark')}" title="${GB.ui('dark')}">${MOON}</button></div><div class="seg lang"><button data-v="en">EN</button><button data-v="pt-BR">PT</button></div>`;
    nav.innerHTML = `<div class="wrap">
      <a class="logo" href="index.html">${GB.logo}</a>
      <div class="links">${L}</div>
      <div class="navr">
        ${segs}
        <a class="btn" href="#contact">${GB.ui('talk')}</a>
        <button class="menu" aria-label="${GB.ui('menu')}" aria-expanded="false"><i></i></button>
      </div></div><div class="drawer">${L}<div class="dsegs">${segs}</div></div>`;
    nav.querySelectorAll('.seg.lang button').forEach(b => { b.classList.toggle('on', b.dataset.v === d.lang); b.onclick = () => setLang(b.dataset.v) });
    nav.querySelectorAll('.seg.theme button').forEach(b => { b.classList.toggle('on', b.dataset.v === d.dataset.theme); b.onclick = () => setTheme(b.dataset.v) });
    const m = nav.querySelector('.menu');
    m.onclick = () => { const o = nav.classList.toggle('open'); m.setAttribute('aria-expanded', o) };
    nav.querySelectorAll('.drawer a').forEach(a => a.onclick = () => nav.classList.remove('open'));

    const end = document.getElementById('end');
    const wa = S.whatsapp ? `<a class="btn ghost" href="${GB.esc(S.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>` : '';
    const soc = S.social.filter(s => s.url).map(s => `<a href="${GB.esc(s.url)}" target="_blank" rel="noopener">${GB.icon(s.icon)}<span>${s.name}</span><em>↗</em></a>`).join('');
    end.innerHTML = `<div class="cta" id="contact"><div class="wrap"><div class="ctag">
        <div><span class="label">${GB.ui('contact')}</span>
        <h2>${GB.t(page === 'case' ? S.cta.titleCase : S.cta.title)}</h2>
        <p>${GB.t(S.cta.text)}</p>
        <div class="actions"><a class="btn" href="mailto:${S.email}">${S.email}</a>${wa}</div></div>
        <div class="soc"><span class="label">${GB.ui('links2')}</span>${soc}</div>
      </div></div></div>
      <footer><div class="wrap"><span>© ${new Date().getFullYear()} Gabi Canena · GBCNN</span><span>${S.social.filter(s => s.url).map(s => `<a href="${GB.esc(s.url)}" target="_blank" rel="noopener">${s.name}</a>`).join(' · ')}</span></div></footer>`;
  }

  /* pupilas seguem o mouse */
  let px = innerWidth / 2, py = innerHeight / 3, raf = 0;
  function look() {
    raf = 0;
    document.querySelectorAll('svg.eyeball').forEach(s => {
      const p = s.querySelector('.pp'); if (!p) return;
      const r = s.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2), a = Math.atan2(dy, dx), k = Math.min(1, Math.hypot(dx, dy) / 400);
      p.style.transform = `translate(${(Math.cos(a) * +s.dataset.rx * k).toFixed(2)}px,${(Math.sin(a) * +s.dataset.ry * k).toFixed(2)}px)`;
    });
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const go = e => { px = e.clientX; py = e.clientY; raf ||= requestAnimationFrame(look) };
    addEventListener('pointermove', go, { passive: true });
    addEventListener('scroll', () => { raf ||= requestAnimationFrame(look) }, { passive: true });
  }

  function setLang(l) { d.lang = l; save('gb-lang', l); draw() }
  function setTheme(t) { d.dataset.theme = t; save('gb-theme', t); document.querySelectorAll('.seg.theme button').forEach(b => b.classList.toggle('on', b.dataset.v === t)) }
  function draw() { chrome(); GB.render(); GB.countUp(); look() }
  GB.draw = draw;
  addEventListener('beforeprint', () => document.querySelectorAll('[data-count]').forEach(el => el.textContent = el.dataset.count));
  document.addEventListener('DOMContentLoaded', () => { draw(); if (location.hash) { const el = document.querySelector(location.hash); el && el.scrollIntoView() } });
})();
