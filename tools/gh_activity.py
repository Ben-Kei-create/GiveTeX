#!/usr/bin/env python3
"""ホームの「開発アクティビティ」用に、オーナーの GitHub の全リポジトリのコミット数を日ごとに数える。

- 数えるリポジトリ：tools/gh_repos.txt（1行に1つ。オーナーのリポジトリ名）。新しいリポジトリができたら足す。
- 中身は取らず、コミットの記録だけを取ってくる（git clone --bare --filter=tree:0）。置き場所はリポジトリの外（~/.cache/givetex-gh）。
- 数えるのは各リポジトリのいつものブランチ（HEAD）の、この1年ぶんのコミット。マージと、自動更新ボットのコミットはのぞく。
- 結果は tools/gh_activity.json（{"YYYY-MM-DD": 数}）。build_retro.py がこれを読んでホームに描く。
- 出すのは日ごとの数だけ。リポジトリ名・コミットのメッセージ・名前などは json に入れない。
使い方：python3 tools/gh_activity.py
  --discover   この1年につくられた公開リポジトリのうち、gh_repos.txt にないものを足す（GitHub の公開 API。環境変数 GITHUB_TOKEN があれば使う）
  --recent N   ここ N 日ぶんだけ数え直し、それより前の日は今の json のまま残す（毎朝の自動更新はこれ。取れないリポジトリがあっても古い記録が減らない）
"""
import collections, datetime, json, os, pathlib, subprocess, sys, urllib.request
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

def discover(names):
    """この1年につくられた公開リポジトリ（フォークはのぞく）で、まだ一覧にないものを gh_repos.txt の末尾に足す"""
    have = {n.lower() for n in names}
    since = (datetime.date.today() - datetime.timedelta(days=380)).isoformat()
    head = {'Accept': 'application/vnd.github+json', 'User-Agent': 'givetex-gh-activity'}
    if os.environ.get('GITHUB_TOKEN'): head['Authorization'] = 'Bearer ' + os.environ['GITHUB_TOKEN']
    add = []
    for page in range(1, 11):
        req = urllib.request.Request(f'https://api.github.com/users/{OWNER}/repos?type=owner&sort=created&direction=desc&per_page=100&page={page}', headers=head)
        with urllib.request.urlopen(req, timeout=30) as r: repos = json.load(r)
        for x in repos:
            if x.get('private') or x.get('fork') or x['created_at'][:10] < since: continue
            if x['name'].lower() not in have: add.append(x['name']); have.add(x['name'].lower())
        if len(repos) < 100 or repos[-1]['created_at'][:10] < since: break
    if add:
        f = R / 'tools/gh_repos.txt'
        f.write_text(f.read_text().rstrip('\n') + '\n' + '\n'.join(add) + '\n')
        print('一覧に足したリポジトリ:', ', '.join(add))
    return names + add

def main():
    args = sys.argv[1:]
    recent = int(args[args.index('--recent') + 1]) if '--recent' in args else 0
    names, seen = [], set()
    for l in (R / 'tools/gh_repos.txt').read_text().splitlines():  # 同じ名前が2回あっても1回だけ数える
        l = l.strip()
        if l and not l.startswith('#') and l.lower() not in seen: names.append(l); seen.add(l.lower())
    if '--discover' in args:
        try: names = discover(names)
        except Exception as e: print('新しいリポジトリの確認はとばしました:', e)
    CACHE.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(8) as ex: res = list(ex.map(sync, names))
    bad = [n for n, ok in res if not ok]
    today = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=9)).date()  # 日本の日付
    since = (today - datetime.timedelta(days=recent or 380)).isoformat()
    days = collections.Counter(); n_repo = 0
    for n, ok in res:
        if not ok: continue
        out = subprocess.run(['git', '-C', str(CACHE / (n + '.git')), 'log', 'HEAD', '--no-merges', f'--since={since} 00:00:00', '--format=%ad%x09%an', '--date=format-local:%Y-%m-%d'],
                             capture_output=True, text=True, env={**os.environ, 'TZ': 'Asia/Tokyo'}).stdout
        c = 0
        for line in out.splitlines():
            d, _, who = line.partition('\t')
            if who in BOTS: continue
            days[d] += 1; c += 1
        n_repo += c > 0
    if not days: sys.exit('数えられませんでした（ネットワークを確かめてください）')
    fresh = sum(days.values())
    if recent:  # 数え直した日より前は今の記録のまま
        try: old = json.loads((R / 'tools/gh_activity.json').read_text())
        except Exception: old = {}
        days = collections.Counter({**{k: v for k, v in old.items() if k < since}, **days})
    (R / 'tools/gh_activity.json').write_text(json.dumps(dict(sorted(days.items())), ensure_ascii=False))
    print(f'リポジトリ {len(names)} 個（コミットあり {n_repo}）／ {since} から {fresh} コミット', ('／ 取れなかった: ' + ', '.join(bad)) if bad else '')

if __name__ == '__main__':
    main()
