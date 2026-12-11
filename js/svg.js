// A Paixão em Cenas — cenas desenhadas em SVG (onde não há pintura): Egito, harpa calada, madeiro, madrugada.
// Palco 1600×1000 com "slice": no celular em pé aparece o meio (x ≈ 500–1100); o essencial fica ali.
const NS = 'http://www.w3.org/2000/svg';
function h(tag, at = {}, ...filhos) {
  const e = document.createElementNS(NS, tag);
  for (const k in at) e.setAttribute(k, at[k]);
  filhos.flat().forEach((f) => f && e.appendChild(f));
  return e;
}
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const suave = (a, b, u) => { const x = clamp((u - a) / (b - a)); return x * x * (3 - 2 * x); };
let nid = 0; const id = (p) => `${p}${++nid}`;

function base() {
  return h('svg', { viewBox: '0 0 1600 1000', preserveAspectRatio: 'xMidYMid slice', class: 'cena-svg', 'aria-hidden': 'true' });
}
function grad(defs, tipo, stops, at = {}) {
  const i = id('g'), g = h(tipo, { id: i, ...at });
  stops.forEach(([o, c, a = 1]) => g.appendChild(h('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })));
  defs.appendChild(g); return `url(#${i})`;
}
function blur(defs, d) { const i = id('f'); defs.appendChild(h('filter', { id: i, x: '-50%', y: '-50%', width: '200%', height: '200%' }, h('feGaussianBlur', { stdDeviation: d }))); return `url(#${i})`; }

// céu estrelado dentro do SVG (fica atrás das casas); devolve uma função que faz cintilar
function estrelasSvg(s, n, ymax) {
  let x = 11; const r = () => ((x = (x * 16807) % 2147483647) / 2147483647);
  const g = h('g'); s.appendChild(g);
  const lista = Array.from({ length: n }, () => { const m = r() ** 3; const c = h('circle', { cx: r() * 1600, cy: r() * ymax, r: 0.8 + m * 2, fill: '#eef2ff' }); g.appendChild(c); return { c, m, f: r() * 6.28 }; });
  return (t) => lista.forEach(({ c, m, f }) => c.setAttribute('opacity', (0.3 + 0.7 * m) * (0.6 + 0.4 * Math.sin(t * (0.6 + m) + f))));
}

// ── Egito: casa de adobe à noite; o sangue é pintado nas ombreiras e na verga; a sombra passa e não entra ──
function egito() {
  const s = base(), defs = h('defs'); s.appendChild(defs);
  const parede = grad(defs, 'linearGradient', [[0, '#4a3a2c'], [1, '#2a2019']], { x1: 0, y1: 0, x2: 0, y2: 1 });
  const chao = grad(defs, 'linearGradient', [[0, '#231a14'], [1, '#0d0a08']], { x1: 0, y1: 0, x2: 0, y2: 1 });
  const janela = grad(defs, 'radialGradient', [[0, '#ffd08a'], [0.6, '#e0903a'], [1, '#7a3c12']]);
  const halo = grad(defs, 'radialGradient', [[0, '#ffb45a', 0.55], [1, '#ffb45a', 0]]);
  const sombra = grad(defs, 'linearGradient', [[0, '#000', 0], [0.35, '#03040a', 0.92], [0.65, '#03040a', 0.92], [1, '#000', 0]], { x1: 0, y1: 0, x2: 1, y2: 0 });
  const fbg = blur(defs, 30);
  const fa = id('a'); defs.appendChild(h('filter', { id: fa, x: '-20%', y: '-20%', width: '140%', height: '140%' },
    h('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.09, numOctaves: 2, seed: 7, result: 'r' }),
    h('feDisplacementMap', { in: 'SourceGraphic', in2: 'r', scale: 9 }), h('feGaussianBlur', { stdDeviation: 0.8 })));
  const fb = `url(#${fa})`;
  const ceu = estrelasSvg(s, 120, 380);
  // lua
  s.appendChild(h('circle', { cx: 1240, cy: 170, r: 46, fill: '#f3ead2', opacity: 0.9 }));
  s.appendChild(h('circle', { cx: 1262, cy: 158, r: 44, fill: '#0b1226' }));
  // casas ao fundo
  s.appendChild(h('path', { d: 'M0 720 L0 470 L180 470 L180 430 L330 430 L330 500 L470 500 L470 720 Z M1130 720 L1130 480 L1290 480 L1290 440 L1440 440 L1440 500 L1600 500 L1600 720 Z', fill: '#17120f' }));
  const janelas = [[90, 520], [250, 470], [400, 560], [1180, 530], [1330, 480], [1510, 560]].map(([x, y]) => {
    const j = h('rect', { x, y, width: 26, height: 22, rx: 3, fill: '#e9a050', opacity: 0.85 }); s.appendChild(j); return { j, x };
  });
  // casa principal
  s.appendChild(h('rect', { x: 470, y: 330, width: 660, height: 380, fill: parede }));
  const tx = id('t'); defs.appendChild(h('filter', { id: tx }, h('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.035 0.09', numOctaves: 3, seed: 4 }), h('feColorMatrix', { values: '0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.04  0 0 0 0.55 -0.1' }), h('feComposite', { operator: 'in', in2: 'SourceGraphic' })));
  s.appendChild(h('rect', { x: 470, y: 330, width: 660, height: 380, fill: '#000', filter: `url(#${tx})` }));
  s.appendChild(h('ellipse', { cx: 1010, cy: 470, rx: 230, ry: 170, fill: halo, opacity: 0.35 }));
  s.appendChild(h('rect', { x: 450, y: 312, width: 700, height: 26, fill: '#3a2d22' }));
  for (let i = 0; i < 9; i++) s.appendChild(h('line', { x1: 470, x2: 1130, y1: 370 + i * 38, y2: 370 + i * 38, stroke: '#00000033', 'stroke-width': 2 }));
  s.appendChild(h('rect', { x: 0, y: 700, width: 1600, height: 300, fill: chao }));
  // janela com luz e halo
  const hl = h('circle', { cx: 1010, cy: 450, r: 120, fill: halo, filter: fbg }); s.appendChild(hl);
  const jn = h('rect', { x: 975, y: 420, width: 70, height: 60, rx: 6, fill: janela }); s.appendChild(jn);
  // porta (madeira) e moldura
  s.appendChild(h('rect', { x: 700, y: 440, width: 200, height: 270, fill: '#1c140e' }));
  for (let i = 0; i < 5; i++) s.appendChild(h('line', { x1: 720 + i * 40, x2: 720 + i * 40, y1: 450, y2: 708, stroke: '#2b2017', 'stroke-width': 3 }));
  s.appendChild(h('rect', { x: 682, y: 422, width: 236, height: 20, fill: '#33271c' }));   // verga
  s.appendChild(h('rect', { x: 682, y: 440, width: 18, height: 270, fill: '#33271c' }));   // ombreira esq.
  s.appendChild(h('rect', { x: 900, y: 440, width: 18, height: 270, fill: '#33271c' }));   // ombreira dir.
  // sangue: pinceladas irregulares com hissopo (verga e ombreiras), desenhadas aos poucos
  const traços = [
    ['M694 428 C 712 424, 734 438, 760 430', 16], ['M780 434 C 800 426, 826 440, 846 431', 14], ['M862 433 C 880 425, 898 440, 914 430', 16],
    ['M691 452 C 686 480, 697 505, 689 540', 15], ['M690 560 C 694 585, 686 600, 692 640', 12], ['M909 455 C 914 485, 904 510, 911 545', 15],
    ['M910 565 C 906 590, 914 610, 907 650', 12], ['M700 440 C 740 444, 790 436, 840 442', 4], ['M697 470 C 700 520, 694 600, 698 690', 3], ['M905 470 C 902 530, 908 610, 904 690', 3],
  ];
  const pinc = traços.map(([d, w]) => { const p = h('path', { d, fill: 'none', stroke: w > 6 ? '#701010' : '#8e1712', 'stroke-width': w, 'stroke-linecap': 'round', filter: fb, opacity: w > 6 ? 0.92 : 0.6 }); s.appendChild(p); return p; });
  const L = traços.map(() => 300);
  pinc.forEach((p, i) => { p.setAttribute('stroke-dasharray', L[i]); p.setAttribute('stroke-dashoffset', L[i]); });
  // gotas que escorreram
  for (const [x, y, r] of [[702, 446, 4], [760, 444, 3], [850, 446, 3.5], [905, 715, 5], [688, 712, 4]]) s.appendChild(h('ellipse', { cx: x, cy: y, rx: r * 0.7, ry: r * 1.6, fill: '#5e0b0b', opacity: 0.8 }));
  // a sombra que passa (máscara: não cobre a casa marcada)
  const mid = id('m'), mask = h('mask', { id: mid }, h('rect', { x: -2000, y: 0, width: 6000, height: 1000, fill: '#fff' }), h('rect', { x: 440, y: 300, width: 720, height: 420, rx: 30, fill: '#000', filter: blur(defs, 25) }));
  defs.appendChild(mask);
  const sb = h('rect', { x: -1400, y: 0, width: 1400, height: 1000, fill: sombra, mask: `url(#${mid})` });
  const grupoS = h('g'); grupoS.appendChild(sb); s.appendChild(grupoS);
  return {
    el: s,
    quadro(u, t) {
      const fl = 0.85 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
      hl.setAttribute('opacity', fl); jn.setAttribute('opacity', 0.9 + 0.1 * fl);
      pinc.forEach((p, i) => p.setAttribute('stroke-dashoffset', L[i] * (1 - suave(0.02 + i * 0.03, 0.12 + i * 0.03, u))));
      const x = -1400 + 4400 * suave(0.22, 0.75, u);
      sb.setAttribute('x', x);
      janelas.forEach(({ j, x: jx }) => j.setAttribute('opacity', x + 700 > jx ? 0.08 : 0.8 + 0.1 * Math.sin(t * 5 + jx)));
      ceu(t);
      // a máscara acompanha só o retângulo da casa (fixo), então a sombra "passa por alto"
    },
  };
}

// ── Harpa: as cordas vibram, depois param; o brilho se apaga ──
function harpa() {
  const s = base(), defs = h('defs'); s.appendChild(defs);
  const ouro = grad(defs, 'linearGradient', [[0, '#f6dc9a'], [0.5, '#c9a24f'], [1, '#7d5e22']], { x1: 0, y1: 0, x2: 1, y2: 1 });
  const halo = grad(defs, 'radialGradient', [[0, '#ffe7b0', 0.35], [1, '#ffe7b0', 0]]);
  const fb = blur(defs, 40);
  const g = h('g', { transform: 'translate(800 520)' }); s.appendChild(g);
  const brilho = h('ellipse', { cx: 0, cy: -20, rx: 360, ry: 380, fill: halo, filter: fb }); g.appendChild(brilho);
  // triângulo da harpa: coluna à esquerda, pescoço em cima, caixa de ressonância na diagonal; cordas verticais
  const topo = (x) => { const f = (x + 190) / 420; return -300 + 100 * f - 38 * Math.sin(Math.PI * f) + 8; };
  const caixa = (x) => -200 + (230 - x) * (530 / 410) - 12;
  g.appendChild(h('path', { d: 'M-200 345 L-190 -300', stroke: ouro, 'stroke-width': 26, 'stroke-linecap': 'round' }));
  let dp = 'M-190 -300'; for (let x = -180; x <= 230; x += 10) dp += ` L${x} ${topo(x) - 8}`;
  g.appendChild(h('path', { d: dp, fill: 'none', stroke: ouro, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  g.appendChild(h('path', { d: 'M232 -202 L -196 345', stroke: ouro, 'stroke-width': 34, 'stroke-linecap': 'round' }));
  const cordas = [];
  for (let i = 0; i < 14; i++) {
    const x = -160 + i * 26;
    const p = h('path', { fill: 'none', stroke: '#f3e2b5', 'stroke-width': 2.2, opacity: 0.85 });
    g.appendChild(p); cordas.push({ p, top: [x, topo(x)], bot: [x, caixa(x)], fase: i * 1.7, fr: 9 + i * 1.3 });
  }
  return {
    el: s,
    quadro(u, t) {
      const amp = 9 * (1 - suave(0.05, 0.42, u));
      for (const c of cordas) {
        const [x1, y1] = c.top, [x2, y2] = c.bot, mx = (x1 + x2) / 2 + amp * Math.sin(t * c.fr + c.fase), my = (y1 + y2) / 2;
        c.p.setAttribute('d', `M${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
      }
      brilho.setAttribute('opacity', 1 - 0.85 * suave(0.1, 0.6, u));
      g.setAttribute('opacity', 1 - 0.55 * suave(0.3, 0.8, u));
    },
  };
}

// ── Madeiro: uma trave de madeira atravessa a tela; luz de cima; tremor nas batidas ──
function madeiro() {
  const s = base(), defs = h('defs'); s.appendChild(defs);
  const mad = grad(defs, 'linearGradient', [[0, '#6b4a2e'], [0.45, '#4a3220'], [1, '#22170e']], { x1: 0, y1: 0, x2: 0, y2: 1 });
  const luz = grad(defs, 'radialGradient', [[0, '#ffe6b5', 0.5], [1, '#ffe6b5', 0]]);
  const fb = blur(defs, 50);
  const halo = h('ellipse', { cx: 800, cy: 330, rx: 700, ry: 300, fill: luz, filter: fb }); s.appendChild(halo);
  const g = h('g'); s.appendChild(g);
  g.appendChild(h('rect', { x: -100, y: 440, width: 1800, height: 120, fill: mad }));
  const r = (() => { let x = 7; return () => ((x = (x * 16807) % 2147483647) / 2147483647); })();
  for (let i = 0; i < 26; i++) {
    const y = 448 + r() * 104, x0 = -100 + r() * 600;
    g.appendChild(h('path', { d: `M${x0} ${y} C ${x0 + 300} ${y + (r() - 0.5) * 14}, ${x0 + 700} ${y + (r() - 0.5) * 14}, ${x0 + 1200 + r() * 500} ${y + (r() - 0.5) * 10}`, fill: 'none', stroke: r() > 0.5 ? '#2a1b10' : '#7a5636', 'stroke-width': 1 + r() * 2, opacity: 0.55 }));
  }
  for (const x of [520, 1080]) g.appendChild(h('ellipse', { cx: x, cy: 505, rx: 26, ry: 14, fill: '#2a1a0e', opacity: 0.7 }));
  return {
    el: s,
    quadro(u, t) {
      let d = 0;
      for (const b of [0.42, 0.52, 0.62]) { const q = u - b; if (q > 0 && q < 0.04) d += Math.sin(q * 200) * (1 - q / 0.04) * 5; }
      g.setAttribute('transform', `translate(0 ${d})`);
      halo.setAttribute('opacity', 0.75 + 0.25 * Math.sin(t * 0.5) - 0.35 * suave(0.4, 0.7, u));
    },
  };
}

// ── Madrugada: colinas, jardim e o sepulcro com a pedra; o céu clareia só um pouco no horizonte ──
function madrugada() {
  const s = base(), defs = h('defs'); s.appendChild(defs);
  const hor = grad(defs, 'linearGradient', [[0, '#1a2b52', 0], [1, '#3a5a8a', 0.7]], { x1: 0, y1: 0, x2: 0, y2: 1 });
  const ceu = estrelasSvg(s, 160, 600);
  const fundo = h('rect', { x: 0, y: 420, width: 1600, height: 300, fill: hor, opacity: 0 }); s.appendChild(fundo);
  s.appendChild(h('path', { d: 'M0 700 C 200 640, 380 660, 560 690 S 900 640, 1100 670 S 1450 630, 1600 660 L1600 1000 L0 1000 Z', fill: '#0b0f1a' }));
  // rocha do sepulcro com a pedra redonda
  s.appendChild(h('path', { d: 'M820 760 C 860 600, 1020 560, 1180 600 C 1290 630, 1340 700, 1360 780 L 1360 1000 L 820 1000 Z', fill: '#080b13' }));
  s.appendChild(h('rect', { x: 1010, y: 700, width: 120, height: 150, rx: 50, fill: '#020306' }));
  s.appendChild(h('circle', { cx: 1110, cy: 790, r: 78, fill: '#121827', stroke: '#1d2538', 'stroke-width': 4 }));
  // oliveiras
  for (const [x, e] of [[300, 1], [520, 0.8], [1480, 0.9]]) {
    s.appendChild(h('path', { d: `M${x} 760 C ${x + 6} 720, ${x - 10} 690, ${x + 4} 650`, stroke: '#070a12', 'stroke-width': 12 * e, fill: 'none' }));
    s.appendChild(h('ellipse', { cx: x, cy: 640, rx: 90 * e, ry: 55 * e, fill: '#070a12' }));
  }
  return { el: s, quadro(u, t) { fundo.setAttribute('opacity', 0.25 + 0.5 * suave(0.3, 1, u)); ceu(t); } };
}

export const SVGS = { egito, harpa, madeiro, madrugada };

// ícones das aberturas de capítulo (traço fino dourado)
export const ICONES = {
  calice: '<path d="M30 14h40c0 22-8 34-20 36-12-2-20-14-20-36z M50 50v22 M36 80h28 M40 72h20"/><circle cx="50" cy="6" r="3"/>',
  oliveira: '<path d="M20 82c20-10 40-34 58-66 M40 66c-10-2-16 4-18 10 6 2 14 0 18-10z M54 48c-10-4-18 0-20 8 8 2 16 0 20-8z M64 32c-8-6-16-4-18 4 6 4 14 2 18-4z M44 62c8 4 16 2 20-6-8-4-16-2-20 6z M58 44c8 2 14-2 16-10-8-2-14 2-16 10z"/>',
  tocha: '<path d="M44 90l4-44h8l4 44z M50 46c-12-8-10-22 0-32 2 8 8 10 8 18 0 6-4 10-8 14z"/>',
  coroa: '<circle cx="50" cy="50" r="24"/><path d="M26 50l-8-4 M74 50l8-4 M34 32l-6-6 M66 32l6-6 M50 26v-8 M34 68l-6 6 M66 68l6 6 M50 74v8 M28 40l-8 0 M72 60l8 0"/>',
  cruz: '<path d="M50 10v80 M30 32h40"/><path d="M18 90c20-6 44-6 64 0" />',
  sol: '<path d="M14 70h72 M30 70a20 20 0 0 1 40 0 M50 40v-14 M28 48l-10-10 M72 48l10-10 M20 62h-8 M88 62h-8"/>',
};
