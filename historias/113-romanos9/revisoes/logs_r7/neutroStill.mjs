// por imagem: no topo (0–30% da altura) a maior fração da largura de uma linha com pixels neutros (mm<25, 60<l<230) — mesmo critério do neutro.mjs do revisor r6
import {execFileSync} from 'child_process';
const w=216,h=384;
for(const F of process.argv.slice(2)){const raw=execFileSync('ffmpeg',['-v','error','-i',F,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e9});
let best=0,by=-1,col=null;for(let y=0;y<h*0.3;y++){let g=0,s=[0,0,0];for(let x=0;x<w;x++){const i=3*(y*w+x),r=raw[i],G=raw[i+1],b=raw[i+2];const mm=Math.max(r,G,b)-Math.min(r,G,b),l=.299*r+.587*G+.114*b;if(mm<25&&l<230&&l>60){g++;s[0]+=r;s[1]+=G;s[2]+=b;}}if(g>best){best=g;by=y;col=s.map(v=>Math.round(v/g));}}
console.log(F.split('/').pop(),(best/w*100).toFixed(1)+'%',best?('a '+(by/h*100).toFixed(1)+'% cor '+col.join(',')):'');}
