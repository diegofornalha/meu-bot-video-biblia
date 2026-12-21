import {execFileSync} from 'child_process';
const [V,t]=process.argv.slice(2);const w=1080,h=1920;
const raw=execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e9});
let tot=0,top80=0,best=[0,0],b240=0;for(let y=0;y<h*0.3;y++){let c=0;for(let x=0;x<w;x++){const i=3*(y*w+x);if(raw[i]>=248&&raw[i+1]>=248&&raw[i+2]>=248){c++;if(y<80)top80++;}if(raw[i]>=240&&raw[i+1]>=240&&raw[i+2]>=225)b240++;}tot+=c;if(c>best[0])best=[c,y];}
let mx=0;for(let y=0;y<h*0.3;y++)for(let x=0;x<w;x++){const i=3*(y*w+x);mx=Math.max(mx,Math.min(raw[i],raw[i+1],raw[i+2]));}
console.log(t,'px ≥248 (topo 30%):',tot,'| nas 80 linhas de cima:',top80,'| pior linha',best[1],'(',(best[0]/w*100).toFixed(1)+'%)','| px quase brancos (≥240,240,225):',(b240/(w*h)*100).toFixed(2)+'% do quadro','| maior min(R,G,B):',mx);
