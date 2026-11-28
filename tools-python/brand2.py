import sys, io, os, glob, subprocess, tempfile
from reportlab.pdfgen import canvas
from PIL import Image
src, dst, logo = sys.argv[1:4]
dpi = sys.argv[4] if len(sys.argv)>4 else '100'
Image.open(logo).convert('RGBA').save(tempfile.gettempdir()+'/_lg.png')
sizes=[l for l in subprocess.run(['pdfinfo','-f','1','-l','9999',src],capture_output=True,text=True).stdout.splitlines() if 'size' in l and 'Page' in l]
d=tempfile.mkdtemp()
subprocess.run(['pdftoppm','-r',dpi,'-jpeg','-jpegopt','quality=52,optimize=y',src,d+'/p'],check=True)
files=sorted(glob.glob(d+'/p*.jpg'))
c=None
for i,f in enumerate(files):
    toks=sizes[i].split(); W=float(toks[3]); H=float(toks[5])
    s=28*max(1.0,W/595)
    if c is None: c=canvas.Canvas(dst,pagesize=(W,H+s))
    c.setPageSize((W,H+s))
    c.drawImage(f,0,0,W,H)
    c.setFillColorRGB(.18,.23,.12); c.rect(0,H,W,s,fill=1,stroke=0)
    c.setFillColorRGB(.82,.69,.25); c.rect(0,H,W,1.5,fill=1,stroke=0)
    c.setFillColorRGB(.96,.93,.8); c.setFont('Helvetica-Bold',s*.42); c.drawCentredString(W/2,H+s*.3,'MISSION COMMISSION')
    L=s*.82; c.drawImage(tempfile.gettempdir()+'/_lg.png',W-L-s*.12,H+(s-L)/2,L,L,mask='auto')
    c.showPage()
    os.remove(f)
c.setTitle('Mission Commission - '+os.path.basename(dst)[:-4].replace('-',' '))
c.save()
