# Vídeo bíblico: o que mudou

Uma seção por versão, a mais nova em cima, em linguagem de quem usa. A versão de cima é a `versao` do módulo no
`modulos.json` (o `ferramentas/checar.sh` confere).

## 0.7.1

- O tempo da rodada ("X dias desde o início") não corre mais enquanto a rodada nova está vazia: fica parado no zero e só
  começa a contar quando o primeiro vídeo entra em produção (a primeira etapa marcada). A data em que a rodada foi aberta
  aparece ao lado.

## 0.7.0

- A série passa a ser feita em **rodadas**. Quando todos os vídeos da rodada estão feitos e com data no YouTube, o
  "Andamento da série" mostra o botão **Começar nova rodada**: a rodada atual fica guardada em "Rodadas anteriores" e
  o painel volta ao zero para as próximas histórias. O título do painel diz em que rodada a série está.
- Nada é apagado ao começar uma rodada: os áudios, os vídeos, as histórias e as datas do YouTube continuam onde estão.
  A numeração também continua (depois do áudio 186 vem o 187, que vira o vídeo v191), e os horários que a rodada
  anterior já ocupou no YouTube seguem ocupados para a agenda nova.
- "Rodadas anteriores" mostra cada rodada fechada com os quadradinhos dela e a agenda do YouTube de agora: quantos já
  saíram, quantos estão programados e qual é o próximo.
- Com a rodada no zero, a página diz por onde começar: em que número entram as narrações novas.
- No app (onde o Estúdio só vê a cópia publicada), o botão põe o pedido pronto na caixa do chat e você envia; quem
  fecha a rodada é o computador da série. Com o Estúdio rodando na máquina da série, o botão fecha e publica na hora.
- Pelo terminal, no motor da série: `sh ferramentas/rodada.sh` mostra a rodada e `sh ferramentas/rodada.sh nova` começa
  a próxima. O `sh ferramentas/fila.sh` passa a listar só os áudios da rodada atual (`fila.sh 0` lista todos).

## 0.6.9

- Sai das opções do módulo a caixinha "Mostrar o Vídeo novo". Um clique nela trazia de volta o formulário "Vídeo novo"
  para a página do Estúdio, que é só o andamento da série. Quem ficou com ela ligada volta a ver só o andamento
  ao salvar as opções do módulo mais uma vez.

## 0.6.8

- Corrige a importação do módulo pelo link: duas histórias tinham os atalhos `lib` e `vendor` apontando por fora da
  pasta do repositório, e o app recusava ("um módulo importado só aceita atalhos para dentro dele"). Os atalhos foram
  refeitos por dentro; o fechamento de cada vídeo passa a corrigir isso sozinho e a prova do repositório acusa se voltar.

## 0.6.7

- O "Andamento da série" mostra quanto falta ir para o YouTube: três números (postados, prontos para programar e o
  total que falta programar) e, embaixo, a lista dos vídeos que já estão feitos e ainda não têm data. Vídeo removido do
  canal volta a contar como "falta programar". Os que ainda estão em produção ou na fila entram só no total.
- A mesma conta sai pelo terminal: `node video-biblia/serie.mjs faltam` (e no fim do `postados`). É dela que o chat da
  agenda responde "quanto falta programar".

## 0.6.6

- Cenário em 3D: os vídeos novos da série podem ter o mundo com volume, luz e sombra de verdade, com os personagens
  desenhados em 2D como sempre. As peças (casas, muralhas, colunas, dunas, tendas, tochas, camelos) estão em
  `lib/mundo3d.js` e o guia em `CENARIO-3D.md`. Os vídeos já feitos não mudam.

## 0.6.5

- A página do Estúdio passa a mostrar só o **Andamento da série**. O formulário "Vídeo novo" e a lista de vídeos
  avulsos saem da tela, porque a série é feita pela skill `gerar-videos-biblia` e os dois caminhos podiam repetir o
  mesmo tema. Quem quiser fazer um vídeo avulso pela página liga "Mostrar o Vídeo novo" nas opções do módulo; nada foi
  apagado e os vídeos avulsos que já existiam continuam guardados.

## 0.6.4

- O "Andamento da série" ganhou o botão **Atualizar**, ao lado do título, que busca os dados na hora. Ao lado dele
  aparece de quando são os dados e a que horas a página conferiu pela última vez. Antes, uma marcação nova (um vídeo
  programado no YouTube, um vídeo pronto) podia levar alguns minutos para aparecer e não havia como saber se a tela
  estava em dia.
- Sozinha, a página passa a buscar a cópia publicada a cada 30 segundos (era 1 minuto).

## 0.6.3

- No tema claro, a página do Estúdio também usa as cores do app: fundo cinza-claro, cartões brancos, texto quase
  preto, botões e links azuis, verde para "pronto", amarelo para "em andamento" e vermelho para erro. Antes o claro era
  bege, roxo e dourado. Com isso a página acompanha o app nos dois temas.

## 0.6.2

- No tema escuro, a página do Estúdio usa as mesmas cores do app: fundo e cartões cinza-azulados, texto claro, botões
  azuis, verde para "pronto", âmbar para "em andamento" e "programado", vermelho para erro. Antes o escuro era roxo e
  dourado e destoava do resto da janela. O tema claro não mudou.

## 0.6.1

- O andamento da série não mostra mais um "null" solto quando não há removidos no YouTube.

## 0.6.0

- "Em produção agora": cada vídeo em produção ganha uma barra com a etapa e a porcentagem (planos 10%, construindo 25%,
  auditoria 40%, render 55%, conferências 65%, correção 70%, revisão 80%, aprovado 95%), a nota e há quanto tempo.
  Quem produz marca com `node video-biblia/serie.mjs etapa vN <etapa> "nota"`; sem marcação, a etapa sai dos arquivos.
- Numa máquina sem a pasta da série, a cópia do andamento é relida do GitHub sem o atraso do cache (antes, até 5 min).

## 0.5.0

- O andamento mostra o que já foi para o YouTube: quantos postados no total (publicados e programados), o próximo a
  sair e até quando vai a agenda; cada quadradinho ganha um traço (publicado, programado ou removido) e a data no
  título. Quem posta marca em `serie/postados.json` pelo terminal (`node video-biblia/serie.mjs postado vN "AAAA-MM-DD HH:MM"`).
- Vídeo removido do canal fica "removido" até ser programado de novo: o painel lista os removidos com os próximos
  horários livres (12:00 e 19:00), e a postagem anterior fica no histórico do vídeo.

## 0.4.0

- O andamento da série ganhou uma barra de porcentagem (prontos, feitos antes do registro e em andamento, sobre o
  total de áudios), o tempo desde o início da série, contado ao vivo (o início é o mais antigo entre o 1º commit do
  motor e o 1º MP4), e o ritmo da última semana com a previsão de quantos dias faltam.

## 0.3.0

- O andamento da série também aparece numa máquina que não tem a pasta da série (como a compartilhada): o Estúdio lê a
  cópia publicada no repositório (`serie/andamento.json`, atualizada a cada vídeo pronto) e diz a hora dela. A cópia
  sai sem caminhos da máquina. Opção nova "Cópia do andamento (URL)" (SERIE_URL), vazia por padrão.

## 0.2.0

- O Estúdio mostra no topo o andamento da série: quantos vídeos estão prontos (com commit no motor), em andamento
  (com passagem escrita numa história), feitos antes do registro e na fila; o último pronto e os buracos abaixo dele;
  um quadradinho por vídeo; o estado de cada um em andamento; e o ESTADO-FILA.md. Só lê o disco, nada muda.
- Opção nova "Pasta da série" (SERIE_DIR, padrão ~/Desktop/vídeos).

## 0.1.1

- A página do Estúdio ganhou tema claro e escuro: ela segue o tema escolhido no app (antes era sempre escura, mesmo
  com o app no modo claro). Textos, botões, avisos de erro e campos foram conferidos nos dois temas.

## 0.1.0

- Primeira versão do Estúdio: você envia a narração (e, se tiver, o JSON com o tempo de cada palavra); o agente propõe
  os planos presos às palavras e você aprova; ele constrói a cena e confere quadro a quadro; um revisor só de leitura
  olha as folhas de quadros e aponta problemas (até 3 rodadas); você aprova a folha de teste; o Estúdio renderiza,
  mede o brilho e o céu e entrega o MP4.
- A biblioteca única (`lib/`), o contrato da cena e as ferramentas também rodam pelo terminal, sem o app.
