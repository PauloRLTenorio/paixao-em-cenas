// A Paixão em Cenas — o "filme": toca sozinho, cena após cena, com câmera lenta sobre as pinturas,
// luz, sombra, tremor e som. O usuário só assiste (pode pausar, voltar, avançar, escolher capítulo).
import { ATOS, CENAS, CREDITOS } from './roteiro.js';
import { LIVRO, REFS, CAPS } from './refs.js';
import * as FX from './fx.js';
import { SVGS, ICONES } from './svg.js';
import * as SOM from './som.js';

const $ = (s) => document.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const FADE = 1.2;              // segundos de fusão entre cenas
const DUR_ATO = 4.8;           // abertura de capítulo

// ---------- sequência: abertura de cada capítulo + cenas ----------
const SEQ = [];
ATOS.forEach((a, k) => {
  SEQ.push({ tipo: 'ato', ato: k, dur: DUR_ATO, amb: 'silencio' });
  CENAS.filter((c) => c.ato === k).forEach((c) => SEQ.push({ tipo: 'cena', ...c }));
});
SEQ.forEach((c, i) => { c._i = i; });
const inicioAto = ATOS.map((_, k) => SEQ.findIndex((c) => c.ato === k));
const durAto = ATOS.map((_, k) => SEQ.filter((c) => c.ato === k).reduce((s, c) => s + c.dur, 0));
const DUR_TOTAL = SEQ.reduce((s, c) => s + c.dur, 0);

// ---------- elementos ----------
const palco = $('#palco'), camadasEl = [...document.querySelectorAll('.camada')];
const cv = { mult: $('#fx-mult'), luz: $('#fx-luz'), norm: $('#fx-norm') };
const tela = { mult: cv.mult.getContext('2d'), luz: cv.luz.getContext('2d'), norm: cv.norm.getContext('2d') };
const falas = $('#falas'), refEl = $('#ref'), barras = $('#barras'), aberturaEl = $('#abertura');
const calmoMQ = matchMedia('(prefers-reduced-motion: reduce)');
let calmo = localStorage.getItem('px.calmo') ? localStorage.getItem('px.calmo') === '1' : calmoMQ.matches;

// ---------- estado ----------
let idx = 0, tCena = 0, tocando = false, segurando = false, congelado = null, ultimo = performance.now(), relogio = 0;
let ativa = 0;                  // camada ativa (0/1)
const camadas = camadasEl.map((el) => ({ el, bg: el.querySelector('.fundo'), img: el.querySelector('img'), svgBox: el.querySelector('.svgbox'), cena: null, svg: null, t: 0, nat: [1, 1], est: null }));
const QFADE = 2.4;               // segundos de fusão entre quadros da mesma cena
const imagens = new Map();       // nome -> HTMLImageElement (carregada)
function carregar(nome) {
  if (!nome) return Promise.resolve();
  if (imagens.has(nome)) return imagens.get(nome).p;
  const im = new Image(); im.decoding = 'async'; im.src = `img/${nome}.webp`;
  im.p = new Promise((ok) => { im.onload = () => ok(im); im.onerror = () => ok(im); });
  imagens.set(nome, im); return im.p;
}
function preCarregar(i) { for (let k = i; k < Math.min(SEQ.length, i + 4); k++) { carregar(SEQ[k].img); (SEQ[k].quadros || []).forEach(([, n]) => carregar(n)); } }

// ---------- barras de progresso (uma por capítulo, como "stories") ----------
ATOS.forEach((a, k) => {
  const b = document.createElement('button');
  b.className = 'barra'; b.setAttribute('aria-label', `Capítulo ${a.n}: ${a.titulo}`); b.title = `${a.n} · ${a.titulo}`;
  b.innerHTML = '<i></i>'; b.addEventListener('click', (e) => { e.stopPropagation(); ir(inicioAto[k]); });
  barras.appendChild(b);
});
function atualizarBarras() {
  const c = SEQ[idx];
  [...barras.children].forEach((b, k) => {
    let p = 0;
    if (k < c.ato) p = 1;
    else if (k === c.ato) { let s = 0; for (let j = inicioAto[k]; j < idx; j++) s += SEQ[j].dur; p = (s + Math.min(tCena, c.dur)) / durAto[k]; }
    b.firstChild.style.transform = `scaleX(${p})`;
    b.classList.toggle('atual', k === c.ato);
  });
}

// ---------- câmera ----------
const easeCam = (u) => 0.65 * u + 0.35 * (0.5 - 0.5 * Math.cos(Math.PI * clamp(u)));
function escalaBase(nw, nh, W, H) {
  const contem = Math.min(W / nw, H / nh), cobre = Math.max(W / nw, H / nh);
  // tela em pé: cobre (a câmera passeia pela pintura); tela deitada: quase inteira, com fundo desfocado nas laterais
  return W / H < 1 ? cobre : Math.max(contem, Math.min(cobre, contem * 1.08));
}
function vista(cam, u, calmoK) {
  const e = easeCam(u), m = (a, b) => a + (b - a) * e;
  let [x0, y0, z0, x1, y1, z1] = cam || [0.5, 0.5, 1, 0.5, 0.5, 1.08];
  if (calmoK) { z0 = 1 + (z0 - 1) * 0.5; z1 = 1 + (z1 - 1) * 0.5; }
  // continua andando um pouco depois do fim (para a fusão não "congelar")
  const extra = Math.max(0, u - 1) * 0.4;
  return { x: m(x0, x1) + (x1 - x0) * extra, y: m(y0, y1) + (y1 - y0) * extra, z: m(z0, z1) + (z1 - z0) * extra };
}
function transformar(cm, u, W, H) {
  const [nw, nh] = cm.nat, s0 = escalaBase(nw, nh, W, H), v = vista(cm.cena.cam, u, calmo), s = s0 * Math.max(1, v.z);
  const iw = nw * s, ih = nh * s;
  let tx = W / 2 - v.x * iw, ty = H / 2 - v.y * ih;
  tx = iw >= W ? clamp(tx, W - iw, 0) : (W - iw) / 2;
  ty = ih >= H ? clamp(ty, H - ih, 0) : (H - ih) / 2;
  const [dx, dy] = FX.tremor(cm.cena, u, relogio, calmo);
  tx += dx; ty += dy;
  cm.img.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${s})`;
  // quadros: a mesma cena em outros momentos (imagens alinhadas), que surgem por fusão lenta
  if (cm.extras) cm.extras.forEach((x) => {
    x.el.style.transform = cm.img.style.transform;
    const k = clamp((u - x.u) * cm.cena.dur / QFADE);
    x.el.style.opacity = (k * k * (3 - 2 * k)).toFixed(3);
  });
  cm.mapa = (x, y) => [tx + x * iw, ty + y * ih];
}

// ---------- montar uma cena numa camada ----------
function montar(cm, c) {
  cm.cena = c; cm.t = 0; cm.est = FX.novoEstado(c);
  cm.el.className = 'camada ' + (c.fundo ? 'fundo-' + c.fundo : '') + (c.tipo === 'ato' ? ' fundo-preto' : '');
  cm.svgBox.innerHTML = ''; cm.svg = null;
  (cm.extras || []).forEach((x) => x.el.remove()); cm.extras = null;
  if (c.img) {
    const im = imagens.get(c.img);
    cm.img.src = `img/${c.img}.webp`; cm.img.hidden = false;
    cm.nat = im && im.naturalWidth ? [im.naturalWidth, im.naturalHeight] : [1200, 1500];
    cm.img.style.filter = c.clarear ? `contrast(1.06) saturate(0.92) sepia(0.08) brightness(${c.clarear})` : '';
    cm.img.style.width = cm.nat[0] + 'px'; cm.img.style.height = cm.nat[1] + 'px';
    cm.bg.style.backgroundImage = `url(img/${c.img}.webp)`;
    if (c.quadros) cm.extras = c.quadros.map(([u, nome]) => {
      const el = document.createElement('img'); el.alt = ''; el.draggable = false; el.src = `img/${nome}.webp`;
      el.style.cssText = cm.img.style.cssText; el.style.opacity = 0;
      cm.svgBox.before(el); return { u, el };
    });
  } else {
    cm.img.hidden = true; cm.img.removeAttribute('src');
    // abertura de capítulo: a primeira pintura do capítulo, bem desfocada e escura, ao fundo
    const prox = c.tipo === 'ato' ? SEQ.slice(c._i + 1).find((x) => x.img) : null;
    cm.bg.style.backgroundImage = prox ? `url(img/${prox.img}.webp)` : 'none';
  }
  if (c.svg && SVGS[c.svg]) { cm.svg = SVGS[c.svg](); cm.svgBox.appendChild(cm.svg.el); }
}

// ---------- falas ----------
let falasCena = -1;
function montarFalas(c) {
  falas.innerHTML = ''; falasCena = c._i;
  (c.l || []).forEach(([u, txt, est], k) => {
    const p = document.createElement('p');
    p.className = 'fala fala-' + (est || 'c'); p.dataset.u = u;
    p.dataset.ate = (c.l[k + 1] ? c.l[k + 1][0] : 1.2);
    if (est === 'q') p.innerHTML = `<span class="aspas">“</span>${txt}<span class="aspas">”</span>`;
    else p.textContent = txt;
    falas.appendChild(p);
  });
  if (c.ref && REFS[c.ref]) {
    const [pg, par] = REFS[c.ref];
    refEl.href = `${LIVRO}${pg}#${par}`; refEl.querySelector('span').textContent = `VJ ${c.ref}`; refEl.hidden = false;
  } else refEl.hidden = true;
}
function atualizarFalas(c, u) {
  if (falasCena !== c._i) montarFalas(c);
  const fim = 1 - 0.9 / c.dur;    // some ~0,9 s antes do fim
  [...falas.children].forEach((p) => {
    const a = +p.dataset.u, ate = +p.dataset.ate;
    // cada fala dá lugar à seguinte; a última fica até o fim da cena
    const dentro = u >= a && u < Math.min(ate, fim);
    p.classList.toggle('on', dentro);
  });
}

// ---------- abertura de capítulo ----------
function mostrarAbertura(c) {
  const a = ATOS[c.ato];
  aberturaEl.innerHTML = `<svg viewBox="0 0 100 100" class="icone" aria-hidden="true">${ICONES[a.icone]}</svg><p class="num">Capítulo ${a.n}</p><h2>${a.titulo}</h2>`;
  aberturaEl.classList.add('on');
}

// ---------- navegação ----------
function ir(i, { suave = true } = {}) {
  i = clamp(i, 0, SEQ.length - 1);
  idx = i; tCena = 0;
  const c = SEQ[i];
  preCarregar(i);
  const prox = camadas[1 - ativa];
  Promise.all([carregar(c.img), ...(c.quadros || []).map(([, n]) => carregar(n))]).then(() => {
    if (idx !== i) return;
    montar(prox, c);
    camadas[ativa].el.classList.remove('ativa'); prox.el.classList.add('ativa');
    prox.el.style.transitionDuration = suave ? FADE + 's' : '0s'; camadas[ativa].el.style.transitionDuration = suave ? FADE + 's' : '0s';
    ativa = 1 - ativa;
    if (c.tipo === 'ato') { mostrarAbertura(c); SOM.tocar('sino'); } else aberturaEl.classList.remove('on');
    SOM.ambiente(c.amb || 'silencio');
    c._sons = (c.sons || []).map(([u, n]) => ({ u, n, feito: false }));
    montarFalas(c);
  });
  document.body.classList.toggle('no-fim', false);
  if (location.hash !== '#' + i) history.replaceState(null, '', '#' + i);
}
function proxima() { if (idx < SEQ.length - 1) ir(idx + 1); else fim(); }
function anterior() { ir(tCena > 2.5 ? idx : idx - 1); }
function fim() { tocando = false; document.body.classList.add('no-fim'); $('#tela-fim').hidden = false; SOM.ambiente('aurora'); atualizarBotao(); }

// ---------- laço principal ----------
function redimensionar() {
  const dpr = Math.min(2, devicePixelRatio || 1), r = palco.getBoundingClientRect();
  for (const k in cv) { cv[k].width = Math.round(r.width * dpr); cv[k].height = Math.round(r.height * dpr); tela[k].setTransform(dpr, 0, 0, dpr, 0, 0); }
}
addEventListener('resize', redimensionar);

function quadro(agora) {
  const dt = Math.min(0.5, (agora - ultimo) / 1000); ultimo = agora;
  const andando = tocando && !segurando && !document.hidden;
  if (andando) { tCena += dt; relogio += dt; }
  const c = SEQ[idx];
  if (congelado != null) { tCena = congelado * c.dur; }
  const r = palco.getBoundingClientRect(), W = r.width, H = r.height;
  // camada ativa e (durante a fusão) a anterior
  camadas.forEach((cm, k) => {
    if (!cm.cena) return;
    const u = cm === camadas[ativa] ? tCena / cm.cena.dur : 1 + (andando ? (cm.t += dt) : cm.t) / cm.cena.dur;
    if (cm.cena.img) transformar(cm, u, W, H);
    if (cm.svg) cm.svg.quadro(clamp(u), relogio);
  });
  const cm = camadas[ativa];
  if (cm.cena === c) {
    const u = tCena / c.dur;
    for (const k in tela) tela[k].clearRect(0, 0, W, H);
    const kIn = clamp(tCena / 1.0) * clamp((c.dur - tCena) / 0.8 + 0.25);
    if (c.tipo === 'cena') FX.desenhar(tela, W, H, c, cm.est, u, relogio, cm.mapa || ((x, y) => [x * W, y * H]), kIn, calmo, (n) => SOM.tocar(n));
    for (const s of c._sons || []) if (!s.feito && u >= s.u) { s.feito = true; if (andando || congelado == null) SOM.tocar(s.n); }
    atualizarFalas(c, u);
    atualizarBarras();
    if (c.tipo === 'ato' && u > 0.82) aberturaEl.classList.remove('on');
    if (andando && tCena >= c.dur && congelado == null) proxima();
  }
  requestAnimationFrame(quadro);
}

// ---------- controles ----------
const btnPlay = $('#btn-play'), btnSom = $('#btn-som');
function atualizarBotao() {
  btnPlay.textContent = tocando ? '❚❚' : '▶'; btnPlay.setAttribute('aria-label', tocando ? 'Pausar' : 'Continuar');
  document.body.classList.toggle('pausado', !tocando);
  const s = SOM.estaLigado(); btnSom.textContent = s ? '🔊' : '🔇'; btnSom.setAttribute('aria-label', s ? 'Desligar som' : 'Ligar som');
}
let travaTela = null;
async function manterAcesa(sim) {
  try { if (sim && 'wakeLock' in navigator && !travaTela) { travaTela = await navigator.wakeLock.request('screen'); travaTela.addEventListener('release', () => { travaTela = null; }); } else if (!sim && travaTela) { travaTela.release(); travaTela = null; } } catch (e) {}
}
function tocar(sim) {
  tocando = sim; SOM.pausar(!sim); manterAcesa(sim); atualizarBotao();
  if (sim) { $('#tela-fim').hidden = true; document.body.classList.remove('no-fim'); }
}
function piscar(simbolo) { const e = $('#piscar'); e.textContent = simbolo; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }

btnPlay.addEventListener('click', (e) => { e.stopPropagation(); tocar(!tocando); });
btnSom.addEventListener('click', (e) => { e.stopPropagation(); SOM.ligar(!SOM.estaLigado()); if (SOM.estaLigado()) { const a = SEQ[idx].amb; SOM.ambiente('silencio'); SOM.ambiente(a || 'silencio'); } localStorage.setItem('px.som', SOM.estaLigado() ? '1' : '0'); atualizarBotao(); });
$('#btn-ant').addEventListener('click', (e) => { e.stopPropagation(); anterior(); });
$('#btn-prox').addEventListener('click', (e) => { e.stopPropagation(); proxima(); });
$('#btn-menu').addEventListener('click', (e) => { e.stopPropagation(); abrirMenu(true); });
$('#btn-tela').addEventListener('click', (e) => {
  e.stopPropagation();
  const d = document.documentElement;
  if (document.fullscreenElement) document.exitFullscreen(); else (d.requestFullscreen || d.webkitRequestFullscreen || (() => {})).call(d);
});
if (!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) $('#btn-tela').hidden = true;
refEl.addEventListener('click', (e) => { e.stopPropagation(); tocar(false); });

// toque na tela: esquerda volta, direita avança, meio pausa; segurar pausa enquanto segura (como nos stories)
let toqueIni = 0, toqueTimer = null;
palco.addEventListener('pointerdown', (e) => {
  if (e.button > 0 || !document.body.classList.contains('assistindo')) return;
  toqueIni = performance.now();
  toqueTimer = setTimeout(() => { segurando = true; document.body.classList.add('segurando'); SOM.pausar(true); }, 280);
});
function soltar(e) {
  clearTimeout(toqueTimer);
  if (!toqueIni) return;
  const curto = performance.now() - toqueIni < 280; toqueIni = 0;
  if (segurando) { segurando = false; document.body.classList.remove('segurando'); if (tocando) SOM.pausar(false); return; }
  if (!curto || e.type !== 'pointerup') return;
  const x = e.clientX / innerWidth;
  if (x < 0.28) { anterior(); piscar('⟲'); } else if (x > 0.72) { proxima(); piscar('⟳'); } else { tocar(!tocando); piscar(tocando ? '▶' : '❚❚'); }
}
palco.addEventListener('pointerup', soltar); palco.addEventListener('pointercancel', soltar); palco.addEventListener('pointerleave', soltar);
palco.addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('keydown', (e) => {
  if (!document.body.classList.contains('assistindo')) return;
  if (e.key === ' ' || e.key === 'k') { e.preventDefault(); tocar(!tocando); }
  else if (e.key === 'ArrowRight') proxima(); else if (e.key === 'ArrowLeft') anterior();
  else if (e.key === 'm') btnSom.click(); else if (e.key === 'f') $('#btn-tela').click();
  else if (e.key === 'Escape') abrirMenu(false);
});
document.addEventListener('visibilitychange', () => { if (document.hidden && tocando) tocar(false); });

// ---------- menu de capítulos ----------
const menu = $('#menu');
function abrirMenu(sim) { menu.hidden = !sim; if (sim) { tocar(false); menu.querySelector('button').focus(); } }
function listaCapitulos(onde, aoEscolher) {
  ATOS.forEach((a, k) => {
    const b = document.createElement('button');
    b.className = 'cap'; b.innerHTML = `<b>${a.n}</b><span>${a.titulo}</span>`;
    b.addEventListener('click', () => aoEscolher(k));
    onde.appendChild(b);
  });
}
listaCapitulos($('#menu-caps'), (k) => { abrirMenu(false); ir(inicioAto[k], { suave: false }); tocar(true); });
$('#menu-fechar').addEventListener('click', () => { abrirMenu(false); tocar(true); });
const chkCalmo = $('#chk-calmo'); chkCalmo.checked = calmo;
chkCalmo.addEventListener('change', () => { calmo = chkCalmo.checked; localStorage.setItem('px.calmo', calmo ? '1' : '0'); });
$('#creditos').textContent = CREDITOS;
const [pg12, par12] = CAPS['12'];
document.querySelectorAll('.link-livro').forEach((a) => { a.href = `${LIVRO}${pg12}#${par12}`; });

// ---------- tela inicial ----------
function comecar(k, comSom) {
  SOM.iniciar(); SOM.ligar(comSom); localStorage.setItem('px.som', comSom ? '1' : '0');
  document.body.classList.add('assistindo');
  $('#inicio').classList.add('sai');
  setTimeout(() => { $('#inicio').hidden = true; }, 900);
  ir(inicioAto[k], { suave: true }); tocar(true);
  if (!localStorage.getItem('px.dica')) { localStorage.setItem('px.dica', '1'); const d = $('#dica'); d.hidden = false; setTimeout(() => d.classList.add('sai'), 5200); setTimeout(() => { d.hidden = true; }, 6200); }
}
$('#ver-som').addEventListener('click', () => comecar(0, true));
$('#ver-mudo').addEventListener('click', () => comecar(0, false));
listaCapitulos($('#inicio-caps'), (k) => comecar(k, localStorage.getItem('px.som') !== '0'));
$('#duracao').textContent = `≈ ${Math.round(DUR_TOTAL / 60)} minutos`;
$('#de-novo').addEventListener('click', () => { $('#tela-fim').hidden = true; ir(0); tocar(true); });

// ---------- começo ----------
redimensionar();
preCarregar(0);
requestAnimationFrame(quadro);
// #N no endereço abre direto na cena N (para conferir), sem tela inicial
const h = parseInt(location.hash.slice(1), 10);
if (!Number.isNaN(h) && location.hash.length > 1) { document.body.classList.add('assistindo'); $('#inicio').hidden = true; ir(h, { suave: false }); tocar(false); }

// para conferir no console: PX.ir(n), PX.congelar(u) (0–1; sem valor solta), PX.info()
window.PX = {
  ir: (i) => ir(i, { suave: false }),
  congelar: (u) => { congelado = u == null ? null : u; },
  info: () => ({ cenas: SEQ.length, duracao: Math.round(DUR_TOTAL), idx, cena: SEQ[idx] }),
  seq: SEQ,
};
