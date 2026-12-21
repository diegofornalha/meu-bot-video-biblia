# sh historias/167-1tessalonicenses4/partes/testes.sh [167: casos remapeados para os planos desta história; os de K1/K3/K6/K8 de 164 saíram: aqueles recursos (de fora, água, palma, virada de perfil) não existem aqui] : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/167-1tessalonicenses4
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 26.4 26.8 paulo cortado
citado 0.1 0.5 citado
antebracoX 26.4 26.8 EM X
quadril 19.3 19.7 QUADRIL
cotoveloVira 26.4 26.8 COTOVELO
piscaChave 26.5 26.7 PISCA
fala 26.4 26.8 FALA com olhos
brilho 55.5 56.2 brilho
brilhoCorte 5.3 5.9 BRILHO salta
cabecaFora 6.0 6.4 cabeça fora
palmaVertical 26.4 26.8 PALMA VERTICAL
fatia 6.0 6.4 FATIA
maosDadas 6.0 6.4 MÃOS de
maoCabeca 6.0 6.4 na cabeça de servo
bracoT 19.3 19.7 BRAÇO EM T
grupoPouco 6.0 6.4 GRUPO
ceuFaixa 6.0 6.4 céu cinza
palmaBarba 26.4 26.8 PALMA de
altZero 26.4 26.8 _alt = 0
figRosto 6.0 6.4 FIGURANTE servo com o rosto coberto
jumpCut 49.9 50.25 JUMP CUT
maoCai 49.9 50.25 ERGUIDA cai
poseSalta 49.9 50.25 POSE salta
surge 5.6 6.2 SURGE
citadoEscondido 0.1 0.5 CITADO paulo com o rosto escondido
rostoFig 6.0 6.4 ROSTO de servo
translucido 6.0 6.4 TRANSLÚCIDO
tinge 55.5 56.3 COR DO ROSTO de paulo
tingeCorte 49.9 50.25 COR DO ROSTO de a1
maoBarba 26.4 26.8 MÃO direita de paulo
cabeca12 6.0 6.4 CABEÇAS DESENHADAS
rostoTodos 6.0 6.4 todos os cartões
olhar 62.1 62.5 OLHAR: servo
sentado 6.0 6.4 SENTADO
figuraLuz 26.4 26.8 FIGURA DE LUZ
letra 26.4 26.8 TRAÇOS
maoMeio 19.3 19.7 regra 197
luzAntes 0.5 0.9 LUZ DIVINA fora
peitoBaixo 19.3 19.7 MÃO NO PEITO de jesus baixa
gola 19.3 19.7 GOLA
barbaPerto 26.4 26.8 MÃO esquerda de paulo
cabeloMao 14.4 14.8 regra 199
maoEncosta 6.0 6.4 encostando
bordaV10 6.0 6.4 (< 5%: nomeado
sentadoFrente 55.6 56.0 SENTADO
jesusBravo 19.3 19.7 JESUS com cara
arcoCabeca 6.0 6.4 ARCO escuro
estrelaCabeca 24.0 24.4 ESTRELA encostada
keysBuraco 13.6 14.0 KEYS_I
arcoForaPlano 24.0 24.4 ARCO-ÍRIS fora
penaAr 1.0 1.4 PENA fora da mão
penaSolta 26.4 26.8 PENA solta no ar
luzFora 26.4 26.8 LUZ DIVINA fora
estrelaGrande 24.0 24.3 ESTRELA grande
ceuClaroEstrelas 24.0 24.3 céu CLARO
ameiaCabeca 46.0 46.4 AMEIAS da muralha
bracoSome 26.6 26.9 SOME/APARECE
maoMesa 26.4 26.7 DENTRO da escrivaninha
maoSalta 26.5 26.7 SALTA
pupilaAlta 24.0 24.3 PUPILAS NO ALTO
penaSoltaY 26.4 26.8 PENA solta
penaSome 26.5 26.8 PENA SOME
tinteiroOculto 26.6 26.9 TINTEIRO escondido
antebracoCoberto 26.6 26.9 ANTEBRAÇO direito de paulo COBERTO
luzVazia 37.2 37.5 LUZ SEM NINGUÉM
penaLonge 0.5 0.8 ESCREVER: a ponta
lampa99 23.4 23.8 LAMPARINA pequena
lampaMao26 23.4 23.8 LAMPARINA: a mão esquerda
olhaBaixo 50.6 51.0 OLHA A LUZ: o rosto
olhaSemLuz 50.6 51.0 SEM luz
olhaR1 50.6 51.0 OLHA A LUZ: o rosto
gloriaVolta 45.7 46.0 GLÓRIA de feixes
luzLonge 45.7 46.0 LUZ NÃO ENCOSTA
luzFraca 45.7 46.1 LUZ NÃO ENCOSTA
objBorda 3.5 3.9 OBJETO DO VERBO o banco vazio a menos de 5%
teleporte 59.9 60.1 TELEPORTE de servo
lugar79 3.5 3.9 LUGAR VAZIO: velho
lugarSentado 3.5 3.9 LUGAR VAZIO
desceMeio 36.0 36.2 nasce DENTRO
desceCurta 36.8 37.1 COLUNA QUE DESCE não encosta
anelAlto 38.5 38.9 fora do chão
anel29 38.5 38.9 ONDA de luz a
acordaTarde 42.4 42.8 olhos FECHADOS na palavra
jaAcordado 41.4 41.8 já de olhos abertos
acordaErg149 43.4 43.8 ACORDAR: a cabeça do avô
luzCedo 42.4 42.8 luz chega ANTES
trocaPessoa 47.3 47.6 TROCA DE PESSOA
catreCab 43.9 44.2 CABEÇAS DESENHADAS de velho (no catre)
catreVao099 43.9 44.2 CABEÇAS DESENHADAS de velho (no catre)
catreMao 43.9 44.2 da CABEÇA de velho (no catre)
catreMao299 43.9 44.2 da CABEÇA de velho (no catre)
catreMaoAvo 43.9 44.2 MÃO de velho (no catre)
catreMaoAvo299 43.9 44.2 MÃO de velho (no catre)
trocaVao099 47.3 47.6 TROCA DE PESSOA
trocaTam349 47.3 47.6 TROCA DE PESSOA
barraToque 62.2 62.6 BARRA NO TOQUE
barra399 62.2 62.6 BARRA NO TOQUE
faixaMuro 5.6 6.0 FAIXA vertical
nuvem149 48.7 49.1 subiu só
pes301 48.7 49.1 os pés de
nuvemCortada 48.0 48.4 NUVEM cortada
passaFrente 32.4 32.8 PASSA NA FRENTE: o corpo
passa3332 32.6 33.0 andou só
L
# o LIMITE EXATO de cada regra: o caso logo abaixo do limite NÃO pode acusar (o logo acima está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao olhaLimite 50.6 51.0 'OLHA A LUZ' 'o rosto sobe 15,0% da cabeça = mínimo'
nao luzFracaOk 45.7 46.1 'LUZ NÃO ENCOSTA' 'luz × LUZ_F[1]: o lado mais fraco clareia ≥ 40'
nao lampa101 23.4 23.8 'LAMPARINA pequena' '10,1% da altura ≥ 10%'
nao lampaMao24 23.4 23.8 'LAMPARINA: a mão' 'mão a 2,4% < 2,5%'
nao objBordaOk 3.5 3.9 'OBJETO DO VERBO' 'borda do banco em x 0,899 ≤ 0,9'
nao teleporteOk 59.9 60.1 'TELEPORTE' 'rapaz deslocado 9,9% < 10% com a mesma câmera'
nao lugar80 3.5 3.9 'LUGAR VAZIO' 'avô a Δx 0,80 m do banco = mínimo'
nao desceOk 36.8 37.1 'COLUNA QUE DESCE não encosta' 'o pé a 0,02 m do chão = máximo'
nao anel31 38.5 38.9 'ONDA de luz a' 'anel a 3,1% da cabeça ≥ 3%'
nao acordaOk 42.4 42.8 'olhos FECHADOS' 'olhos abrem em 42,635 s, antes da palavra (42,64)'
nao acordaErg150 43.4 43.8 'ACORDAR: a cabeça' 'a cabeça sobe 15,0% da tela = mínimo'
nao catreVao100 43.9 44.2 'CABEÇAS DESENHADAS de velho (no catre)' 'vão de 1,00% da largura = mínimo'
nao catreMao300 43.9 44.2 'da CABEÇA de velho (no catre)' 'mão da filha a 3,00% da largura da cabeça do avô = mínimo'
nao catreMaoAvo300 43.9 44.2 'MÃO de velho (no catre)' 'mão do avô a 3,00% da largura da cabeça da filha = mínimo'
nao trocaVao100 47.3 47.6 'TROCA DE PESSOA' 'vão de 1,00% da largura = mínimo'
nao trocaTam350 47.3 47.6 'TROCA DE PESSOA' 'quem continua muda 35,0% de tamanho = enquadramento outro'
nao barra400 62.2 62.6 'BARRA NO TOQUE' 'cotovelo 40,0 px abaixo do ombro = mínimo'
nao luzNaPalavra 42.4 42.8 'luz chega ANTES' 'a luz começa em 42,64 = o começo da palavra'
nao nuvem150 48.7 49.1 'subiu só' 'subida de 15,0% da tela = mínimo'
nao pes300 48.7 49.1 'os pés de' 'pés a 0,300 m da nuvem = máximo'
nao passa3334 32.6 33.0 'andou só' 'caminhada de 33,34% da largura ≥ 1/3'
# a partida (regra 38) e o jump cut com o ângulo (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(node ferramentas/audit-teste.mjs $H abracoCabecas 57.0 57.4 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de' | cut -c1-150); echo "abracoCabecas => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78 TA=49.9 TB=51.9 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
# (partidaCurta da 113 sai: nesta história ninguém parte; a regra 38 continua no audit.mjs)
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d $HOME/.cache/videos-biblia-chat/v168/r3/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# [v114 revisão 5] ceu.mjs mede também o céu NEUTRO: a rampa DIRETA dourado → azul com a linha mais neutra em max−min 24 (limite 25) PRECISA acusar; a de 25 não pode acusar
S=$(mktemp -d $HOME/.cache/videos-biblia-chat/v168/r3/ceuXXXX); node $H/partes/rampa.mjs $S/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $S/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $S/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $S/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $S
# [v114 revisão 5] e um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar faixa e linha cinza (a faixa agora é medida por tipo de céu)
S=$(mktemp -d $HOME/.cache/videos-biblia-chat/v168/r3/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
