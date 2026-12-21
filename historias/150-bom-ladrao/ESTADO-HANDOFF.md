# v151 — bom ladrão: estado (20/12, ~21h40) — CORREÇÃO DA REV 1 FEITA, aguardando a rodada 2 do revisor

- **main.js:** md5 `9c6cbb9f19836cedf3ee043b40188ea0`. O mp4 `video/v151/147_bom-ladrao-na-cruz_cartoon.mp4` (20/12 21:38) foi renderizado dele.
- Versão anterior (reprovada na rev 1): md5 `31859d1d3158248f9d16fef00b6390d9` (cópias das partes em scratchpad/v151/bak_r1/).
- Logs desta rodada: `revisoes/construtor_r2/` (audit, testes, render, decode, dips, med, ceu, folha).

## Bloqueante 1 da rev 1 (a zombaria não se lia): corrigido
- Planos 04, 05 e 16: quem zomba fala com o rosto do SORRISO TORTO o tempo todo: `fala(…, 'falaFalso', 'sorrisoFalso')`.
  - `falaFalso` (toon2.js, linha 98): os olhos e as sobrancelhas do `sorrisoFalso` FIXOS (regra 11) + a boca "D" do falaAlegre (riso de quem caçoa). É uma combinação de peças aprovadas (o mesmo mecanismo do FALA), não um desenho novo.
  - Entra na família 'trama' (FAMILIA), no OLHO_REDIR, no CARINHO_PROIBIDO e no E_PROIBE139 (montar.py).
- Cabeça para TRÁS (cabeca +6, para longe de Jesus) e queixo erguido (ergue 0,3), animados em 04 (8,4–8,8 s) e em 16 (38,35–38,6 s).
- O gesto: o DEDO à altura do peito (ZOMBA_E de 127, `dedoE`), não mais a palma para cima.
- AUDIT nova, ZB (p_audit150): com `_zomba150`, por quadro:
  - o rosto fora da família 'trama' = ERRO;
  - palma em concha ou aberta = ERRO;
  - depois do gesto armado: cabeça não inclinada para longe (≤0), queixo não erguido (≤0), sem dedo, punho a menos de 30 além do ombro, ou lado oposto = ERRO.
- 14 casos novos no testeQuebra (`zomba*`), com limites exatos, e "zombaRostoLimite1 (precisa 1)", que exige exatamente 1 quadro acusado.
- Os casos TU (a palma do "você") passaram do 05 para o 13 (Jesus → bom), porque no 05 não há mais palma.

## Não bloqueante: contraluz do bom (17/18/20)
- Agora fica entre v 760 (abaixo do cinto) e o TOPO da cabeça (v 135): `glowSemTopo150`, nada sobre a cabeça. A força passou para ×1,4 (CL_F).
- A linha das orelhas (v 300), pedida na rev 1, foi tentada e medida:
  - a luz ao lado do rosto caiu para +0,0 (regra 42 pede ≥40);
  - com o corte no topo da cabeça e a base no chão, a luz ficou em +22–25, e com mais força o miolo bateu na crista (BORDA DURA de 55).
- Medida final do halo: +46–51.

## Números (sobre o md5 9c6cbb9f…)
- audit 1/30: 0 erros.
- testes.sh: 134 casos, 0 "NÃO FALHOU"; naoCinto6 = 0; zombaRostoLimite1 = 1.
- render: FIM 0, 1476 quadros, vídeo 49,233 s e áudio 49,206 s.
- decode: 0 bytes de erro.
- dips: [].
- med (cópia ajustada): máximo 129,0; maior variação em 0,5 s = 29,4 (às 35,53 s, corte 14→15, que não mudou). As faixas "cinza" do med são linhas com personagens (regra 172).
- ceu: 0 faixas cinza, 0 branco estourado; menor max−min do azul 94,6.

## Ainda aberto (não bloqueante, da rev 1)
- Corte 14→15: 29,4, sem folga.
- "Indignado" no 06: a expressão está fraca.
- Coluna do paraíso: está fraca sobre o céu.
