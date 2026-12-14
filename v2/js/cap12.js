// Capítulo 12 — A última Páscoa (Vida de Jesus, EGW 1727), como filme. Formato igual ao cap14.js.
// q: quadros (media/<q>.webp), seg = segundos de cada quadro · leg: legenda { t, d, txt } · bal: balão { t, d, txt, x, y, lado, cima?, cel? }
// (x, y) = ponto logo acima/ao lado da cabeça de quem fala; o balão NUNCA cobre um rosto. Tempos gerados por _trabalho/gera12.py.
const L = 'https://m.egwwritings.org/pt/book/1727.';

export const CAPITULO = {
  n: 12,
  titulo: 'A última Páscoa',
  descricao: 'Da primeira Páscoa no Egito à última ceia de Jesus com os discípulos: o lava-pés, o pão e o cálice.',
  livro: L + '579#579',
  trilha: 'trilha12a.mp3',
  volTrilha: 0.55,
  fim: { titulo: 'Em memória de Mim', texto: 'Até que Ele venha.' },
};

export const TOMADAS = [
  // VJ 71.1–71.3
  { q: ["c12-q01"], seg: [21.2], mus: 0.5, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.07],
    leg: [{ t: 0.4, d: 8.0, txt: "Os filhos de Israel celebraram a primeira Páscoa no dia em que foram libertos da escravidão no Egito." },
          { t: 8.8, d: 9.7, txt: "Marcaram as ombreiras da porta com o sangue de um cordeiro, para que o anjo exterminador passasse por alto a habitação dos hebreus." }] },

  // VJ 71.4–71.5
  { q: ["c12-q02"], seg: [17.9], mus: 0.45, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 7.7, txt: "Comeram o cordeiro à noite, com pães asmos e ervas amargas, que representavam a amargura da escravidão." },
          { t: 8.5, d: 6.7, txt: "Estavam prontos para a jornada, com os pés calçados e o cajado na mão." }] },

  // VJ 71.6
  { q: ["c12-q03"], seg: [12.2], mus: 0.6, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 9.0, txt: "Naquela mesma noite, o rei do Egito ordenou-lhes que deixassem o país. Pela manhã, iniciaram a viagem rumo à terra prometida." }] },

  // VJ 72.1
  { q: ["c12-q04"], seg: [15.8], mus: 0.5, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 5.7, txt: "Agora o povo se congregava em Jerusalém para comemorar o evento." },
          { t: 6.5, d: 6.7, txt: "Cada família contava aos filhos como Deus fora misericordioso com eles, libertando-os da escravidão." }] },

  // VJ 72.2–72.4
  { q: ["c12-q05"], seg: [17.8], mus: 0.5, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "Jesus pediu a Pedro e a João que preparassem a ceia da Páscoa." },
          { t: 7.2, d: 8.0, txt: "Nas ruas encontrariam um homem com um cântaro de água; deveriam segui-lo até a casa em que entrasse." }] },

  // VJ 72.5–72.6 (Lc 22:11)
  { q: ["c12-q06"], seg: [18.2], mus: 0.45, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.05],
    leg: [{ t: 11.4, d: 4.1, txt: "Tudo aconteceu conforme Jesus havia dito." }],
    bal: [{ t: 0.4, d: 3.3, txt: "O Mestre manda perguntar-te:", x: 0.43, y: 0.36, lado: "e" },
          { t: 4.1, d: 6.9, txt: "Onde é o aposento no qual hei de comer a Páscoa com os Meus discípulos?", x: 0.42, y: 0.36, lado: "e" }] },

  // VJ 72.7–72.9 (Lc 22:15)
  { q: ["c12-q07"], seg: [16.6], mus: 0.4, fusao: 1.4, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 7.7, txt: "Na hora da ceia, os discípulos estavam a sós com Jesus. Ele estava com o espírito atribulado." }],
    bal: [{ t: 8.5, d: 5.6, txt: "Tenho desejado ansiosamente comer convosco esta Páscoa, antes do Meu sofrimento.", x: 0.49, y: 0.456, lado: "d" }] },

  // VJ 72.10–72.11 (Lc 22:17, 18)
  { q: ["c12-q08"], seg: [20.1], mus: 0.4, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 4.7, txt: "Tomando um cálice de vinho não fermentado, disse:" }],
    bal: [{ t: 5.5, d: 3.6, txt: "Recebei e reparti entre vós;", x: 0.54, y: 0.348, lado: "e" },
          { t: 9.5, d: 7.9, txt: "pois vos digo que não mais beberei do fruto da videira, até que venha o reino de Deus.", x: 0.44, y: 0.336, lado: "d" }] },

  // VJ 72.12, 72.14
  { q: ["c12-q09"], seg: [19.2], mus: 0.35, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 8.7, txt: "Era a última Páscoa: o cordeiro ensinava que Cristo, o Cordeiro de Deus, viria para morrer pelos pecados do mundo." },
          { t: 9.5, d: 7.0, txt: "Jesus Se encontrava agora à sombra da cruz, e a dor Lhe torturava o coração." }] },

  // VJ 73.2–73.3
  { q: ["c12-q10"], seg: [16.4], mus: 0.4, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "Tinha muitas coisas para lhes dizer, mas eles não estavam preparados para ouvir." },
          { t: 7.2, d: 6.7, txt: "Tinha ocorrido contenda entre eles: cada um queria uma posição de honra no reino." }] },

  // VJ 73.4–73.5
  { q: ["c12-q11"], seg: [20.4], mus: 0.35, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.06],
    leg: [{ t: 0.4, d: 8.4, txt: "Ali estavam o vaso de água, a bacia e a toalha prontos para o lava-pés, mas nenhum servo apareceu." },
          { t: 9.2, d: 8.4, txt: "Os discípulos não estavam dispostos a lavar os pés dos irmãos e tomaram seus lugares à mesa em silêncio." }] },

  // VJ 73.6
  { q: ["c12-q12"], seg: [12.6], mus: 0.45, fusao: 1.4, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 9.4, txt: "Jesus esperou para ver o que eles fariam. Então, Ele mesmo Se levantou, cingiu-Se com a toalha e despejou água na bacia." }] },

  // VJ 73.6
  { q: ["c12-q13"], seg: [15.2], mus: 0.5, fusao: 1.4, cam: [0.5, 0.5, 1.0, 0.5, 0.5, 1.07],
    leg: [{ t: 0.4, d: 6.4, txt: "Começou a lavar os pés dos discípulos. Não os repreendeu com palavras duras:" },
          { t: 7.2, d: 5.4, txt: "demonstrou Seu amor, agindo como servo de Seus próprios discípulos." }] },

  // VJ 73.7 (Jo 13:12–15)
  { q: ["c12-q14"], seg: [23.4], mus: 0.45, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.05],
    bal: [{ t: 0.4, d: 3.6, txt: "Compreendeis o que vos fiz?", x: 0.52, y: 0.384, lado: "e" },
          { t: 4.4, d: 8.9, txt: "Se Eu, sendo o Senhor e o Mestre, vos lavei os pés, também vós deveis lavar os pés uns dos outros.", x: 0.47, y: 0.384, lado: "e" },
          { t: 13.7, d: 6.9, txt: "Porque Eu vos dei o exemplo, para que, como Eu vos fiz, façais vós também.", x: 0.47, y: 0.384, lado: "e" }] },

  // VJ 73.10
  { q: ["c12-q15"], seg: [15.9], mus: 0.55, fusao: 1.4, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 5.4, txt: "Os discípulos se sentiram envergonhados de seu ciúme e egoísmo." },
          { t: 6.2, d: 7.0, txt: "Seu coração se moveu de amor para com o Mestre e para com os irmãos." }] },

  // VJ 76.1 (Lc 22:19)
  { q: ["c12-q16"], seg: [16.9], mus: 0.5, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.07],
    leg: [{ t: 0.4, d: 6.7, txt: "Jesus tomou o pão e, tendo dado graças, partiu-o e entregou-o aos discípulos, dizendo:" }],
    bal: [{ t: 7.5, d: 6.6, txt: "Isto é o Meu corpo oferecido por vós; fazei isto em memória de Mim.", x: 0.43, y: 0.3, lado: "d" }] },

  // VJ 76.2–76.3 (Lc 22:20; 1Co 11:26)
  { q: ["c12-q17"], seg: [19.1], mus: 0.5, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.07],
    leg: [{ t: 7.7, d: 8.7, txt: "“Todas as vezes que comerdes este pão e beberdes o cálice, anunciais a morte do Senhor, até que Ele venha.”" }],
    bal: [{ t: 0.4, d: 6.9, txt: "Este é o cálice da nova aliança no Meu sangue derramado em favor de vós.", x: 0.38, y: 0.408, lado: "d" }] },

  // VJ 77.1–77.2 (Mt 26:21)
  { q: ["c12-q18"], seg: [15.4], mus: 0.3, fusao: 1.4, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.06],
    leg: [{ t: 0.4, d: 6.7, txt: "Uma atmosfera de tristeza contagiou a todos, e comiam em silêncio. Finalmente, Jesus disse:" }],
    bal: [{ t: 7.5, d: 5.3, txt: "Em verdade vos digo que um dentre vós Me trairá.", x: 0.45, y: 0.228, lado: "d" }] },

  // VJ 77.3–77.4 (Mt 26:22)
  { q: ["c12-q19"], seg: [13.1], mus: 0.3, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 6.4, txt: "Cada um começou a examinar a si mesmo. Um após o outro perguntava:" }],
    bal: [{ t: 7.2, d: 3.3, txt: "Porventura, sou eu, Senhor?", x: 0.48, y: 0.276, lado: "d" }] },

  // VJ 77.5 (Mt 26:25)
  { q: ["c12-q20"], seg: [15.7], mus: 0.3, fusao: 1.2, cam: [0.5, 0.45, 1.0, 0.5, 0.4, 1.05],
    leg: [{ t: 0.4, d: 5.7, txt: "Só Judas permanecia calado. Percebendo que estava sendo observado, também perguntou:" }],
    bal: [{ t: 6.5, d: 3.3, txt: "Acaso, sou eu, Mestre?", x: 0.34, y: 0.3, lado: "d", cel: {"x": 0.3, "y": 0.3, "lado": "d", "cima": false} },
          { t: 10.2, d: 2.9, txt: "Tu o disseste.", x: 0.62, y: 0.192, lado: "e" }] },

  // VJ 77.6–77.7
  { q: ["c12-q21"], seg: [11.8], mus: 0.3, fusao: 1.2, cam: [0.5, 0.5, 1.0, 0.5, 0.45, 1.06],
    leg: [{ t: 0.4, d: 8.7, txt: "Agora Judas sabia que Jesus não seria rei. Levantou-se zangado e deixou rapidamente a sala para realizar seu plano perverso." }] },

  // VJ 77.7–77.9
  { q: ["c12-q22"], seg: [25.3], mus: 0.6, fusao: 1.4, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.07],
    leg: [{ t: 0.4, d: 6.1, txt: "O rosto de Jesus iluminou-se e a nuvem de tristeza se dissipou." },
          { t: 6.9, d: 8.7, txt: "Disse que ia para a casa de Seu Pai, que prepararia um lugar para eles e retornaria para levá-los consigo." },
          { t: 16.0, d: 6.4, txt: "Prometeu enviar o Espírito Santo para que fosse o Mestre e Consolador deles." }] },

  // VJ 77.10–77.12 (Jo 17:20, 21)
  { q: ["c12-q23"], seg: [20.4], mus: 0.7, fusao: 1.6, cam: [0.5, 0.4, 1.0, 0.5, 0.35, 1.08],
    leg: [{ t: 0.4, d: 5.7, txt: "Jesus orou por eles, e orou por nós do mesmo modo:" },
          { t: 6.5, d: 11.0, txt: "“Não rogo somente por estes, mas também por aqueles que vierem a crer em Mim, por intermédio da sua palavra; a fim de que todos sejam um.”" }] },

];
