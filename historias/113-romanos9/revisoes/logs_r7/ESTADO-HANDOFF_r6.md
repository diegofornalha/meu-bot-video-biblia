# v114 (113-romanos9): estado na passagem de sessão (20/12, 20:10)

## main.js e mp4
- md5 do main.js atual: `ec0464145d1c4d7d0557349dd054ecd1` (20:09:54). Foi montado pelo `partes/montar.py` e a sintaxe confere (`node --check`).
- O mp4 em `video/v114/110_carta-de-sao-paulo-aos-romanos-9-1-5_cartoon.mp4` (19:34:48) **NÃO corresponde** a esse main.js.
  - Ele é da r6, md5 `3b21c3e27b4303300b7e0cb5bf6847e4`, a versão REPROVADA por causa da emenda neutra.
- Nada foi rodado sobre o main.js atual: nem audit, nem testes, nem render.

## Bloqueante da r6: emenda neutra no topo dos feixes (13 e 21)

### Já feito no código (está no main.js atual, ainda sem verificação)
- `partes/p_pos.js`:
  - A luz do alto (`GLORIA_M`, textura `GLO_TX2`) passou a ficar **por baixo** dos feixes (`renderOrder` −1). Assim o feixe passa dourado por cima do azul-gelo, sem se misturar com ele.
  - A luz do alto se **desenrola** de cima para baixo via `GLO_TX2.repeat/offset` (parâmetro `kg`). Antes ela deslizava. O topo fica dourado desde o primeiro quadro e a borda de baixo é sempre cor cheia.
  - A textura dos feixes (`RAIO_TX2`) tem a ponta quase reta (o alfa cai só nos últimos 3%) e as bordas laterais com 5% de largura (eram 14%).
- `partes/p_render.js`:
  - No 13, a luz do alto entra em `ease(36.08, 36.4)` e os feixes em `ease(36.08, 36.62)`, ou seja, na palavra "glória". Antes ela aparecia 0,16 s cedo.
  - No 21, os feixes entram em `ease(51.55, 52.1)` e a luz do alto em `ease(51.55, 51.87)`. Os dois recolhem em 55,0–55,6.

### Falta
1. Conferir em stills (13 em 36,1–37,6; 21 em 51,6–55,6) que nenhuma linha tem pixel de feixe neutro:
   - rodar o `revisoes/rev_r6/neutro.mjs` e o `ponta.mjs` do revisor;
   - conferir que o `audit-faixa` não acusa "topo do quadro cinza" no 21 durante o desenrolar e o recolher.
2. `partes/ceu.mjs`: contar a LINHA CINZA sobre as colunas de céu medidas (cerca de 20% delas, mais um piso de ~5% da largura), e não sobre 50% da largura toda.
3. `testes.sh`:
   - criar o caso sintético "emenda neutra em ~40% da largura ao lado de feixes", que PRECISA falhar (gerar como o `partes/rampa.mjs`, em ffv1);
   - manter `ceuRampa24`/`ceuRampa25` (o limite exato de 24 contra 25) e `ceuCinzaLiso`.
4. Não bloqueante: estender a checagem "GLÓRIA ESTOURADA" (`p_audit.js`, R15, hoje só nas 80 linhas de cima) para uma 2ª região, de 80 linhas até 30% da altura, e criar um caso de teste para ela.
5. Recalibrar `GLO_FRACA` em `p_teste.js` (hoje 0,33) e conferir que `gloriaEstoura` ainda falha. A ordem de desenho mudou, então os dois casos podem ter mudado.
6. Medir de novo os cortes 12→13, 13→14 (estava em 28,5, com pouca margem), 20→21 e 21→22. Ferramenta: `revisoes/logs_r6/cortes.mjs`.
7. Rodar a cadeia inteira sobre o main.js final:
   - montar → audit 1/30 → testes.sh → render (o mp4 tem que ficar posterior ao main.js) → decode → med60 → dips → ceu;
   - mais o `cinza.mjs` e o `neutro.mjs` do revisor;
   - e uma folha de contato.

## Onde estão as coisas (copiadas para cá, porque o scratchpad some no reboot)
- `revisoes/rev_r5/`: a revisão r5 (`cinza.mjs`, `rows.mjs`, `med60.mjs`, as evidências jpg). Removi o `v.mp4` só desta cópia.
- `revisoes/rev_r6/`: a revisão r6 (`neutro.mjs`, `ponta.mjs`, `z13ponta.png`, `cinza.mjs`, `med60.mjs` etc.).
- `revisoes/logs_r6/`: os logs da minha r6 (audit, testes, med, dips, ceu, cortes, decode), mais `lum.mjs`, `cinzaStill.mjs`, `rows2.mjs`, `cortes.mjs` e a folha de contato.
- Os originais ficam no scratchpad, enquanto ele existir: `S/rev114/`, `S/v114/r6/` (com `partes_final/` e `main_final.js` da r6).
- Bloqueantes já resolvidos e aprovados pelo revisor:
  - glória em leque (13);
  - céu do lugar no 21, com a R21 cobrindo o 21;
  - a pena tocando a folha, com a R23 e o `penaLonge`;
  - contraluz no 07;
  - casos de céu no limite exato;
  - céu cinza largo (r5).
