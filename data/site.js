/* Configurações e textos fixos do site. Cada texto tem versão en e pt. */
window.GB_SITE = {
  name: "Gabi Canena",
  email: "studio@gabicanena.com",
  whatsapp: "https://wa.me/5542999962154",   // vazio = botão escondido
  cv: { en: "assets/cv/gabi-canena-cv-en.pdf", pt: "assets/cv/gabi-canena-cv-pt.pdf" },
  substack: "",            // ex. "https://sangria.substack.com" (vazio = botão escondido)
  social: [                // links do contato e do rodapé (url vazia = escondido). ícones: linkedin, behance, artstation, instagram, whatsapp, mail, link, github
    { name: "LinkedIn", url: "https://www.linkedin.com/in/gabi-canena", icon: "linkedin" },
    { name: "Behance", url: "https://www.behance.net/gabicanena", icon: "behance" },
    { name: "ArtStation", url: "https://www.artstation.com/gabicanena", icon: "artstation" },
    { name: "Instagram", url: "https://www.instagram.com/_anenak/", icon: "instagram" },
    { name: "WhatsApp", url: "https://wa.me/5542999962154", icon: "whatsapp" },
    { name: "Linktree", url: "https://linktr.ee/gabicanena", icon: "link" }
  ],
  /* marcas do marquee de clientes */
  clients: ["Sandisk", "Acer", "Predator", "AMD", "Ubisoft", "Amazon", "Hellmann's", "VIVO", "FURIA", "WD_BLACK", "Prometeon", "FTI Consulting", "NoVerde", "Dotz", "AltLayer", "Automata", "Boon Logic", "ez.agência", "LYNV", "OAKBERRY", "Mokja", "UGV", "Detailer"],

  /* HOME */
  hero: {
    desc: {
      en: "<span>Designer, illustrator and art director from Brazil.</span> Brands, campaigns, strategy, experiences and illustration, from creative concept to final file.",
      pt: "<span>Designer, ilustradora e diretora de arte do Brasil.</span> Marcas, campanhas, estratégia, experiências e ilustração, do conceito criativo ao arquivo final."
    },
    meta: [
      { k: { en: "Role", pt: "Função" }, v: { en: "Designer, illustrator & art director", pt: "Designer, ilustradora e diretora de arte" } },
      { k: { en: "Based in", pt: "Base" }, v: { en: "Brazil, working remote", pt: "Brasil, trabalho remoto" } },
      { k: { en: "Focus", pt: "Foco" }, v: { en: "Branding, live marketing, illustration and digital campaigns", pt: "Branding, live marketing, ilustração e campanhas digitais" } },
      { k: { en: "Status", pt: "Status" }, v: { en: "Open to projects and remote roles", pt: "Aberta a projetos e vagas remotas" } }
    ]
  },
  impact: {
    title: { en: "Good design brings function and aesthetics together to get results.", pt: "Bom design une função e estética para gerar resultado." },
    accent: { en: "Here are some numbers from my work:", pt: "Alguns números do meu trabalho:" },
    image: { file: "home/impact.jpg", label: { en: "Featured illustration", pt: "Ilustração em destaque" } }
  },
  /* contadores. "auto" = calculado a partir dos cases */
  counters: [
    { n: "60+", label: { en: "Projects", pt: "Projetos" }, sub: { en: "Digital and live campaigns, visual identities, illustrations", pt: "Campanhas digitais e ao vivo, identidades visuais, ilustrações" } },
    { n: "8+", label: { en: "Years of experience", pt: "Anos de experiência" }, sub: { en: "Agencies, startups, in-house and freelance", pt: "Agências, startups, in-house e freela" } },
    { n: "15+", label: { en: "Visual identities", pt: "Identidades visuais" }, sub: { en: "Branding, rebrands and redesigns", pt: "Branding, rebrands e redesigns" } },
    { n: "auto-clients", label: { en: "Brands on this site", pt: "Marcas neste site" }, sub: { en: "From tech and gaming to food, music and fashion", pt: "De tecnologia e games a comida, música e moda" } }
  ],
  about: {
    lead: {
      en: "I'm Gabi Canena, a designer, illustrator and art director from Brazil. I build brands, campaigns and live experiences.",
      pt: "Sou a Gabi Canena, designer, ilustradora e diretora de arte do Brasil. Crio marcas, campanhas e experiências ao vivo."
    },
    body: {
      en: "Through ez.agência I lead art direction for brands such as Acer, AMD, Sandisk and Ubisoft. I've also worked in-house with Web3 and AI teams. I use AI every day to organize brand systems, speed up mockups and build tools that let teams create on their own.",
      pt: "Pela ez.agência faço direção de arte para marcas como Acer, AMD, Sandisk e Ubisoft. Também trabalhei in-house com times de Web3 e IA. Uso IA todo dia para organizar sistemas de marca, acelerar mockups e criar ferramentas para os times criarem sozinhos."
    },
    image: { file: "home/portrait.jpg", label: { en: "Portrait", pt: "Retrato" } }
  },
  /* cases em destaque na home (ids de data/cases.js) */
  featured: ["sandisk-raw-ed-01", "sandisk-gamescom-latam-2025", "boon-logic-brand-redesign", "noverde-dotz-everybody-wins", "fti-consulting-the-atelier", "prometeon-copa-truck"],
  /* vídeo na home, logo abaixo dos destaques. drive = id do arquivo no Google Drive (o trecho entre /d/ e /view do link,
     com o arquivo compartilhado com qualquer pessoa com o link). Para tirar, apague esta linha. */
  showreel: { drive: "1JRBgu6mG8ZK1EtSs_xYVs-sI7FmNaCVG", caption: { en: "Some of my work as art director at ez.agência", pt: "Alguns trabalhos meus como diretora de arte na ez.agência" } },
  services: {
    title: { en: "Design that speaks for you", pt: "Design que fala por você" },
    desc: { en: "I help brands and startups create digital and live experiences that feel clear, modern and easy to use.", pt: "Ajudo marcas e startups a criar experiências digitais e ao vivo claras, modernas e fáceis de usar." },
    items: [
      { title: { en: "Branding & visual identity", pt: "Branding e identidade visual" },
        sub: { en: "Visual systems · Assets · Typography · Layout · Color · Key visuals · Campaigns · Print & live marketing · Digital assets", pt: "Sistemas visuais · Assets · Tipografia · Layout · Cor · Key visuals · Campanhas · Impressos e live marketing · Peças digitais" },
        tags: ["type/visual-identity", "type/rebranding", "type/redesign", "deliverables/brand-system", "deliverables/brand-guidelines", "deliverables/logo"],
        image: "home/service-branding.jpg" },
      { title: { en: "Illustration & visual assets", pt: "Ilustração e assets visuais" },
        sub: { en: "Commercial · Editorial · Isometric · Custom iconography · Patterns · Brand assets · UI visuals · Presentations", pt: "Comercial · Editorial · Isométrica · Iconografia própria · Padrões · Assets de marca · Visuais de UI · Apresentações" },
        tags: ["deliverables/illustration", "deliverables/isometric-illustration", "deliverables/characters-mascots", "deliverables/iconography", "deliverables/collage", "deliverables/apparel"],
        image: "home/service-illustration.jpg" },
      { title: { en: "Art direction & live marketing", pt: "Direção de arte e live marketing" },
        sub: { en: "Concepts · Key visuals · Booths · Events · Scenography · LED & screens · Giveaways · Motion direction", pt: "Conceitos · Key visuals · Estandes · Eventos · Cenografia · LED e telas · Brindes · Direção de motion" },
        tags: ["type/live-marketing", "type/event", "type/booth-trade-show", "deliverables/key-visual", "deliverables/scenography", "deliverables/led-screen-content"],
        image: "home/service-live.jpg" },
      { title: { en: "Digital, social & AI workflow", pt: "Digital, social e workflow com IA" },
        sub: { en: "Social media · Content planning · Campaign rollout · Landing pages · UX/UI · Templates · Internal tools", pt: "Social media · Planejamento de conteúdo · Desdobramento de campanha · Landing pages · UX/UI · Templates · Ferramentas internas" },
        tags: ["type/social-media", "type/digital-campaign", "deliverables/landing-page", "deliverables/templates", "deliverables/ai-workflow", "deliverables/internal-apps-tools"],
        image: "home/service-digital.jpg" }
    ]
  },
  /* depoimentos: usa a citação de abertura de cada case */
  testimonials: ["boon-logic-brand-redesign", "acer-the-power-to-be-more", "fti-consulting-the-atelier", "lynv-brand-packaging-social-and-website", "automata-brand-and-product-visual-system", "sandisk-gamescom-latam-2025", "prometeon-copa-truck", "ugv-costume-party-25th-anniversary"],
  approach: [
    { t: { en: "Listen", pt: "Escuta" }, d: { en: "I start with the business, the audience and what has to change. With bigger teams, that means brand immersion meetings.", pt: "Começo pelo negócio, pelo público e pelo que precisa mudar. Com times maiores, isso vira reuniões de imersão de marca." } },
    { t: { en: "Concept", pt: "Conceito" }, d: { en: "One clear idea that explains the work. It guides every choice that follows, from color to the copy on a giveaway.", pt: "Uma ideia clara que explica o trabalho. Ela guia cada escolha seguinte, da cor ao texto de um brinde." } },
    { t: { en: "System", pt: "Sistema" }, d: { en: "Colors, type, assets and rules made to be reused. Brand books, templates and guides so teams can create on their own.", pt: "Cores, tipografia, assets e regras feitos para reuso. Brand books, templates e guias para o time criar sozinho." } },
    { t: { en: "Rollout", pt: "Desdobramento" }, d: { en: "Every piece, in print, on screen and in space, delivered in organized files ready for production.", pt: "Cada peça, no impresso, na tela e no espaço, entregue em arquivos organizados e prontos para produção." } }
  ],
  /* reconhecimentos: frase de destaque de um case (id + posição do destaque, começando em 0) */
  recognitions: [
    { id: "acer-the-power-to-be-more", h: 0 },
    { id: "sandisk-gamescom-latam-2025", h: 2 },
    { id: "fti-consulting-the-atelier", h: 1 },
    { id: "hypereth-product-identity", h: 0 },
    { id: "thay-tattoo-art-visual-identity", h: 1 }
  ],
  faq: [
    { q: { en: "What kind of work do you take on?", pt: "Que tipo de trabalho você faz?" },
      a: { en: "Branding and visual identity, art direction for campaigns, events and booths, illustration, and social and digital assets.", pt: "Branding e identidade visual, direção de arte para campanhas, eventos e estandes, ilustração e peças digitais e de social." } },
    { q: { en: "Are you open to freelance projects or full-time roles?", pt: "Você pega freelas ou vagas fixas?" },
      a: { en: "Both. I take freelance projects and I'm open to remote roles in art direction, branding and illustration.", pt: "Os dois. Pego projetos freela e estou aberta a vagas remotas em direção de arte, branding e ilustração." } },
    { q: { en: "Do you work with teams outside Brazil?", pt: "Você trabalha com times de fora do Brasil?" },
      a: { en: "Yes. I work remotely with teams in the US and other countries, in English and Portuguese.", pt: "Sim. Trabalho remoto com times dos EUA e de outros países, em inglês e português." } },
    { q: { en: "Which tools do you use?", pt: "Quais ferramentas você usa?" },
      a: { en: "Illustrator, Photoshop, Figma and Premiere, plus AI tools such as Claude and Nano Banana for mockups, systems and internal tools.", pt: "Illustrator, Photoshop, Figma e Premiere, além de IA como Claude e Nano Banana para mockups, sistemas e ferramentas internas." } },
    { q: { en: "Do you make videos?", pt: "Você faz vídeo?" },
      a: { en: "Not as a producer. I do simple edits and motion pieces. For bigger productions I bring in partners, and I'm used to working as audiovisual director on campaigns.", pt: "Não como produtora. Faço edições e motions simples. Para produções maiores indico parceiros, e estou habituada a atuar como diretora de audiovisual em campanhas." } },
    { q: { en: "How do we start?", pt: "Como a gente começa?" },
      a: { en: "Send me an email with the project, the deadline and the budget range. I reply with questions and a proposal.", pt: "Me mande um e-mail com o projeto, o prazo e a faixa de orçamento. Respondo com perguntas e uma proposta." } }
  ],

  /* SANGRIA */
  sangria: {
    sub: { en: "Behind the work", pt: "Por trás do trabalho" },
    cls: { en: "noun, feminine · from Portuguese", pt: "substantivo feminino" },
    defs: [
      { en: "A design term for the bleed area that extends beyond the artwork's boundaries, preventing white edges after print trimming.", pt: "Termo de design para a área que passa dos limites da arte e evita bordas brancas depois do refile." },
      { en: "A medical procedure involving the controlled removal of blood to relieve conditions of overload or excess pressure.", pt: "Procedimento médico de retirada controlada de sangue para aliviar sobrecarga ou excesso de pressão." },
      { en: "In animal slaughter, the bleeding process, performed only after the animal is rendered unconscious, to prevent suffering.", pt: "No abate de animais, o processo de sangramento, feito só depois que o animal fica inconsciente, para evitar sofrimento." }
    ],
    about: { en: "A blog about creative process, work, choices and inspiration. A controlled release of everything that builds up inside.", pt: "Um blog sobre processo criativo, trabalho, escolhas e inspiração. Uma liberação controlada de tudo que acumula aqui dentro." }
  },

  /* CTA do fim das páginas */
  cta: {
    title: { en: "Have a project in mind?", pt: "Tem um projeto em mente?" },
    titleCase: { en: "Have a project like this in mind?", pt: "Tem um projeto assim em mente?" },
    text: { en: "I'm open to collaborations and remote roles in art direction, branding and illustration. Let's talk?", pt: "Estou aberta a colaborações e vagas remotas em direção de arte, branding e ilustração. Bora falar?" }
  }
};

// Parceiros citados no campo "Time" dos cases. O nome vira link (abre em outra aba).
// "aliases" sao outras formas do nome que aparecem nos textos, e todas viram o nome completo.
window.GB_PARTNERS = [
  { name: "Douglas Valero", url: "https://www.instagram.com/soy_gionotutio/" },
  { name: "Renildo de Souza Junior", url: "https://www.behance.net/2bartdigital" },
  { name: "Leonardo Marques", url: "https://www.behance.net/lmarxf", aliases: ["Leonardo"] },
  { name: "Lucas Brancher", url: "https://lbpf.framer.website/" },
  { name: "Luana Lewinski", url: "https://www.behance.net/luana_eliz9bdd", aliases: ["Luana"] },
  { name: "Richard Novak", url: "https://www.linkedin.com/in/pixel-novak/" },
  { name: "Luiz Monclar", url: "https://www.linkedin.com/in/monclarluiz/", aliases: ["Luis", "Luiz"] }
];
