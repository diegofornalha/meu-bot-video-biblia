import {execFileSync} from 'child_process';
const [V,a,b]=process.argv.slice(2);const w=540,h=960,fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-ss',a,'-t',String(b-a),'-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
const n=raw.length/fs;
for(let f=0;f<n;f++){const o=f*fs;let c=0,s=[0,0,0];for(let y=0;y<h*0.3;y++)for(let x=0;x<w;x++){const i=o+3*(y*w+x),r=raw[i],G=raw[i+1],B=raw[i+2];const mm=Math.max(r,G,B)-Math.min(r,G,B),l=.299*r+.587*G+.114*B;if(mm<25&&l<230&&l>60){c++;s[0]+=r;s[1]+=G;s[2]+=B;}}
console.log((+a+f/30).toFixed(2),'neutro',(c/(w*h)*100).toFixed(2)+'% do quadro',c?s.map(v=>Math.round(v/c)).join(','):'');}
