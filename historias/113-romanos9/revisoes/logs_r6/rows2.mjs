import {execFileSync} from 'child_process';
const [V,t,x0,x1]=process.argv.slice(2);const w=1080,h=1920;
const raw=execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e9});
for(let y=0;y<h*0.3;y+=Math.round(h*0.005)){let r=0,g=0,b=0,c=0;for(let x=+x0;x<+x1;x++){const i=3*(y*w+x);r+=raw[i];g+=raw[i+1];b+=raw[i+2];c++;}r/=c;g/=c;b/=c;const mm=Math.max(r,g,b)-Math.min(r,g,b),l=.299*r+.587*g+.114*b;console.log((y/h*100).toFixed(1)+'%',[r,g,b].map(v=>v|0).join(','),'mm',mm.toFixed(0),'L',l.toFixed(0),mm<25&&l<230?'CINZA':'');}
