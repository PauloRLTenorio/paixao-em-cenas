// Capítulo 13 — Angústia no Getsêmani (Vida de Jesus, EGW 1727), como filme.
// v: vídeo (media/<v>.mp4, de ini a fim, com o som dele) · q: quadros (media/<q>.webp), seg = segundos de cada quadro
// leg: legenda curta { t, d, txt } · bal: balão de fala { t, d, txt, x, y, lado } (x, y = ao lado da boca de quem fala, em fração do quadro;
//   lado 'e'/'d' = o balão se abre para a esquerda/direita desse ponto). O balão NUNCA pode cobrir um rosto.
// mus: volume da trilha nessa tomada (0 = silêncio) · cam: [x0, y0, zoom0, x1, y1, zoom1]
const L = 'https://m.egwwritings.org/pt/book/1727.';

export const CAPITULO = {
  n: 13,
  titulo: 'Angústia no Getsêmani',
  descricao: 'A noite em que Jesus escolheu o cálice. Um pequeno filme, quase sem palavras.',
  livro: L + '640#640',
  trilha: 'trilha13a.mp3',
  volTrilha: 0.55,
  fim: { titulo: 'Faça-se a Tua vontade.', texto: 'Ele escolheu o cálice, por você.' },
};

export const TOMADAS = [
  { v: 't01-caminho', ini: 0, fim: 10, mus: 0.55, cam: [0.5, 0.5, 1.0, 0.55, 0.45, 1.06],
    leg: [{ t: 0.3, d: 4.2, txt: 'Depois da Ceia, Jesus foi ao jardim.' }, { t: 4.6, d: 3.85, txt: 'Perto do jardim, ficou em silêncio.' }] },

  { q: ['q03-01', 'q03-02', 'q03-03'], seg: [10.4, 4.2, 4.6], mus: 0.45, fusao: 1.2, cam: [0.45, 0.5, 1.0, 0.5, 0.45, 1.07],
    bal: [{ t: 0.4, d: 4.5, txt: 'A minha alma está profundamente triste até à morte.', x: 0.46, y: 0.22, lado: 'd' },
          { t: 5.3, d: 3.3, txt: 'Ficai aqui e vigiai comigo.', x: 0.46, y: 0.22, lado: 'd' }] },

  { v: 't04-prostrado', ini: 0, fim: 10, mus: 0.35, cam: [0.45, 0.5, 1.0, 0.5, 0.6, 1.08],
    leg: [{ t: 4.8, d: 4.0, txt: 'Caiu com o rosto em terra.' }] },

  { q: ['q05-01', 'q05-02', 'q05-03', 'q05-04', 'q05-05'], seg: [2.8, 2.6, 2.8, 6.4, 7.0], mus: 0.6, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.07],
    bal: [{ t: 8.4, d: 4.5, txt: 'Meu Pai, se possível, passe de Mim este cálice!', x: 0.34, y: 0.34, lado: 'e' },
          { t: 14.8, d: 5.1, txt: 'Todavia, não seja como Eu quero, e sim como Tu queres.', x: 0.68, y: 0.42, lado: 'd' }] },

  { q: ['q06-01', 'q06-02', 'q06-03', 'q06-04'], seg: [3.2, 3, 6.4, 6.4], mus: 0.4, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.6, 0.4, 1.06],
    leg: [{ t: 0.4, d: 4.2, txt: 'Voltou aos discípulos e os encontrou dormindo.' }],
    bal: [{ t: 6.4, d: 4.5, txt: 'Simão, tu dormes? Não pudeste vigiar nem uma hora?', x: 0.655, y: 0.2, lado: 'd' },
          { t: 12.8, d: 4.5, txt: 'O espírito está pronto, mas a carne é fraca.', x: 0.59, y: 0.27, lado: 'd' }] },

  { q: ['q08-01', 'q08-02', 'q08-03', 'q08-04'], seg: [5.4, 8.0, 6.2, 15.6], mus: 0.75, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.45, 0.45, 1.1],
    leg: [{ t: 0.4, d: 5.2, txt: 'Mais duas vezes Ele voltou ao mesmo lugar para orar.' },
          { t: 5.9, d: 7.5, txt: 'O peso do pecado do mundo O envolveu em trevas: já não sentia a presença do Pai.' },
          { t: 13.7, d: 5.9, txt: 'Viu a fraqueza do homem e o sofrimento de um mundo perdido.' },
          { t: 19.9, d: 4.9, txt: 'Então decidiu: salvaria o homem, custasse o que custasse.' }],
    bal: [{ t: 25.1, d: 8.1, txt: 'Meu Pai, se não é possível passar de Mim este cálice sem que Eu o beba, faça-se a Tua vontade.', x: 0.67, y: 0.32, lado: 'd', cel: { y: 0.06 } }] },

  { q: ['q11-01'], seg: [11.4], mus: 0.25, fusao: 1.4, cam: [0.5, 0.5, 1.12, 0.5, 0.55, 1.0],
    leg: [{ t: 0.6, d: 3.6, txt: 'Ele caiu desmaiado no chão.' },
          { t: 4.5, d: 4.9, txt: 'Nenhum discípulo estava ali para ampará-Lo. Estava completamente só.' }] },

  { q: ['q12-01', 'q12-02'], seg: [5.2, 6.1], mus: 0, musSeg: 1.2, fusao: 1.6, cam: [0.5, 0.5, 1.0, 0.5, 0.6, 1.08],
    leg: [{ t: 0.5, d: 4.5, txt: 'No Céu fez-se completo silêncio; nenhuma harpa tocava.' }, { t: 5.4, d: 3.9, txt: 'Deus sofria com o Seu Filho.' }] },

  { q: ['q11-02'], seg: [6.7], mus: 0.35, musSeg: 3, fusao: 1.6, cam: [0.5, 0.5, 1.0, 0.55, 0.5, 1.1],
    leg: [{ t: 0.5, d: 4.9, txt: 'Então, um poderoso anjo desceu do Céu para confortá-Lo.' }] },

  { v: 't13-anjo', ini: 0, fim: 10, mus: 0.7, musSeg: 2, cam: [0.5, 0.5, 1.0, 0.5, 0.4, 1.04],
    bal: [{ t: 4.8, d: 3.7, txt: 'Venceste! Milhões estarão Contigo.', x: 0.6, y: 0.34, lado: 'd', quem: 'anjo' }] },

  { q: ['q14-01', 'q14-02'], seg: [4.4, 5.2], mus: 0.75, fusao: 1.4, cam: [0.55, 0.45, 1.0, 0.55, 0.4, 1.1],
    leg: [{ t: 0.5, d: 5.5, txt: 'O rosto manchado de sangue agora refletia a paz do Céu.' }] },

  { v: 't15-tochas', ini: 0, fim: 10, mus: 0.3, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.55, 0.45, 1.05],
    bal: [{ t: 5.4, d: 4.2, txt: 'Levantai-vos, vamos! Eis que o traidor se aproxima.', x: 0.64, y: 0.3, cima: true, cel: { y: 0.04, cima: false, lado: 'e' } }] },
];
