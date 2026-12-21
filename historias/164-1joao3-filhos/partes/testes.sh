# sh historias/164-1joao3-filhos/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/164-1joao3-filhos
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 13.4 13.8 joao cortado
citado 0.1 0.5 citado
antebracoX 13.4 13.8 EM X
quadril 21.6 22.0 QUADRIL
cotoveloVira 13.5 13.9 COTOVELO
piscaChave 13.2 13.4 PISCA
fala 13.4 13.8 FALA com olhos
brilho 46.9 47.6 brilho
brilhoCorte 4.3 4.9 BRILHO salta
cabecaFora 5.6 6.0 cabeça fora
palmaVertical 13.4 13.8 PALMA VERTICAL
fatia 5.6 6.0 FATIA
maosDadas 5.6 6.0 MÃOS de
maoCabeca 5.6 6.0 na cabeça de a3
bracoT 21.6 22.0 BRAÇO EM T
grupoPouco 5.6 6.0 GRUPO
ceuFaixa 5.6 6.0 céu cinza
palmaBarba 13.4 13.8 PALMA de
altZero 13.4 13.8 _alt = 0
figRosto 5.6 6.0 FIGURANTE a3 com o rosto coberto
jumpCut 36.25 36.6 JUMP CUT
maoCai 36.2 36.6 ERGUIDA cai
poseSalta 36.25 36.6 POSE salta
surge 5.0 5.6 SURGE
citadoEscondido 0.1 0.5 CITADO joao com o rosto escondido
rostoFig 5.6 6.0 ROSTO de a3
translucido 5.6 6.0 TRANSLÚCIDO
tinge 46.9 47.8 COR DO ROSTO de joao
tingeCorte 36.25 36.6 COR DO ROSTO de cana
maoBarba 13.4 13.8 MÃO direita de joao
cabeca12 5.6 6.0 CABEÇAS DESENHADAS
rostoTodos 5.6 6.0 todos os cartões
olhar 5.7 6.1 OLHAR: homem
sentado 5.6 6.0 SENTADO
figuraLuz 13.4 13.8 FIGURA DE LUZ
letra 13.4 13.8 TRAÇOS
maoMeio 21.4 22.0 regra 197
luzAntes 0.5 0.9 LUZ DIVINA fora
peitoBaixo 21.4 21.8 MÃO NO PEITO de jesus baixa
gola 21.4 21.8 GOLA
barbaPerto 13.4 13.8 MÃO esquerda de joao
cabeloMao 26.0 26.4 regra 199
maoEncosta 5.6 6.0 encostando
bordaV10 5.6 6.0 (< 5%: nomeado
sentadoFrente 47.0 47.4 SENTADO
jesusBravo 21.4 21.8 JESUS com cara
arcoCabeca 5.6 6.0 ARCO escuro
estrelaCabeca 29.0 29.4 ESTRELA encostada
keysBuraco 11.3 11.7 KEYS_I
arcoForaPlano 29.0 29.4 ARCO-ÍRIS fora
penaAr 1.0 1.4 PENA fora da mão
penaSolta 13.4 13.8 PENA solta no ar
luzFora 20.0 20.4 LUZ DIVINA fora
estrelaGrande 29.0 29.3 ESTRELA grande
ceuClaroEstrelas 29.0 29.3 céu CLARO
faixaMuro 5.6 6.0 FAIXA vertical
ameiaCabeca 26.0 26.4 AMEIAS da muralha
bracoSome 13.4 13.7 SOME/APARECE
maoMesa 13.4 13.7 DENTRO da escrivaninha
maoSalta 13.4 13.6 SALTA
pupilaAlta 29.0 29.3 PUPILAS NO ALTO
penaSoltaY 13.4 13.8 PENA solta
penaSome 13.2 13.5 PENA SOME
tinteiroOculto 13.6 13.9 TINTEIRO escondido
antebracoCoberto 13.6 13.9 ANTEBRAÇO direito de joao COBERTO
luzVazia 9.7 10.0 LUZ SEM NINGUÉM
penaLonge 0.5 0.8 ESCREVER: a ponta
peleEscura 16.0 16.4 PELE:
foraBravo 16.0 16.4 DE FORA BRAVO
aguaPia 44.0 44.4 PURIFICA: na palavra
agua26 44.0 44.4 PURIFICA: o fio termina
lampa99 42.4 42.8 LAMPARINA pequena
lampaMao26 42.4 42.8 LAMPARINA: a mão esquerda
olhaBaixo 37.2 37.6 OLHA A LUZ: o rosto
olhaSemLuz 11.6 12.0 SEM luz
olhaR1 37.2 37.6 OLHA A LUZ: o rosto
gloriaVolta 9.8 10.1 GLÓRIA de feixes
palmaMeio 21.4 21.8 chega em a2
palma51 16.0 16.4 PALMA de a1 a
luzLonge 9.9 10.2 LUZ NÃO ENCOSTA
luzFraca 9.9 10.3 LUZ NÃO ENCOSTA
viraSeca 15.7 16.6 VIRA DE PERFIL SECO
vira79 15.7 16.6 VIRA DE PERFIL SECO
vira8q 15.7 16.6 VIRA DE PERFIL CURTA
L
# o LIMITE EXATO de cada regra: o caso logo abaixo do limite NÃO pode acusar (o logo acima está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao peleIgual 16.0 16.4 'PELE:' 'pele do de fora IGUAL à mais escura da comunidade'
nao agua24 44.0 44.4 'PURIFICA' 'fio a 2,4% da mão < 2,5%'
nao lampa101 42.4 42.8 'LAMPARINA pequena' '10,1% da altura ≥ 10%'
nao lampaMao24 42.4 42.8 'LAMPARINA: a mão' 'mão a 2,4% < 2,5%'
nao olhaLimite 37.2 37.6 'OLHA A LUZ' 'o rosto sobe 15,0% da cabeça = mínimo'
nao palma49 16.0 16.4 'PALMA de a1' 'concha a 4,9% do corpo do rapaz < 5%'
nao vira80 15.7 16.6 'VIRA DE PERFIL' 'cabeça estreita 0,80 nos quadros da troca = mínimo'
nao vira9q 15.7 16.6 'VIRA DE PERFIL' 'virada de 9 quadros (0,3 s) = mínimo'
nao luzFracaOk 9.9 10.3 'LUZ NÃO ENCOSTA' 'luz × 0,74: o lado mais fraco clareia ≥ 40'
# a partida (regra 38) e o jump cut com o ângulo (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(node ferramentas/audit-teste.mjs $H abracoCabecas 3.0 3.4 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de' | cut -c1-150); echo "abracoCabecas => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78 TA=34.52 TB=38.70 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
# (partidaCurta da 113 sai: nesta história ninguém parte; a regra 38 continua no audit.mjs)
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v165/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# [v114 revisão 5] ceu.mjs mede também o céu NEUTRO: a rampa DIRETA dourado → azul com a linha mais neutra em max−min 24 (limite 25) PRECISA acusar; a de 25 não pode acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v165/ceuXXXX); node $H/partes/rampa.mjs $S/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $S/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $S/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $S/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $S
# [v114 revisão 5] e um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar faixa e linha cinza (a faixa agora é medida por tipo de céu)
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v165/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
