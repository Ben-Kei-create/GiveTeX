// 結果をジョブのログに書き出す（成果物の zip を落とせない環境でも、ログから画面を取り出せるように）。
//   node tools/verify/dump.mjs verify-out
// ログの中身：report.md と、画面1枚ずつの base64（@@SHOT 名前 番号/総数 文字列）。取り出しは fetch-run.mjs。
import fs from 'node:fs';
import path from 'node:path';
const dir = path.resolve(process.argv[2] || 'verify-out');
const rep = path.join(dir, 'report.md');
if (fs.existsSync(rep)) for (const l of fs.readFileSync(rep, 'utf8').split('\n')) console.log('@@REPORT ' + l);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const CH = 6000;
for (const f of walk(dir).filter((f) => f.endsWith('.jpg'))) {
  const rel = path.relative(dir, f), b = fs.readFileSync(f).toString('base64'), n = Math.ceil(b.length / CH);
  for (let i = 0; i < n; i++) console.log(`@@SHOT ${rel} ${i + 1}/${n} ${b.slice(i * CH, (i + 1) * CH)}`);
}
