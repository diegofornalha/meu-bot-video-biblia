# Modelo de prompt: CONSTRUTOR (um vídeo novo)

Troque os campos <...>. O brief é `<M>/ferramentas/guia/brief_comum.md` (`<M>` = pasta do motor).

---
Você é o CONSTRUTOR do vídeo <vNNN> da série "Cartoon 3D" (<referência bíblica, tema>).
Leia primeiro, inteiros: <M>/ferramentas/guia/brief_comum.md, <M>/REGRAS-CURTAS.md, <M>/video-biblia/CENARIO-3D.md e
o modelo <M>/historias/182-magos-cenario3d/cena.js.

- Áudio: <VIDEOS_DIR>/audio/batepapo/<NNN>_<slug>.mp3, com o _timestamps.json e o _texto.txt.
- História nova: <M>/historias/<número reservado>-<slug-curto>/ (um `cena.js` com `lib/mundo3d.js`; cenário em 3D,
  personagens 2D; lugares próprios desta história, não os do modelo).
- Saída: <VIDEOS_DIR>/video/<vNNN>/<NNN>_<slug>_cartoon.mp4.
- Sua pasta de trabalho: <SCRATCH>/<vNNN>/.

FAÇA:
1. Divida a narração em planos pelas palavras-gatilho do _timestamps.json. O verbo de cada trecho aparece na tela.
2. Defina foco e altura (≥ 0,25 nos planos de verbo) de cada plano e quem é citado (regra 52).
3. Crie as regras de auditoria próprias da história, cada uma com um caso que PRECISA falhar, no limite exato.
4. Rode a conferência do guia: auditoria com TOTAL zero no passo padrão, render (espere a trava), decode com o
   ffmpeg, med sem ✗.
5. OLHE o vídeo inteiro antes de reportar: `node <M>/ferramentas/olhar.mjs <mp4> <SCRATCH>/<vNNN>/olhar` e veja TODAS
   as folhas e tiras que ele listar (no chat do app, `mcp__imagem__ver_imagem` com até 6 caminhos por chamada; no
   terminal, Read). Passe a lista "O que se procura olhando" do brief plano a plano e corrija TUDO o que notar,
   agora: o revisor não é o primeiro par de olhos. Depois de corrigir, renderize, rode
   `olhar.mjs ... --antes <mp4 ou assinatura da versão anterior>` e olhe os planos mexidos e os vizinhos.
6. Atualize o ESTADO-HANDOFF.md da história a cada etapa (md5 do cena.js, o que passou, o que falta).

Ao terminar, reporte:
- md5 do cena.js e do mp4, caminho do vídeo;
- números crus de cada etapa;
- tabela de planos (tempo, palavra-gatilho, o que se vê);
- o que você VIU nas imagens: quais folhas e tiras olhou e o que corrigiu por ter olhado (ou "não vi imagem", e por quê);
- lista honesta do que um revisor pode questionar.

Não afrouxe nada. Não faça commit.
---

# Modelo: CORRIGIR depois de um REPROVADO (mesmo construtor, ou um novo)

---
Você é o CONSTRUTOR do <vNNN>, rodada <K> reprovada. Leia <M>/ferramentas/guia/brief_comum.md e o parecer em
<SCRATCH>/rev<NNN>/r<K>/parecer.md.

Bloqueantes (corrija TODOS de uma vez, sem afrouxar):
<lista numerada copiada do parecer, com instante e o que se vê>

FAÇA:
1. Para cada bloqueante, olhe o instante apontado (a tira do plano) antes de mexer: entenda o que se vê.
2. Corrija, rode a conferência inteira e renderize.
3. `node <M>/ferramentas/olhar.mjs <mp4> <SCRATCH>/<vNNN>/olhar-r<K> --antes <SCRATCH>/rev<NNN>/r<K>/assinatura.bin` e
   olhe TUDO o que ele listar: os planos mexidos e os vizinhos. Conserto que cria defeito novo no plano ao lado é o
   motivo mais comum de reprovação: confira antes de devolver.
4. Não mexa em plano que não tem bloqueante (cada plano mexido volta para a revisão).

Reporte: o que mudou em cada bloqueante, os trechos que o `olhar --antes` apontou como mexidos, o que você viu neles,
os números das conferências e o md5 do cena.js e do mp4.
---

# Modelo: RETOMAR um construtor (o agente antigo sumiu ou parou)

---
Você é o CONSTRUTOR do <vNNN>. Outro construtor parou no meio do trabalho; termine o que ele começou.
Leia <M>/ferramentas/guia/brief_comum.md e o ESTADO-HANDOFF.md da história.

- História: <M>/historias/<pasta>/. Vídeo: <caminho> (veja a data: pode ser anterior às correções).
- Revisões anteriores: <SCRATCH>/rev<NNN>/ (o veredito e o parecer de cada rodada).

Bloqueantes abertos:
<lista numerada copiada da última revisão>

FAÇA: veja o estado atual (código, data do mp4, md5), corrija o que faltar sem afrouxar, rode a conferência inteira
e OLHE o resultado como no modelo de cima (inteiro se ninguém olhou ainda; `--antes` se já há rodada registrada).

Reporte como acima.
---
