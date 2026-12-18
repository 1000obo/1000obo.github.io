"""
Prepares the character sprite sheets for the game.

  python tools/make_character.py path/to/Amelia_idle_anim_16x16.png path/to/Amelia_run_16x16.png

Each sheet is 24 frames of 16 x 32 px, in the order: right x6, up x6, left x6, down x6.
The script:
  1. lightens the skin tones (SKIN below; edit to taste, or empty it to keep the original),
  2. turns the slate-blue outline black so it matches the furniture,
  3. writes assets/character/amelia_idle.png and amelia_run.png,
  4. writes the matching hover outlines (amelia_*_outline.png, 22 x 38 px per frame).
To use a different character, pass its idle and run sheets (same layout) instead.
"""
import os,sys
from PIL import Image
import numpy as np
from scipy import ndimage
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'assets','character')
SKIN={(191,139,120):(250,222,204),(181,121,114):(236,192,176),(170,94,86):(232,150,146),(167,122,103):(232,196,176),
      (58,58,80):(0,0,0)}   # last entry: outline colour -> black
FW,FH,PAD=16,32,3
CROSS=np.array([[0,1,0],[1,1,1],[0,1,0]])
def process(src,name):
    a=np.array(Image.open(src).convert('RGBA'))
    for s,d in SKIN.items():
        m=(a[:,:,0]==s[0])&(a[:,:,1]==s[1])&(a[:,:,2]==s[2]);a[m,:3]=d
    Image.fromarray(a).save(os.path.join(OUT,f'amelia_{name}.png'))
    alpha=a[:,:,3]>0;n=a.shape[1]//FW;PW,PH=FW+2*PAD,FH+2*PAD
    out=np.zeros((PH,n*PW,4),np.uint8)
    for f in range(n):
        m=np.zeros((PH,PW),bool);m[PAD:PAD+FH,PAD:PAD+FW]=alpha[:,f*FW:(f+1)*FW]
        d1=ndimage.binary_dilation(m,CROSS);d2=ndimage.binary_dilation(d1,CROSS);d3=ndimage.binary_dilation(d2,CROSS)
        blk=out[:,f*PW:(f+1)*PW];blk[d2&~d1]=(255,225,77,255);blk[d3&~d2]=(0,0,0,255)
    Image.fromarray(out).save(os.path.join(OUT,f'amelia_{name}_outline.png'))
if __name__=='__main__':
    if len(sys.argv)!=3: sys.exit(__doc__)
    os.makedirs(OUT,exist_ok=True)
    process(sys.argv[1],'idle');process(sys.argv[2],'run');print('Character written to',OUT)
