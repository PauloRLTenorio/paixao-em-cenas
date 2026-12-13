// Capítulo 15 — O julgamento de Cristo (Vida de Jesus, EGW 1727), como filme. Formato igual ao cap14.js.
// q: quadros (media/<q>.webp), seg = segundos de cada quadro · leg: legenda { t, d, txt } · bal: balão { t, d, txt, x, y, lado, cima?, cel? }
// (x, y) = ponto logo acima/ao lado da cabeça de quem fala; o balão NUNCA cobre um rosto. Tempos gerados por _trabalho/gera15.py.
const L = 'https://m.egwwritings.org/pt/book/1727.';

export const CAPITULO = {
  n: 15,
  titulo: 'O julgamento de Cristo',
  descricao: 'Diante de Pilatos e de Herodes, Ele ficou em silêncio. Um pequeno filme, quase sem palavras.',
  livro: L + '761#761',
  trilha: 'trilha15a.mp3',
  volTrilha: 0.55,
  fim: { titulo: 'Que farei de Jesus?', texto: 'A pergunta de Pilatos é a pergunta de cada um de nós.' },
};

export const TOMADAS = [
  // VJ 95.1–95.2
  { q: ["c15-q01"], seg: [20.5], mus: 0.6, cam: [0.55, 0.45, 1.0, 0.6, 0.35, 1.08],
    leg: [{ t: 0.4, d: 5.7, txt: "Condenado pelo Sinédrio, Cristo foi levado a Pilatos, o governador romano." },
          { t: 6.5, d: 5.7, txt: "Os sacerdotes não entraram: isso os tornaria imundos para a Páscoa." },
          { t: 12.6, d: 5.4, txt: "Não viam que Cristo era o verdadeiro Cordeiro da Páscoa." }] },

  // VJ 95.3
  { q: ["c15-q02"], seg: [17.4], mus: 0.45, fusao: 1.2, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.06],
    leg: [{ t: 0.4, d: 4.7, txt: "Pilatos notou nEle um homem de aspecto nobre." },
          { t: 5.5, d: 5.1, txt: "Em Seu semblante não havia nenhuma expressão de delito." }],
    bal: [{ t: 11.0, d: 3.9, txt: "Que acusação trazeis contra Este homem?", x: 0.31, y: 0.276, lado: "d", cima: true, cel: {"x": 0.24, "y": 0.084, "lado": "e", "cima": false} }] },

  // VJ 95.4–96.1 (Lc 23:2; Mt 22:21)
  { q: ["c15-q03"], seg: [23.2], mus: 0.4, fusao: 1.2, cam: [0.45, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 11.7, d: 9.0, txt: "Era mentira. Jesus havia dito: “Dai a César o que é de César e a Deus o que é de Deus.”" }],
    bal: [{ t: 0.4, d: 4.3, txt: "Encontramos Este homem pervertendo a nossa nação,", x: 0.21, y: 0.276, lado: "e" },
          { t: 5.1, d: 6.2, txt: "vedando pagar tributo a César e afirmando ser Ele o Cristo, o Rei.", x: 0.21, y: 0.276, lado: "e" }] },

  // VJ 96.2–96.3 (Mt 27:11)
  { q: ["c15-q04"], seg: [10.2], mus: 0.4, fusao: 1.2, cam: [0.5, 0.35, 1.0, 0.5, 0.3, 1.06],
    bal: [{ t: 0.4, d: 3.9, txt: "És Tu o Rei dos judeus?", x: 0.21, y: 0.24, lado: "e", cima: true, cel: {"x": 0.25, "y": 0.06, "lado": "d", "cima": false} },
          { t: 4.7, d: 2.9, txt: "Tu o dizes.", x: 0.55, y: 0.396, lado: "e", cel: {"x": 0.58, "y": 0.036, "lado": "d", "cima": false} }] },

  // VJ 96.4–96.7 (Mc 15:4, 5)
  { q: ["c15-q05"], seg: [22.6], mus: 0.4, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.55, 0.4, 1.06],
    leg: [{ t: 0.4, d: 6.1, txt: "Caifás e os seus, em altos brados, pediram Sua condenação à morte." },
          { t: 11.6, d: 3.4, txt: "Jesus, porém, não respondeu." },
          { t: 15.4, d: 4.4, txt: "Pilatos se convenceu da inocência de Cristo." }],
    bal: [{ t: 6.9, d: 4.3, txt: "Nada respondes? Vê quantas acusações Te fazem!", x: 0.54, y: 0.204, lado: "e", cel: {"x": 0.57, "y": 0.168, "lado": "e", "cima": false} }] },

  // VJ 96.8–97.1 (Jo 18:33–35): a sós
  { q: ["c15-q06"], seg: [44.2], mus: 0.35, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.05],
    leg: [{ t: 0.4, d: 5.7, txt: "Esperando ouvir dEle a verdade, Pilatos chamou-O para perto de si." },
          { t: 17.4, d: 5.4, txt: "O Espírito de Deus estava operando no coração de Pilatos." },
          { t: 23.2, d: 5.4, txt: "Nesse momento, porém, um sentimento de orgulho se apoderou dele." }],
    bal: [{ t: 6.5, d: 3.9, txt: "És Tu o Rei dos judeus?", x: 0.77, y: 0.012, lado: "d", cel: {"x": 0.56, "y": 0.084, "lado": "e", "cima": false} },
          { t: 10.8, d: 6.2, txt: "Vem de ti mesmo esta pergunta ou to disseram outros a Meu respeito?", x: 0.24, y: 0.468, lado: "e", cima: true, cel: {"x": 0.44, "y": 0.084, "lado": "e", "cima": false} },
          { t: 29.0, d: 2.9, txt: "Porventura, sou judeu?", x: 0.78, y: 0.252, lado: "d", cel: {"x": 0.56, "y": 0.072, "lado": "e", "cima": false} },
          { t: 32.3, d: 6.6, txt: "A Tua própria gente e os principais sacerdotes é que Te entregaram a mim.", x: 0.68, y: 0.408, lado: "d", cima: true, cel: {"x": 0.56, "y": 0.072, "lado": "e", "cima": false} },
          { t: 39.3, d: 2.6, txt: "Que fizeste?", x: 0.78, y: 0.084, lado: "d", cima: true, cel: {"x": 0.7, "y": 0.072, "lado": "d", "cima": false} }] },

  // VJ 97.2–97.6 (Jo 18:36–38)
  { q: ["c15-q07"], seg: [25.5], mus: 0.35, fusao: 1.0, cam: [0.5, 0.4, 1.0, 0.45, 0.35, 1.06],
    leg: [{ t: 19.2, d: 3.8, txt: "Mas não esperou pela resposta." }],
    bal: [{ t: 0.4, d: 4.3, txt: "O Meu reino não é deste mundo.", x: 0.24, y: 0.444, lado: "e", cima: true, cel: {"x": 0.43, "y": 0.084, "lado": "e", "cima": false} },
          { t: 5.1, d: 5.3, txt: "Eu para isso nasci e para isso vim ao mundo,", x: 0.24, y: 0.444, lado: "e", cima: true, cel: {"x": 0.43, "y": 0.084, "lado": "e", "cima": false} },
          { t: 10.8, d: 4.3, txt: "a fim de dar testemunho da verdade.", x: 0.24, y: 0.444, lado: "e", cima: true, cel: {"x": 0.43, "y": 0.084, "lado": "e", "cima": false} },
          { t: 15.5, d: 3.3, txt: "Que é a verdade?", x: 0.78, y: 0.012, lado: "d", cel: {"x": 0.75, "y": 0.072, "lado": "d", "cima": false} }] },

  // VJ 97.6–97.7 (Jo 18:38)
  { q: ["c15-q08"], seg: [13.4], mus: 0.45, fusao: 1.2, cam: [0.6, 0.3, 1.0, 0.6, 0.3, 1.08],
    leg: [{ t: 4.7, d: 6.1, txt: "Palavras de um juiz gentio: uma reprovação esmagadora aos príncipes de Israel." }],
    bal: [{ t: 0.4, d: 3.9, txt: "Eu não acho nEle crime algum.", x: 0.62, y: 0.216, lado: "d" }] },

  // VJ 97.8–97.11 (Lc 23:5)
  { q: ["c15-q09"], seg: [21.2], mus: 0.45, fusao: 1.2, cam: [0.45, 0.5, 1.0, 0.45, 0.45, 1.06],
    leg: [{ t: 0.4, d: 4.4, txt: "A fúria dos sacerdotes não conheceu limites." },
          { t: 12.8, d: 5.7, txt: "Sabendo que Ele era da Galileia, Pilatos O enviou a Herodes." }],
    bal: [{ t: 5.2, d: 7.2, txt: "Ele alvoroça o povo, ensinando por toda a Judeia, desde a Galileia, onde começou, até aqui.", x: 0.38, y: 0.36, lado: "d", cel: {"x": 0.38, "y": 0.36, "lado": "e", "cima": false} }] },

  // VJ 98.1
  { q: ["c15-q10"], seg: [14.9], mus: 0.6, fusao: 1.4, cam: [0.55, 0.5, 1.0, 0.55, 0.45, 1.08],
    leg: [{ t: 0.4, d: 5.7, txt: "Jesus estava enfraquecido pela fome e exausto pela falta de sono." },
          { t: 6.5, d: 5.7, txt: "Foi arrastado entre os insultos e a zombaria da multidão impiedosa." }] },

  // VJ 98.2–98.3: perante Herodes
  { q: ["c15-q11"], seg: [13.6], mus: 0.55, fusao: 1.4, cam: [0.45, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 5.1, txt: "Herodes havia muito desejava ver Jesus e Seus milagres." },
          { t: 5.9, d: 5.1, txt: "Comovido e curioso, olhou o rosto pálido de Jesus." }] },

  // VJ 98.4–98.5
  { q: ["c15-q12"], seg: [19.6], mus: 0.55, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.55, 0.5, 1.06],
    leg: [{ t: 0.4, d: 5.4, txt: "Prometeu soltá-Lo se fizesse um milagre, e mandou trazer paralíticos." },
          { t: 6.2, d: 5.4, txt: "O Salvador Se manteve impassível, como se nada estivesse ouvindo." },
          { t: 12.0, d: 5.1, txt: "Não operaria um milagre para salvar a Si mesmo." }] },

  // VJ 98.8–98.14 (Lc 23:11)
  { q: ["c15-q13"], seg: [20.9], mus: 0.55, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.55, 0.4, 1.06],
    leg: [{ t: 0.4, d: 5.4, txt: "Irado com o silêncio de Jesus, Herodes O declarou impostor." },
          { t: 6.2, d: 6.4, txt: "Com sua guarda, tratou-O com desprezo e fê-Lo vestir-Se de um manto aparatoso." },
          { t: 13.0, d: 5.4, txt: "Não ousou condená-Lo, e O enviou de volta a Pilatos." }] },

  // VJ 98.15–99.1 (Lc 23:16)
  { q: ["c15-q14"], seg: [21.0], mus: 0.4, fusao: 1.2, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.06],
    leg: [{ t: 0.4, d: 4.4, txt: "Pilatos lembrou que nenhuma acusação fora provada." },
          { t: 8.9, d: 5.4, txt: "Se sabia que Cristo era inocente, por que mandaria castigá-Lo?" },
          { t: 14.7, d: 3.8, txt: "Nisso, Pilatos mostrou sua fraqueza." }],
    bal: [{ t: 5.2, d: 3.3, txt: "Portanto, após castigá-Lo, soltá-Lo-ei.", x: 0.4, y: 0.012, lado: "d", cel: {"x": 0.36, "y": 0.084, "lado": "d", "cima": false} }] },

  // VJ 99.2–99.3 (Mt 27:19)
  { q: ["c15-q15-01", "c15-q15-02"], seg: [7.1, 14.2], mus: 0.4, fusao: 1.2, cam: [0.45, 0.4, 1.0, 0.45, 0.35, 1.07],
    leg: [{ t: 0.4, d: 4.7, txt: "Enquanto hesitava, recebeu uma carta de sua esposa:" },
          { t: 7.3, d: 7.0, txt: "“Não te envolvas com esse Justo; porque hoje, em sonho, muito sofri por Seu respeito.”" },
          { t: 14.7, d: 4.1, txt: "Pilatos, ao ler a carta, empalideceu." }] },

  // VJ 99.3–99.5 (Mt 27:17; Lc 23:18)
  { q: ["c15-q16", "c15-q17"], seg: [15.1, 6.2], mus: 0.4, fusao: 1.2, cam: [0.5, 0.4, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 5.7, txt: "Na Páscoa se soltava um preso. Barrabás era ladrão e assassino." }],
    bal: [{ t: 6.5, d: 6.6, txt: "A quem quereis que eu vos solte, a Barrabás ou a Jesus, chamado Cristo?", x: 0.43, y: 0.084, lado: "e", cel: {"x": 0.47, "y": 0.228, "lado": "e", "cima": false} },
          { t: 15.3, d: 3.6, txt: "Fora com Este! Solta-nos Barrabás!", x: 0.33, y: 0.348, lado: "e" }] },

  // VJ 99.6–99.8 (Mt 27:22, 23; Mc 15:14)
  { q: ["c15-q18", "c15-q17", "c15-q18", "c15-q17"], seg: [11.2, 4.8, 9.7, 5.6], mus: 0.4, fusao: 1.0, cam: [0.45, 0.4, 1.0, 0.45, 0.4, 1.05],
    leg: [{ t: 0.4, d: 4.1, txt: "Pilatos perdera o controle da multidão." },
          { t: 16.2, d: 3.8, txt: "O rosto de Pilatos empalideceu." }],
    bal: [{ t: 4.9, d: 4.3, txt: "Que farei, então, de Jesus, chamado Cristo?", x: 0.49, y: 0.048, lado: "d", cima: true, cel: {"x": 0.45, "y": 0.048, "lado": "d", "cima": false} },
          { t: 11.4, d: 2.6, txt: "Seja crucificado!", x: 0.33, y: 0.372, lado: "e" },
          { t: 20.4, d: 3.3, txt: "Que mal fez Ele?", x: 0.49, y: 0.252, lado: "d", cel: {"x": 0.28, "y": 0.036, "lado": "e", "cima": false} },
          { t: 25.9, d: 2.6, txt: "Crucifica-O! Crucifica-O!", x: 0.33, y: 0.348, lado: "e" }] },

  // VJ 99.9: açoites (sóbrio)
  { q: ["c15-q19"], seg: [14.9], mus: 0.35, fusao: 1.4, cam: [0.4, 0.45, 1.0, 0.4, 0.45, 1.05],
    leg: [{ t: 0.4, d: 5.1, txt: "Pilatos fez um último esforço para lhes despertar simpatia:" },
          { t: 5.9, d: 6.4, txt: "mandou que O açoitassem, exausto e coberto de feridas, diante de Seus acusadores." }] },

  // VJ 101.1–101.3 (Jo 19:2, 3)
  { q: ["c15-q20-01", "c15-q20-02"], seg: [21.9, 13.4], mus: 0.35, fusao: 1.2, cam: [0.45, 0.4, 1.0, 0.45, 0.35, 1.06],
    leg: [{ t: 0.4, d: 7.7, txt: "Os soldados teceram uma coroa de espinhos, puseram-Lha na cabeça e vestiram-No com um manto de púrpura." },
          { t: 12.2, d: 7.7, txt: "Golpearam a coroa: os espinhos penetraram em Suas têmporas, e o sangue jorrou pelo rosto e barba." },
          { t: 22.1, d: 4.1, txt: "Ele podia chamar legiões de anjos," },
          { t: 26.6, d: 6.1, txt: "mas submeteu-Se a todas as afrontas com uma compostura digna e humilde." }],
    bal: [{ t: 8.5, d: 3.3, txt: "Salve, Rei dos judeus!", x: 0.24, y: 0.36, lado: "d", cel: {"x": 0.2, "y": 0.36, "lado": "e", "cima": false} }] },

  // VJ 101.4–101.6 (Jo 19:5, 4)
  { q: ["c15-q21", "c15-q20-02"], seg: [27.9, 13.0], mus: 0.35, fusao: 1.2, cam: [0.45, 0.4, 1.0, 0.45, 0.35, 1.06],
    leg: [{ t: 0.4, d: 4.7, txt: "Pilatos colocou Jesus e Barrabás lado a lado." },
          { t: 20.8, d: 5.1, txt: "Em chocante contraste estava o outro, o criminoso empedernido." },
          { t: 28.1, d: 6.1, txt: "Seu rosto, manchado de sangue, trazia as marcas da exaustão e dor;" },
          { t: 34.6, d: 3.8, txt: "mas nunca parecera mais belo." }],
    bal: [{ t: 5.5, d: 2.9, txt: "Eis o homem!", x: 0.43, y: 0.012, lado: "e", cel: {"x": 0.46, "y": 0.144, "lado": "e", "cima": false} },
          { t: 8.8, d: 3.6, txt: "Eis que eu vo-Lo apresento,", x: 0.43, y: 0.012, lado: "e", cel: {"x": 0.46, "y": 0.132, "lado": "e", "cima": false} },
          { t: 12.8, d: 2.9, txt: "para que saibais", x: 0.43, y: 0.012, lado: "e", cel: {"x": 0.47, "y": 0.132, "lado": "e", "cima": false} },
          { t: 16.1, d: 4.3, txt: "que eu não acho nEle crime algum.", x: 0.43, y: 0.012, lado: "e", cel: {"x": 0.46, "y": 0.132, "lado": "e", "cima": false} }] },

  // VJ 101.7–101.12 (Jo 19:6, 12)
  { q: ["c15-q17b", "c15-q08b", "c15-q09b"], seg: [5.0, 8.1, 7.7], mus: 0.4, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.05],
    bal: [{ t: 0.4, d: 2.6, txt: "Crucifica-O, crucifica-O!", x: 0.33, y: 0.36, lado: "e" },
          { t: 5.2, d: 5.9, txt: "Tomai-O vós outros e crucificai-O; porque eu não acho nEle crime algum.", x: 0.56, y: 0.096, lado: "e", cel: {"x": 0.6, "y": 0.216, "lado": "d", "cima": false} },
          { t: 13.3, d: 4.9, txt: "Se soltas a Este, não és amigo de César!", x: 0.38, y: 0.348, lado: "d", cel: {"x": 0.45, "y": 0.348, "lado": "e", "cima": false} }] },

  // VJ 101.13–101.14 (Mt 27:24)
  { q: ["c15-q23"], seg: [21.1], mus: 0.4, fusao: 1.2, cam: [0.45, 0.45, 1.0, 0.45, 0.5, 1.06],
    leg: [{ t: 0.4, d: 6.7, txt: "Vendo que nada conseguia, mandou vir água e lavou as mãos perante o povo." },
          { t: 13.2, d: 5.4, txt: "Preferiu sacrificar uma vida inocente a perder sua autoridade terrena." }],
    bal: [{ t: 7.5, d: 5.3, txt: "Estou inocente do sangue dEste Justo; fique o caso convosco!", x: 0.51, y: 0.216, lado: "d", cel: {"x": 0.3, "y": 0.036, "lado": "d", "cima": false} }] },

  // VJ 102.3–102.5 (Mt 27:25)
  { q: ["c15-q24b"], seg: [14.1], mus: 0.4, fusao: 1.2, cam: [0.45, 0.5, 1.0, 0.45, 0.45, 1.06],
    leg: [{ t: 6.1, d: 5.4, txt: "Essas terríveis palavras foram repetidas pelos sacerdotes e pelo povo." }],
    bal: [{ t: 0.4, d: 5.3, txt: "Caia sobre nós o Seu sangue e sobre nossos filhos!", x: 0.38, y: 0.3, lado: "d", cel: {"x": 0.43, "y": 0.3, "lado": "e", "cima": false} }] },

  // VJ 101.14
  { q: ["c15-q25b"], seg: [8.8], mus: 0.5, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.07],
    leg: [{ t: 0.4, d: 5.4, txt: "Novamente mandou açoitar Jesus, e O entregou para ser crucificado." }] },

  // VJ 102.1
  { q: ["c15-q26"], seg: [15.9], mus: 0.45, fusao: 1.6, cam: [0.3, 0.45, 1.0, 0.3, 0.4, 1.08],
    leg: [{ t: 0.4, d: 6.4, txt: "O que Pilatos mais temia veio sobre ele: foi destituído de sua posição." },
          { t: 7.2, d: 5.7, txt: "Morreu pouco depois, ferido em seu orgulho e atormentado de remorsos." }] },

  // VJ 102.6
  { q: ["c15-q27"], seg: [10.1], mus: 0.6, fusao: 1.6, cam: [0.55, 0.45, 1.0, 0.6, 0.4, 1.08],
    leg: [{ t: 0.4, d: 6.7, txt: "Aquelas palavras se cumpriram na destruição de Jerusalém, cerca de quarenta anos mais tarde." }] },

  // VJ 102.7–102.8 (At 1:11; Ap 6:16, 17)
  { q: ["c15-q28"], seg: [15.3], mus: 0.6, fusao: 1.6, cam: [0.5, 0.4, 1.0, 0.5, 0.3, 1.08],
    leg: [{ t: 0.4, d: 3.1, txt: "“Esse Jesus... virá.”" },
          { t: 3.9, d: 8.4, txt: "Dirão então aos montes e rochedos: “Caí sobre nós e escondei-nos da face dAquele que Se assenta no trono.”" }] },

];
