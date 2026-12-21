import subprocess,sys
V='/Users/meu-box/Desktop/vídeos/video/v151/147_bom-ladrao-na-cruz_cartoon.mp4'
W,H=1080,1920
def fr(t):
    return subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
def L(b,x,y,r=6):
    s=n=0
    for yy in range(y-r,y+r+1):
        for xx in range(x-r,x+r+1):
            i=3*(yy*W+xx); s+=0.299*b[i]+0.587*b[i+1]+0.114*b[i+2]; n+=1
    return round(s/n)
for t,pts in [(float(a),None) for a in sys.argv[1:]]:
    b=fr(t)
    # vertical profile at x columns
    for x in [int(v) for v in [100,1350//1,]] if False else []: pass
    print(t)
    for x in (200,500,700,900,1000):
        print(' x',x,[L(b,x,y) for y in range(150,1450,100)])
