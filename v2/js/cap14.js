// Capítulo 14 — Traição e prisão (Vida de Jesus, EGW 1727), como filme. Formato igual ao cap13.js.
// q: quadros (media/<q>.webp), seg = segundos de cada quadro · leg: legenda { t, d, txt } · bal: balão { t, d, txt, x, y, lado }
// (x, y) = ponto logo acima/ao lado da cabeça de quem fala; o balão NUNCA cobre um rosto.
const L = 'https://m.egwwritings.org/pt/book/1727.';

export const CAPITULO = {
  n: 14,
  titulo: 'Traição e prisão',
  descricao: 'Traído com um beijo, Ele Se entregou. Um pequeno filme, quase sem palavras.',
  livro: L + '680#680',
  trilha: 'trilha14a.mp3',
  volTrilha: 0.55,
  fim: { titulo: 'Sou Eu.', texto: 'Ele Se entregou, para que nós fôssemos livres.' },
};

export const TOMADAS = [
  { q: ['c14-q01'], seg: [16.5], mus: 0.4, cam: [0.4, 0.5, 1.0, 0.45, 0.5, 1.08],
    leg: [{ t: 0.4, d: 4.3, txt: 'Jesus Se adiantou para encontrar a multidão.' }],
    bal: [{ t: 5.0, d: 2.8, txt: 'A quem buscais?', x: 0.31, y: 0.4, lado: 'd' },
          { t: 8.2, d: 3.0, txt: 'A Jesus, o Nazareno.', x: 0.56, y: 0.47, lado: 'd' },
          { t: 11.6, d: 3.0, txt: 'Sou Eu.', x: 0.31, y: 0.4, lado: 'd' }] },

  // o anjo fica translúcido (não Se revela à turba); a luz divina ilumina o rosto de Jesus, com a forma de pomba (VJ 85.3)
  { q: ['c14-q02-anjo-f', 'c14-q02-luzb'], seg: [6.4, 6.2], mus: 0.75, fusao: 1.0, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 5.6, txt: 'O anjo que O confortara colocou-se entre Ele e a multidão.' },
          { t: 6.8, d: 4.0, txt: 'Uma luz divina iluminou Seu rosto.' }] },

  { q: ['c14-q03-01'], seg: [7.0], mus: 0.75, fusao: 1.0, cam: [0.5, 0.45, 1.0, 0.5, 0.5, 1.06],
    leg: [{ t: 0.4, d: 5.0, txt: 'Sacerdotes, anciãos e soldados caíram por terra.' }] },

  { q: ['c14-q03-02'], seg: [12.0], mus: 0.4, fusao: 1.2, cam: [0.5, 0.4, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 4.6, txt: 'Jesus poderia ter fugido, mas ficou ali, calmo.' }],
    bal: [{ t: 5.4, d: 5.0, txt: 'Se é a Mim que buscais, deixai ir estes.', x: 0.53, y: 0.2, lado: 'd' }] },

  { q: ['c14-q04-01', 'c14-q04-02', 'c14-q04-03'], seg: [4.5, 5.0, 9.0], mus: 0.5, fusao: 1.2, cam: [0.45, 0.45, 1.0, 0.45, 0.4, 1.06],
    leg: [{ t: 0.4, d: 3.6, txt: 'Judas, o traidor, se aproximou.' }, { t: 4.6, d: 3.3, txt: 'E beijou o Mestre.' }],
    bal: [{ t: 10.0, d: 6.0, txt: 'Judas, com um beijo trais o Filho do Homem?', x: 0.48, y: 0.32, lado: 'd' }] },

  { q: ['c14-q05-01', 'c14-q05-02'], seg: [5.5, 6.8], mus: 0.55, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.55, 1.07],
    leg: [{ t: 0.4, d: 4.6, txt: 'Prenderam-No e ataram Suas mãos,' },
          { t: 5.6, d: 5.3, txt: 'as mãos que sempre se ocuparam em fazer o bem.' }] },

  { q: ['c14-q06-01b', 'c14-q06-02'], seg: [5.0, 9.2], mus: 0.6, fusao: 1.0, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 4.6, txt: 'Furioso, Pedro feriu o servo do sumo sacerdote.' },
          { t: 8.9, d: 3.7, txt: 'E curou a orelha ferida.' }],
    bal: [{ t: 5.6, d: 3.0, txt: 'Deixai, basta.', x: 0.44, y: 0.18, lado: 'e' }] },

  { q: ['c14-q07'], seg: [11.5], mus: 0.45, fusao: 1.2, cam: [0.45, 0.4, 1.0, 0.45, 0.4, 1.06],
    bal: [{ t: 0.6, d: 3.4, txt: 'Embainha a tua espada.', x: 0.36, y: 0.22, lado: 'd' },
          { t: 4.6, d: 5.0, txt: 'Não beberei o cálice que o Pai Me deu?', x: 0.36, y: 0.22, lado: 'd' }] },

  { q: ['c14-q08-01', 'c14-q08-02'], seg: [5.5, 7.0], mus: 0.5, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.07],
    leg: [{ t: 0.4, d: 4.6, txt: 'Então os discípulos O abandonaram e fugiram.' },
          { t: 5.8, d: 4.6, txt: 'Jesus ficou sozinho nas mãos dos inimigos.' }] },

  { q: ['c14-q09'], seg: [8.5], mus: 0.6, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.08],
    leg: [{ t: 0.4, d: 6.0, txt: 'Foi levado pelas ruas, no meio da turba que O vaiava.' }] },

  { q: ['c14-q10-01'], seg: [11.5], mus: 0.35, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.1],
    leg: [{ t: 0.4, d: 4.8, txt: 'Diante do Sinédrio, muitos O acusaram falsamente.' },
          { t: 5.6, d: 4.2, txt: 'Mas Ele não abriu a boca.' }] },

  { q: ['c14-q11-01', 'c14-q11-02'], seg: [13.0, 15.5], mus: 0.45, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    bal: [{ t: 0.4, d: 3.6, txt: 'Eu Te conjuro pelo Deus vivo', x: 0.42, y: 0.2, lado: 'd' },
          { t: 4.2, d: 4.1, txt: 'que nos digas se Tu és o Cristo,', x: 0.42, y: 0.2, lado: 'd' },
          { t: 8.5, d: 3.0, txt: 'o Filho de Deus.', x: 0.42, y: 0.2, lado: 'd' },
          { t: 13.4, d: 2.8, txt: 'Tu o disseste.', x: 0.62, y: 0.3, lado: 'd' },
          { t: 21.3, d: 5.4, txt: 'Vereis o Filho do Homem vindo sobre as nuvens do céu.', x: 0.62, y: 0.3, lado: 'd' }],
    leg: [{ t: 16.5, d: 4.6, txt: 'Uma luz celestial iluminou Seu rosto pálido.' }] },

  { q: ['c14-q12'], seg: [9.5], mus: 0.7, fusao: 1.0, cam: [0.45, 0.4, 1.0, 0.45, 0.4, 1.06],
    bal: [{ t: 0.5, d: 3.0, txt: 'Blasfemou!', x: 0.47, y: 0.14, lado: 'd' },
          { t: 4.0, d: 3.6, txt: 'É réu de morte!', x: 0.2, y: 0.28, lado: 'e' }] },

  { q: ['c14-q13b'], seg: [12.5], mus: 0.35, fusao: 1.4, cam: [0.4, 0.55, 1.0, 0.35, 0.55, 1.08],
    leg: [{ t: 0.4, d: 5.6, txt: 'Na sala da guarda, zombaram dEle e Lhe bateram no rosto.' },
          { t: 6.4, d: 4.4, txt: 'Os anjos registravam cada insulto.' }] },

  { q: ['c14-q14b'], seg: [12.6], mus: 0.6, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 4.9, txt: 'Judas atirou as moedas aos pés do sumo sacerdote.' }],
    bal: [{ t: 5.6, d: 2.5, txt: 'Ele é inocente!', x: 0.52, y: 0.3, lado: 'd' },
          { t: 8.4, d: 3.0, txt: 'Poupa-O, Caifás!', x: 0.52, y: 0.3, lado: 'd' }] },

  { q: ['c14-q15-01', 'c14-q15-02'], seg: [6.5, 11.5], mus: 0.4, fusao: 0.8, cam: [0.55, 0.45, 1.0, 0.55, 0.4, 1.06],
    leg: [{ t: 0.4, d: 5.9, txt: 'Depois, lançou-se aos pés de Jesus e implorou que Ele Se livrasse.' },
          { t: 6.9, d: 4.0, txt: 'Jesus olhou-o com piedade.' }],
    bal: [{ t: 11.2, d: 5.0, txt: 'Para isso nasci e para isso vim ao mundo.', x: 0.47, y: 0.3, lado: 'e' }] },

  // VJ 93.3: saiu correndo da sala, gritando — de costas para a porta, fugindo do salão
  { q: ['c14-q16d'], seg: [6.0], mus: 0.3, fusao: 1.2, cam: [0.6, 0.45, 1.0, 0.6, 0.45, 1.06],
    bal: [{ t: 0.6, d: 3.8, txt: 'É tarde, é tarde demais!', x: 0.64, y: 0.3, lado: 'd' }] },

  { q: ['c14-q17-corda'], seg: [7.8], mus: 0.3, fusao: 1.4, cam: [0.35, 0.5, 1.0, 0.33, 0.45, 1.08],
    leg: [{ t: 0.5, d: 5.4, txt: 'Sentiu que não podia suportar a crucifixão de Jesus' }] },

  // VJ 93.3 / Mt 27:5 — cena curta, de longe e de costas
  { q: ['c14-q17c-enforcado'], seg: [7.3], mus: 0.25, fusao: 1.0, cam: [0.3, 0.45, 1.0, 0.3, 0.42, 1.06],
    leg: [{ t: 0.5, d: 4.7, txt: 'e, em desespero, foi e se enforcou.' }] },

  // VJ 93.4–93.5: o livro não fala da cruz aqui; Jesus vai amarrado, com uma turba pequena
  { q: ['c14-q18b-cortejo'], seg: [14.1], mus: 0.45, fusao: 1.8, cam: [0.45, 0.55, 1.0, 0.42, 0.6, 1.08],
    leg: [{ t: 0.5, d: 6.7, txt: 'Mais tarde, naquele mesmo dia, levavam Jesus do tribunal de Pilatos ao Calvário.' },
          { t: 7.7, d: 4.1, txt: 'A turba zombava e insultava.' }] },

  { q: ['c14-q19-corpo'], seg: [15.5], mus: 0.3, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.62, 0.48, 1.12],
    leg: [{ t: 0.5, d: 7.4, txt: 'Num lugar deserto, junto a uma árvore seca, viram o corpo sem vida de Judas.' },
          { t: 8.4, d: 5.4, txt: 'As zombarias e os insultos da turba foram interrompidos.' }] },

  // cenas fortes e curtas, como o livro conta
  { q: ['c14-q19b-caido'], seg: [9.5], mus: 0.25, fusao: 0.8, cam: [0.5, 0.55, 1.0, 0.45, 0.65, 1.08],
    leg: [{ t: 0.5, d: 7.7, txt: 'Era um quadro repugnante: o peso do corpo rompera a corda e, ao cair, mutilara-se horrivelmente.' }] },

  { q: ['c14-q19c-caes'], seg: [5.9], mus: 0.25, fusao: 0.8, cam: [0.5, 0.5, 1.0, 0.5, 0.55, 1.06],
    leg: [{ t: 0.5, d: 4.1, txt: 'Os cães agora o devoravam.' }] },

  { q: ['c14-q20-enterro'], seg: [7.9], mus: 0.3, fusao: 1.2, cam: [0.5, 0.55, 1.0, 0.5, 0.6, 1.06],
    leg: [{ t: 0.5, d: 5.7, txt: 'Os restos foram logo enterrados, longe da vista de todos.' }] },

  { q: ['c14-q21b-palidos'], seg: [17.4], mus: 0.45, fusao: 1.2, cam: [0.4, 0.45, 1.0, 0.35, 0.42, 1.08],
    leg: [{ t: 0.5, d: 7.7, txt: 'A zombaria diminuiu, e o rosto pálido de muitos revelava os fortes temores de seu íntimo.' },
          { t: 8.7, d: 7.0, txt: 'Parecia que a retribuição já começava a atingir os culpados do sangue de Jesus.' }] },
];
