import sys, io, pypdf
from pypdf import PdfReader, PdfWriter, Transformation, PageObject
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from PIL import Image
src, dst, logo = sys.argv[1:4]
Image.open(logo).convert('RGBA').save('/tmp/_logo.png')
r = PdfReader(src); w = PdfWriter()
STRIP = 28
def recompress(page):
    try:
        for im in page.images:
            p = im.image
            if p.width*p.height < 40000: continue
            p = p.convert('RGB')
            if max(p.size) > 1500:
                f = 1500/max(p.size); p = p.resize((int(p.width*f), int(p.height*f)))
            im.replace(p, quality=60)
    except Exception as e:
        pass
for pg in r.pages:
    W = float(pg.mediabox.width); H = float(pg.mediabox.height)
    sc = 1.0
    s = STRIP * max(1.0, W/595)
    pg.add_transformation(Transformation().translate(-float(pg.mediabox.left), -float(pg.mediabox.bottom)))
    from pypdf.generic import RectangleObject
    for bx in ('mediabox','cropbox','trimbox','bleedbox','artbox'):
        setattr(pg,bx,RectangleObject([0,0,W,H+s]))
    new = pg
    b = io.BytesIO(); c = canvas.Canvas(b, pagesize=(W, H + s))
    c.setFillColorRGB(0.18, 0.23, 0.12); c.rect(0, H, W, s, fill=1, stroke=0)
    c.setFillColorRGB(0.82, 0.69, 0.25); c.rect(0, H, W, 1.5, fill=1, stroke=0)
    c.setFillColorRGB(0.96, 0.93, 0.80); c.setFont('Helvetica-Bold', s*0.42)
    c.drawCentredString(W/2, H + s*0.30, 'MISSION COMMISSION')
    L = s*0.82
    c.drawImage('/tmp/_logo.png', W - L - s*0.12, H + (s-L)/2, L, L, mask='auto', preserveAspectRatio=True)
    c.save(); b.seek(0)
    new.merge_page(PdfReader(b).pages[0])
    w.add_page(new)
w.compress_identical_objects(remove_identicals=True, remove_orphans=True)
for p in w.pages:
    try: p.compress_content_streams()
    except Exception: pass
w.add_metadata({'/Title':'Mission Commission - '+dst.split('/')[-1][:-4].replace('-',' ')})
w.write(dst)
