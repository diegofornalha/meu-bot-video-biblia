import {execFileSync} from 'child_process';
for (const f of process.argv.slice(2)) { const w=216,h=384; const raw=execFileSync('ffmpeg',['-v','error','-i',f,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-']); let rows=[];
 for(let y=0;y<h*0.4;y++){let g=0;for(let x=0;x<w;x++){const i=3*(y*w+x),r=raw[i],G=raw[i+1],b=raw[i+2];const mm=Math.max(r,G,b)-Math.min(r,G,b),l=.299*r+.587*G+.114*b;if(mm<25&&l<230&&l>60)g++;}if(g>w*0.5)rows.push((y/h*100).toFixed(1));}
 console.log(f.split('/').pop(),'linhas cinza:',rows.length,rows.join(' ')); }
