# v184 — Mc 1,1-8 / Lc 3,1-6 / Is 40,3 (João Batista prepara o caminho), áudio 180 — construtor r2 ENTREGUE (sem commit)

## Identidade (r2, correção da franja neutra)
- main.js md5 **57578a63ed2b8a72bc3e386facbbd669** (igual antes e depois da cadeia: logs_v184/md5_main.txt e md5_depois.txt). Build r1 era 6d195992…
- Vídeo: /Users/meu-box/Desktop/vídeos/video/v184/180_joao-batista-prepara-o-caminho_cartoon.mp4 (renderizado DESSE main.js; 1080x1920 30 fps, vídeo 61,067 s, áudio 61,040 s).
- Logs: logs_v184/ (audit_i30, render, decode, testes, med, dips, ceu, folha_contato.jpg da r1). Cadeia: ~/.cache/videos-biblia-chat/v184/cadeia.sh.

## O que mudou na r2 (bloqueante 1 do revisor: franja neutra)
- Horizonte (planos 01–05, 0–3,6 e 6,9–8,6 s): céu 'seco' -> 'campo' (horizonte azul-claro) e a névoa do deserto na cor creme-dourada #f2d9a8 (max−min 72), nunca cinza; a mistura areia→azul não passa mais por b2bdb9.
- Coluna do Espírito (24): material dourado saturado COR24 = #ffc830 / #fff0b8 e força LUZ24_O 5,4 (o creme dava verde-acinzentado sobre o azul). LZ continua ≥ +40 (limite não mexido; luzLimite acusa em +39,7).
- Planos 13 e 22 (rio visto de través; achado depois na medição do ceu): sem névoa (rio(true)), porque a névoa azul-clara no fim do chão fazia uma emenda cinza 186,184,165 entre a duna e o céu (30,3–31,3 s e 47,0–48,0 s).
- ceu.mjs, o limite de 1500 px, os limites de luminância e os casos de teste NÃO foram mexidos.

## Números crus r2
| Etapa | Resultado |
|---|---|
| audit_i30 passo 1/30 | **0** ✗, "OK: nenhum nomeado cortado ou bloqueado" |
| render.sh | exit 0 |
| decode | exit 0, 0 bytes |
| testes.sh | 90 casos, **0 "NÃO FALHOU"**, naoCinto6 = 0 |
| med181 | brilho máx 176,5 em 26,80 s; maior variação em 0,5 s 22,5 em 39,10–39,40 s |
| dips | `v184 1832 []` |
| ceu | céu 1832/1832; faixas cinza 0; branco estourado 0 (maior 22 px); azul menor max−min 62,0; **FRANJA NEUTRA 0 de 1832 quadros** (maior 1416 px em 20,83 s, < 1500) |

## Planos (CORTES = 0, 2.20, 3.62, 6.88, 8.62, 10.55, 14.05, 16.30, 19.70, 21.72, 24.70, 27.55, 28.82, 31.30, 33.60, 36.38, 37.80, 39.55, 40.50, 43.50, 45.40, 47.00, 49.15, 51.05, 53.85, 58.00)
| # | tempo | gatilho | _foco / _alt | o que se vê |
|---|---|---|---|---|
| 01 | 0–2,2 | "joão batista tá lá no deserto" | joao .40 | João (túnica de pelo, cinto de couro) de pé no deserto, câmera chega |
| 02 | 2,2–3,62 | "vida simples" | joao .28 | João anda pela areia (câmera fixa, ≥1/3 da largura) |
| 03 | 3,62–6,88 | "voz mais comentada" | joao, povo2, fiel .25 | João clama de braço estendido ao fundo; dois do povo comentam |
| 04 | 6,88–8,62 | "preparar o caminho" | joao .25 | caminho torto com pedras se ENDIREITA e as pedras rolam para fora |
| 05 | 8,62–10,55 | "chegada de jesus" | jesus .25 | Jesus chega andando pela estrada reta |
| 06 | 10,55–14,05 | "profecia antiga… mensageiro" | sabio .40 | profeta ancião na moldura dourada, palma para cima (sem letra) |
| 07 | 14,05–16,3 | "mensageiro na frente" | joao .28 | de lado: João na frente, Jesus atrás pela mesma estrada |
| 08 | 16,3–19,7 | "joão aparece" | joao .25 | Jordão no deserto; João chega à beira, dois viram o rosto |
| 09 | 19,7–21,72 | "batizar" | joao, fiel .25 | os dois na água; mão de João nas costas, homem mergulha (olhos acima da água) |
| 10 | 21,72–24,7 | "pregar arrependimento" | joao, homem, vizinha .25 | João prega; vizinha baixa o rosto |
| 11 | 24,7–27,55 | "povo da judeia e jerusalém vai em peso" | povo1, povo2 .25 | povo em fila pela estrada (câmera alta, 3 pessoas) |
| 12 | 27,55–28,82 | "até ele no jordão" | joao, povo1, povo2 .25 | os primeiros chegam diante de João |
| 13 | 28,82–31,3 | "confessando… entrando na água" | joao, homem .25 | homem fala de rosto baixo e ENTRA na água até acima do joelho |
| 14 | 31,3–33,6 | "figura marcante" | joao .45 | close de João |
| 15 | 33,6–36,38 | "pelos de camelo, cinto de couro" | joao .30 | João e o camelo de perfil inteiro |
| 16 | 36,38–37,8 | "gafanhotos" | joao .25 | 3 gafanhotos pulam numa pedra |
| 17 | 37,8–39,55 | "mel do campo" | joao .45 | mão pega o favo (alvéolos, gota, abelhas), ergue e devolve à pedra |
| 18 | 39,55–40,5 | "manda direto" | joao, homem, vizinha .25 | João fala aos dois que ouvem |
| 19 | 40,5–43,5 | "depois de mim vem alguém mais forte" | joao, jesus .25 | de lado, João aponta para trás; Jesus vem ao longe |
| 20 | 43,5–45,4 | "nem sou digno de abaixar" | joao .45 | João se curva (queixo e cabeça) |
| 21 | 45,4–47,0 | "mexer na sandália dele" | joao .25 | sandálias com correias sobre a pedra; João curvado atrás |
| 22 | 47,0–49,15 | "e completa, sem enfeite" | joao .40 | João ergue a cabeça e fala |
| 23 | 49,15–51,05 | "eu batizo vocês com água" | joao, povo2, fiel .25 | João na água, mão em concha, a água cai |
| 24 | 51,05–53,85 | "batizará com o espírito santo" | jesus, povo1 .25 | Jesus estende a palma; coluna de LUZ atrás do homem até a poça (sem disco/pomba) |
| 25 | 53,85–58 | "algo grande prestes a começar" | joao, povo1, povo2, homem .25 | todos olham para longe, quietos |
| 26 | 58–61,04 | "só tá abrindo a estrada" | joao .25 | estrada reta até o horizonte, João abre o braço, câmera sobe e recua |

## Regras próprias (p_audit181 + testes.sh, cada uma com caso grosseiro e caso no LIMITE EXATO)
AG olhos acima da água (aguaOlhos −5 cm / aguaOlhosLimite −0,01 cm); MN mão de João nas costas de quem mergulha ≤3% (maoSolta / maoSoltaLimite 3,01%); EN entrar na água acima do joelho (entraRaso / entraLimite y −0,3999); LZ coluna do Espírito ≥ +40 de luminância no eixo (luzFraca / luzLimite +39,7); CM caminho anda ≥15% na tela e nenhuma pedra na estrada reta (caminhoParado / caminhoLimite 14,99%; pedraMeio / pedraLimite −0,01 cm); IN camelo/gafanhotos/favo/sandálias inteiros na palavra (cameloFora / cameloLimite x 1,0001) e favo na mão ≤2,5% (favoSolto / favoLimite 2,51%). Herdadas e remapeadas: ver cabeçalho do testes.sh.

## O que um revisor pode questionar (honesto)
1. Recursos NOVOS de desenho (regra 191): camelo, gafanhotos, favo/abelhas, sandálias e o caminho que se endireita foram desenhados aqui; conferi só por medidas e por mapas de cor (não vi imagem real). Podem ler mal (camelo com pescoço em S, gafanhoto pequeno, favo como queijo/moeda, sandália como cobra).
2. A coluna do Espírito (24) vem de colunaAtras181 (eixo 1,0 m atrás) com força LUZ24_O=3,9 para passar LZ≥40 contra a mata verde; foi preciso subir a câmera/força, não baixei o limite 40. A coluna é mais forte que nos vídeos anteriores.
3. FRANJA NEUTRA do ceu.mjs: 312 quadros ≥1500 px (maior 13450 px, ~0,6% do quadro, em 52,8 s e 12228 px em 3,0 s); aviso, não erro (152 aprovou com 154 quadros/3352 px). Já troquei o céu 'seco' por 'campo' e a espuma branca por #d8eaf2 (branco estourado foi de 90 para 0 quadros e a franja de 368/40532 px para 312/13450 px); não zerei.
4. med: variação 22,5 e brilho 176,5 passam; a lista "faixa cinza" do med.mjs tem candidatas brutas (areia/chão), o céu é medido pelo ceu.mjs (0).
5. Planos 12 e 14 (e 8): jump cuts por tamanho/posição passaram na auditoria; câmera do 08→09 e 11 foram reposicionadas para separar cabeças (vão ≥1%). No 11 só 3 pessoas (povo1, povo2 e fiel mais ao fundo), não "multidão" densa; o 12 tem 2.
6. CITA: "jesus cristo" (9,36–10,48) e "alguém mais forte" (41,68–42,84) mostram Jesus; "(sandália) dele" no 21 mostra só as sandálias (Jesus fora do quadro, explicado no montar.py).
7. 06: a profecia é o profeta (sabio) na moldura, sem rolo/letra; 07 mostra João como "mensageiro".
8. A pedra do favo no 17 é nova e fica só no plano; PEDRA_G é reutilizada nos 16/17/21 com escalas diferentes.
9. 13: cabeça/sobrancelha do "confessando" é só rosto baixo + fala (sem mão no peito, que reprovava D2/197); 20/21 humildade só por cabeça curvada, braços caídos.
10. Nada afrouxado: _alt ≥0,25 em todos; sem _naoOk/_foco=[]; limites das regras novas por bissecção na própria medida; só removi casos de 152 sem cena (cego, peixe, anjo, jarro, fel, cachorro, casal, luz de Rafael).
