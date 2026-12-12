/* Proposta comercial vertical. Dados em propostas/<id>.js, link proposta.html?p=<id> */
(function () {
  const { esc } = GB, S = GB.S, d = document.documentElement;
  const id = (new URLSearchParams(location.search).get('p') || 'exemplo').replace(/[^a-z0-9-_]/gi, '');
  let P = null, state = { pkg: -1, pay: 'full', add: new Set(), start: null, step: 0 };

  /* capítulos: [palavra forte, complemento em itálico, rótulo curto] */
  const T = {
    pt: { kicker: 'Proposta comercial', client: 'Cliente', project: 'Projeto', date: 'Data', valid: 'Válida até', path: 'O caminho desta proposta', read: 'Leitura de 5 minutos',
      c: [['O desafio'], ['A visão'], ['Objetivos'], ['Metodologia', 'Double Diamond', 'Metodologia'], ['Escopo', '& entregáveis', 'Escopo'], ['Cronograma', '& prazos', 'Cronograma'], ['Sobre mim'], ['Investimento', '| orçamento', 'Investimento'], ['Termos', '& condições', 'Termos'], ['Próximos passos']],
      role: 'Design, ilustração & direção de arte', focus: 'Branding | Live marketing | Ilustração', country: 'Brasil',
      attn: 'Atenção', notInc: 'Este projeto não inclui', start: 'Início do projeto', startHelp: 'Mude a data e veja o cronograma se ajustar.', finalIn: 'Entrega final em',
      stage: 'Etapa', to: 'a', happens: 'O que acontece', delivers: 'Entrega', days: 'dias', from0: 'Desafio', to5: 'Resultado', click: 'Clique em cada etapa do losango.',
      full: 'À vista', split: 'A prazo', inst: n => `em ${n}x`, upfront: 'à vista', later: 'a prazo', or: 'ou', rec: 'Recomendado', choose: 'Escolher este', chosen: 'Escolhido',
      addons: 'Adicionais', total: 'Total', save: v => `À vista você economiza ${v}.`, perInst: (n, v) => `${n}x de ${v}`, pickFirst: 'Escolha um pacote para ver o total.',
      acceptWa: 'Aceitar pelo WhatsApp', acceptMail: 'Aceitar por e-mail', pdf: 'Baixar PDF', summary: 'Sua escolha',
      msg: (p, pk, ad, pay, tot) => `Oi Gabi! Quero seguir com a proposta de ${p.project} para ${p.client}.\nPacote: ${pk}${ad ? `\nAdicionais: ${ad}` : ''}\nPagamento: ${pay}\nTotal: ${tot}`,
      notFound: 'Proposta não encontrada', notFound2: 'Confira o link que você recebeu ou fale comigo.',
      end: ['Vamos construir', 'essa narrativa', 'juntos?'], endText: 'Qualquer dúvida, me chama. Ajusto o que precisar antes de fechar.', contact: 'Contato',
      brands: 'Marcas com as quais já trabalhei', recent: 'Projetos recentes', seeAll: 'Ver portfólio completo' },
    en: { kicker: 'Proposal', client: 'Client', project: 'Project', date: 'Date', valid: 'Valid until', path: 'How this proposal flows', read: '5 minute read',
      c: [['The challenge'], ['The vision'], ['Goals'], ['Method', 'Double Diamond', 'Method'], ['Scope', '& deliverables', 'Scope'], ['Timeline', '& deadlines', 'Timeline'], ['About me'], ['Investment', '| budget', 'Investment'], ['Terms', '& conditions', 'Terms'], ['Next steps']],
      role: 'Design, illustration & art direction', focus: 'Branding | Live marketing | Illustration', country: 'Brazil',
      attn: 'Note', notInc: 'This project does not include', start: 'Project start', startHelp: 'Change the date to see the timeline adjust.', finalIn: 'Final delivery on',
      stage: 'Stage', to: 'to', happens: 'What happens', delivers: 'Delivers', days: 'days', from0: 'Challenge', to5: 'Result', click: 'Click each part of the diamond.',
      full: 'Upfront', split: 'Installments', inst: n => `in ${n}x`, upfront: 'upfront', later: 'in installments', or: 'or', rec: 'Recommended', choose: 'Choose this', chosen: 'Chosen',
      addons: 'Add-ons', total: 'Total', save: v => `Paying upfront saves you ${v}.`, perInst: (n, v) => `${n}x of ${v}`, pickFirst: 'Choose a package to see the total.',
      acceptWa: 'Accept via WhatsApp', acceptMail: 'Accept via email', pdf: 'Download PDF', summary: 'Your choice',
      msg: (p, pk, ad, pay, tot) => `Hi Gabi! I'd like to move forward with the ${p.project} proposal for ${p.client}.\nPackage: ${pk}${ad ? `\nAdd-ons: ${ad}` : ''}\nPayment: ${pay}\nTotal: ${tot}`,
      notFound: 'Proposal not found', notFound2: 'Check the link you received or get in touch.',
      end: ["Let's build", 'this story', 'together?'], endText: 'Any questions, just reach out. I can adjust anything before we close.', contact: 'Contact',
      brands: "Brands I've worked with", recent: 'Recent projects', seeAll: 'See full portfolio' }
  };
  let t = T.pt;
  const L = () => (P && P.lang === 'en') ? 'en-US' : 'pt-BR';
  const money = v => new Intl.NumberFormat(L(), { style: 'currency', currency: 'BRL', maximumFractionDigits: v % 1 ? 2 : 0 }).format(v);
  const day = dt => dt.toLocaleDateString(L(), { day: '2-digit', month: 'short' }).replace('.', '');
  const full = dt => dt.toLocaleDateString(L(), { day: '2-digit', month: 'long', year: 'numeric' });
  const add = (dt, n) => { const x = new Date(dt); x.setDate(x.getDate() + n); return x };
  const iso = dt => dt.toISOString().slice(0, 10);
  const parse = s => new Date(s + 'T12:00:00');
  const n2 = i => String(i).padStart(2, '0');
  const lbl = i => t.c[i - 1][2] || t.c[i - 1][0];
  const arr = x => Array.isArray(x) ? x : (x ? [x] : []);
  const item = x => typeof x === 'string' ? { t: '', d: x } : x;
  const GRID = '<div class="grid" aria-hidden="true"><div></div></div>';
  let page = 1, year = '';

  /* menu próprio da proposta */
  GB.proposalChrome = function () {
    const nav = document.querySelector('nav');
    const SUN = '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    const MOON = '<svg class="ico" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
    nav.innerHTML = `<div class="wrap">
      <a class="logo" href="index.html">${GB.logo}</a>
      <div class="pnow"><span class="label" id="pnow">${P ? esc(t.kicker + ' · ' + P.client) : ''}</span></div>
      <div class="navr"><div class="seg theme"><button data-v="light">${SUN}</button><button data-v="dark">${MOON}</button></div>
      ${P ? `<a class="btn" href="#c8">${P.lang === 'en' ? 'See investment' : 'Ver investimento'}</a>` : ''}</div></div><div class="pbar"><i id="pbar"></i></div>`;
    nav.querySelectorAll('.seg.theme button').forEach(b => { b.classList.toggle('on', b.dataset.v === d.dataset.theme); b.onclick = () => { d.dataset.theme = b.dataset.v; try { localStorage.setItem('gb-theme', b.dataset.v) } catch (e) {} nav.querySelectorAll('.seg.theme button').forEach(x => x.classList.toggle('on', x === b)) } });
    document.getElementById('end').innerHTML = '';
  };

  /* faixas de cabeçalho e rodapé, como nas páginas do deck */
  const strip = () => `<div class="pstrip"><span><b>${esc(P.project)}</b><i>${esc(P.client)}</i></span><span>${year}</span></div>`;
  const foot = () => `<div class="pfoot"><b>${esc(t.role)}</b><i>${esc(t.focus)}</i><span>${esc(t.country)}</span><span>P.${n2(++page)}</span></div>`;
  const head = i => { const [a, b] = t.c[i - 1]; return b ? `<h2 class="mh">${esc(a)} <em>${esc(b)}</em></h2>` : `<h2 class="gh">${esc(a)}</h2>` };
  function sec(i, inner, cls = '') {
    const inv = /\binv\b/.test(cls);
    return `<section id="c${i}" class="pc ${cls}" data-ch="${esc(lbl(i))}">${inv ? GRID : ''}<div class="wrap">${strip()}${head(i)}${inner}${foot()}</div></section>`;
  }
  const box = (inner, cls = '') => `<div class="bx ${cls}">${inner}</div>`;

  function render() {
    t = T[P.lang === 'en' ? 'en' : 'pt'];
    d.lang = P.lang === 'en' ? 'en' : 'pt-BR';
    document.title = `${t.kicker} · ${P.client} · Gabi Canena`;
    const date = parse(P.date || iso(new Date()));
    year = date.getFullYear(); page = 1;
    if (!state.start) state.start = add(new Date(), P.startOffset ?? 7);
    if (state.pkg < 0) state.pkg = Math.max(0, (P.packages || []).findIndex(p => p.best));
    let h = '';

    /* capa */
    const [a, b] = P.title || [P.client, P.project];
    const orb = `<svg class="orb" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="296"/><circle cx="300" cy="300" r="210"/><path d="M0 300H600M300 0V600"/></svg>`;
    h += `<header class="hero pcover inv">${GRID}<div class="wrap">${strip()}
      <div class="porb">${orb}${GB.eye()}</div>
      <div class="pct"><span class="label">${esc(t.kicker)} · ${esc(t.read)}</span>
      <h1 class="ptitle">${esc(a)}${b ? `<em>${esc(b)}</em>` : ''}</h1>
      ${P.intro ? `<p class="lead">${esc(P.intro)}</p>` : ''}</div>
      <div class="meta"><div><span class="label">${t.client}</span><b>${esc(P.client)}</b></div><div><span class="label">${t.project}</span><b>${esc(P.project)}</b></div>
        <div><span class="label">${t.date}</span><b>${full(date)}</b></div><div><span class="label">${t.valid}</span><b>${full(add(date, P.validDays || 15))}</b></div></div>
      <div class="toc"><span class="label">${t.path}</span><ol>${t.c.map((c, i) => `<li><a href="#c${i + 1}"><span>${n2(i + 1)}</span>${esc(c[2] || c[0])}</a></li>`).join('')}</ol></div>
      <div class="pfoot"><b>${esc(t.role)}</b><i>${esc(t.focus)}</i><span>${esc(t.country)}</span><span>P.01</span></div>
    </div></header>`;

    /* 01 desafio */
    if (P.challenge) h += sec(1, `<div class="ptwo"><p class="plead">${esc(P.challenge.lead)}</p><div class="ptxt">${arr(P.challenge.text).map(x => `<p>${esc(x)}</p>`).join('')}</div></div>`);
    /* 02 visão */
    if (P.vision) {
      const n = Math.min(3, P.vision.images ?? 0);
      const imgs = n ? `<div class="pimgs n${n}">${Array.from({ length: n }, (_, i) => GB.ph(P.lang === 'en' ? 'Reference ' + (i + 1) : 'Referência ' + (i + 1), `proposals/${id}/ref-${i + 1}.jpg`)).join('')}</div>` : '';
      h += sec(2, `<div class="ptwo"><div class="pq">${GB.eye()}<blockquote>${esc(P.vision.lead)}</blockquote></div><div class="ptxt">${arr(P.vision.text).map(x => `<p>${esc(x)}</p>`).join('')}</div></div>${imgs}`);
    }
    /* 03 objetivos */
    if (P.goals?.length) h += sec(3, `<div class="bxs c${Math.min(P.goals.length, 5)}">${P.goals.map((g, i) => box(`<span class="bno">${n2(i + 1)}</span><h3>${esc(g.t)}</h3><p>${esc(g.d)}</p>`)).join('')}</div>`);
    /* 04 método: dois losangos, cada metade é uma etapa */
    if (P.method?.length) {
      const M = P.method.slice(0, 4);
      const half = [[120, 150, 260, 20, 260, 280], [260, 20, 400, 150, 260, 280], [600, 150, 740, 20, 740, 280], [740, 20, 880, 150, 740, 280]];
      const tx = [212, 308, 692, 788];
      const svg = `<svg class="dd" viewBox="0 0 1000 300">
        <path class="ddl" d="M30 150H970"/><path class="ddl" d="M260 4L416 150L260 296L104 150Z"/><path class="ddl" d="M740 4L896 150L740 296L584 150Z"/>
        <circle class="ddo" cx="30" cy="150" r="5"/><circle class="ddo" cx="970" cy="150" r="5"/>
        <text class="ddt" x="30" y="128" text-anchor="middle">0</text><text class="ddt" x="970" y="128" text-anchor="middle">5</text>
        <text class="ddc" x="30" y="184" text-anchor="middle">${esc(t.from0)}</text><text class="ddc" x="970" y="184" text-anchor="middle">${esc(t.to5)}</text>
        ${M.map((m, i) => `<g class="ddp${i === state.step ? ' on' : ''}" data-i="${i}" role="button" tabindex="0" aria-label="${esc(m.t)}"><polygon points="${half[i].join(' ')}"/><text x="${tx[i]}" y="160" text-anchor="middle">${i + 1}</text></g>`).join('')}</svg>`;
      h += sec(4, `${P.methodIntro ? `<div class="ptwo pmi"><p class="plead sm">${esc(P.methodIntro[0] || '')}</p><div class="ptxt"><p>${esc(P.methodIntro[1] || '')}</p></div></div>` : ''}
        ${svg}<p class="ddh label">${t.click}</p>
        <div class="bxs c4 msteps">${M.map((m, i) => `<div class="bx step${i === state.step ? ' on' : ''}" data-i="${i}"><span class="bno">${n2(i + 1)}</span><h3>${esc(m.t)}${m.k ? ` <em>${esc(m.k)}</em>` : ''}</h3><p>${esc(m.d)}</p></div>`).join('')}</div>`);
    }
    /* 05 escopo */
    if (P.scope?.length) {
      const grouped = P.scope[0].items;
      const groups = grouped ? P.scope : [{ t: '', items: P.scope }];
      const ni = arr(P.notIncluded);
      h += sec(5, `<div class="bxs c${Math.min(groups.length, 4)} scope">${groups.map((g, i) => box(`${g.t ? `<span class="bno">${n2(i + 1)}</span><h3>${esc(g.t)}${g.k ? `<em>${esc(g.k)}</em>` : ''}</h3>` : ''}
          <ul>${g.items.map(x => `<li>${x.t ? `<b>${esc(x.t)}</b>` : ''}${x.d ? `<span>${esc(x.d)}</span>` : ''}</li>`).join('')}</ul>`)).join('')}</div>
        ${ni.length ? `<div class="notinc"><span class="label">${t.attn}</span><b>${t.notInc}</b><ul>${ni.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}`);
    }
    /* 06 cronograma */
    if (P.timeline?.length) {
      const last = P.timeline[P.timeline.length - 1];
      h += sec(6, `<div class="tlbar"><label class="tlstart"><span class="label">${t.start}</span><input type="date" id="tlstart" value="${iso(state.start)}"></label><p class="mute">${t.startHelp}</p>
        <div class="tlend"><span class="label">${t.finalIn}</span><b id="tlend">${full(add(state.start, last.to))}</b></div></div>
        <div class="tl c${Math.min(P.timeline.length, 5)}" id="tl">${tlRows()}</div>`);
    }
    /* 07 sobre mim: prova antes do preço */
    const cn = (S.counters || []).map(x => ({ ...x, n: x.n === 'auto-clients' ? String(GB.clientsCount()) : x.n }));
    const tst = (P.testimonials || []).map(GB.byId).filter(c => c && c[GB.lang]?.quote);
    const rel = (P.related || []).map(GB.byId).filter(Boolean);
    h += sec(7, `<div class="pabout"><div class="ptxt"><p class="plead sm">${esc(P.about?.lead || GB.t(S.about.lead))}</p><p>${esc(P.about?.text || GB.t(S.about.body))}</p></div>
        <div class="pport">${GB.ph(GB.t(S.about.image.label), 'assets/img/' + S.about.image.file, '', GB.homeImg(S.about.image.file))}</div></div>
      ${tst.length ? `<div class="res"><div class="quotes">${tst.slice(0, 1).map(qt).join('')}</div><div class="quotes">${tst.slice(1, 2).map(qt).join('')}</div></div>` : ''}`, 'why');
    h += `<div class="nums c4"><div class="wrap">${cn.map(x => `<div class="n"><div class="big">${GB.bigNum(x.n)}</div><p>${esc(GB.t(x.label))}</p></div>`).join('')}</div></div>`;
    h += `<section class="pc pblue"><div class="wrap"><span class="pbtag">${t.brands}</span><p class="pbrands">${(S.clients || []).map(esc).join('&nbsp;<i>·</i> ')}</p>
      ${rel.length ? `<div class="sh pbsh"><h3 class="dlh">${t.recent}</h3><a class="label" href="works.html">${t.seeAll} ↗</a></div><div class="cards c3">${rel.slice(0, 3).map(c => GB.card(c)).join('')}</div>` : ''}</div></section>`;
    /* 08 investimento */
    if (P.packages?.length) {
      h += sec(8, `<div class="paytog"><div class="seg pay"><button data-v="full">${t.full}</button><button data-v="split">${t.split} ${t.inst(P.installments || 3)}</button></div><p class="mute" id="psave"></p></div>
        <div class="bxs pkgs c${P.packages.length}">${P.packages.map((p, i) => `<button class="bx pkg${p.best ? ' best' : ''}" data-i="${i}" aria-pressed="false">
          ${p.best ? `<span class="badge">${t.rec}</span>` : ''}<span class="bno">${n2(i + 1)}</span><h3>${esc(p.t)}${p.tier ? `<em>${esc(p.tier)}</em>` : ''}</h3>${p.note ? `<p class="mute">${esc(p.note)}</p>` : ''}
          <ul>${(p.items || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="price"></div><div class="pinst"></div><span class="pick"></span></button>`).join('')}</div>
        ${P.addons?.length ? `<h3 class="dlh" style="margin-top:56px">${t.addons}</h3><div class="addons">${P.addons.map((x, i) => `<label class="row addon"><span><input type="checkbox" data-i="${i}"></span><div><b>${esc(x.t)}</b>${x.d ? `<br><span class="mute">${esc(x.d)}</span>` : ''}</div><em>+ ${money(x.price)}</em></label>`).join('')}</div>` : ''}
        <div class="sumbox"><div><span class="label">${t.summary}</span><div id="sumtxt"></div></div><div class="sumtot"><span class="label">${t.total}</span><b id="sumtot"></b><span class="mute" id="suminst"></span></div>
          <div class="actions" id="sumact"></div></div>`, 'invest');
    }
    /* 09 termos */
    if (P.terms?.length) {
      const grouped = P.terms[0].items;
      h += sec(9, grouped
        ? `<div class="terms c${Math.min(P.terms.length, 4)}">${P.terms.map((g, i) => `<div><h3><span>${i + 1}.</span> ${esc(g.t)}</h3><ul>${g.items.map(x => `<li>${x.t ? `<b>${esc(x.t)}</b>` : ''}${esc(x.d)}</li>`).join('')}</ul></div>`).join('')}</div>`
        : `<div class="terms c4">${P.terms.map((x, i) => `<div><h3><span>${i + 1}.</span> ${esc(x.t)}</h3><ul><li>${esc(x.d)}</li></ul></div>`).join('')}</div>`);
    }
    /* 10 fecho: próximos passos e contato */
    const nx = (P.next || []).map(item);
    const contacts = [S.whatsapp ? ['WhatsApp', S.whatsapp, '+55 42 99996-2154'] : null, ['E-mail', 'mailto:' + S.email, S.email], ...(S.social || []).filter(s => s.url && /linkedin|link$/.test(s.icon)).map(s => [s.name, s.url, s.url.replace(/^https?:\/\/(www\.)?/, '')])].filter(Boolean);
    h += `<section id="c10" class="pc pend inv" data-ch="${esc(lbl(10))}">${GRID}<div class="wrap">${strip()}
      <div class="pendg"><h2 class="pbig">${esc(t.end[0])}<em>${esc(t.end[1])}</em>${esc(t.end[2])}</h2>
        <div class="pnext"><h3>${esc(t.c[9][0])}</h3><ol>${nx.map(x => `<li>${x.t ? `<b>${esc(x.t)}</b>` : ''}${esc(x.d)}</li>`).join('')}</ol></div></div>
      <div class="pendb"><div class="pcont"><h3>${t.contact}</h3>${contacts.map(([k, u, v]) => `<a href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(k)}</span>${esc(v)}</a>`).join('')}</div>
        <div><p class="mute">${t.endText}</p><div class="actions" id="endact"></div></div></div>
      ${foot()}</div></section>
      <section class="pfin">${GRID}<div class="wrap"><div class="pfeye">${GB.eye()}</div><span class="label">Gabi Canena © ${year}</span>
        <div class="pfoot"><b>${esc(t.role)}</b><i>${esc(t.focus)}</i><span>${esc(t.country)}</span><span>P.${n2(++page)}</span></div></div></section>`;

    document.getElementById('main').innerHTML = h;
    GB.proposalChrome();
    wire(); update(); GB.countUp();
  }

  const qt = c => { const Lq = c[GB.lang].quote; return `<p>${GB.q(Lq.text)}</p><cite class="label">${esc(Lq.cite)}</cite>` };
  function tlRows() {
    return P.timeline.map((s, i) => `<div class="tls"><em>${t.stage} ${i + 1}</em><h3>${esc(s.t)}</h3><i class="tdot"></i>
      ${s.k ? `<span class="label tk">${esc(s.k)}</span>` : ''}<b class="tdate">${day(add(state.start, s.from))} ${t.to} ${day(add(state.start, s.to))}</b><span class="mute td">${s.to - s.from + 1} ${t.days}</span>
      <p><span class="label">${t.happens}</span>${esc(s.d)}</p>${s.out ? `<p class="tout"><span class="label">${t.delivers}</span>${esc(s.out)}</p>` : ''}</div>`).join('');
  }

  function total() {
    if (!P.packages) return 0;
    const p = P.packages[state.pkg]; if (!p) return 0;
    let v = state.pay === 'split' ? (p.split ?? p.full) : p.full;
    state.add.forEach(i => v += P.addons[i].price);
    return v;
  }
  function update() {
    if (!P.packages) return;
    document.querySelectorAll('.seg.pay button').forEach(b => b.classList.toggle('on', b.dataset.v === state.pay));
    const n = P.installments || 3;
    document.querySelectorAll('.pkg').forEach(el => {
      const i = +el.dataset.i, p = P.packages[i], on = i === state.pkg, sp = p.split ?? p.full;
      el.classList.toggle('on', on); el.setAttribute('aria-pressed', on);
      el.querySelector('.price').innerHTML = state.pay === 'split' ? `${money(sp)}<em>${t.later}</em>` : `${money(p.full)}<em>${t.upfront}</em>`;
      el.querySelector('.pinst').innerHTML = state.pay === 'split' ? `${t.perInst(n, money(sp / n))}${sp !== p.full ? ` · ${t.or} ${money(p.full)} ${t.upfront}` : ''}` : (sp !== p.full ? `${t.or} ${money(sp)} ${t.later}` : '');
      el.querySelector('.pick').textContent = on ? '✓ ' + t.chosen : t.choose;
    });
    const p = P.packages[state.pkg], tot = total();
    const saving = p ? (p.split ?? p.full) - p.full : 0;
    document.getElementById('psave').textContent = saving > 0 ? t.save(money(saving)) : '';
    const ads = [...state.add].map(i => P.addons[i].t);
    const pay = state.pay === 'split' ? `${t.split} ${t.inst(n)}` : t.full;
    document.getElementById('sumtxt').innerHTML = p ? `<b>${esc(p.t)}</b>${ads.length ? ` + ${esc(ads.join(', '))}` : ''}<br><span class="mute">${esc(pay)}</span>` : t.pickFirst;
    document.getElementById('sumtot').textContent = p ? money(tot) : '';
    document.getElementById('suminst').textContent = p && state.pay === 'split' ? t.perInst(n, money(tot / n)) : '';
    const msg = t.msg(P, p ? p.t : '', ads.join(', '), pay, money(tot));
    const wa = S.whatsapp ? `${S.whatsapp}${S.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(msg)}` : '';
    const mail = `mailto:${S.email}?subject=${encodeURIComponent(`${t.kicker} · ${P.client}`)}&body=${encodeURIComponent(msg)}`;
    const acts = `${wa ? `<a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">${t.acceptWa}</a>` : ''}<a class="btn${wa ? ' ghost' : ''}" href="${esc(mail)}">${t.acceptMail}</a><button class="btn ghost pprint" type="button">${t.pdf}</button>`;
    ['sumact', 'endact'].forEach(x => { const el = document.getElementById(x); if (el) el.innerHTML = acts });
    document.querySelectorAll('.pprint').forEach(b => b.onclick = () => window.print());
  }

  function setStep(i) {
    state.step = i;
    document.querySelectorAll('.ddp').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
    document.querySelectorAll('.msteps .step').forEach(s => s.classList.toggle('on', +s.dataset.i === i));
  }

  function wire() {
    document.querySelectorAll('.ddp, .msteps .step').forEach(el => { el.onclick = () => setStep(+el.dataset.i); el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setStep(+el.dataset.i) } } });
    const st = document.getElementById('tlstart');
    if (st) st.onchange = () => { if (!st.value) return; state.start = parse(st.value); document.getElementById('tl').innerHTML = tlRows(); document.getElementById('tlend').textContent = full(add(state.start, P.timeline[P.timeline.length - 1].to)) };
    document.querySelectorAll('.pkg').forEach(b => b.onclick = () => { state.pkg = +b.dataset.i; update() });
    document.querySelectorAll('.seg.pay button').forEach(b => b.onclick = () => { state.pay = b.dataset.v; update() });
    document.querySelectorAll('.addon input').forEach(c => c.onchange = () => { c.checked ? state.add.add(+c.dataset.i) : state.add.delete(+c.dataset.i); update() });
  }

  /* capítulo atual e barra de progresso */
  addEventListener('scroll', () => {
    const bar = document.getElementById('pbar'); if (!bar) return;
    const hgt = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (hgt > 0 ? scrollY / hgt * 100 : 0) + '%';
    let cur = null; document.querySelectorAll('section.pc[data-ch]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .35) cur = s });
    const now = document.getElementById('pnow');
    if (now && P) now.textContent = cur ? `${n2(cur.id.slice(1))} · ${cur.dataset.ch}` : `${t.kicker} · ${P.client}`;
  }, { passive: true });

  GB.render = function () {
    if (P) return render();
    const sc = document.createElement('script');
    sc.src = `propostas/${id}.js?v=${Date.now()}`;
    sc.onload = () => { P = (window.GB_PROPOSALS || {})[id] || window.GB_PROPOSAL; P ? render() : missing() };
    sc.onerror = missing;
    document.head.appendChild(sc);
  };
  function missing() {
    t = T[d.lang === 'en' ? 'en' : 'pt'];
    document.getElementById('main').innerHTML = `<header class="hero"><div class="wrap"><div class="crumb"><span class="label">${t.kicker}</span></div><h1>${t.notFound.split(' ')[0]}<br><em>${t.notFound.split(' ').slice(1).join(' ')}</em></h1><p class="lead">${t.notFound2}</p><div class="actions"><a class="btn" href="mailto:${S.email}">${S.email}</a></div></div></header>`;
    GB.proposalChrome();
  }
})();
