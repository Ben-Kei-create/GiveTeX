#!/usr/bin/env python3
"""ホームの「開発アクティビティ」用に、オーナーの GitHub の全リポジトリのコミット数を日ごとに数える。

- 数えるリポジトリ：tools/gh_repos.txt（1行に1つ。オーナーのリポジトリ名）。新しいリポジトリができたら足す。
- 中身は取らず、コミットの記録だけを取ってくる（git clone --bare --filter=tree:0）。置き場所はリポジトリの外（~/.cache/givetex-gh）。
- 数えるのは各リポジトリのいつものブランチ（HEAD）の、この1年ぶんのコミット。マージと、自動更新ボットのコミットはのぞく。
- 結果は tools/gh_activity.json（{"YYYY-MM-DD": 数}）。build_retro.py がこれを読んでホームに描く。
- 出すのは日ごとの数だけ。リポジトリ名・コミットのメッセージ・名前などは json に入れない。
使い方：python3 tools/gh_activity.py
"""
import collections, datetime, json, os, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

R = pathlib.Path(__file__).resolve().parent.parent
OWNER = 'Ben-Kei-create'
CACHE = pathlib.Path(os.environ.get('GT_GH_CACHE', pathlib.Path.home() / '.cache' / 'givetex-gh'))
BOTS = {'GiveTex 自動更新', 'GiveTex Deploy', 'github-actions[bot]', 'dependabot[bot]'}

def sync(name):
    d = CACHE / (name + '.git')
    url = f'https://github.com/{OWNER}/{name}.git'
    if d.exists():
        # 以前の取り方（+HEAD:HEAD）で「HEAD」という名前のブランチができていたら消す（あると最新が読めない）
        subprocess.run(['git', '-C', str(d), 'update-ref', '-d', 'refs/heads/HEAD'], capture_output=True)
        r = subprocess.run(['git', '-C', str(d), 'fetch', '-q', '--prune', '--filter=tree:0', 'origin', '+refs/heads/*:refs/heads/*'], capture_output=True)
        return name, r.returncode == 0
    r = subprocess.run(['git', 'clone', '-q', '--bare', '--filter=tree:0', url, str(d)], capture_output=True)
    return name, r.returncode == 0

def main():
    names = [l.strip() for l in (R / 'tools/gh_repos.txt').read_text().splitlines() if l.strip() and not l.startswith('#')]
    CACHE.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(8) as ex: res = list(ex.map(sync, names))
    bad = [n for n, ok in res if not ok]
    since = (datetime.date.today() - datetime.timedelta(days=380)).isoformat()
    days = collections.Counter(); n_repo = 0
    for n, ok in res:
        if not ok: continue
        out = subprocess.run(['git', '-C', str(CACHE / (n + '.git')), 'log', 'HEAD', '--no-merges', f'--since={since}', '--format=%ad%x09%an', '--date=format-local:%Y-%m-%d'],
                             capture_output=True, text=True, env={**os.environ, 'TZ': 'Asia/Tokyo'}).stdout
        c = 0
        for line in out.splitlines():
            d, _, who = line.partition('\t')
            if who in BOTS: continue
            days[d] += 1; c += 1
        n_repo += c > 0
    if not days: sys.exit('数えられませんでした（ネットワークを確かめてください）')
    (R / 'tools/gh_activity.json').write_text(json.dumps(dict(sorted(days.items())), ensure_ascii=False))
    print(f'リポジトリ {len(names)} 個（コミットあり {n_repo}）／ この期間 {sum(days.values())} コミット', ('／ 取れなかった: ' + ', '.join(bad)) if bad else '')

if __name__ == '__main__':
    main()
