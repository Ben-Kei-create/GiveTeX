# QR コードの SVG を作る（外部ライブラリなし・バイト方式・バージョン6まで）。
# 使い方: python3 tools/make_qr.py "https://..." M [バージョン] [色] > 出力.svg
# 2026-12-13 assets/meishi/qr.svg（v2-M）と qr-card.svg（v3-M）に1マス残らず一致することを確認ずみ。
# 複数ブロックになる組み合わせ（v4-M など）は未検証なので、1ブロックで収まる L などを使う。
import sys
ECC_CW = {'L':[-1,7,10,15,20,26,18,20,24,30,18],'M':[-1,10,16,26,18,24,16,18,22,22,26],
          'Q':[-1,13,22,18,26,18,24,18,22,20,24],'H':[-1,17,28,22,16,22,28,26,26,24,28]}
NBLK = {'L':[-1,1,1,1,1,1,2,2,2,2,4],'M':[-1,1,1,1,2,2,4,4,4,5,5],
        'Q':[-1,1,1,2,2,4,4,6,6,8,8],'H':[-1,1,1,2,4,4,4,5,6,8,8]}
FMT = {'L':1,'M':0,'Q':3,'H':2}
def raw_modules(v):
    r=(16*v+128)*v+64
    if v>=2:
        n=v//7+2; r-=(25*n-10)*n-55
        if v>=7: r-=36
    return r
def data_cw(v,e): return raw_modules(v)//8-ECC_CW[e][v]*NBLK[e][v]
def gf_mul(x,y):
    z=0
    for i in range(7,-1,-1):
        z=(z<<1)^((z>>7)*0x11D); z^=((y>>i)&1)*x
    return z&0xFF
def rs_div(deg):
    r=[0]*(deg-1)+[1]; root=1
    for _ in range(deg):
        for j in range(deg):
            r[j]=gf_mul(r[j],root)
            if j+1<deg: r[j]^=r[j+1]
        root=gf_mul(root,2)
    return r
def rs_rem(data,div):
    res=[0]*len(div)
    for b in data:
        f=b^res.pop(0); res.append(0)
        for i,c in enumerate(div): res[i]^=gf_mul(c,f)
    return res
def align_pos(v):
    if v==1: return []
    n=v//7+2; step=(v*8+n*3+5)//(n*4-4)*2
    res=[v*4+10-i*step for i in range(n-1)]; res.append(6); return res[::-1]
def encode(text,e,v=None):
    data=text.encode('utf-8')
    for ver in range(1,11):
        if v and ver!=v: continue
        cap=data_cw(ver,e)*8
        ccbits=8 if ver<10 else 16
        if 4+ccbits+len(data)*8<=cap: v=ver; break
    bits=[]
    def ap(val,n): bits.extend((val>>i)&1 for i in range(n-1,-1,-1))
    ap(4,4); ap(len(data),8 if v<10 else 16)
    for b in data: ap(b,8)
    cap=data_cw(v,e)*8
    ap(0,min(4,cap-len(bits)))
    ap(0,(8-len(bits)%8)%8)
    pad=0xEC
    while len(bits)<cap: ap(pad,8); pad^=0xEC^0x11
    cws=[int(''.join(map(str,bits[i:i+8])),2) for i in range(0,len(bits),8)]
    nb=NBLK[e][v]; ecl=ECC_CW[e][v]; raw=raw_modules(v)//8
    nshort=nb-raw%nb; shortlen=raw//nb
    div=rs_div(ecl); blocks=[]; k=0
    for i in range(nb):
        dl=shortlen-ecl+(0 if i<nshort else 1)
        d=cws[k:k+dl]; k+=dl
        ec=rs_rem(d,div)
        if i<nshort: d=d+[None]
        blocks.append(d+ec)
    out=[]
    for i in range(len(blocks[0])):
        for j,b in enumerate(blocks):
            if i!=shortlen-ecl or j>=nshort: out.append(b[i])
    size=v*4+17
    M=[[0]*size for _ in range(size)]; F=[[False]*size for _ in range(size)]
    def sf(x,y,d): M[y][x]=1 if d else 0; F[y][x]=True
    for i in range(size): sf(6,i,i%2==0); sf(i,6,i%2==0)
    def finder(x,y):
        for dy in range(-4,5):
            for dx in range(-4,5):
                xx,yy=x+dx,y+dy
                if 0<=xx<size and 0<=yy<size:
                    dist=max(abs(dx),abs(dy)); sf(xx,yy,dist not in (2,4))
    finder(3,3); finder(size-4,3); finder(3,size-4)
    ap_=align_pos(v); na=len(ap_)
    for i in range(na):
        for j in range(na):
            if (i==0 and j==0) or (i==0 and j==na-1) or (i==na-1 and j==0): continue
            for dy in range(-2,3):
                for dx in range(-2,3): sf(ap_[i]+dx,ap_[j]+dy,max(abs(dx),abs(dy))!=1)
    def draw_format(mask):
        d=FMT[e]<<3|mask; rem=d
        for _ in range(10): rem=(rem<<1)^((rem>>9)*0x537)
        b=(d<<10|rem)^0x5412
        g=lambda i:(b>>i)&1
        for i in range(6): sf(8,i,g(i))
        sf(8,7,g(6)); sf(8,8,g(7)); sf(7,8,g(8))
        for i in range(9,15): sf(14-i,8,g(i))
        for i in range(8): sf(size-1-i,8,g(i))
        for i in range(8,15): sf(8,size-15+i,g(i))
        sf(8,size-8,1)
    draw_format(0)
    if v>=7: raise SystemExit('version>=7 not supported')
    allbits=[]
    for c in out:
        allbits.extend((c>>i)&1 for i in range(7,-1,-1))
    i=0; right=size-1
    while right>=1:
        if right==6: right=5
        for vert in range(size):
            for j in range(2):
                x=right-j; up=((right+1)&2)==0
                y=size-1-vert if up else vert
                if not F[y][x] and i<len(allbits):
                    M[y][x]=allbits[i]; i+=1
        right-=2
    assert i==len(allbits)
    MASKS=[lambda x,y:(x+y)%2==0,lambda x,y:y%2==0,lambda x,y:x%3==0,lambda x,y:(x+y)%3==0,
           lambda x,y:(x//3+y//2)%2==0,lambda x,y:x*y%2+x*y%3==0,lambda x,y:(x*y%2+x*y%3)%2==0,
           lambda x,y:((x+y)%2+x*y%3)%2==0]
    def apply(m):
        for y in range(size):
            for x in range(size):
                if not F[y][x] and MASKS[m](x,y): M[y][x]^=1
    def penalty():
        p=0
        for rows in (M,[list(c) for c in zip(*M)]):
            for r in rows:
                run=1
                for k in range(1,size):
                    if r[k]==r[k-1]:
                        run+=1
                        if run==5: p+=3
                        elif run>5: p+=1
                    else: run=1
                s=''.join(map(str,r))
                for pat in ('10111010000','00001011101'):
                    st=s.find(pat)
                    while st!=-1: p+=40; st=s.find(pat,st+1)
        for y in range(size-1):
            for x in range(size-1):
                if M[y][x]==M[y][x+1]==M[y+1][x]==M[y+1][x+1]: p+=3
        dark=sum(map(sum,M)); total=size*size
        k=(abs(dark*20-total*10)+total-1)//total-1
        p+=k*10; return p
    import os
    best=None
    for m in range(8):
        apply(m); draw_format(m); pen=penalty()
        if os.environ.get("QRMASK"): pen = 0 if m==int(os.environ["QRMASK"]) else 1
        if best is None or pen<best[0]: best=(pen,m)
        apply(m)
    apply(best[1]); draw_format(best[1])
    return M,v,best[1]
def svg(M,fg,quiet=2):
    n=len(M)+quiet*2
    parts=[]
    for y,r in enumerate(M):
        for x,c in enumerate(r):
            if c: parts.append('M%d %dh1v1h-1z'%(x+quiet,y+quiet))
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" shape-rendering="crispEdges">'
            '<rect width="%d" height="%d" fill="#fff"/><path fill="%s" d="%s"/></svg>')%(n,n,n,n,fg,''.join(parts))
if __name__=='__main__':
    t,e=sys.argv[1],sys.argv[2]; v=int(sys.argv[3]) if len(sys.argv)>3 and sys.argv[3] else None
    M,v,m=encode(t,e,v)
    sys.stderr.write('version %d mask %d\n'%(v,m))
    print(svg(M,sys.argv[4] if len(sys.argv)>4 else '#0b1a24'))
