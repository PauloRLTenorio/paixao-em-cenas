// Capítulo 16 — A glória do Calvário (Vida de Jesus, EGW 1727), como filme. Formato igual ao cap14.js.
// q: quadros (media/<q>.webp), seg = segundos de cada quadro · leg: legenda { t, d, txt } · bal: balão { t, d, txt, x, y, lado, cima?, cel? }
// (x, y) = ponto logo acima/ao lado da cabeça de quem fala; o balão NUNCA cobre um rosto. Tempos gerados por _trabalho/gera16.py.
const L = 'https://m.egwwritings.org/pt/book/1727.';

export const CAPITULO = {
  n: 16,
  titulo: 'A glória do Calvário',
  descricao: 'O caminho até o Calvário e a cruz: por amor a nós, Ele Se dispôs a morrer.',
  livro: L + '854#854',
  trilha: 'trilha16a.mp3',
  volTrilha: 0.55,
  fim: { titulo: 'Por amor a nós', texto: 'Pelas Suas pisaduras fomos sarados.' },
};

export const TOMADAS = [
  // VJ 105.1
  { q: ["c16-v01"], seg: [18.1], mus: 0.6, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.07],
    leg: [{ t: 0.4, d: 7.4, txt: "Jesus foi levado ao Calvário apressadamente, em meio a zombarias e gritos de insulto da multidão." },
          { t: 8.2, d: 7.4, txt: "Ao passar o limiar do tribunal, puseram-Lhe sobre os ombros feridos a cruz destinada a Barrabás." }] },

  // VJ 105.1
  { q: ["c16-v02"], seg: [9.1], mus: 0.55, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.55, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.1, txt: "Os dois ladrões que seriam crucificados com Jesus também receberam suas cruzes." }] },

  // VJ 105.2
  { q: ["c16-v01b"], seg: [10.4], mus: 0.45, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.55, 1.07],
    leg: [{ t: 0.4, d: 7.7, txt: "O peso do madeiro era mais do que o Salvador podia suportar, em Sua exaustão e sofrimento." }] },

  // VJ 105.2 — vídeo: a cruz arrastando cai no chão (quem a carrega fica fora do quadro)
  { v: "c16-t03-queda", ini: 0, fim: 10.0, mus: 0.25, fusao: 1.0, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.03],
    leg: [{ t: 0.4, d: 3.3, txt: "Andou apenas alguns passos" },
          { t: 4.0, d: 4.5, txt: "e caiu desmaiado sob o peso da cruz." }] },

  // VJ 105.2–105.3
  { q: ["c16-v03n", "c16-v04a", "c16-v04"], seg: [4.8, 11.9, 9.1], mus: 0.45, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 5.0, d: 9.7, txt: "Quando voltou a Si, a cruz foi outra vez colocada sobre Seus ombros. Cambaleou mais alguns passos e outra vez caiu sem sentidos." },
          { t: 16.9, d: 6.1, txt: "Seus algozes ficaram perplexos, sem saber quem deveria levar aquele fardo humilhante." }] },

  // VJ 106.3
  { q: ["c16-q06n"], seg: [16.2], mus: 0.45, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 6.4, txt: "A mãe de Jesus O havia seguido naquela terrível jornada até o Calvário." },
          { t: 7.2, d: 6.4, txt: "Seu coração ansiava por Lhe prestar socorro, mas esse privilégio lhe foi negado." }] },

  // VJ 105.4–106.1
  { q: ["c16-q05n"], seg: [18.6], mus: 0.5, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.45, 0.45, 1.07],
    leg: [{ t: 0.4, d: 7.4, txt: "Naquele momento apareceu Simão, um cireneu, a quem obrigaram a levar a cruz até o Calvário." },
          { t: 8.2, d: 7.7, txt: "Os filhos de Simão eram discípulos de Jesus. Aquele peso se tornou um meio para sua conversão." }] },

  // VJ 106.2
  { q: ["c16-q07"], seg: [15.4], mus: 0.4, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "Chegando ao lugar da crucifixão, os condenados foram amarrados aos instrumentos de suplício." },
          { t: 7.2, d: 5.4, txt: "Os dois ladrões reagiram; o Salvador, porém, não ofereceu resistência." }] },

  // VJ 107.1–107.2
  { q: ["c16-v08bn", "c16-v08"], seg: [17.2, 4.8], mus: 0.35, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 5.7, txt: "Devia Aquele que havia ressuscitado os mortos entregar-Se para ser crucificado?" },
          { t: 6.5, d: 8.7, txt: "Ela viu também Suas mãos serem estendidas no madeiro — aquelas mãos que sempre se estenderam para abençoar os sofredores." }] },

  // VJ 107.2 — vídeo: o martelo (a mão fica fora do quadro)
  { v: "c16-t08-martelo", ini: 0, fim: 6.8, mus: 0.2, fusao: 0.8, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.03],
    leg: [{ t: 0.6, d: 3.4, txt: "Trouxeram cravos e martelo." }] },

  // VJ 107.2
  { q: ["c16-v08cn"], seg: [7.0], mus: 0.25, fusao: 0.6, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.05],
    leg: [{ t: 0.4, d: 4.4, txt: "Quando os pregos Lhe perfuraram as mãos," }] },

  // VJ 107.2
  { v: "c16-t08-maria", ini: 0, fim: 13.0, mus: 0.2, fusao: 0.8, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.04],
    leg: [{ t: 4.3, d: 6.4, txt: "os discípulos levaram o corpo desmaiado de Maria para longe daquela cena cruel." }] },

  // VJ 107.3 (Is 63:3)
  { q: ["c16-q09m"], seg: [17.9], mus: 0.3, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 7.7, txt: "O Salvador não soltou um gemido sequer. De Seu rosto pálido e sereno, o suor corria fartamente." },
          { t: 8.5, d: 6.7, txt: "“O lagar, Eu o pisei sozinho, e dos povos nenhum homem se achava comigo.”" }] },

  // VJ 108.1–108.2 (Lc 23:34)
  { q: ["c16-q10n"], seg: [20.6], mus: 0.3, fusao: 1.4, cam: [0.5, 0.35, 1.0, 0.5, 0.3, 1.07],
    leg: [{ t: 0.4, d: 4.4, txt: "Tendo piedade deles por sua ignorância, orou:" },
          { t: 10.2, d: 7.4, txt: "Essa oração abrangia o mundo todo, cada pecador, desde o princípio até a consumação do século." }],
    bal: [{ t: 5.2, d: 4.6, txt: "Pai, perdoa-lhes, porque não sabem o que fazem.", x: 0.37, y: 0.36, lado: "d", cima: true }] },

  // VJ 108.3
  { q: ["c16-q11"], seg: [15.7], mus: 0.6, fusao: 1.6, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 5.1, txt: "Toda vez que pecamos, Cristo é ferido outra vez." },
          { t: 5.9, d: 7.0, txt: "Por nós, Ele ergue as mãos feridas diante do trono do Pai e diz: “Perdoa-lhes.”" }] },

  // VJ 108.4
  { q: ["c16-v12"], seg: [8.4], mus: 0.5, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 6.1, txt: "Logo depois de pregar Jesus na cruz, homens fortes levantaram o madeiro" }] },

  // VJ 108.4 — vídeo: a cruz cai no buraco
  { v: "c16-t13-fincada", ini: 0, fim: 8.0, mus: 0.25, fusao: 0.6, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.03],
    leg: [{ t: 2.6, d: 4.1, txt: "e o fincaram violentamente no chão." }] },

  // VJ 108.4
  { q: ["c16-v12c"], seg: [8.1], mus: 0.45, fusao: 0.5, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 5.1, txt: "Isso causou um intenso sofrimento ao Filho de Deus." }] },

  // VJ 108.4–108.9 (Jo 19:19–22)
  { q: ["c16-q13n", "c16-q14"], seg: [12.3, 15.7], mus: 0.45, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.45, 1.05],
    leg: [{ t: 0.4, d: 5.4, txt: "Pilatos mandou afixar um letreiro em latim, grego e hebraico:" },
          { t: 6.2, d: 4.1, txt: "“Jesus Nazareno, o Rei dos judeus.”" }],
    bal: [{ t: 12.5, d: 3.6, txt: "Não escrevas: Rei dos judeus,", x: 0.47, y: 0.408, lado: "e" },
          { t: 16.5, d: 5.3, txt: "e sim que Ele disse: Sou o Rei dos judeus.", x: 0.41, y: 0.408, lado: "e" },
          { t: 22.2, d: 3.3, txt: "O que escrevi, escrevi.", x: 0.68, y: 0.348, lado: "d" }] },

  // VJ 108.10–108.11 (Sl 22:16, 18)
  { q: ["c16-q15"], seg: [16.4], mus: 0.45, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.07],
    leg: [{ t: 0.4, d: 7.0, txt: "Os soldados dividiram entre si as vestes de Jesus; pela túnica sem costura, lançaram sorte." },
          { t: 7.8, d: 6.4, txt: "“Repartem entre si as Minhas vestes e sobre a Minha túnica deitam sortes.”" }] },

  // VJ 108.12–108.13
  { q: ["c16-q16"], seg: [8.4], mus: 0.45, fusao: 0.8, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 5.4, txt: "Sacerdotes, príncipes e escribas zombaram do Filho de Deus agonizante:" }] },

  // VJ 108.12–108.13 (Lc 23:37; Mt 27:42, 43) — vídeo com as vozes
  { v: "c16-t16-zombaria", ini: 0, fim: 11.6, mus: 0.12, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.03],
    leg: [{ t: 0.6, d: 2.9, txt: "— Se Tu és o Rei dos judeus, salva-Te a Ti mesmo." },
          { t: 3.7, d: 2.8, txt: "— Salvou os outros, a Si mesmo não pode salvar-Se." },
          { t: 6.6, d: 3.1, txt: "— Desça da cruz, e creremos nEle." }] },

  // VJ 108.14
  { q: ["c16-q17n"], seg: [15.8], mus: 0.6, fusao: 1.6, cam: [0.5, 0.35, 1.0, 0.5, 0.3, 1.08],
    leg: [{ t: 0.4, d: 7.0, txt: "Cristo poderia ter descido da cruz; mas, se tivesse feito isso, jamais poderíamos ser salvos." },
          { t: 7.8, d: 5.1, txt: "Por amor a nós, Ele Se dispôs a morrer." }] },

  // VJ 108.15 (Is 53:5)
  { q: ["c16-q18n"], seg: [17.2], mus: 0.7, fusao: 1.6, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.08],
    leg: [{ t: 0.4, d: 6.1, txt: "“Mas Ele foi traspassado pelas nossas transgressões e moído pelas nossas iniquidades;" },
          { t: 6.9, d: 7.4, txt: "o castigo que nos traz a paz estava sobre Ele, e pelas Suas pisaduras fomos sarados.”" }] },

];
