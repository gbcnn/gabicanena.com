/* Modo imagens (só no seu computador, Chrome ou Edge).
   Abra EDITAR-IMAGENS.html ou qualquer página com ?edit=1. ?edit=0 desliga.
   Clique num bloco ou arraste uma imagem em cima dele: a imagem é redimensionada (máx. 2560 px),
   convertida para WebP e salva em site/assets/img/ com o nome certo. */
(function () {
  const local = location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname);
  const get = k => { try { return localStorage.getItem(k) || sessionStorage.getItem(k) } catch (e) { return null } };
  const set = v => { try { if (v) { localStorage.setItem('gb-edit', '1'); sessionStorage.setItem('gb-edit', '1') } else { localStorage.removeItem('gb-edit'); sessionStorage.removeItem('gb-edit') } } catch (e) {} };
  const q = new URLSearchParams(location.search).get('edit');
  if (q === '1') set(true); if (q === '0') set(false);
  const on = q === '1' || (q !== '0' && get('gb-edit') === '1');
  if (!on) {
    /* no seu computador aparece um botão para ligar o modo em qualquer página */
    if (local) document.addEventListener('DOMContentLoaded', () => {
      const b = document.createElement('button'); b.className = 'edfab'; b.textContent = '✎ Modo imagens';
      b.onclick = () => { set(true); location.reload() };
      document.body.append(b);
    });
    return;
  }

  const MAX = 2560, QUALITY = .86;
  let root = null;
  const bar = document.createElement('div');
  bar.className = 'edbar';
  const say = (msg, ok) => { bar.querySelector('.edmsg').innerHTML = msg; bar.classList.toggle('ok', !!ok) };

  /* guarda a pasta escolhida entre as páginas */
  const idb = (mode, fn) => new Promise((res, rej) => {
    const r = indexedDB.open('gb-edit', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('h');
    r.onerror = () => rej(r.error);
    r.onsuccess = () => { const t = r.result.transaction('h', mode), x = fn(t.objectStore('h')); t.oncomplete = () => res(x && x.result); t.onerror = () => rej(t.error) };
  });
  const perm = async (h, ask) => {
    if (!h.queryPermission) return true;
    let p = await h.queryPermission({ mode: 'readwrite' });
    if (p !== 'granted' && ask) p = await h.requestPermission({ mode: 'readwrite' });
    return p === 'granted';
  };
  async function getRoot(ask) {
    if (!root) root = await idb('readonly', s => s.get('root')).catch(() => null);
    if (root && await perm(root, ask)) return root;
    if (!ask) return null;
    const h = await window.showDirectoryPicker({ id: 'gbcnn-site', mode: 'readwrite' });
    try { await h.getFileHandle('index.html') } catch (e) { say('Essa não é a pasta <b>site</b>. Escolha a pasta <b>site</b> dentro de GBCNN-SITE.'); throw e }
    root = h; await idb('readwrite', s => s.put(h, 'root')).catch(() => {});
    say(`Pasta <b>${h.name}</b> conectada. Clique num bloco ou arraste uma imagem.`, true);
    return h;
  }

  async function encode(file) {
    const bmp = await createImageBitmap(file), k = Math.min(1, MAX / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', QUALITY));
    return { blob, w: c.width, h: c.height };
  }
  async function dirOf(path, create = true) {
    let d = await getRoot(true);
    for (const p of path.split('/').filter(Boolean)) d = await d.getDirectoryHandle(p, { create });
    return d;
  }
  async function writeFile(path, data) {
    const parts = path.split('/'), d = await dirOf(parts.slice(0, -1).join('/'));
    const fh = await d.getFileHandle(parts[parts.length - 1], { create: true }), w = await fh.createWritable();
    await w.write(data); await w.close();
  }

  /* galeria: lista em assets/img/<id>/gallery.js */
  GB.galSrc = {};
  const G = () => window.GB_GALLERY = window.GB_GALLERY || {};
  const manifest = slug => writeFile(`assets/img/${slug}/gallery.js`,
    `/* Ordem da galeria deste case. Gerado pelo modo imagens, pode editar à mão. */\nwindow.GB_GALLERY = window.GB_GALLERY || {};\nwindow.GB_GALLERY[${JSON.stringify(slug)}] = ${JSON.stringify(G()[slug] || [], null, 1)};\n`);
  async function galAdd(slug, files) {
    files = [...files].filter(f => f.type.startsWith('image/')); if (!files.length) return;
    await getRoot(true);
    const list = G()[slug] = G()[slug] || [];
    let n = list.reduce((m, x) => Math.max(m, +((x.match(/^gallery-(\d+)/) || [])[1] || 0)), 0);
    for (const [i, f] of files.entries()) {
      say(`Salvando ${i + 1} de ${files.length}...`);
      const { blob } = await encode(f), name = `gallery-${String(++n).padStart(2, '0')}.webp`;
      await writeFile(`assets/img/${slug}/${name}`, blob);
      GB.galSrc[slug + '/' + name] = URL.createObjectURL(blob);
      list.push(name);
    }
    await manifest(slug); GB.drawGallery(slug);
    say(`${files.length} ${files.length > 1 ? 'imagens adicionadas' : 'imagem adicionada'} na galeria.`, true);
  }
  async function galAct(slug, i, a) {
    const list = G()[slug]; if (!list || !list[i]) return;
    if (a === 'del') {
      const name = list.splice(i, 1)[0];
      try { const d = await dirOf(`assets/img/${slug}`, false); await d.removeEntry(name) } catch (e) {}
      say(`Removida <b>${name}</b>.`, true);
    } else {
      const j = a === 'left' ? i - 1 : i + 1; if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
    }
    await manifest(slug); GB.drawGallery(slug);
  }
  const galErr = e => { if (e && e.name !== 'AbortError') say('Não deu para salvar. ' + (e.message || '')) };
  const multi = document.createElement('input'); multi.type = 'file'; multi.accept = 'image/*'; multi.multiple = true; multi.hidden = true;
  let galSlug = null;
  multi.onchange = () => { if (galSlug && multi.files.length) galAdd(galSlug, multi.files).catch(galErr); multi.value = '' };
  document.addEventListener('click', e => {
    const add = e.target.closest('.gadd'), btn = e.target.closest('.gctl button');
    if (!add && !btn) return;
    e.preventDefault(); e.stopPropagation();
    const slug = e.target.closest('.gal').dataset.slug;
    if (add) { galSlug = slug; getRoot(true).then(() => multi.click()).catch(galErr) }
    else galAct(slug, +btn.closest('.gi').dataset.i, btn.dataset.a).catch(galErr);
  }, true);
  document.addEventListener('dragover', e => { const g = e.target.closest('.gal'); if (g && !e.target.closest('.ph')) { e.preventDefault(); g.classList.add('drop') } });
  document.addEventListener('dragleave', e => { const g = e.target.closest('.gal'); if (g && !g.contains(e.relatedTarget)) g.classList.remove('drop') });
  document.addEventListener('drop', e => { const g = e.target.closest('.gal'); if (!g || e.target.closest('.ph')) return; e.preventDefault(); g.classList.remove('drop'); galAdd(g.dataset.slug, e.dataTransfer.files).catch(galErr) });

  /* vídeos: lista em data/videos.js */
  GB.vidSrc = {};
  const V = () => window.GB_VIDEOS = window.GB_VIDEOS || {};
  const vmanifest = () => writeFile('data/videos.js',
    `/* Vídeos dos cases. Para cada case (id igual ao do data/cases.js), uma lista com:\n   - link do YouTube (normal ou shorts), Instagram (post ou reel), Vimeo ou Google Drive (compartilhado com qualquer pessoa com o link)\n   - ou o nome de um arquivo .mp4 salvo em assets/img/<id-do-case>/\n   Para dar um título, use { url: "...", title: "Aftermovie" }. Para vídeo em pé, acrescente vertical: true. Links de vídeo do texto do case só entram sozinhos quando o case não tem vídeos aqui.\n   Vídeo feito por você: acrescente own: true (sem isso aparece a nota de que o vídeo é de terceiros).\n   Gerado pelo modo imagens, pode editar à mão. */\nwindow.GB_VIDEOS = ${JSON.stringify(V(), null, 2)};\n`);
  const vidRefresh = async slug => { await vmanifest(); GB.drawVideos && GB.drawVideos(slug) };
  async function vidLink(slug, url, vertical) {
    if (!GB.parseVideo || !GB.parseVideo(url, slug)) { say('Esse link não parece ser do YouTube, Instagram, Vimeo ou Google Drive.'); return }
    await getRoot(true);
    (V()[slug] = V()[slug] || []).push(vertical ? { url: url.trim(), vertical: true } : url.trim());
    await vidRefresh(slug); say('Vídeo adicionado.', true);
  }
  async function vidFile(slug, file) {
    if (!file || !/^video\//.test(file.type)) return;
    const mb = file.size / 1048576;
    if (mb > 95) { say(`Esse vídeo tem ${Math.round(mb)} MB. O GitHub aceita até 100 MB por arquivo. Exporte uma versão menor (ideal até 20 MB) ou suba no YouTube e cole o link.`); return }
    await getRoot(true);
    const list = V()[slug] = V()[slug] || [];
    const n = list.reduce((m, x) => Math.max(m, +((String(x.url || x).match(/^video-(\d+)/) || [])[1] || 0)), 0) + 1;
    const ext = (file.name.match(/\.(\w+)$/) || [, 'mp4'])[1].toLowerCase(), name = `video-${String(n).padStart(2, '0')}.${ext}`;
    say(`Salvando <b>${name}</b> (${mb.toFixed(1)} MB)...`);
    await writeFile(`assets/img/${slug}/${name}`, file);
    GB.vidSrc[`assets/img/${slug}/${name}`] = URL.createObjectURL(file);
    list.push(name); await vidRefresh(slug);
    say(`Vídeo <b>${name}</b> salvo (${mb.toFixed(1)} MB).${mb > 25 ? ' Arquivos grandes demoram para abrir no site, o ideal é até 20 MB.' : ''}`, true);
  }
  async function vidAct(slug, i, a) {
    const list = V()[slug]; if (!list || list[i] == null) return;
    if (a === 'del') {
      const x = list.splice(i, 1)[0], f = String(x.url || x);
      if (/^video-\d+\.\w+$/.test(f)) { try { const d = await dirOf(`assets/img/${slug}`, false); await d.removeEntry(f) } catch (e) {} }
      say('Vídeo removido.', true);
    } else if (a === 'rot') {
      const x = typeof list[i] === 'string' ? { url: list[i] } : list[i];
      if (x.vertical) delete x.vertical; else x.vertical = true;
      list[i] = Object.keys(x).length === 1 ? x.url : x;
    } else {
      const j = a === 'left' ? i - 1 : i + 1; if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
    }
    await vidRefresh(slug);
  }
  const vinput = document.createElement('input'); vinput.type = 'file'; vinput.accept = 'video/*'; vinput.hidden = true;
  let vidSlug = null;
  vinput.onchange = () => { if (vidSlug && vinput.files[0]) vidFile(vidSlug, vinput.files[0]).catch(galErr); vinput.value = '' };
  document.addEventListener('submit', e => {
    const f = e.target.closest('.vform'); if (!f) return; e.preventDefault();
    vidLink(f.closest('.vids').dataset.slug, f.querySelector('input[type=url]').value, f.querySelector('input[type=checkbox]').checked).catch(galErr);
  }, true);
  document.addEventListener('click', e => {
    const add = e.target.closest('.vadd'), btn = e.target.closest('.vctl button');
    if (!add && !btn) return;
    if (add && e.target.closest('.vform')) return;
    e.preventDefault(); e.stopPropagation();
    const slug = e.target.closest('.vids').dataset.slug;
    if (add) { vidSlug = slug; getRoot(true).then(() => vinput.click()).catch(galErr) }
    else vidAct(slug, +btn.closest('.vi').dataset.i, btn.dataset.a).catch(galErr);
  }, true);
  document.addEventListener('dragover', e => { const g = e.target.closest('.vids'); if (g) { e.preventDefault(); g.classList.add('drop') } });
  document.addEventListener('dragleave', e => { const g = e.target.closest('.vids'); if (g && !g.contains(e.relatedTarget)) g.classList.remove('drop') });
  document.addEventListener('drop', e => { const g = e.target.closest('.vids'); if (!g) return; e.preventDefault(); g.classList.remove('drop'); vidFile(g.dataset.slug, e.dataTransfer.files[0]).catch(galErr) });

  async function save(ph, file) {
    const base = ph.dataset.f; if (!base || !file || !file.type.startsWith('image/')) return;
    await getRoot(true);
    ph.classList.add('saving'); say(`Salvando <b>${base}.webp</b>...`);
    const { blob, w: cw, h: ch } = await encode(file), c = { width: cw, height: ch };
    await writeFile(base + '.webp', blob);
    let img = ph.querySelector('img');
    if (!img) { img = document.createElement('img'); ph.insertBefore(img, ph.lastElementChild) }
    img.onerror = null; img.src = URL.createObjectURL(blob); ph.classList.add('has'); ph.classList.remove('saving');
    say(`Salvo <b>${base}.webp</b> (${c.width} × ${c.height}, ${Math.round(blob.size / 1024)} KB)`, true);
  }

  const run = (ph, file) => save(ph, file).catch(e => { ph.classList.remove('saving'); if (e && e.name !== 'AbortError') say('Não deu para salvar. ' + (e.message || '')) });
  const input = document.createElement('input'); input.type = 'file'; input.accept = 'image/*'; input.hidden = true;
  let target = null;
  input.onchange = () => { if (target && input.files[0]) run(target, input.files[0]); input.value = '' };

  document.addEventListener('click', e => {
    const btn = e.target.closest('.edbtn'), ph = e.target.closest('.ph'); if (!ph) return;
    if (!btn && ph.closest('a')) return; // nos cards, clicar na imagem abre o case
    e.preventDefault(); e.stopPropagation(); target = ph;
    getRoot(true).then(() => input.click()).catch(() => {});
  }, true);
  /* botão "+ imagem / trocar" em cada bloco */
  const addBtns = () => document.querySelectorAll('.ph:not([data-edb])').forEach(ph => {
    ph.dataset.edb = 1; const b = document.createElement('button'); b.type = 'button'; b.className = 'edbtn'; ph.appendChild(b);
  });
  new MutationObserver(addBtns).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('dragover', e => { const ph = e.target.closest('.ph'); if (ph) { e.preventDefault(); ph.classList.add('drop') } });
  document.addEventListener('dragleave', e => { const ph = e.target.closest('.ph'); if (ph) ph.classList.remove('drop') });
  document.addEventListener('drop', e => {
    const ph = e.target.closest('.ph'); if (!ph) return; e.preventDefault(); ph.classList.remove('drop');
    run(ph, e.dataTransfer.files[0]);
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('editing');
    if (GB.drawGallery) document.querySelectorAll('.gal').forEach(g => GB.drawGallery(g.dataset.slug));
    if (GB.drawVideos) document.querySelectorAll('.vids').forEach(g => GB.drawVideos(g.dataset.slug));
    bar.innerHTML = `<b>Modo imagens</b><span class="edmsg"></span><button class="edpick">Escolher pasta do site</button><button class="edexit">Sair</button>`;
    document.body.append(bar, input, multi, vinput);
    bar.querySelector('.edexit').onclick = () => { set(false); location.href = location.pathname + location.search.replace(/[?&]edit=1/, '').replace(/^&/, '?') };
    addBtns();
    if (!window.showDirectoryPicker) { say('Abra no <b>Chrome</b> ou no <b>Edge</b> para salvar as imagens.'); bar.querySelector('.edpick').hidden = true; return }
    bar.querySelector('.edpick').onclick = () => { root = null; idb('readwrite', s => s.delete('root')).catch(() => {}); getRoot(true).catch(() => {}) };
    getRoot(false).then(h => say(h ? `Pasta <b>${h.name}</b> conectada. Clique num bloco ou arraste uma imagem.` : 'Clique num bloco para escolher a pasta <b>site</b> e depois a imagem.', !!h));
  });
})();
