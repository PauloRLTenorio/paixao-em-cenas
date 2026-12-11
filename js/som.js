// A Paixão em Cenas — trilha sintetizada no navegador (Web Audio): nenhum arquivo de áudio.
// Ambientes trocam com fade (2,5 s). Acordes longos e escuros na noite; murmúrio de multidão; vento no Calvário;
// trovões nas trevas; silêncio total quando "no Céu se faz silêncio"; acorde de glória na ressurreição.
let ctx = null, mestre = null, bus = null, ligado = false, atual = null, nomeAtual = '';
const timers = new Set();
const sorte = (a, b) => a + Math.random() * (b - a);
const nota = (n) => 440 * 2 ** ((n - 69) / 12);   // MIDI -> Hz

function garantir() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
  mestre = ctx.createGain(); mestre.gain.value = 0;
  bus = ctx.createGain(); bus.gain.value = 1;
  // reverberação simples (resposta ao impulso sintética) para dar espaço
  const rev = ctx.createConvolver(), len = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6; }
  rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = 0.35;
  bus.connect(comp); bus.connect(rev); rev.connect(rg); rg.connect(comp); comp.connect(mestre); mestre.connect(ctx.destination);
  return ctx;
}
function depois(fn, ms, dono) { const h = setTimeout(() => { timers.delete(h); fn(); }, ms); timers.add(h); dono && dono.timers.push(h); }

function bufRuido(seg, marrom) {
  const b = ctx.createBuffer(1, ctx.sampleRate * seg, ctx.sampleRate), d = b.getChannelData(0); let u = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (marrom) { u = (u + 0.02 * w) / 1.02; d[i] = u * 3.5; } else d[i] = w; }
  return b;
}
let _br, _bm;
function fonteRuido(marrom = true) { const s = ctx.createBufferSource(); s.buffer = marrom ? (_bm ||= bufRuido(6, true)) : (_br ||= bufRuido(4, false)); s.loop = true; return s; }

// ── camadas de um ambiente ──
function camada() { const g = ctx.createGain(); g.gain.value = 0; g.connect(bus); return { g, paradas: [], timers: [], vivo: true }; }
function pad(cam, acordes, { vol = 0.05, corte = 900, troca = 9, tipo = 'sawtooth' } = {}) {
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = corte; lp.Q.value = 0.3;
  const env = ctx.createGain(); env.gain.value = vol; lp.connect(env); env.connect(cam.g);
  const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.07; lg.gain.value = corte * 0.25; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
  const vozes = [];
  for (let i = 0; i < 4; i++) for (const det of [-6, 6]) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.detune.value = det; g.gain.value = 0.25;
    o.connect(g); g.connect(lp); o.start(); vozes.push({ o, i });
  }
  let k = 0;
  const muda = () => {
    if (!cam.vivo) return;
    const ac = acordes[k++ % acordes.length], t = ctx.currentTime;
    vozes.forEach(({ o, i }) => o.frequency.setTargetAtTime(nota(ac[i % ac.length]), t, 1.6));
    depois(muda, troca * 1000, cam);
  };
  muda();
  cam.paradas.push(() => { lfo.stop(); vozes.forEach(({ o }) => o.stop()); });
}
function vento(cam, vol = 0.08, freq = 500) {
  const s = fonteRuido(true), f = ctx.createBiquadFilter(), g = ctx.createGain();
  f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8; g.gain.value = vol * 0.4;
  s.connect(f); f.connect(g); g.connect(cam.g); s.start();
  const sopra = () => {
    if (!cam.vivo) return;
    const t = ctx.currentTime, d = sorte(3, 7);
    g.gain.setTargetAtTime(vol * sorte(0.4, 1.2), t, d / 3); f.frequency.setTargetAtTime(freq * sorte(0.6, 1.6), t, d / 2);
    depois(sopra, d * 1000, cam);
  };
  sopra(); cam.paradas.push(() => s.stop());
}
function grilos(cam, vol = 0.018) {
  const s = fonteRuido(false), bp = ctx.createBiquadFilter(), g = ctx.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 4600; bp.Q.value = 6; g.gain.value = 0; s.connect(bp); bp.connect(g); g.connect(cam.g); s.start();
  const trina = () => {
    if (!cam.vivo) return;
    const t = ctx.currentTime, n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) { const t0 = t + i * 0.09; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012); g.gain.linearRampToValueAtTime(0, t0 + 0.05); }
    depois(trina, sorte(900, 3200), cam);
  };
  trina(); cam.paradas.push(() => s.stop());
}
// murmúrio de multidão: vários "falatórios" de ruído com formantes que sobem e descem
function multidao(cam, vol = 0.06, agitacao = 1) {
  for (let i = 0; i < 4; i++) {
    const s = fonteRuido(false), f1 = ctx.createBiquadFilter(), g = ctx.createGain();
    f1.type = 'bandpass'; f1.frequency.value = sorte(350, 900); f1.Q.value = 3; g.gain.value = 0;
    s.connect(f1); f1.connect(g); g.connect(cam.g); s.start();
    const fala = () => {
      if (!cam.vivo) return;
      const t = ctx.currentTime, d = sorte(0.15, 0.5) / agitacao;
      g.gain.setTargetAtTime(vol * sorte(0.2, 1), t, d / 2); f1.frequency.setTargetAtTime(sorte(300, 1100), t, d);
      depois(fala, d * 1000, cam);
    };
    fala(); cam.paradas.push(() => s.stop());
  }
}
// gritos ritmados ("Crucifica-O!"): rajadas de multidão em pulso
function gritos(cam, vol = 0.14) {
  const s = fonteRuido(false), f1 = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter(), g = ctx.createGain();
  f1.type = 'bandpass'; f1.frequency.value = 650; f1.Q.value = 1.4; f2.type = 'lowpass'; f2.frequency.value = 2200;
  g.gain.value = 0; s.connect(f1); f1.connect(f2); f2.connect(g); g.connect(cam.g); s.start();
  const brado = () => {
    if (!cam.vivo) return;
    const t = ctx.currentTime;
    [0, 0.32, 0.62].forEach((o, i) => { g.gain.setTargetAtTime(vol * (i === 2 ? 1 : 0.75), t + o, 0.04); g.gain.setTargetAtTime(vol * 0.12, t + o + 0.18, 0.08); });
    f1.frequency.setValueAtTime(560, t); f1.frequency.linearRampToValueAtTime(820, t + 0.6);
    depois(brado, sorte(1500, 1900), cam);
  };
  brado(); cam.paradas.push(() => s.stop());
}
function passaros(cam, vol = 0.025) {
  const pio = () => {
    if (!cam.vivo) return;
    const t = ctx.currentTime, n = 1 + Math.floor(Math.random() * 3), b = sorte(2300, 3800);
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = t + i * 0.15;
      o.frequency.setValueAtTime(b, t0); o.frequency.exponentialRampToValueAtTime(b * sorte(1.2, 1.5), t0 + 0.09);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
      o.connect(g); g.connect(cam.g); o.start(t0); o.stop(t0 + 0.16);
    }
    depois(pio, sorte(1500, 4500), cam);
  };
  depois(pio, 1200, cam);
}
function sininhos(cam, notas, vol = 0.02) {
  const toca = () => {
    if (!cam.vivo) return;
    const t = ctx.currentTime, f = nota(notas[Math.floor(Math.random() * notas.length)]);
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 3);
    o.connect(g); g.connect(cam.g); o.start(t); o.stop(t + 3.1);
    depois(toca, sorte(1200, 3500), cam);
  };
  depois(toca, 800, cam);
}

// acordes (números MIDI). Ré menor e parentes para a noite; Ré maior para a glória.
const NOITE = [[38, 50, 57, 65], [34, 50, 58, 65], [36, 48, 55, 64], [33, 49, 57, 64]];
const CEIA = [[38, 50, 57, 62, 65], [41, 53, 57, 60], [43, 50, 55, 58], [45, 52, 57, 61]];
const LUZ = [[38, 54, 57, 62], [43, 55, 59, 62], [40, 52, 59, 64], [45, 57, 61, 64]];
const GLORIA = [[38, 50, 57, 62, 66], [43, 55, 62, 67, 71], [45, 57, 64, 69, 73], [38, 54, 62, 69, 74]];

const AMBIENTES = {
  egito: (c) => { pad(c, NOITE, { vol: 0.045, corte: 600, troca: 10 }); vento(c, 0.05, 380); },
  ceia: (c) => { pad(c, CEIA, { vol: 0.05, corte: 850, troca: 8 }); },
  noite: (c) => { pad(c, NOITE, { vol: 0.045, corte: 520, troca: 11 }); grilos(c, 0.012); },
  jardim: (c) => { pad(c, NOITE, { vol: 0.05, corte: 560, troca: 10 }); grilos(c); vento(c, 0.045, 420); },
  luz: (c) => { pad(c, LUZ, { vol: 0.05, corte: 1300, troca: 7, tipo: 'triangle' }); sininhos(c, [74, 76, 78, 81, 83, 86], 0.014); },
  turba: (c) => { pad(c, NOITE, { vol: 0.04, corte: 500, troca: 9 }); multidao(c, 0.045); },
  tribunal: (c) => { pad(c, NOITE, { vol: 0.04, corte: 600, troca: 9 }); multidao(c, 0.03, 0.8); },
  gritos: (c) => { pad(c, NOITE, { vol: 0.04, corte: 520, troca: 6 }); multidao(c, 0.06, 1.6); gritos(c); },
  caminho: (c) => { pad(c, NOITE, { vol: 0.045, corte: 520, troca: 10 }); multidao(c, 0.025, 0.9); vento(c, 0.05, 450); },
  calvario: (c) => { pad(c, NOITE, { vol: 0.045, corte: 480, troca: 12 }); vento(c, 0.08, 520); },
  trevas: (c) => { pad(c, [[26, 38, 45, 53], [25, 37, 44, 52]], { vol: 0.06, corte: 300, troca: 9 }); vento(c, 0.1, 300); },
  silencio: () => {},
  madrugada: (c) => { pad(c, NOITE, { vol: 0.03, corte: 420, troca: 12 }); grilos(c, 0.008); },
  gloria: (c) => { pad(c, GLORIA, { vol: 0.06, corte: 2000, troca: 5, tipo: 'triangle' }); sininhos(c, [74, 78, 81, 83, 86, 90], 0.02); },
  aurora: (c) => { pad(c, LUZ, { vol: 0.045, corte: 1500, troca: 8, tipo: 'triangle' }); passaros(c); },
};

export function ambiente(nome) {
  if (!ctx || nome === nomeAtual) return;
  nomeAtual = nome;
  const t = ctx.currentTime;
  if (atual) {
    const velho = atual; velho.g.gain.setTargetAtTime(0, t, 0.8);
    setTimeout(() => { velho.vivo = false; velho.paradas.forEach((f) => { try { f(); } catch (e) {} }); velho.timers.forEach(clearTimeout); velho.g.disconnect(); }, 4000);
  }
  const c = camada(); atual = c;
  (AMBIENTES[nome] || (() => {}))(c);
  c.g.gain.setTargetAtTime(1, t + 0.2, 0.9);
}

// sons de um instante
const UM = {
  trovao(v = 1) {
    const t = ctx.currentTime, s = fonteRuido(true), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(120, t + 3);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5 * v, t + 0.05); g.gain.linearRampToValueAtTime(0.25 * v, t + 0.3); g.gain.linearRampToValueAtTime(0.4 * v, t + 0.6); g.gain.exponentialRampToValueAtTime(0.001, t + 4.5);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + 4.6);
  },
  terremoto() {
    const t = ctx.currentTime, s = fonteRuido(true), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.value = 140; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 0.4); g.gain.exponentialRampToValueAtTime(0.001, t + 5);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + 5.1);
    UM.trovao(0.7);
  },
  moedas() {
    const t0 = ctx.currentTime;
    for (let i = 0; i < 22; i++) {
      const t = t0 + 0.05 + Math.random() * 1.3 + (i > 12 ? 0.4 : 0), base = sorte(2400, 4200);
      [1, 2.76, 5.4].forEach((m, k) => {
        const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = base * m;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.03 / (k + 1), t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25 + Math.random() * 0.3);
        o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.6);
      });
    }
  },
  agua() {
    const t = ctx.currentTime, s = fonteRuido(false), f = ctx.createBiquadFilter(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
    f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 1.2; l.frequency.value = 7; lg.gain.value = 500; l.connect(lg); lg.connect(f.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.07, t + 0.3); g.gain.setValueAtTime(0.07, t + 1.8); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t); l.start(t); s.stop(t + 3); l.stop(t + 3);
  },
  batida() {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), s = fonteRuido(true), f = ctx.createBiquadFilter(), g2 = ctx.createGain();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.25);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.55);
    f.type = 'lowpass'; f.frequency.value = 700; g2.gain.setValueAtTime(0.25, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    s.connect(f); f.connect(g2); g2.connect(bus); s.start(t); s.stop(t + 0.2);
  },
  dados() {
    const t0 = ctx.currentTime;
    for (let i = 0; i < 6; i++) {
      const t = t0 + i * sorte(0.07, 0.14), s = fonteRuido(false), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass'; f.frequency.value = sorte(1500, 2600); f.Q.value = 4;
      g.gain.setValueAtTime(0.09 / (1 + i * 0.4), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + 0.06);
    }
  },
  sino() {   // abertura de capítulo: um sino grave e manso
    const t = ctx.currentTime;
    [[nota(50), 0.12], [nota(50) * 2.01, 0.05], [nota(50) * 2.98, 0.025], [nota(50) * 4.1, 0.012]].forEach(([f, v]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 6);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + 6.1);
    });
  },
};
export function tocar(nome) { if (ctx && ligado && UM[nome]) UM[nome](); }

export function iniciar() { garantir(); if (ctx && ctx.state === 'suspended') ctx.resume(); }
export function ligar(sim) {
  ligado = sim; iniciar(); if (!ctx) return;
  mestre.gain.setTargetAtTime(sim ? 0.9 : 0, ctx.currentTime, 0.5);
}
export function pausar(sim) { if (ctx && ligado) mestre.gain.setTargetAtTime(sim ? 0 : 0.9, ctx.currentTime, 0.25); }
export const estaLigado = () => ligado;
