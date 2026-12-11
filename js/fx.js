// A Paixão em Cenas — efeitos de luz e movimento, desenhados em 3 telas (canvas) sobre a pintura:
//   mult  (mix-blend-mode: multiply) -> noite, trevas, pulsos de escuro
//   luz   (mix-blend-mode: screen)   -> lamparinas, tochas, luz divina, relâmpagos, brilho
//   norm  (normal)                    -> poeira, moedas, estrelas
// Cada efeito da cena é ['nome', ...parâmetros] ou só 'nome'. Posições (x, y) são pontos da pintura (0–1);
// em cenas sem pintura (ou com o último parâmetro 'tela') são frações da tela.

const PI2 = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const suave = (a, b, u) => { const x = clamp((u - a) / (b - a)); return x * x * (3 - 2 * x); };
// tremulação orgânica (soma de senos com fases diferentes) em 0–1
const tremula = (t, s = 0) => 0.5 + 0.22 * Math.sin(t * 7.3 + s) + 0.16 * Math.sin(t * 13.1 + s * 2.1) + 0.12 * Math.sin(t * 23.7 + s * 3.7);

function rnd(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// estado por cena (partículas etc.), recriado a cada cena
export function novoEstado(cena) {
  const r = rnd(cena._i * 97 + 13);
  return {
    r,
    poeira: Array.from({ length: 70 }, () => ({ x: r(), y: r(), z: 0.3 + r() * 0.7, f: r() * PI2 })),
    estrelas: Array.from({ length: 160 }, () => ({ x: r(), y: r() * 0.75, m: r() ** 3, f: r() * PI2 })),
    moedas: null,
    raio: { prox: 0.6 + r() * 1.5, ate: -1, forca: 0 },
  };
}

// deslocamento da câmera (tremor) para o instante u da cena
export function tremor(cena, u, t, calmo) {
  if (calmo || !cena.fx) return [0, 0];
  let dx = 0, dy = 0;
  for (const f of cena.fx) {
    if (!Array.isArray(f) || f[0] !== 'tremor') continue;
    const [, u0, u1, amp] = f;
    if (u < u0 || u > u1) continue;
    const k = amp * Math.sin(Math.PI * clamp((u - u0) / (u1 - u0))) ** 0.6;
    dx += k * (Math.sin(t * 41) * 0.6 + Math.sin(t * 67) * 0.4);
    dy += k * (Math.sin(t * 37 + 1) * 0.6 + Math.sin(t * 59 + 2) * 0.4);
  }
  return [dx, dy];
}

// desenha os efeitos. tela = {mult, luz, norm} (contextos 2D), W/H em pixels, mapa(x,y,tela?) -> [px, py]
// k = força geral (0–1, para entrar e sair suave); aviso(nome) toca um som (relâmpago).
export function desenhar(tela, W, H, cena, est, u, t, mapa, k, calmo, aviso) {
  const { mult, luz, norm } = tela;
  const m = Math.min(W, H);
  let escuro = 0;              // 0 = nada; 1 = preto
  let tinta = null;            // noite azulada
  const flashes = [];

  if (cena.fundo === 'noite' && !cena.svg) estrelas(norm, W, H, est, t, k);

  for (const f0 of cena.fx || []) {
    const f = Array.isArray(f0) ? f0 : [f0];
    const [nome, ...p] = f;
    const naTela = p[p.length - 1] === 'tela' || !cena.img;
    const pos = (x, y) => (naTela ? [x * W, y * H] : mapa(x, y));
    switch (nome) {
      case 'poeira': poeira(norm, W, H, est, t, k); break;
      case 'lamp': { const [x, y] = pos(p[0], p[1]); brilhoQuente(luz, x, y, m * 0.42, (0.2 + 0.12 * tremula(t, x)) * k, [255, 180, 95]); break; }
      case 'tocha': { const [x, y] = pos(p[0], p[1]); brilhoQuente(luz, x, y, m * 0.2, (0.3 + 0.25 * tremula(t * 1.6, x + y)) * k, [255, 130, 40]); break; }
      case 'noite': tinta = Math.max(tinta || 0, p[0] * k); break;
      case 'escuro': { const [a0, a1, u0, u1] = p; escuro = Math.max(escuro, (a0 + (a1 - a0) * suave(u0, u1, u)) * (a0 > 0 ? 1 : k)); break; }
      case 'pulso': { const d = u - p[0]; if (d > 0 && d < 0.06) escuro = Math.max(escuro, 0.55 * (1 - d / 0.06)); break; }
      case 'luz': {
        const [x0, y0, u0, u1, forca] = p; const [x, y] = pos(x0, y0);
        const a = suave(u0, u0 + 0.12, u) * (u1 >= 1 ? 1 : 1 - suave(u1, Math.min(1, u1 + 0.15), u));
        luzDivina(luz, x, y, m, a * forca * k, t);
        break;
      }
      case 'flash': { const d = u - p[0]; if (d >= 0) flashes.push(Math.exp(-d * cena.dur * 2.2) * (d < 0.004 ? d / 0.004 : 1)); break; }
      case 'raios': if (u >= p[0]) flashes.push(relampago(est, t, aviso)); break;
      case 'moedas': moedas(norm, W, H, est, u, cena.dur, p[0]); break;
      case 'brilho': { const a = suave(p[0], p[1], u); varredura(luz, W, H, a, k); break; }
      case 'aurora': aurora(luz, mult, W, H, u, k); break;
    }
  }
  if (tinta) { mult.fillStyle = `rgb(${Math.round(255 * (1 - tinta * 0.75))},${Math.round(255 * (1 - tinta * 0.55))},${Math.round(255 * (1 - tinta * 0.2))})`; mult.fillRect(0, 0, W, H); }
  if (escuro > 0.001) { const v = Math.round(255 * (1 - escuro)); mult.fillStyle = `rgb(${v},${v},${v})`; mult.fillRect(0, 0, W, H); }
  const fl = Math.min(1, flashes.reduce((a, b) => a + b, 0)) * (calmo ? 0.3 : 0.85);
  if (fl > 0.004) { luz.fillStyle = `rgba(235,240,255,${fl})`; luz.fillRect(0, 0, W, H); }
}

function brilhoQuente(c, x, y, r, a, [R, G, B]) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${R},${G},${B},${a})`);
  g.addColorStop(0.35, `rgba(${R},${G},${B},${a * 0.45})`);
  g.addColorStop(1, `rgba(${R},${G},${B},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}

function luzDivina(c, x, y, m, a, t) {
  if (a <= 0.002) return;
  const R = m * (0.55 + 0.25 * a);
  // raios lentos girando
  c.save(); c.translate(x, y); c.rotate(t * 0.03);
  for (let i = 0; i < 14; i++) {
    const ang = (i / 14) * PI2, w = 0.05 + 0.03 * Math.sin(i * 3.1 + t * 0.4);
    const g = c.createLinearGradient(0, 0, Math.cos(ang) * R * 1.6, Math.sin(ang) * R * 1.6);
    g.addColorStop(0, `rgba(255,236,190,${0.1 * a})`); g.addColorStop(1, 'rgba(255,236,190,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, 0);
    c.arc(0, 0, R * 1.6, ang - w, ang + w); c.closePath(); c.fill();
  }
  c.restore();
  const g = c.createRadialGradient(x, y, 0, x, y, R);
  g.addColorStop(0, `rgba(255,250,235,${0.9 * a})`);
  g.addColorStop(0.18, `rgba(255,238,200,${0.55 * a})`);
  g.addColorStop(0.5, `rgba(255,214,150,${0.18 * a})`);
  g.addColorStop(1, 'rgba(255,214,150,0)');
  c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2);
}

function poeira(c, W, H, est, t, k) {
  c.save();
  for (const p of est.poeira) {
    const x = ((p.x + t * 0.006 * p.z + 0.02 * Math.sin(t * 0.3 + p.f)) % 1) * W;
    const y = ((p.y - t * 0.004 * p.z + 1 + 0.015 * Math.sin(t * 0.21 + p.f * 2)) % 1) * H;
    const a = (0.1 + 0.25 * (0.5 + 0.5 * Math.sin(t * 0.8 + p.f))) * p.z * k;
    c.fillStyle = `rgba(255,232,190,${a})`;
    c.beginPath(); c.arc(x, y, 0.6 + p.z * 1.6, 0, PI2); c.fill();
  }
  c.restore();
}

function estrelas(c, W, H, est, t, k) {
  for (const s of est.estrelas) {
    const a = (0.25 + 0.75 * s.m) * (0.6 + 0.4 * Math.sin(t * (0.6 + s.m) + s.f)) * k;
    c.fillStyle = `rgba(235,240,255,${a})`;
    c.beginPath(); c.arc(s.x * W, s.y * H, 0.5 + s.m * 1.4, 0, PI2); c.fill();
  }
}

function relampago(est, t, aviso) {
  const r = est.raio;
  if (r.ate < 0) { r.ate = t + r.prox; return 0; }
  if (t >= r.ate && r.forca === 0) { r.inicio = t; r.forca = 0.55 + est.r() * 0.45; aviso && aviso('trovao'); }
  if (r.forca > 0) {
    const d = t - r.inicio;
    const v = r.forca * (d < 0.07 ? 1 : d < 0.13 ? 0.15 : d < 0.2 ? 0.8 : Math.exp(-(d - 0.2) * 9) * 0.8);
    if (d > 0.9) { r.forca = 0; r.ate = t + 2.2 + est.r() * 3.5; }
    return v;
  }
  return 0;
}

function moedas(c, W, H, est, u, dur, u0) {
  if (u < u0) { est.moedas = null; return; }
  if (!est.moedas) {
    const r = est.r;
    est.moedas = Array.from({ length: 30 }, () => ({ vx: (r() - 0.5) * 0.28, vy: -0.25 - r() * 0.35, g: r() * PI2, w: 4 + r() * 7, x0: 0.5 + (r() - 0.5) * 0.06, chao: 0.84 + r() * 0.08 }));
  }
  const tt = (u - u0) * dur, m = Math.min(W, H);
  for (const p of est.moedas) {
    // queda com quiques amortecidos
    let x = p.x0, y = 0.42, vx = p.vx, vy = p.vy, tr = tt, rot = 0;
    for (let q = 0; q < 4 && tr > 0; q++) {
      const tc = (-vy + Math.sqrt(vy * vy + 2 * 1.6 * (p.chao - y))) / 1.6;   // tempo até o chão (g = 1.6)
      if (tr < tc) { x += vx * tr; y += vy * tr + 0.8 * tr * tr; rot += tr * 14; tr = 0; break; }
      x += vx * tc; y = p.chao; rot += tc * 14; tr -= tc; vy = -(vy + 1.6 * tc) * 0.35; vx *= 0.6;
      if (Math.abs(vy) < 0.04) { vy = 0; vx = 0; tr = 0; break; }
    }
    const px = x * W, py = y * H, rr = p.w * m / 800;
    const giro = Math.abs(Math.cos(p.g + rot));
    const g = c.createLinearGradient(px - rr, py - rr, px + rr, py + rr);
    g.addColorStop(0, '#fff0b8'); g.addColorStop(0.5, '#d6b25c'); g.addColorStop(1, '#8a6a22');
    c.fillStyle = g; c.beginPath(); c.ellipse(px, py, rr * (0.25 + 0.75 * giro), rr, 0, 0, PI2); c.fill();
  }
}

function varredura(c, W, H, a, k) {
  const x = (-0.3 + 1.6 * a) * W;
  const g = c.createLinearGradient(x - W * 0.25, 0, x + W * 0.25, H * 0.3);
  g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(0.5, `rgba(255,240,200,${0.35 * k})`); g.addColorStop(1, 'rgba(255,240,200,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

function aurora(luz, mult, W, H, u, k) {
  const a = suave(0, 0.8, u) * k;
  const g = luz.createRadialGradient(W * 0.85, H * 0.05, 0, W * 0.85, H * 0.05, Math.max(W, H) * 0.9);
  g.addColorStop(0, `rgba(255,214,140,${0.55 * a})`); g.addColorStop(0.4, `rgba(255,190,120,${0.18 * a})`); g.addColorStop(1, 'rgba(255,190,120,0)');
  luz.fillStyle = g; luz.fillRect(0, 0, W, H);
  const v = Math.round(255 * (1 - 0.25 * (1 - a)));
  mult.fillStyle = `rgb(${v},${Math.round(v * 0.96)},${Math.round(v * 0.92)})`; mult.fillRect(0, 0, W, H);
}
