import {execFileSync} from 'child_process';
const V=process.argv[2],w=216,h=384,fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
const n=raw.length/fs;let runs=[],cur=null;
for(let f=0;f<n;f++){const o=f*fs;let rowsG=0;
 for(let y=0;y<h*0.4;y++){let g=0;for(let x=0;x<w;x++){const i=o+3*(y*w+x),r=raw[i],G=raw[i+1],b=raw[i+2];const mm=Math.max(r,G,b)-Math.min(r,G,b),l=.299*r+.587*G+.114*b;if(mm<25&&l<230&&l>60)g++;}if(g>w*0.5)rowsG++;}
 const on=rowsG>0; if(on&&!cur)cur={a:f/30,max:rowsG};if(on&&cur)cur.max=Math.max(cur.max,rowsG);if(!on&&cur){cur.b=f/30;runs.push(cur);cur=null;}}
if(cur){cur.b=n/30;runs.push(cur);}
for(const r of runs)console.log(r.a.toFixed(2),'–',r.b.toFixed(2),'linhas cinza (>50% da largura) máx',r.max,'de',h);
