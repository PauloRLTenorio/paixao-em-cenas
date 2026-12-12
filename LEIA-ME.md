# A Paixão em Cenas

Os capítulos 12 a 17 de *Vida de Jesus* (Ellen G. White, ID 1727), a Seção 3 "A paixão de Cristo", contados como um **filme que toca sozinho**: pinturas antigas em movimento lento de câmera, luz, sombra, tremor e som, com o mínimo de texto.
Pedido do Paulo em 11/12/2026 ("o máximo possível visual; o mínimo de texto; mais imagem e encenação do que interação").

**Estado:** rascunho com `noindex` até o Paulo dizer "coloca em produção". Site: https://paulorltenorio.github.io/paixao-em-cenas/ · repo `PauloRLTenorio/paixao-em-cenas` (`main`, Pages).

## Como abrir no computador
`ABRIR-OFFLINE.command` da pasta `../` e `http://localhost:8788/paixao-em-cenas/` (ou o cartão no `offline.html`). Abrir o `index.html` direto não funciona (módulos JS precisam de servidor).
Para conferir: `#N` no fim do endereço abre direto a cena N (sem tela inicial). No console: `PX.ir(n)`, `PX.congelar(0.5)` (para a cena na metade; `PX.congelar()` solta), `PX.info()`, `PX.seq` (lista).

## Como funciona (sem build, sem bibliotecas)
- `js/roteiro.js`: **tudo o que aparece**. 6 capítulos (`ATOS`) e 54 cenas (`CENAS`): pintura (`img`), câmera (`cam`: ponto de partida e de chegada + zoom), falas curtas (`l`), efeitos (`fx`), ambiente sonoro (`amb`), sons pontuais (`sons`), trecho do livro (`ref`) e duração. Para mudar uma cena, mexa só aqui.
- `js/filme.js`: o "projetor" (fusão de 1,2 s entre cenas, câmera, barras de capítulo como nos stories, toques, teclado, tela cheia, tela acesa durante o filme).
- `js/fx.js`: luz e sombra em 3 camadas `canvas` (multiplicar = noite/trevas; tela = lamparina, tochas, luz divina, relâmpago; normal = poeira, moedas, estrelas) + tremor de câmera.
- `js/svg.js`: as 4 cenas desenhadas (Egito com a sombra que passa, harpa que se cala, madeiro, madrugada) e os ícones das aberturas.
- `js/som.js`: trilha sintetizada (Web Audio): acordes, grilos, vento, multidão, gritos ritmados, trovão, terremoto, moedas, água, batidas, sino; silêncio total quando "no Céu se faz silêncio".
- `js/refs.js`: gerado do `site_storys/VJ/js/data/egw.js` (link exato de cada trecho no site do EGW).
- `img/`: pinturas recortadas e em WebP (lado maior 1600 px). `_trabalho/` (fora do git): originais e `ferramentas/recortar.py`.

## Decisões (tomadas sozinho)
- **Assistir, não clicar:** toca sozinho (~10 min). Toque à esquerda volta, à direita avança, no meio pausa, segurar para (como nos stories). Também dá para começar por um capítulo (ele lê um por dia).
- **Pinturas de domínio público** em vez de desenhos: a série de James Tissot (1886–1894) cobre cada momento da Paixão num só estilo; resolução 1536 px direto do Brooklyn Museum (o Commons só tem 768 px). Carl Bloch em dois pontos altos (o anjo no Getsêmani, exatamente como o §83.3; a ressurreição).
- **Respeito:** nada de açoite nem pregos à mostra. A crucifixão aparece pela luz, pelo som (três batidas surdas num madeiro), pelo que Jesus via da cruz (a pintura do ponto de vista Dele) e pelas reações.
- **Texto mínimo:** uma frase por vez, em palavras minhas, ou citação curta (com link do trecho em todas as cenas: botão 📖).
- **Som** só com o toque inicial ("Assistir com som"); "Menos movimento" tira tremor e clarões (liga sozinho se o aparelho pede).

## Imagens geradas (Gemini, 12/12/2026)
Piloto no Getsêmani: `getsemani-01` a `06` foram feitas no Gemini (Nano Banana) a partir de **uma** imagem editada passo a passo ("mesma cena, mude só…"), para os quadros casarem. O motor troca os quadros por fusão lenta dentro da cena (`quadros: [[u, 'nome'], …]` no `roteiro.js`). Originais em `_trabalho/gemini/`; `_trabalho/ferramentas/alinhar.py` alinha quadros se a câmera do Gemini mudar.

## Créditos das pinturas (todas em domínio público)
| Arquivo | Obra | Fonte |
|---|---|---|
| `cantaro` | James Tissot, *The Man Bearing a Pitcher* | Brooklyn Museum 00.159.219 |
| `pascoa` | James Tissot, *The Last Supper* | Brooklyn Museum 00.159.220 |
| `lavapes` | James Tissot, *The Washing of the Feet* | Brooklyn Museum 00.159.222 |
| `pao` | James Tissot, *The Communion of the Apostles* | Brooklyn Museum 00.159.223 |
| `traira` | James Tissot, *The Last Supper Judas Dipping his Hand in the Dish* | Brooklyn Museum 00.159.221 |
| `judas-sai` | James Tissot, *Judas Leaves the Cenacle* | Brooklyn Museum 00.159.224 |
| `triste` | James Tissot, *My Soul is Sorrowful unto Death* | Brooklyn Museum 00.159.230 |
| `gruta` | James Tissot, *The Grotto of the Agony* | Brooklyn Museum 00.159.231 |
| `dormem` | James Tissot, *You Could Not Watch One Hour With Me* | Brooklyn Museum 00.159.232 |
| `anjo` | Carl Bloch, *Cristo no Getsêmani* (1880) | Wikimedia Commons |
| `tochas` | James Tissot, *The Procession of Judas* | Brooklyn Museum 00.159.233 |
| `sou-eu` | James Tissot, *The Guards Falling Backwards* | Brooklyn Museum 00.159.236 |
| `beijo` | James Tissot, *The Kiss of Judas* | Brooklyn Museum 00.159.234 |
| `malco` | James Tissot, *The Healing of Malchus* | Brooklyn Museum 00.159.239 |
| `fuga` | James Tissot, *The Flight of the Apostles* | Brooklyn Museum 00.159.241 |
| `sacerdotes` | James Tissot, *Annas and Caiaphas* | Brooklyn Museum 00.159.247 |
| `moedas` | James Tissot, *Judas Returns the Money* | Brooklyn Museum 00.159.255 |
| `amanhece` | James Tissot, *Good Friday Morning Jesus in Prison* | Brooklyn Museum 00.159.253 |
| `a-pilatos` | James Tissot, *Jesus Led from Caiaphas to Pilate* | Brooklyn Museum 00.159.258 |
| `pilatos` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.259 |
| `herodes` | James Tissot, *Jesus Before Herod* | Brooklyn Museum 00.159.261 |
| `carta` | James Tissot, *The Message of Pilate's Wife. Pilate* | Brooklyn Museum 00.159.260a |
| `barrabas` | James Tissot, *Barabbas* | Brooklyn Museum 00.159.269 |
| `crucifica` | James Tissot, *Let Him Be Crucified* | Brooklyn Museum 00.159.270 |
| `eis-o-homem` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.273 |
| `maos-lavadas` | James Tissot, *Pilate Washes His Hands* | Brooklyn Museum 00.159.271 |
| `sai-com-a-cruz` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.277 |
| `cai` | James Tissot, *Jesus Falls Beneath the Cross* | Brooklyn Museum 00.159.279 |
| `simao` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.281 |
| `colina` | James Tissot, *The Procession Nearing Calvary* | Brooklyn Museum 00.159.286 |
| `o-que-ele-viu` | James Tissot, *What Our Lord Saw from the Cross* | Brooklyn Museum 00.159.299 |
| `titulo` | James Tissot, *The Title on the Cross* | Brooklyn Museum 00.159.276 |
| `sortes` | James Tissot, *The Garments Divided by Cast Lots* | Brooklyn Museum 00.159.297 |
| `sozinho` | James Tissot, *Jesus Alone on the Cross* | Brooklyn Museum 00.159.317 |
| `consumado` | James Tissot, *It Is Finished* | Brooklyn Museum 00.159.304 |
| `terremoto` | James Tissot, *The Earthquake* | Brooklyn Museum 00.159.307 |
| `pe-da-cruz` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.300 |
| `descida` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.320 |
| `levado` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.324 |
| `guarda` | James Tissot, *The Watch Over the Tomb* | Brooklyn Museum 00.159.327 |
| `ressurreicao` | James Tissot, *The Resurrection* | Brooklyn Museum 00.159.328 |
| `aurora` | James Tissot, (título no acervo do museu) | Brooklyn Museum 00.159.326 |
| `ressuscitou` | Carl Bloch, *A Ressurreição* (1881) | Wikimedia Commons |
| `porta` | James Tissot, *The Signs on the Door* | Jewish Museum (NY), via Wikimedia Commons |

## v2 — filme (12/12/2026)
`v2/` é o formato novo, pedido pelo Paulo: filme 16:9 que toca sozinho, com vídeos e sequências de quadros do Gemini, balões de fala de gibi, legendas curtas e trilha do Gemini (sem som sintetizado). Por enquanto só o cap. 13.
- `v2/js/roteiro.js`: as tomadas (vídeo `v` ou quadros `q` + `seg`, balões `bal` com x/y na boca de quem fala, legendas `leg`, volume da música `mus`).
- `v2/js/filme.js`: o player. `PX.ver(i, seg)` no console mostra uma tomada parada, para conferir.
- Originais em `_trabalho/v2/` (fora do git); `_trabalho/ferramentas/midia-v2.sh` converte para `v2/media/`.
- Ao mudar o roteiro, subir o `?v=` em `index.html` e no import do `filme.js` (cache do navegador).
