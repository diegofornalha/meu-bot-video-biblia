// por quadro: no topo (0–30% da altura), a maior fração da LARGURA de uma linha com pixels neutros (mm<25, 60<l<230), e o menor mm de pixel com l<230 que seja "céu" (não marrom de muro: exclui r>g>b com l<170 e mm>25 não importa)
import {execFileSync} from 'child_process';
const V=process.argv[2],w=216,h=384,fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
const n=raw.length/fs;let out=[];
for(let f=0;f<n;f++){const o=f*fs;let best=0,by=-1,col=null;
 for(let y=0;y<h*0.3;y++){let g=0,s=[0,0,0];for(let x=0;x<w;x++){const i=o+3*(y*w+x),r=raw[i],G=raw[i+1],b=raw[i+2];const mm=Math.max(r,G,b)-Math.min(r,G,b),l=.299*r+.587*G+.114*b;if(mm<25&&l<230&&l>60){g++;s[0]+=r;s[1]+=G;s[2]+=b;}}if(g>best){best=g;by=y;col=s.map(v=>Math.round(v/g));}}
 if(best/w>0.05)out.push([f/30,best/w,by/h,col]);}
let runs=[];for(const r of out){const L=runs[runs.length-1];if(L&&Math.abs(r[0]-L.b-1/30)<1e-3){L.b=r[0];if(r[1]>L.m[1])L.m=r;}else runs.push({a:r[0],b:r[0],m:r});}
for(const r of runs)console.log(r.a.toFixed(2),'–',r.b.toFixed(2),'pior linha',(r.m[1]*100).toFixed(0)+'% da largura neutra a',(r.m[2]*100).toFixed(1)+'% da altura, cor',r.m[3].join(','));
