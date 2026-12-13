# Vida de Jesus em Cenas (repo `paixao-em-cenas`)

O livro *Vida de Jesus* (Ellen G. White, ID 1727) em **pequenos filmes**, capítulo por capítulo: imagens do Gemini, balões de fala, legendas curtas e trilha. Começou pela Parte 3 ("A Paixão de Cristo em Cenas"); o Paulo quer fazer o livro todo (13/12/2026). O cap. 12 fica para o fim da Parte 3.

**Estado:** rascunho com `noindex` até o Paulo dizer "coloca em produção". Site: https://paulorltenorio.github.io/paixao-em-cenas/ · repo `PauloRLTenorio/paixao-em-cenas` (`main`, Pages).

## Estrutura
- `index.html` (raiz): página "Vida de Jesus em Cenas" com as **4 partes do livro**: 1 Cristo vem ao mundo, caps. 1–4; 2 Jesus ao lado das pessoas, 5–11; 3 A paixão de Cristo, 12–17; 4 Jesus traz esperança, 18–23 (a 4ª segundo o Paulo, 13/12/2026; o índice do site do EGW só marca 3). Lista `SECOES` no próprio HTML: capítulo pronto = tem `url` e `img`.
- `img/capNN.webp`: miniatura 720x405 de cada capítulo pronto. `capa.jpg`: imagem para compartilhar.
- `v2/`: o player (`v2/?cap=NN`), um `v2/js/capNN.js` por capítulo; ao publicar um capítulo novo, acrescentar o número em `CAPS` de `v2/js/filme.js` e a `url` em `SECOES`.
- A v1 (pinturas de Tissot/Bloch, som sintetizado) saiu do ar em 13/12/2026 a pedido do Paulo; está no histórico do git (commit 7834c04 e anteriores).

## Regras de cada capítulo
Ver a memória `feedback-filmes-em-cenas`: livro ao pé da letra, revisão UX com prints (computador e celular em pé) depois de cada imagem/vídeo, balões em `#baloes` com `cel:` para o celular em pé, tempo de leitura conferido com `_trabalho/ferramentas/checa-tempos.mjs`. Para testar vídeos com salto de tempo, usar o servidor com Range (`_trabalho/ferramentas/servidor-range.py`, config "paixao-range", porta 8793).

## v2 — filme (12/12/2026)
`v2/` é o formato novo, pedido pelo Paulo: filme 16:9 que toca sozinho, com vídeos e sequências de quadros do Gemini, balões de fala de gibi, legendas curtas e trilha do Gemini (sem som sintetizado). Prontos: caps. 13 a 16 (15 e 16 em 13/12/2026; 16 ainda sem a trilha própria, que ficou pronta no Gemini mas o Chrome bloqueou o download).
- `v2/js/roteiro.js`: as tomadas (vídeo `v` ou quadros `q` + `seg`, balões `bal` com x/y na boca de quem fala, legendas `leg`, volume da música `mus`).
- `v2/js/filme.js`: o player. `PX.ver(i, seg)` no console mostra uma tomada parada, para conferir.
- Originais em `_trabalho/v2/` (fora do git); `_trabalho/ferramentas/midia-v2.sh` converte para `v2/media/`.
- **Balões (13/12/2026):** a posição sai de `_trabalho/ferramentas/baloes.py` (acha as cabeças com o Vision do macOS via `cabecas.sh`, mede os balões no navegador e escolhe o lugar sem cobrir rosto, com a ponta em quem fala, para computador e celular em pé). Conferir todos com prints depois.
- Cap. 15 em diante: o `capNN.js` é gerado por `_trabalho/geraNN.py` (texto, quadros e posição dos balões; os tempos saem da regra 1,5 s + 0,33 s/palavra). Editar o .py e rodar de novo.
- Gemini: quando o botão Baixar falhar (limite de ~3 por aba) ou aparecer "tráfego incomum", dá para salvar a imagem pela própria aba (sobrepor a imagem em tela cheia e capturar: sai em 1456x818). Depois do 1º download o Chrome passa a bloquear os seguintes do Gemini até o Paulo permitir "vários downloads" no ícone da barra de endereço; a captura funciona sem isso.
- Ao mudar o roteiro, subir o `?v=` em `index.html` e no import do `filme.js` (cache do navegador).
