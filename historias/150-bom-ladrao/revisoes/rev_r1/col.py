import subprocess
V='/Users/meu-box/Desktop/vídeos/video/v151/147_bom-ladrao-na-cruz_cartoon.mp4'
W=1080
b=subprocess.run(['ffmpeg','-v','error','-ss','35.2','-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
def px(x,y,r=5):
    s=[0,0,0];n=0
    for yy in range(y-r,y+r+1):
        for xx in range(x-r,x+r+1):
            i=3*(yy*W+xx)
            for k in range(3): s[k]+=b[i+k]
            n+=1
    return tuple(round(v/n) for v in s)
for y in range(100,1500,80):
    print(y,[px(x,y) for x in (40,300,540,560,1040)])
