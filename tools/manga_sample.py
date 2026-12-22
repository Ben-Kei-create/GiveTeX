#!/usr/bin/env python3
"""マンガブースのサンプル作品（リーダーのお試し用・オリジナル）を SVG で描く。
python3 tools/manga_sample.py → manga/works/sample/001.svg 〜
本物の作品が入ったら、manga/works.js から sample を外してよい。"""
import pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / 'manga/works/sample'
W, H = 840, 1188
DEFS = ('<defs><pattern id="tone" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.6" fill="#999"/></pattern>'
        '<pattern id="tone2" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.9" fill="#555"/></pattern></defs>')
FONT = 'font-family="Hiragino Maru Gothic ProN, Hiragino Sans, Noto Sans JP, sans-serif"'

def page(n, body, bg='#fff'):
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{DEFS}'
         f'<rect width="{W}" height="{H}" fill="{bg}"/>{body}'
         f'<text x="{W/2}" y="{H-14}" fill="#999" font-size="18" {FONT} text-anchor="middle">{n}</text></svg>')
    (OUT / f'{n:03d}.svg').write_text(s, encoding='utf-8')

def panel(x, y, w, h, inner='', fill='#fff'):
    cid = f'c{x}_{y}'
    return (f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/><g clip-path="url(#{cid})">{inner}</g>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="#111" stroke-width="5"/>')

def tex(cx, cy, s=1.0, face='smile', arm=None):
    """オリジナルのキャラクター「テックス」：まるい頭に、アンテナと星"""
    k = lambda v: v * s
    eyes = {'smile': f'<path d="M{cx-k(30)} {cy-k(6)} q{k(10)} {k(-12)} {k(20)} 0 M{cx+k(10)} {cy-k(6)} q{k(10)} {k(-12)} {k(20)} 0" fill="none" stroke="#111" stroke-width="{k(5)}" stroke-linecap="round"/>',
            'dot': f'<circle cx="{cx-k(20)}" cy="{cy-k(6)}" r="{k(6)}" fill="#111"/><circle cx="{cx+k(20)}" cy="{cy-k(6)}" r="{k(6)}" fill="#111"/>',
            'wow': f'<circle cx="{cx-k(20)}" cy="{cy-k(8)}" r="{k(9)}" fill="#fff" stroke="#111" stroke-width="{k(4)}"/><circle cx="{cx+k(20)}" cy="{cy-k(8)}" r="{k(9)}" fill="#fff" stroke="#111" stroke-width="{k(4)}"/><circle cx="{cx-k(18)}" cy="{cy-k(6)}" r="{k(4)}" fill="#111"/><circle cx="{cx+k(22)}" cy="{cy-k(6)}" r="{k(4)}" fill="#111"/>',
            'sad': f'<path d="M{cx-k(30)} {cy-k(12)} q{k(10)} {k(10)} {k(20)} 0 M{cx+k(10)} {cy-k(12)} q{k(10)} {k(10)} {k(20)} 0" fill="none" stroke="#111" stroke-width="{k(5)}" stroke-linecap="round"/>'}[face]
    mouth = {'smile': f'<path d="M{cx-k(14)} {cy+k(18)} q{k(14)} {k(16)} {k(28)} 0" fill="#e2483d" stroke="#111" stroke-width="{k(4)}"/>',
             'dot': f'<path d="M{cx-k(10)} {cy+k(20)} h{k(20)}" stroke="#111" stroke-width="{k(4)}" stroke-linecap="round"/>',
             'wow': f'<ellipse cx="{cx}" cy="{cy+k(24)}" rx="{k(9)}" ry="{k(12)}" fill="#e2483d" stroke="#111" stroke-width="{k(4)}"/>',
             'sad': f'<path d="M{cx-k(12)} {cy+k(26)} q{k(12)} {k(-12)} {k(24)} 0" fill="none" stroke="#111" stroke-width="{k(4)}" stroke-linecap="round"/>'}[face]
    body = (f'<path d="M{cx-k(46)} {cy+k(150)} q{k(-6)} {k(-90)} {k(46)} {k(-96)} q{k(52)} {k(6)} {k(46)} {k(96)} z" fill="#ffd23f" stroke="#111" stroke-width="{k(5)}"/>'
            f'<text x="{cx}" y="{cy+k(118)}" font-size="{k(34)}" font-weight="900" {FONT} text-anchor="middle" fill="#111">G</text>')
    arms = ''
    if arm == 'up': arms = f'<path d="M{cx+k(40)} {cy+k(84)} l{k(46)} {k(-60)}" stroke="#111" stroke-width="{k(10)}" stroke-linecap="round"/>'
    if arm == 'point': arms = f'<path d="M{cx-k(40)} {cy+k(84)} l{k(-62)} {k(-14)}" stroke="#111" stroke-width="{k(10)}" stroke-linecap="round"/>'
    head = (f'<path d="M{cx} {cy-k(62)} v{k(-26)}" stroke="#111" stroke-width="{k(5)}"/><path d="M{cx} {cy-k(112)} l{k(7)} {k(14)} {k(15)} {k(2)} {k(-11)} {k(11)} {k(3)} {k(15)} {k(-14)} {k(-7)} {k(-14)} {k(7)} {k(3)} {k(-15)} {k(-11)} {k(-11)} {k(15)} {k(-2)} z" fill="#ff7a45" stroke="#111" stroke-width="{k(3)}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{k(62)}" fill="#fffdf6" stroke="#111" stroke-width="{k(5)}"/>'
            f'<ellipse cx="{cx-k(38)}" cy="{cy+k(14)}" rx="{k(10)}" ry="{k(6)}" fill="#ffb3a7"/><ellipse cx="{cx+k(38)}" cy="{cy+k(14)}" rx="{k(10)}" ry="{k(6)}" fill="#ffb3a7"/>')
    return body + arms + head + eyes + mouth

def bubble(x, y, w, h, lines, tail=None, size=30, shout=False):
    if shout:
        pts = []
        import math
        for i in range(24):
            a = i / 24 * 2 * math.pi; r = 1.0 if i % 2 == 0 else 0.82
            pts.append(f'{x + w/2 + math.cos(a)*w/2*r:.1f},{y + h/2 + math.sin(a)*h/2*r:.1f}')
        shape = f'<polygon points="{" ".join(pts)}" fill="#fff" stroke="#111" stroke-width="4"/>'
    else:
        shape = f'<ellipse cx="{x+w/2}" cy="{y+h/2}" rx="{w/2}" ry="{h/2}" fill="#fff" stroke="#111" stroke-width="4"/>'
    t = ''
    if tail:
        tx, ty = tail
        t = f'<path d="M{x+w/2-16} {y+h/2+h*0.3} L{tx} {ty} L{x+w/2+16} {y+h/2+h*0.3}" fill="#fff" stroke="#111" stroke-width="4"/><ellipse cx="{x+w/2}" cy="{y+h/2}" rx="{w/2-3}" ry="{h/2-3}" fill="#fff"/>'
    lh = size * 1.35; y0 = y + h/2 - (len(lines) - 1) * lh / 2 + size * 0.35
    txt = ''.join(f'<text x="{x+w/2}" y="{y0 + i*lh:.1f}" font-size="{size}" font-weight="700" {FONT} text-anchor="middle" fill="#111">{l}</text>' for i, l in enumerate(lines))
    return shape + t + txt

def speed(cx, cy, n=40, r0=120, r1=900, col='#111'):
    import math
    return ''.join(f'<path d="M{cx+math.cos(i/n*6.283)*r0:.0f} {cy+math.sin(i/n*6.283)*r0:.0f} L{cx+math.cos(i/n*6.283)*r1:.0f} {cy+math.sin(i/n*6.283)*r1:.0f}" stroke="{col}" stroke-width="{2 + (i % 3)}"/>' for i in range(n))

def shelf(x, y, w, books=0):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="14" fill="#8a5a33" stroke="#111" stroke-width="3"/>'
    cols = ['#e2483d', '#3b82f6', '#11a37f', '#ffd23f', '#a855f7']
    for i in range(books):
        s += f'<rect x="{x + 16 + i*34}" y="{y-120}" width="28" height="120" fill="{cols[i % 5]}" stroke="#111" stroke-width="3"/>'
    return s

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    # 1：表紙
    page(1, f'<rect width="{W}" height="{H}" fill="url(#tone)" opacity=".5"/>{speed(W/2, 640, 60, 230, 900, "#ddd")}'
            f'<rect x="60" y="70" width="{W-120}" height="200" fill="#111"/><text x="{W/2}" y="175" font-size="78" font-weight="900" {FONT} text-anchor="middle" fill="#fff">マンガブース</text>'
            f'<text x="{W/2}" y="238" font-size="40" font-weight="900" {FONT} text-anchor="middle" fill="#ffd23f">ができるまで</text>'
            f'{tex(W/2, 620, 2.2, "smile", "up")}'
            f'<rect x="60" y="{H-170}" width="{W-120}" height="96" fill="#fff" stroke="#111" stroke-width="5"/><text x="{W/2}" y="{H-112}" font-size="32" font-weight="700" {FONT} text-anchor="middle" fill="#111">リーダーのお試し用サンプル（6ページ）</text>', '#fffdf6')
    # 2
    page(2, panel(40, 40, 760, 470, shelf(120, 380, 600, 0) + tex(300, 230, 1.0, 'dot') + bubble(430, 90, 330, 150, ['本棚が', 'からっぽだ…'], (360, 210)))
         + panel(40, 530, 370, 610, f'<rect x="40" y="530" width="370" height="610" fill="url(#tone)" opacity=".6"/>' + tex(225, 900, 1.1, 'sad') + bubble(70, 570, 300, 150, ['マンガを', '置く場所が', 'ほしいな'], (210, 790), 28))
         + panel(430, 530, 370, 610, speed(615, 900, 30, 90, 500, '#bbb') + tex(615, 900, 1.15, 'wow') + bubble(450, 560, 330, 170, ['そうだ！', '作ろう！'], (600, 780), 36, True)))
    # 3
    page(3, panel(40, 40, 760, 330, ''.join(f'<rect x="{90+i*130}" y="110" width="100" height="150" rx="6" fill="#fff" stroke="#111" stroke-width="4"/><path d="M{100+i*130} 140 h80 M{100+i*130} 170 h80 M{100+i*130} 200 h60" stroke="#bbb" stroke-width="6"/>' for i in range(5))
                     + f'<text x="420" y="330" font-size="30" font-weight="700" {FONT} text-anchor="middle">カキカキ…　ペタペタ…</text>')
         + panel(40, 390, 760, 750, shelf(110, 900, 620, 5) + tex(560, 640, 1.2, 'smile', 'point') + bubble(80, 430, 380, 190, ['できた！', 'マンガの本棚！'], (480, 600), 34)
                 + bubble(470, 960, 300, 120, ['読みたい本を', 'タップしてね'], (560, 830), 26)))
    # 4
    page(4, panel(40, 40, 760, 520, f'<rect x="190" y="120" width="460" height="380" rx="20" fill="#222" stroke="#111" stroke-width="5"/><rect x="215" y="145" width="410" height="330" fill="#fff"/>'
                     f'<path d="M420 145 v330" stroke="#ccc" stroke-width="3"/><path d="M240 180 h150 M240 220 h150 M450 180 h150 M450 220 h150" stroke="#ddd" stroke-width="10"/>'
                     + bubble(470, 60, 300, 120, ['電子書籍みたいに', '読めるよ'], (520, 170), 26))
         + panel(40, 580, 370, 560, f'<path d="M80 860 l-0 0" /><polygon points="90,860 170,800 170,920" fill="#ff7a45" stroke="#111" stroke-width="4"/>'
                 f'<text x="225" y="1000" font-size="30" font-weight="900" {FONT} text-anchor="middle">左をタップで</text><text x="225" y="1045" font-size="30" font-weight="900" {FONT} text-anchor="middle">つぎへ</text>' + tex(290, 760, .8, 'smile'))
         + panel(430, 580, 370, 560, f'<polygon points="760,860 680,800 680,920" fill="#3b82f6" stroke="#111" stroke-width="4"/>'
                 f'<text x="615" y="1000" font-size="30" font-weight="900" {FONT} text-anchor="middle">右をタップで</text><text x="615" y="1045" font-size="30" font-weight="900" {FONT} text-anchor="middle">もどる</text>' + tex(550, 760, .8, 'dot')))
    # 5
    page(5, panel(40, 40, 760, 360, f'<rect x="40" y="40" width="760" height="360" fill="url(#tone2)" opacity=".25"/>' + tex(240, 230, 1.0, 'wow')
                     + bubble(380, 80, 380, 160, ['広い画面だと', '見開きになる！'], (300, 200), 30))
         + panel(40, 420, 760, 340, tex(600, 600, 1.0, 'smile') + bubble(80, 470, 420, 170, ['ダブルタップで', 'ズームもできる'], (520, 590), 30))
         + panel(40, 780, 760, 360, tex(200, 960, 1.0, 'smile', 'up') + bubble(330, 820, 430, 170, ['とちゅうでやめても', '続きから読めるよ'], (260, 930), 28)))
    # 6
    page(6, panel(40, 40, 760, 1100, speed(W/2, 600, 70, 260, 1000, '#ccc') + tex(W/2, 600, 2.0, 'smile', 'up')
                     + bubble(150, 110, 540, 200, ['マンガブース、', 'オープン！'], (380, 380), 50, True)
                     + f'<text x="{W/2}" y="1060" font-size="44" font-weight="900" {FONT} text-anchor="middle">おしまい</text>'))
    print('ok', len(list(OUT.glob('*.svg'))))

if __name__ == '__main__':
    main()
