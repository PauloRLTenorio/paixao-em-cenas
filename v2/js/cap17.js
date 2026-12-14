// Capítulo 17 — Ressurreição e vitória (Vida de Jesus, EGW 1727), como filme. Formato igual ao cap14.js.
// q: quadros (media/<q>.webp), seg = segundos de cada quadro · leg: legenda { t, d, txt } · bal: balão { t, d, txt, x, y, lado, cima?, cel? }
// (x, y) = ponto logo acima/ao lado da cabeça de quem fala; o balão NUNCA cobre um rosto. Tempos gerados por _trabalho/gera17.py.
const L = 'https://m.egwwritings.org/pt/book/1727.';

export const CAPITULO = {
  n: 17,
  titulo: 'Ressurreição e vitória',
  descricao: 'A morte de Jesus na cruz, o sepulcro guardado e a manhã em que Ele saiu triunfante.',
  livro: L + '890#890',
  trilha: 'trilha17a.mp3',
  volTrilha: 0.55,
  fim: { titulo: 'Ressuscitou!', texto: 'Eu sou a ressurreição e a vida.' },
};

export const TOMADAS = [
  // VJ 111.1–111.2
  { q: ["c17-q01"], seg: [19.9], mus: 0.45, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 6.7, txt: "Ao entregar Sua preciosa vida, Cristo não teve a alegria do triunfo para animá-Lo." },
          { t: 7.5, d: 9.7, txt: "Não era o medo da morte, e sim o peso esmagador do pecado do mundo que O separava do amor de Seu Pai." }] },

  // VJ 111.3
  { q: ["c17-q02"], seg: [9.5], mus: 0.55, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.1, txt: "Os anjos contemplam com assombro a intensa agonia do Filho de Deus." }] },

  // VJ 112.1
  { q: ["c17-q03"], seg: [17.4], mus: 0.4, fusao: 1.6, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "O Sol, que até o meio-dia havia brilhado, de repente negou seu brilho;" },
          { t: 7.2, d: 7.4, txt: "em volta da cruz, tudo ficou mergulhado em trevas. Essa escuridão sobrenatural durou três horas completas." }] },

  // VJ 112.2–112.3
  { q: ["c17-q04"], seg: [15.4], mus: 0.4, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "Um terror indescritível se apossou da multidão. As zombarias e insultos cessaram completamente." },
          { t: 7.2, d: 5.4, txt: "Homens, mulheres e crianças caíram por terra cheios de pavor." }] },

  // VJ 112.4–112.5 (Mt 27:46)
  { q: ["c17-q05"], seg: [14.8], mus: 0.35, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 6.7, txt: "À hora nona, as trevas ainda envolviam o Salvador como um manto. Então exclamou:" }],
    bal: [{ t: 7.5, d: 4.6, txt: "Deus Meu, Deus Meu, por que Me desamparaste?", x: 0.48, y: 0.072, lado: "d", cel: {"x": 0.44, "y": 0.192, "lado": "d", "cima": false} }] },

  // VJ 112.7–112.8 (Jo 19:30; Lc 23:46)
  { q: ["c17-q06"], seg: [18.9], mus: 0.6, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.07],
    leg: [{ t: 0.4, d: 7.7, txt: "De repente, a sombra sobre a cruz se dissipou, e com voz clara e poderosa Jesus exclamou:" }],
    bal: [{ t: 8.5, d: 2.6, txt: "Está consumado!", x: 0.46, y: 0.192, lado: "d" },
          { t: 11.5, d: 4.6, txt: "Pai, nas Tuas mãos entrego o Meu espírito!", x: 0.44, y: 0.072, lado: "d", cel: {"x": 0.43, "y": 0.192, "lado": "d", "cima": false} }] },

  // VJ 112.9
  { q: ["c17-q07"], seg: [15.8], mus: 0.5, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 7.7, txt: "Uma luz inundou a cruz e o rosto do Salvador se tornou tão brilhante como o Sol." },
          { t: 8.5, d: 4.7, txt: "Depois, curvando a cabeça sobre o peito, expirou." }] },

  // VJ 112.10–112.11
  { q: ["c17-q08"], seg: [20.6], mus: 0.6, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.07],
    leg: [{ t: 0.4, d: 8.7, txt: "Outra vez as trevas baixaram sobre a Terra e se ouviu um estrondo como um poderoso trovão, com um terremoto." },
          { t: 9.5, d: 8.4, txt: "As rochas se fenderam e os túmulos se abriram. Sacerdotes, príncipes, soldados e o povo jaziam prostrados ao solo." }] },

  // VJ 112.13–112.14
  { q: ["c17-q09"], seg: [18.1], mus: 0.45, fusao: 1.4, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 8.0, txt: "João estremeceu ante a ideia de que o corpo do Mestre fosse sepultado em um lugar de desonra." },
          { t: 8.8, d: 6.7, txt: "Nicodemos e José de Arimateia, homens ricos e de influência, vieram ajudar os discípulos." }] },

  // VJ 112.15
  { q: ["c17-q10"], seg: [16.4], mus: 0.45, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "José foi à presença de Pilatos e pediu corajosamente o corpo de Jesus." },
          { t: 7.2, d: 6.7, txt: "Pilatos, depois de se informar de que Jesus estava realmente morto, concedeu-lhe o pedido." }] },

  // VJ 112.16–113.1
  { q: ["c17-q11"], seg: [19.8], mus: 0.45, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 8.7, txt: "Nicodemos trouxe cerca de cinquenta quilos de um preparado de mirra e aloés, muito caro, para o corpo de Jesus." },
          { t: 9.5, d: 7.4, txt: "Nem a pessoa mais honrada de Jerusalém poderia receber maior respeito e honra em sua morte." }] },

  // VJ 113.4
  { q: ["c17-q12"], seg: [16.8], mus: 0.4, fusao: 1.6, cam: [0.5, 0.45, 1.0, 0.5, 0.45, 1.07],
    leg: [{ t: 0.4, d: 7.0, txt: "Com delicadeza e reverência, removeram da cruz, com as próprias mãos, o corpo de Cristo." },
          { t: 7.8, d: 6.1, txt: "Lágrimas de compaixão fluíam livremente ao contemplarem o corpo ferido do Mestre." }] },

  // VJ 113.5
  { q: ["c17-q13"], seg: [16.1], mus: 0.4, fusao: 1.6, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 4.7, txt: "José possuía um sepulcro novo, talhado na rocha." },
          { t: 5.5, d: 7.7, txt: "O corpo foi cuidadosamente envolto em um lençol de linho e o Redentor foi levado à sepultura." }] },

  // VJ 113.6–113.12
  { q: ["c17-q14"], seg: [17.1], mus: 0.35, fusao: 1.6, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.07],
    leg: [{ t: 0.4, d: 7.0, txt: "Os príncipes do povo não podiam ficar tranquilos. Conheciam muito bem o Seu grande poder." },
          { t: 7.8, d: 6.7, txt: "“Destruí este santuário, e em três dias o reconstruirei.” À noite, não conseguiam dormir." }] },

  // VJ 114.1–114.2 (Mt 27:65)
  { q: ["c17-q15"], seg: [16.8], mus: 0.4, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 7.0, txt: "Pediram a Pilatos para selar e guardar o sepulcro até o terceiro dia. Pilatos disse:" }],
    bal: [{ t: 7.8, d: 6.2, txt: "Aí tendes uma escolta; ide e guardai o sepulcro como bem vos parecer.", x: 0.6, y: 0.408, lado: "d" }] },

  // VJ 114.3–114.4
  { q: ["c17-q16"], seg: [17.4], mus: 0.4, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.06],
    leg: [{ t: 0.4, d: 8.7, txt: "A entrada do sepulcro foi fechada com uma grande pedra, e o selo do império romano foi colocado sobre ela." },
          { t: 9.5, d: 5.1, txt: "Uma escolta de soldados romanos montava guarda ao redor." }] },

  // VJ 114.5, 114.10
  { q: ["c17-q17"], seg: [17.9], mus: 0.45, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.7, txt: "Havia, porém, outra guarda perto do túmulo. Anjos poderosos, enviados do Céu, estavam ali." },
          { t: 7.5, d: 7.7, txt: "E havia ainda outra guarda: espíritos maus. Satanás exigia para si o corpo sem vida de Jesus." }] },

  // VJ 114.6–114.9
  { q: ["c17-q18"], seg: [18.4], mus: 0.7, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.07],
    leg: [{ t: 0.4, d: 7.4, txt: "Na hora mais escura, antes do alvorecer, um dos mais poderosos anjos do Céu foi enviado." },
          { t: 8.2, d: 7.7, txt: "Seu rosto brilhava como um relâmpago. A terra tremia, e os soldados caíram por terra como mortos." }] },

  // VJ 114.11
  { q: ["c17-q19"], seg: [9.4], mus: 0.7, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "Quando o mensageiro poderoso se aproximou, os anjos de Satanás fugiram de terror." }] },

  // VJ 114.12–114.13
  { q: ["c17-q20"], seg: [15.5], mus: 0.8, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 7.4, txt: "O anjo rolou a grande pedra como se fosse um seixo e, com voz poderosa, bradou:" }],
    bal: [{ t: 8.2, d: 4.6, txt: "Jesus, Filho de Deus, Teu Pai Te chama!", quem: "anjo", x: 0.53, y: 0.384, lado: "d" }] },

  // VJ 114.14 (Jo 11:25)
  { q: ["c17-q21"], seg: [21.4], mus: 0.9, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 7.0, txt: "Então Aquele que conquistara o poder sobre a morte saiu do sepulcro triunfante e proclamou:" },
          { t: 12.5, d: 6.1, txt: "A hoste de anjos se curvou em reverente adoração diante do Redentor." }],
    bal: [{ t: 7.8, d: 4.3, txt: "Eu sou a ressurreição e a vida.", x: 0.46, y: 0.276, lado: "e" }] },

  // VJ 114.15
  { q: ["c17-q22"], seg: [15.2], mus: 0.6, fusao: 1.4, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 7.4, txt: "Satanás ficou muito irado. Quando viu o Salvador sair do túmulo triunfante, perdeu completamente a esperança." },
          { t: 8.2, d: 4.1, txt: "Sabia que seu reino teria fim." }] },

];
