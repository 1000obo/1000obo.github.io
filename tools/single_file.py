"""
Bundles the whole site into ONE self-contained HTML file (images embedded).
  python tools/single_file.py  ->  dist/index.html
Handy for sharing a single file; for editing, keep using the normal folder.
"""
import os,re,base64,glob,json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(os.path.join(ROOT,p),encoding='utf-8').read()
html=rd('index.html')
MIME={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.mp4':'video/mp4','.webm':'video/webm'}
assets={os.path.relpath(f,ROOT).replace(os.sep,'/'):f'data:{MIME[os.path.splitext(f)[1].lower()]};base64,'+base64.b64encode(open(f,'rb').read()).decode()
        for f in glob.glob(os.path.join(ROOT,'assets','**','*'),recursive=True) if os.path.splitext(f)[1].lower() in MIME}
html=html.replace('<link rel="stylesheet" href="css/style.css">','<style>\n'+rd('css/style.css')+'</style>')
def inline(m):
    return '<script>\n'+rd(m.group(1))+'</script>'
html=html.replace('<script src="assets/room/room.js"></script>','<script>window.ASSETS='+json.dumps(assets)+';</script>\n<script src="assets/room/room.js"></script>',1)
html=re.sub(r'<script src="([^"]+)"></script>',inline,html)
os.makedirs(os.path.join(ROOT,'dist'),exist_ok=True)
open(os.path.join(ROOT,'dist','index.html'),'w',encoding='utf-8').write(html)
print('Wrote dist/index.html',len(html)//1024,'KB')
