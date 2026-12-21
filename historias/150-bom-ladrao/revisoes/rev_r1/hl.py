import subprocess,sys
V='/Users/meu-box/Desktop/vídeos/video/v151/147_bom-ladrao-na-cruz_cartoon.mp4'
W=1080
for t in sys.argv[1:]:
    b=subprocess.run(['ffmpeg','-v','error','-ss',t,'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    for y in (500,600,700,800):
        row=[]
        for x in range(20,1080,40):
            i=3*(y*W+x); row.append(round(0.299*b[i]+0.587*b[i+1]+0.114*b[i+2]))
        print(t,y,row)
