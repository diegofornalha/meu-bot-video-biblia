# Cenário em 3D, personagem em 2D

O estilo dos vídeos novos da série: **o mundo tem volume, luz e sombra de verdade; as pessoas continuam sendo os cartões
2D de sempre** (`elenco()`, `pessoa()`, traço grosso, mesmas poses e expressões). A história é um `cena.js` (contrato em
`CONTRATO.md`) que usa `lib/mundo3d.js` no lugar de `lib/scenery.js`.

Modelo completo: `historias/182-magos-cenario3d/cena.js` (6 lugares: rua à noite, muralha ao pôr do sol, palácio,
deserto, acampamento, casa por dentro). Copie a estrutura e as peças, nunca a história nem os mesmos lugares.

**O modelo é um piloto, ainda sem revisor.** O brilho e o céu dele já passam no `med.mjs`. Não copie dele: gerais com a pessoa
pequena demais (`alt` abaixo de 0,25), reflexo forte de luz no piso polido, a cena dos presentes (ajoelhados e closes, que a
auditoria ainda aponta) e a falta de `extras`/`teste` próprios. O seu vídeo precisa cumprir tudo isso.

## Como começar
1. Crie `historias/<n>-<slug>/` com o `index.html` de `modelo/` e o `_timestamps.json` da narração. Os links `lib` e
   `vendor` são criados pelas ferramentas (`node tools/audit.mjs <pasta>`).
2. No `cena.js`: `import * as M from './lib/mundo3d.js'`, depois `elenco({...})` e, logo em seguida,
   `M.cartoesNoMundo()` (é o que faz a silhueta do personagem projetar sombra).
3. Um grupo por lugar: `const praca = M.lugar('praca')`; as peças recebem o grupo como primeiro argumento.
4. Em cada plano: `M.mostra('praca'); L = M.clima(TARDE, [x, 0, z]);`, a câmera, as luzes e `pessoa(k, x, z, pose, L)`.
5. Termine com `contrato({ DUR: TL.DUR, render, extras, teste, cita, nuvensDoPlano: () => {} })`.

## O que a biblioteca dá
| Grupo | Nomes |
|---|---|
| Matéria (cor + relevo) | `mat(tipo, cor, extra)`: `estuque`, `blocos`, `lajes`, `areia`, `madeira`, `polido`, `pano`, `tapete`, `liso`; `ouro()` |
| Malha | `poe3(grupo, geo, material, x, y, z, { r, s, sombra })`, `parede(w, h, espessura, vãos)`, `bloco(w, h, d)`, `torno(perfil)`, `terreno(w, d, nx, nz, altura(x, z), material, grupo)` |
| Peças | `casa3`, `palma3`, `oliveira3`, `pedra3`, `colina`, `coluna3`, `cortina`, `toldo`, `tocha`, `braseiro`, `vaso`, `saco`, `caixote`, `camelo` (`.em(x, y, z, giro)`, `.anda(fase)`) |
| Luz | `clima(C, alvo)` (céu, sol com sombra, névoa, exposição), `acende(i, x, y, z, cor, força, raio)` (6 luzes, i de 0 a 5), `holofote(de, para, cor, força, ângulo)`, `treme(t, i)` |
| Efeitos | `chama`, `brilhoFixo`, `facho` (cone de luz suave), `estrela`, `contatoEm(x, y, z)` (sombra de contato) |

`parede`: vão com `y: 0` é porta (abre até o chão); com `y > 0` é janela; `arco: true` arredonda. Falta uma peça (barco,
poço, altar, rede)? Construa na própria `cena.js` com `torno`, `bloco`, `parede` e `mat`, com volume e quinas chanfradas.

Um clima: `{ top, mei, hor, hs, hg, hi, kc, ki, sol: [x, y, z], fog, fn, ff, luz, exp, ext }`. `top`/`mei`/`hor` = céu; `hs`/`hg`/`hi`
= luz do ambiente; `kc`/`ki`/`sol` = o sol ou a lua; `luz` = o tom dos personagens; `ext` = raio da sombra em metros. Parta
dos climas do modelo (noite, pôr do sol, palácio, deserto, casa, amanhecer).

## Regras do estilo (cada uma saiu do piloto)
1. **Sem contorno de tinta no cenário.** O traço fica só nas pessoas e no que elas seguram: é isso que as destaca.
2. **Profundidade em todo plano:** algo perto da câmera, o personagem no meio e o fundo atrás na névoa. Chão liso e
   vazio ou parede chapada = reprovado.
3. **Uma luz principal clara por plano** e sombra visível no chão. Nada de tudo iluminado por igual.
4. **O rosto manda.** O fundo atrás da cabeça é mais calmo ou mais escuro que o personagem; nenhuma chama, janela acesa
   ou coluna encostada na cabeça.
5. **Pés no chão:** passe a altura do terreno em `pessoa` quando o chão não é plano, e use `contatoEm` sob cada um.
6. **O céu pede cores mais claras do que se quer ver** (o tom escurece no render). Nunca cinza (regra 23).
7. **Brilho entre cortes ≤ 30** (regra 15): compare o fim de um plano com o começo do outro e acerte pela luz
   (`hi`, `ki`, `exp`, força do `holofote`), com uma parada clara no meio quando for de noite para dia.
8. **Câmera alta dentro de casa:** ponha a parede da frente e o teto num grupo próprio e esconda no plano. A câmera
   nunca atravessa parede.
9. **Mostrar o mundo não encolhe a ação:** geral só para abrir o lugar; no verbo valem os mesmos `alt` (≥ 0,25; close 0,40).
10. **Movimento de câmera lento** (`camMove`), que revela a profundidade; no máximo uns 2 m por plano.
11. **Deus só como luz**: `facho` ou coluna que vem de fora do quadro; nunca disco, estrela sobre a cabeça ou auréola.
12. **Peso:** até uns 8 lugares por história, `terreno` com no máximo ~50 mil pontos, peças repetidas com o mesmo `mat`. Só 6
    luzes de ponto e 1 holofote por quadro.
13. **O chão vai até atrás da câmera.** Piso que termina antes dela deixa uma faixa lisa da cor do céu na parte de baixo do quadro
    (reprovou o primeiro vídeo da série neste estilo, e a auditoria não vê). Olhe os quatro cantos de cada plano na folha: faixa ou
    canto de cor chapada, sem textura, é buraco no cenário.

## Conferência
O formato antigo (`partes/*.js`, `montar.py`, `testes.sh`, `dips.mjs`, `ceu.mjs`) não se aplica. No lugar:
- `node tools/audit.mjs historias/<pasta>` (o resultado final é com o passo padrão, `TOTAL` zero);
- cada regra própria da história em `extras`, com um caso em `teste` que PRECISA falhar (`--teste <nome>`);
- `node tools/folha.mjs` para a folha de quadros, olhada com os próprios olhos;
- `sh tools/render.sh historias/<pasta> <audio.mp3> <saida.mp4>` e `node tools/med.mjs <saida.mp4>` sem `✗`.
`_foco` e `_alt` do formato antigo são `foco` e `alt` na tabela de planos (ou `S.foco` e `S.alt`); fala de grupo: todos os
que falam entram em `foco`; o CITA é o `cita` do `contrato()`. As regras de conteúdo e o "proibido
afrouxar" continuam iguais.
