import {execFileSync} from 'child_process';
const V=process.argv[2], w=54,h=96, raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e10}), fs=w*h*3, L=[];
for(let f=0;f<raw.length/fs;f++){let s=0;for(let i=0;i<w*h;i++){const o=f*fs+3*i;s+=0.299*raw[o]+0.587*raw[o+1]+0.114*raw[o+2];}L.push(s/(w*h));}
for(const [nome,t] of [['05→06',12.83],['06→07',17.27],['07→08',22.40],['12→13',35.90],['13→14',37.70],['20→21',51.17],['21→22',56.03]]){const f=Math.round(t*30);console.log(nome,'antes',L[f-2].toFixed(1),'depois',L[f+1].toFixed(1),'Δ',(L[f+1]-L[f-2]).toFixed(1));}
