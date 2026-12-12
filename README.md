# GBCNN · Portfólio Gabi Canena

Site estático (HTML, CSS e JS puros, sem build) para o GitHub Pages.

## Estrutura

```
index.html        home
works.html        trabalhos com filtros e busca (works.html?tag=type/event&q=estande)
case.html         página de case (case.html?p=id-do-case)
about.html        sobre + currículo (textos em data/about.js, PDFs em assets/cv/)
sangria.html      blog, posts abrem no Substack (sangria.html?preview mostra os posts de exemplo)
404.html
assets/css/style.css   todo o visual (primeira parte = teste Sandisk aprovado, depois os componentes novos)
assets/js/site.js      idioma, tema, menu, contato, rodapé e helpers
assets/js/case.js · works.js · home.js · sangria.js
assets/img/            imagens (uma pasta por case, mais home/ e sangria/)
data/cases.js     textos dos 42 cases em EN e PT (gerado a partir dos docs)
data/cases-novos.js cases escritos direto no site (fora dos docs), entram no topo da lista
data/tags.js      tags e traduções (filtros e match)
data/images.js    lista de imagens de cada case
data/titles.js    títulos de exibição dos cases (o "|" separa a linha branca da azul)
data/overrides.js ajustes por cima do cases.js (ex. traduções das falas que vieram só em inglês)
data/about.js     bio, conquistas, competências, experiência, formação e ferramentas
data/site.js      textos da home, contato, redes, clientes, destaques, depoimentos, FAQ
data/sangria.js   posts do blog
tools/parse_docs.py   gera cases.js e tags.js a partir dos .docx
```

## Como editar

- **Textos de case.** Edite o doc e rode `python3 tools/parse_docs.py textos-en.docx textos-pt.docx data` (precisa de `pip install python-docx`). Os títulos de seção do doc precisam continuar iguais. Também dá para editar `data/cases.js` direto.
- **Ordem dos trabalhos.** É a ordem do doc. Os destaques da home ficam em `featured` no `data/site.js`.
- **Imagens (jeito fácil).** Abra `EDITAR-IMAGENS.html` (fora da pasta do site) no Chrome ou no Edge, ou qualquer página com `?edit=1` no fim do endereço. Escolha a pasta `site` uma vez e clique ou arraste a imagem em cada bloco. Ela é salva em WebP, com no máximo 2560 px, no lugar certo. `?edit=0` sai do modo.
- **Estrutura de imagens de cada case.** Tríade na abertura (`opening` wide 16:9 + `project-1` e `project-2` quadradas) e uma galeria livre no fim, em mosaico que encaixa cada imagem no formato original. A ordem da galeria fica em `assets/img/<id>/gallery.js` (o modo imagens cria e atualiza sozinho, com botões para mover e remover).
- **Imagens (na mão).** Salve em `assets/img/<id-do-case>/` com o nome sugerido (opening, project-1, mosaic-01...), em .jpg, .webp ou .png. O site encontra sozinho. Cada pasta tem um `_LISTA.txt` com o que vai nela, e o `CHECKLIST-IMAGENS.html` (fora da pasta do site) mostra tudo de uma vez. O nome também aparece na etiqueta azul de cada placeholder. `data/images.js` só serve para usar um nome diferente.
- **Contato e redes.** `data/site.js`, no topo (WhatsApp, CV, Substack, redes com ícone). Campo vazio esconde o botão.
- **Títulos dos cases.** `data/titles.js`. Ajustes de texto que precisam sobreviver a uma nova geração do `cases.js` vão em `data/overrides.js`.
- **Post novo na SANGRIA.** Edite `data/sangria.js` (o primeiro da lista é o mais recente). Sem `url`, o post aparece como "Em breve", sem link.
- **Cor de assinatura.** `--blue` no topo do `style.css`. O vermelho da SANGRIA é `--red`.

Trechos marcados como RASCUNHO no `data/site.js` (sobre, abordagem, FAQ) são sugestões para revisar.

## Testar no computador

Abra `index.html` direto no navegador. Ou, na pasta do site, rode `python3 -m http.server` e acesse http://localhost:8000.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub (ex. `gbcnn` ou `seu-usuario.github.io`).
2. Suba todos os arquivos desta pasta para a raiz do repositório (arrastar e soltar em "Add file > Upload files" funciona).
3. Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em 1 ou 2 minutos o site fica em `https://seu-usuario.github.io/nome-do-repo/`.

## Ligar o domínio próprio

1. Em **Settings > Pages > Custom domain**, digite o domínio (ex. `gabicanena.com`) e salve. O GitHub cria o arquivo `CNAME`.
2. No painel onde o domínio foi comprado, crie os registros DNS:
   - domínio raiz: 4 registros **A** apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: registro **CNAME** apontando para `seu-usuario.github.io`
3. Espere o DNS propagar (de minutos a algumas horas) e marque **Enforce HTTPS**.
