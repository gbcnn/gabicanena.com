/* Imagens dos cases. NÃO PRECISA LISTAR NADA AQUI: salve em assets/img/<id-do-case>/ com o nome sugerido
   (opening, thumb, project-1, mosaic-01, results...) em .jpg, .webp ou .png e o site encontra sozinho.
   Use este arquivo só se quiser apontar para um arquivo com outro nome ou mudar a quantidade de imagens.
   Tamanhos sugeridos: opening 2520x1080 (21:9), project 1600x1200 (4:3), mosaic livre, results 1920x1080.
   thumb é a imagem do card na lista de trabalhos (se vazio, usa a opening).

   Exemplo:
   "sandisk-gamescom-latam-2025": {
     opening: "assets/img/sandisk-gamescom-latam-2025/opening.jpg",
     project: ["assets/img/sandisk-gamescom-latam-2025/project-1.jpg", "assets/img/sandisk-gamescom-latam-2025/project-2.jpg"],
     mosaic: ["assets/img/sandisk-gamescom-latam-2025/mosaic-01.jpg", "..."],
     results: "assets/img/sandisk-gamescom-latam-2025/results.jpg",
     thumb: ""
   },
   Imagens da home ficam em assets/img/home/ (impact.jpg, portrait.jpg, service-*.jpg) e entram
   automaticamente se o arquivo existir na lista "home" abaixo. */
window.GB_IMAGES = {
  home: {
    // "home/impact.jpg": "assets/img/home/impact.jpg",
  }
};

/* Colunas da galeria por case. Padrão: 3 no computador, 2 no tablet, 1 no celular.
   Use 1 para mostrar uma imagem por vez, bem grande (bom quando cada imagem já é um mosaico).
   Galeria com uma imagem só ocupa a largura toda automaticamente. */
window.GB_GALLERY_COLS = {
  "deans-and-zipperer-fashion-and-e-commerce": 1,
  "street-folk-prints": 1
};
