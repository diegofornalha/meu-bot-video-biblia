import {execFileSync} from 'child_process';
for (const f of process.argv.slice(2)) { const raw = execFileSync('ffmpeg', ['-v','error','-i',f,'-vf','scale=108:192','-f','rawvideo','-pix_fmt','rgb24','-']); let s=0; for (let i=0;i<raw.length;i+=3) s+=0.299*raw[i]+0.587*raw[i+1]+0.114*raw[i+2]; console.log(f.split('/').pop(), (s/(raw.length/3)).toFixed(1)); }
