// céu medido SÓ nos pixels de céu (regra 172, de 099/ceu099.mjs): por coluna, a partir de 5% da altura, desce enquanto o pixel é céu do MESMO tipo (azul ou dourado liso)
// [v114 revisão 5] + os pixels NEUTROS (max−min < 25, 60 < lum < 230) no meio do céu também são medidos (antes um pixel cinza interrompia a coluna e nunca entrava na conta):
//   a coluna segue pelo DEGRADÊ (cor contínua, inclusive de dourado para azul passando pelo neutro) e só quebra num salto de cor fora do tipo; os neutros entram na faixa;
//   e uma LINHA com neutros em mais da metade das colunas medidas é LINHA CINZA (regras 23/33/54/67)
import {execFileSync} from 'child_process';
const V=process.argv[2], w=216, h=384, fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
const n=raw.length/fs; const ruimF=new Set(); let ruins=0, q=0, minA=999, minD=999, atA=null, atD=null, linhas=0, qLin=0, minN=999, atN=null;
const x0=Math.floor(w*0.06), x1=Math.ceil(w*0.94), nCol=x1-x0;
for(let f=0;f<n;f++){const o=f*fs; const bands=Array.from({length:20},()=>({a:[0,0,0,0],d:[0,0,0,0],n:[0,0,0,0],t:0})), neu=new Array(h).fill(0), mmL=Array.from({length:h},()=>[0,0,0,0]);
  for(let x=x0;x<x1;x++) {let tipo=null, pr=null; for(let y=Math.floor(h*0.05);y<h;y++){const i=o+3*(y*w+x),r=raw[i],g=raw[i+1],b=raw[i+2]; const mm=Math.max(r,g,b)-Math.min(r,g,b), l=0.299*r+0.587*g+0.114*b;
      const neutro=mm<25&&l>60&&l<230, az=b>r+15&&b>=g, dou=r>b+40&&r>=g&&g>b, tp=az?'a':dou?'d':'n';
      // DEGRADÊ: a cor muda pouco da linha de cima para esta (≤ 10 por canal) = o mesmo céu (a borda de um muro/contorno é um salto e quebra a coluna)
      const liso=pr&&Math.max(Math.abs(r-pr[0]),Math.abs(g-pr[1]),Math.abs(b-pr[2]))<=10;
      if(tipo===null){ if(!(az||dou||neutro)) break; } else if(!liso && !(tp===tipo && tp!=='n')) break;
      if(tipo===null||tp!=='n') tipo=tp; pr=[r,g,b];
      if(neutro){neu[y]++; const M=mmL[y]; M[0]+=r;M[1]+=g;M[2]+=b;M[3]++;}
      const B=bands[Math.floor(y*20/h)]; B.t++; if(az||dou||neutro){const A=B[neutro?'n':tp]; A[0]+=r;A[1]+=g;A[2]+=b;A[3]++;}}}
  // a FAIXA (5% da altura) é medida POR TIPO: a média do céu azul e a do céu dourado (a média de um feixe dourado com o azul do lado não é uma cor que exista na tela);
  //   os pixels NEUTROS contam à parte: faixa com neutros em mais da metade do céu medido nela é faixa cinza
  let tem=false; bands.forEach((B,k)=>{ if(B.t<w*h/20*0.15) return; tem=true;
    for(const tp of ['a','d']){ const A=B[tp]; if(A[3]<w*h/20*0.05) continue; const r=A[0]/A[3],g=A[1]/A[3],b=A[2]/A[3],mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b;
      if(tp==='a'&&mm<minA){minA=mm;atA=[f/30,k*5,Math.round(l)];} if(tp==='d'&&mm<minD){minD=mm;atD=[f/30,k*5,Math.round(l)];}
      if(mm<25&&l<230){ruins++; ruimF.add(f); if(ruins<6) console.log('CÉU CINZA',(f/30).toFixed(2),'faixa',k*5+'%',tp==='a'?'(azul)':'(dourado)',mm.toFixed(0),l.toFixed(0));} }
    if(B.n[3]>B.t*0.5){ruins++; ruimF.add(f); if(ruins<6) console.log('CÉU CINZA',(f/30).toFixed(2),'faixa',k*5+'%','(neutros em',(B.n[3]/B.t*100).toFixed(0)+'% do céu medido)');} });
  let lin=0; for(let y=0;y<h;y++) if(neu[y]>nCol*0.5){ lin++; const M=mmL[y], r=M[0]/M[3], g=M[1]/M[3], b=M[2]/M[3], mm=Math.max(r,g,b)-Math.min(r,g,b);
    if(mm<minN){minN=mm;atN=[f/30,(y/h*100).toFixed(1),[r,g,b].map(Math.round).join(',')];} if(lin===1&&qLin<6) console.log('LINHA CINZA no céu',(f/30).toFixed(2),'a',(y/h*100).toFixed(1)+'% da altura',[r,g,b].map(Math.round).join(','),'max−min',mm.toFixed(1)); }
  if(lin){linhas+=lin; qLin++; tem=true; ruimF.add(f);}
  if(tem) q++;}
console.log('quadros com céu medido',q,'de',n,'| azul: menor max−min',minA.toFixed(1),atA?`em ${atA[0].toFixed(2)} s faixa ${atA[1]}% lum ${atA[2]}`:'','| dourado: menor max−min',minD.toFixed(1),atD?`em ${atD[0].toFixed(2)} s faixa ${atD[1]}% lum ${atD[2]}`:'','| faixas cinza',ruins,'| linhas cinza',linhas,'em',qLin,'quadros',atN?`(a pior: ${atN[0].toFixed(2)} s, ${atN[1]}%, ${atN[2]}, max−min ${minN.toFixed(1)})`:'');
{ const fr=[...ruimF].sort((a,b)=>a-b), runs=[]; for(const f of fr){const R=runs[runs.length-1]; if(R&&f===R[1]+1) R[1]=f; else runs.push([f,f]);} if(runs.length) console.log('trechos com céu cinza:',runs.map(([a,b])=>`${(a/30).toFixed(2)}–${(b/30).toFixed(2)}`).join(', ')); }
