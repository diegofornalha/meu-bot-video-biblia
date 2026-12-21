import {execFileSync} from 'child_process';
const V=process.argv[2], w=108,h=192, fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e10});
const n=raw.length/fs, L=[];
for(let f=0;f<n;f++){let s=0;const o=f*fs;for(let i=0;i<w*h;i++){s+=0.299*raw[o+3*i]+0.587*raw[o+3*i+1]+0.114*raw[o+3*i+2];}L.push(s/(w*h));}
console.log('n',n,'max',Math.max(...L).toFixed(1),'at',(L.indexOf(Math.max(...L))/30).toFixed(2));
const wv=[];for(let i=0;i<n;i++){const s=L.slice(i,i+16);wv.push([Math.max(...s)-Math.min(...s),i/30]);}
wv.sort((a,b)=>b[0]-a[0]);console.log('var0.5s top',wv.slice(0,5).map(([d,t])=>d.toFixed(1)+'@'+t.toFixed(2)).join(' '));
