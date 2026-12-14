// A Paixão em Cenas — v2. Um filme contínuo: tomadas de vídeo (com o som delas) e sequências de quadros,
// em fusão; balões de fala presos a quem fala; legendas curtas; trilha musical por baixo, que abaixa nas falas.
// capítulo pela URL: ?cap=14 (sem nada = 13). Cada capítulo tem o seu js/capNN.js
const CAPS = [12, 13, 14, 15, 16, 17];
const pedido = Number(new URLSearchParams(location.search).get('cap'));
const NCAP = CAPS.includes(pedido) ? pedido : 13;
const { CAPITULO, TOMADAS } = await import(`./cap${NCAP}.js?v=27`);

const $ = (s) => document.querySelector(s);
const quadro = $('#quadro'), baloes = $('#baloes'), legenda = $('#legenda'), barraI = $('#barra i');
const camadas = [...document.querySelectorAll('.camada')];
const VERSAO = '?v=4';                  // mude ao trocar arquivos em media/, para o navegador não usar o antigo guardado
const FUSAO = 0.9;                         // segundos de fusão entre tomadas
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

// duração de cada tomada e início no filme
let total = 0;
TOMADAS.forEach((t) => {
  if (t.q) { t.segs = Array.isArray(t.seg) ? t.seg : t.q.map(() => t.seg); t.marcas = [0]; t.segs.forEach((d) => t.marcas.push(t.marcas.at(-1) + d)); }
  t.dur = t.v ? (t.fim - (t.ini || 0)) : t.marcas.at(-1);
  t.inicio = total; total += t.dur;
});
// cada balão some antes de a imagem dele começar a se misturar com a próxima (ou antes da próxima tomada)
TOMADAS.forEach((t, i) => {
  const fimTomada = t.dur - (TOMADAS[i + 1]?.fusao ?? FUSAO);
  (t.bal || []).forEach((b) => {
    let lim = i === TOMADAS.length - 1 ? t.dur : fimTomada;
    if (t.q) {
      const k = t.marcas.findIndex((m, j) => j > 0 && b.t < m) - 1;
      if (k < t.q.length - 1) lim = Math.min(lim, t.marcas[k + 1] - Math.min(t.mistura ?? 1.2, t.segs[k] * 0.5));
    }
    b.fim = Math.min(b.t + b.d, lim - 0.45);   // 0,45 s = tempo do balão sumir
  });
  (t.leg || []).forEach((l) => { l.fim = Math.min(l.t + l.d, (i === TOMADAS.length - 1 ? t.dur : fimTomada) - 0.35); });
});

// ---------- trilha (Web Audio: o volume funciona também no iPhone) ----------
let ctx = null, ganho = null, trilha = null;
function prepararTrilha() {
  if (ctx || !CAPITULO.trilha) return;
  trilha = new Audio(`media/${CAPITULO.trilha}${VERSAO}`); trilha.loop = true; trilha.preload = 'auto'; trilha.crossOrigin = 'anonymous';
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  ganho = ctx.createGain(); ganho.gain.value = 0;
  ctx.createMediaElementSource(trilha).connect(ganho).connect(ctx.destination);
}
function volumeTrilha(v, seg = 1.5) {
  if (!ganho) return;
  const g = ganho.gain, agora = ctx.currentTime;
  g.cancelScheduledValues(agora); g.setValueAtTime(g.value, agora); g.linearRampToValueAtTime(v * (CAPITULO.volTrilha || 0.5), agora + seg);
}

// ---------- montar uma tomada numa camada ----------
function montar(cm, t) {
  cm.innerHTML = ''; cm.t = t; cm.vid = null; cm.imgs = null;
  const mov = document.createElement('div'); mov.className = 'mov'; cm.appendChild(mov); cm.mov = mov;
  if (t.v) {
    const v = document.createElement('video');
    v.src = `media/${t.v}.mp4${VERSAO}#t=${t.ini || 0}`; v.playsInline = true; v.preload = 'auto'; v.muted = !somLigado; v.volume = t.vol ?? 1;
    v.setAttribute('playsinline', ''); mov.appendChild(v); cm.vid = v;
  } else {
    cm.imgs = t.q.map((n) => { const im = document.createElement('img'); im.src = `media/${n}.webp${VERSAO}`; im.alt = ''; mov.appendChild(im); return im; });
  }
  cm.balos = (t.bal || []).map((b) => {
    const el = document.createElement('div');
    el.className = 'balao' + (b.cima ? ' cima' : '') + (b.quem === 'anjo' ? ' anjo' : '');
    el.textContent = b.txt;
    // (x, y) = onde fica a boca de quem fala; o balão se abre acima (ou abaixo, com "cima") e a ponta aponta para lá
    // lado: 'd' = balão se abre para a direita do ponto, 'e' = para a esquerda (para não cobrir o rosto)
    const esq = b.lado ? b.lado === 'd' : b.x < 0.6;
    el.style.left = esq ? `calc(${b.x * 100}% - 3 * var(--q))` : 'auto';
    el.style.right = esq ? 'auto' : `calc(${(1 - b.x) * 100}% - 3 * var(--q))`;
    if (b.cima) el.style.top = `calc(${b.y * 100}% + 2.4 * var(--q))`; else el.style.bottom = `calc(${(1 - b.y) * 100}% + 2.4 * var(--q))`;
    el.style.setProperty('--cx', esq ? 'calc(1.8 * var(--q))' : 'calc(100% - 4.2 * var(--q))');
    el.style.setProperty('--ponta', esq ? '10%' : '90%');
    el.style.setProperty('--ox', esq ? '0%' : '100%');
    baloes.appendChild(el); const o = { b, el }; caberNaTela(o); return o;
  });
}
// em tela pequena (celular) o balão fica mais largo que o previsto: puxa-o para dentro da tela
// e move a ponta para que continue apontando para quem fala
// celular em pé: um balão pode ter posição própria em b.cel ({ x, y, lado, cima }), quando a normal cobriria um rosto
const emPe = matchMedia('(orientation: portrait)');
const posDe = (b) => (emPe.matches && b.cel ? { ...b, ...b.cel } : b);
function caberNaTela({ b: b0, el }) {
  posBaloes();
  const b = posDe(b0);
  el.classList.toggle('cima', !!b.cima);
  el.style.top = b.cima ? `calc(${b.y * 100}% + 2.4 * var(--q))` : 'auto';
  if (b.cima) el.style.bottom = 'auto';
  const W = quadro.clientWidth; if (!W) return;
  const esq = b.lado ? b.lado === 'd' : b.x < 0.6;
  // largura natural do balão (sem a borda da tela apertando), depois fixa
  el.style.width = ''; el.style.left = '0px'; el.style.right = 'auto';
  const w = el.offsetWidth; el.style.width = `${w}px`;
  const ax = b.x * W, base = esq ? ax - 0.03 * W : ax + 0.03 * W - w, m = Math.max(4, W * 0.012);
  const nl = Math.max(m, Math.min(base, W - w - m));
  el.style.left = `${nl}px`;
  // nunca passa da borda de cima da tela: se passaria, desce o balão o necessário
  if (!b.cima) {
    el.style.bottom = `calc(${(1 - b.y) * 100}% + 2.4 * var(--q))`;
    const topo = baloes.getBoundingClientRect().top + el.offsetTop;
    if (topo < m) el.style.bottom = `${parseFloat(getComputedStyle(el).bottom) - (m - topo)}px`;
  }
  if (Math.abs(nl - base) < 1) {
    el.style.setProperty('--cx', esq ? 'calc(1.8 * var(--q))' : 'calc(100% - 4.2 * var(--q))');
    el.style.setProperty('--ponta', esq ? '10%' : '90%');
    el.style.setProperty('--ox', esq ? '0%' : '100%');
    return;
  }
  const tw = W * 0.024;
  const cx = Math.max(tw * 0.5, Math.min(ax - nl - tw / 2, w - tw * 1.5));
  el.style.setProperty('--cx', `${cx}px`);
  el.style.setProperty('--ponta', `${Math.max(0, Math.min(100, ((ax - nl - cx) / tw) * 100))}%`);
  el.style.setProperty('--ox', `${((ax - nl) / w) * 100}%`);
}
// a camada dos balões acompanha o quadro (mesma posição e tamanho)
function posBaloes() {
  const r = quadro.getBoundingClientRect();
  Object.assign(baloes.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  baloes.style.setProperty('--q', `${r.width / 100}px`);
}
posBaloes();
addEventListener('resize', () => { posBaloes(); camadas.forEach((c) => (c.balos || []).forEach(caberNaTela)); });
function limpar(cm) {
  if (cm.vid) { cm.vid.pause(); cm.vid.removeAttribute('src'); cm.vid.load(); }
  (cm.balos || []).forEach((x) => x.el.remove()); cm.balos = null; cm.innerHTML = ''; cm.t = null;
}

// ---------- estado ----------
let idx = -1, ativa = 0, tocando = false, somLigado = true, eQ = 0, ultimo = 0, proxPronta = false;
function tempoDe(cm) { return cm.vid ? cm.vid.currentTime - (cm.t.ini || 0) : cm.e || 0; }

function iniciar(i) {
  const cm = camadas[ativa], t = TOMADAS[i];
  idx = i; cm.e = 0; proxPronta = false;
  cm.style.setProperty('--fusao', (t.fusao ?? FUSAO) + 's'); cm.classList.add('on');
  if (cm.vid) { cm.vid.currentTime = t.ini || 0; if (tocando) tocarVideo(cm.vid); }
  volumeTrilha(t.mus ?? 0.6, t.musSeg ?? 2);
  location.replace('#' + (i + 1));
}
// toca o vídeo; se o navegador recusar com som (iPhone/Safari), toca sem som em vez de travar
function tocarVideo(v) {
  if (!v) return;
  v.play().catch(() => { if (!tocando) return; v.muted = true; v.play().catch(() => {}); });
}
// deixa a próxima tomada montada (e carregando) na camada que não está à vista
function prepararProxima() {
  const prox = TOMADAS[idx + 1], outra = camadas[1 - ativa];
  if (prox && outra.t !== prox && !outra.classList.contains('on')) { limpar(outra); montar(outra, prox); }
}
// passa para a próxima tomada: a nova surge por cima enquanto a velha some; só depois a velha recebe a seguinte
function trocar() {
  const velha = camadas[ativa], t = TOMADAS[idx + 1];
  ativa = 1 - ativa;
  if (camadas[ativa].t !== t) { limpar(camadas[ativa]); montar(camadas[ativa], t); }
  iniciar(idx + 1);
  (velha.balos || []).forEach((x) => x.el.classList.remove('on'));
  velha.classList.remove('on');
  const n = idx;
  setTimeout(() => { if (idx === n && velha !== camadas[ativa]) prepararProxima(); }, ((t.fusao ?? FUSAO) + 0.2) * 1000);
}
function irPara(i) {
  i = clamp(i, 0, TOMADAS.length - 1);
  camadas.forEach((c) => { c.classList.remove('on'); limpar(c); });
  ativa = 0; montar(camadas[0], TOMADAS[i]); iniciar(i); prepararProxima();
}

// ---------- quadro a quadro ----------
function quadroDaTomada(cm, e) {
  const t = cm.t; if (!t) return;
  const u = clamp(e / t.dur);
  // câmera lenta (zoom e deslocamento), também por cima dos vídeos
  const [x0, y0, z0, x1, y1, z1] = t.cam || [0.5, 0.5, 1, 0.5, 0.5, t.v ? 1 : 1.06];
  const z = z0 + (z1 - z0) * u, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u;
  cm.mov.style.transform = `scale(${z}) translate(${(0.5 - x) * 100 * (1 - 1 / z)}%, ${(0.5 - y) * 100 * (1 - 1 / z)}%)`;
  if (cm.imgs) {
    // quadro atual k e a fração dentro dele; nos últimos ~1,2 s o próximo quadro surge por cima
    let k = t.marcas.findIndex((m, j) => j > 0 && e < m) - 1; if (k < 0) k = t.q.length;
    const d = t.segs[k] || 1, ini = t.marcas[k] || 0, fus = Math.min(t.mistura ?? 1.2, d * 0.5);
    const a = suave((e - (ini + d - fus)) / fus);
    cm.imgs.forEach((im, j) => { im.style.opacity = j === k ? 1 : (j === k + 1 ? a : (j < k && j === cm.imgs.length - 1 ? 1 : 0)); });
    if (k >= cm.imgs.length) cm.imgs[cm.imgs.length - 1].style.opacity = 1;
  }
  (cm.balos || []).forEach((o) => {
    const on = e >= o.b.t && e < o.b.fim;
    if (on && !o.el.classList.contains('on')) caberNaTela(o);   // mede de novo na hora de aparecer (fontes já carregadas)
    o.el.classList.toggle('on', on);
  });
}

function falas(t, e) {
  const l = (t.leg || []).find((x) => e >= x.t && e < x.fim);
  const txt = l ? l.txt : '';
  if (legenda.dataset.txt !== txt) {
    legenda.dataset.txt = txt;
    const velhos = [...legenda.querySelectorAll('span')];
    velhos.forEach((v) => { v.classList.remove('on'); v.classList.add('sai'); setTimeout(() => v.remove(), 320); });
    if (txt) { const s = document.createElement('span'); s.textContent = txt; if (l.grande) s.className = 'grande'; legenda.appendChild(s);
      setTimeout(() => { if (s.isConnected) s.classList.add('on'); }, velhos.length ? 360 : 40); }
  }
}

function laco(agora) {
  const dt = Math.min(0.25, (agora - ultimo) / 1000); ultimo = agora;
  let cm = camadas[ativa];
  if (!cm.t && idx >= 0 && $('#inicio').hidden && $('#tela-fim').hidden) { montar(cm, TOMADAS[idx]); iniciar(idx); }
  const t = cm.t;
  if (t) {
    if (!cm.vid && tocando) cm.e = (cm.e || 0) + dt;
    const e = tempoDe(cm);
    quadroDaTomada(cm, e);
    const outra = camadas[1 - ativa]; if (outra.t && outra.classList.contains('on')) quadroDaTomada(outra, tempoDe(outra));
    falas(t, e);
    document.body.classList.toggle('esperando', !!(cm.vid && tocando && cm.vid.readyState < 3));
    barraI.style.transform = `scaleX(${(t.inicio + Math.min(e, t.dur)) / total})`;
    if (tocando && e >= t.dur - (TOMADAS[idx + 1]?.fusao ?? FUSAO)) {
      if (idx < TOMADAS.length - 1) trocar(); else if (e >= t.dur) fim();
    }
  }
  requestAnimationFrame(laco);
}

// ---------- tocar / pausar ----------
function tocar(sim) {
  tocando = sim; document.body.classList.toggle('pausado', !sim);
  const cm = camadas[ativa];
  if (cm.vid) sim ? tocarVideo(cm.vid) : cm.vid.pause();
  if (trilha) sim ? trilha.play().catch(() => {}) : trilha.pause();
  $('#b-play').textContent = sim ? '❚❚' : '▶';
}
function fim() {
  tocando = false; volumeTrilha(0, 4);
  $('#escuro').style.opacity = 1;
  setTimeout(() => { $('#tela-fim').hidden = false; if (trilha) trilha.pause(); }, 1600);
}

function comecar(i = 0) {
  $('#inicio').hidden = true;
  prepararTrilha(); if (ctx && ctx.state === 'suspended') ctx.resume();
  $('#escuro').style.opacity = 0;
  irPara(i); tocar(true);
  if (trilha) trilha.play().catch(() => {});
  if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {});
}

// toques: um toque mostra os controles e pausa/continua; duplo toque nas laterais volta/avança 10 s
let esconder = 0;
quadro.parentElement.addEventListener('click', (e) => {
  if (e.target.closest('#controles') || !$('#inicio').hidden || !$('#tela-fim').hidden) return;
  tocar(!tocando); document.body.classList.add('mostrar');
  clearTimeout(esconder); esconder = setTimeout(() => document.body.classList.remove('mostrar'), 2500);
});
$('#b-play').addEventListener('click', () => tocar(!tocando));
$('#b-volta').addEventListener('click', () => irPara(idx - 1));
$('#b-frente').addEventListener('click', () => irPara(idx + 1));
$('#b-som').addEventListener('click', () => {
  somLigado = !somLigado; camadas.forEach((c) => { if (c.vid) c.vid.muted = !somLigado; });
  if (trilha) trilha.muted = !somLigado; $('#b-som').textContent = somLigado ? '🔊' : '🔇';
});
$('#b-tela').addEventListener('click', () => {
  const d = document.documentElement;
  if (document.fullscreenElement) document.exitFullscreen(); else (d.requestFullscreen || d.webkitRequestFullscreen || (() => {})).call(d);
  screen.orientation?.lock?.('landscape').catch(() => {});
});
document.addEventListener('keydown', (e) => {
  if (!$('#inicio').hidden) return;
  if (e.key === ' ' || e.key === 'k') { e.preventDefault(); tocar(!tocando); }
  if (e.key === 'ArrowRight') irPara(idx + 1);
  if (e.key === 'ArrowLeft') irPara(idx - 1);
});
$('#comecar').addEventListener('click', () => comecar(0));
$('#de-novo').addEventListener('click', () => { $('#tela-fim').hidden = true; comecar(0); });
document.addEventListener('visibilitychange', () => { if (document.hidden && tocando) tocar(false); });

// textos fixos
$('#cap-n').textContent = `Capítulo ${CAPITULO.n}`;
$('#cap-t').textContent = CAPITULO.titulo;
$('#cap-d').textContent = CAPITULO.descricao;
$('#livro').href = CAPITULO.livro; $('#livro2').href = CAPITULO.livro;
document.title = `Cap. ${CAPITULO.n}: ${CAPITULO.titulo} · Vida de Jesus em Cenas`;
$('#fim-n').textContent = `Fim do capítulo ${CAPITULO.n}`;
$('#fim-t').textContent = CAPITULO.fim?.titulo || '';
$('#fim-d').textContent = CAPITULO.fim?.texto || '';
const prox = CAPS[CAPS.indexOf(NCAP) + 1];
if (prox) { const a = $('#proximo'); a.href = `?cap=${prox}`; a.hidden = false; }
$('#duracao').textContent = `≈ ${Math.round(total / 60)} min`;
// pré-carrega o 1º vídeo
montar(camadas[0], TOMADAS[0]);
requestAnimationFrame((t) => { ultimo = t; laco(t); });

// conferência: PX.ir(n), PX.info()
window.PX = { ir: (n) => { $('#inicio').hidden = true; $('#escuro').style.opacity = 0; irPara(n); tocar(true); }, info: () => ({ idx, e: tempoDe(camadas[ativa]), total }), pausar: () => tocar(false),
  ver: (i, e) => { $('#inicio').hidden = true; $('#escuro').style.opacity = 0; irPara(i); tocar(false); const cm = camadas[ativa]; if (cm.vid) cm.vid.currentTime = (cm.t.ini || 0) + e; else cm.e = e; } };
