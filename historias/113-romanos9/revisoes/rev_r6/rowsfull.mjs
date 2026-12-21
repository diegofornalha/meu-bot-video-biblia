import {execFileSync} from 'child_process';
const [V,t]=process.argv.slice(2);const w=1080,h=1920;
const raw=execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e9});
for(let y=0;y<h*0.32;y+=Math.round(h*0.01)){let g=0,s=[0,0,0];for(let x=0;x<w;x++){const i=3*(y*w+x),r=raw[i],G=raw[i+1],b=raw[i+2];const mm=Math.max(r,G,b)-Math.min(r,G,b),l=.299*r+.587*G+.114*b;if(mm<25&&l<230&&l>60){g++;s[0]+=r;s[1]+=G;s[2]+=b;}}
const i=3*(y*w+1000);console.log((y/h*100).toFixed(0)+'%','neutros',(g/w*100).toFixed(0)+'%',g?s.map(v=>Math.round(v/g)).join(','):'','| x=1000:',raw[i],raw[i+1],raw[i+2]);}
