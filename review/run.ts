// Usage: node --experimental-strip-types review/run.ts <verbier folder> <cases with diffs> <folder with the code> <where to save>
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [verbier, cases, code, out] = process.argv.slice(2);
const { review, reviewer } = await import(join(verbier, 'server/review.ts'));
const todo = JSON.parse(readFileSync(cases, 'utf8')).filter((c: { key: string }) => !existsSync(join(out, `${c.key}.json`)));
mkdirSync(out, { recursive: true });
await Promise.all([1, 2, 3].map(async () => {
  for (let c = todo.shift(); c; c = todo.shift()) {
    const from = Date.now(), read = reviewer();
    let answer = '';
    try {
      const found = await review(join(code, c.key), c.diff, `${c.title}\n${c.says}`, async (f: string, b: string) => (answer = await read(f, b)));
      writeFileSync(join(out, `${c.key}.json`), JSON.stringify({ key: c.key, kind: c.kind, seconds: Math.round((Date.now() - from) / 1000), ...found, answer }, null, 1));
      console.log(c.key, c.kind, found.findings.length, 'findings');
    } catch (err) { console.log(c.key, 'did not finish:', (err as Error).message, answer.slice(0, 300)); }
  }
}));
