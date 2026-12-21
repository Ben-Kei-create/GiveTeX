#!/usr/bin/env python3
"""マンガブースに作品を足す。
使い方：
  <PIL 入りの python> tools/manga_add.py <id> "<タイトル>" <ページ画像のフォルダ> [--ltr] [--no-first-single] [--author 名前] [--desc 紹介文] [--tags a,b] [--single 2,21]
- フォルダの画像（jpg・png・webp）を名前順に並べて、1ページ目から順に使う。
- 読みやすさと軽さのバランス：長い辺を 1400px までに縮め、WebP（品質 70）にする。1ページ 100〜250KB くらい。
- manga/works/<id>/001.webp 〜 に置き、manga/works.js のいちばん上に1件足す（同じ id があれば入れかえ）。
- 画像のメタデータ（撮影情報など）は書き出さない。"""
import argparse, json, pathlib, re, sys
from PIL import Image, ImageOps

R = pathlib.Path(__file__).resolve().parent.parent
LONG = 1400
Q = 70

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('id'); ap.add_argument('title'); ap.add_argument('src')
    ap.add_argument('--ltr', action='store_true'); ap.add_argument('--no-first-single', action='store_true')
    ap.add_argument('--author', default='GiveTex'); ap.add_argument('--desc', default=''); ap.add_argument('--tags', default='オリジナル')
    ap.add_argument('--date', default=None)
    ap.add_argument('--single', default='', help='見開きでも1枚で出すページ（1から数える、カンマ区切り）')
    a = ap.parse_args()
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,40}', a.id): sys.exit('id は英小文字・数字・ハイフンで')
    src = sorted(p for p in pathlib.Path(a.src).iterdir() if p.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp'))
    if not src: sys.exit('画像が見つかりません')
    out = R / 'manga/works' / a.id; out.mkdir(parents=True, exist_ok=True)
    for old in out.glob('*.webp'): old.unlink()
    pages, size, wh = [], 0, None
    for i, p in enumerate(src, 1):
        im = ImageOps.exif_transpose(Image.open(p)).convert('RGB')
        s = min(1, LONG / max(im.size)); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS) if s < 1 else im
        f = out / f'{i:03d}.webp'; im.save(f, 'WEBP', quality=Q, method=6)
        size += f.stat().st_size; pages.append(f'/manga/works/{a.id}/{f.name}'); wh = wh or im.size
    import datetime
    entry = {'id': a.id, 'title': a.title, 'author': a.author, 'tags': [t for t in a.tags.split(',') if t], 'desc': a.desc,
             'date': a.date or datetime.date.today().isoformat(), 'dir': 'ltr' if a.ltr else 'rtl', 'firstSingle': not a.no_first_single,
             'w': wh[0], 'h': wh[1], 'cover': pages[0], 'pages': pages}
    if a.single: entry['single'] = sorted(int(x) - 1 for x in a.single.split(',') if x.strip())
    js = R / 'manga/works.js'; t = js.read_text()
    body = '  ' + json.dumps(entry, ensure_ascii=False)
    t = re.sub(r'\n  \{"id": "' + re.escape(a.id) + r'".*?\},?(?=\n)', '', t)  # 同じ id の古い行を消す
    t = t.replace('window.MANGA = [\n', 'window.MANGA = [\n' + body + ',\n', 1)
    js.write_text(t)
    print(f'{a.id}: {len(pages)} ページ・合計 {size // 1024} KB（1ページ平均 {size // len(pages) // 1024} KB）→ manga/works.js に追加')

if __name__ == '__main__':
    main()
