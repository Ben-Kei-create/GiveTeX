// GitHub Actions の「ゲームの自動プレイ確認」の結果を、ジョブのログから取り出す（gh が使える環境で）。
//   node tools/verify/fetch-run.mjs <run id> [出力フォルダ（既定 verify-run）]
// 各ジョブの report.md と画面（.jpg）を <出力>/<ジョブ名>/ に置く。
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const [run, outArg] = process.argv.slice(2);
if (!run) { console.error('使い方：node tools/verify/fetch-run.mjs <run id> [出力フォルダ]'); process.exit(2); }
const out = path.resolve(outArg || 'verify-run');
const repo = process.env.VERIFY_REPO || 'Ben-Kei-create/givetex';
const gh = (p) => execFileSync('gh', ['api', p], { maxBuffer: 512 * 1024 * 1024 }).toString();
const jobs = JSON.parse(gh(`repos/${repo}/actions/runs/${run}/jobs?per_page=50`)).jobs;
for (const j of jobs) {
  const name = j.name.replace(/[\\/:*?"<>|（）() ]+/g, '_').replace(/_+$/, '');
  const dir = path.join(out, name); fs.mkdirSync(dir, { recursive: true });
  let log = '';
  try { log = gh(`repos/${repo}/actions/jobs/${j.id}/logs`); } catch (e) { console.log(`${j.name}：ログなし（${j.status}）`); continue; }
  const report = [], parts = {};
  for (const raw of log.split('\n')) {
    const l = raw.replace(/^\S+Z /, '');
    if (l.startsWith('@@REPORT ')) report.push(l.slice(9));
    else if (l.startsWith('@@SHOT ')) {
      const [, rel, pos, data] = l.match(/^@@SHOT (\S+) (\d+\/\d+) (\S*)$/) || [];
      if (!rel) continue;
      const [i, n] = pos.split('/').map(Number);
      (parts[rel] = parts[rel] || { n, chunks: [] }).chunks[i - 1] = data;
    }
  }
  fs.writeFileSync(path.join(dir, 'report.md'), report.join('\n'));
  let k = 0;
  for (const [rel, p] of Object.entries(parts)) {
    if (p.chunks.filter(Boolean).length !== p.n) continue;
    const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, Buffer.from(p.chunks.join(''), 'base64')); k++;
  }
  console.log(`${j.name}：${j.conclusion || j.status}、画面 ${k}枚 → ${dir}`);
}
