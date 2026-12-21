import {execFileSync} from 'child_process';
const [V,t]=process.argv.slice(2);const w=1080,h=1920;
const raw=execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e9});
let tot=0;for(let y=Math.round(h*.13);y<h*.22;y+=8){let g=0,xs=[];for(let x=0;x<w;x++){const i=3*(y*w+x),r=raw[i],G=raw[i+1],b=raw[i+2];const mm=Math.max(r,G,b)-Math.min(r,G,b),l=.299*r+.587*G+.114*b;if(mm<25&&l<230&&l>60){g++;if(x%60==0)xs.push(x+':'+r+','+G+','+b);}}tot+=g*8;if(g)console.log((y/h*100).toFixed(1)+'%',(g/w*100).toFixed(0)+'%',xs.slice(0,6).join(' '));}
console.log('área neutra ~',(tot/(w*h)*100).toFixed(2)+'% do quadro');
