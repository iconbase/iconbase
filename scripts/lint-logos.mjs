// 量自绘那批图标 —— 审美那族规则(vlint --scope logo)。
//
// 为什么只量自绘:第三方的东西是原样搬来的,条款不许改 —— 量了也改不得,
// 报出来只是噪声。
//
// 为什么要有这一步:图标好不好认,24px 的格子里说了算(占没占满、摆正没、
// 细节多不多、颜色杂不杂、笔画细不细)。这些能量,就不该等到人肉眼看才发现。
//
// 用法:node scripts/lint-logos.mjs        (需要 vlint 在 PATH 上: npm i -g visionlint)
import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('..', import.meta.url).pathname;
const ICONS = join(ROOT, 'icons');
const CATS = JSON.parse(readFileSync(join(ROOT, 'cats.json'), 'utf8'));
const selfCats = Object.entries(CATS)
  .filter(([, v]) => String(v.source || '').includes('自绘'))
  .map(([k]) => k);

if (!selfCats.length) {
  console.error('cats.json 里没有自绘分类 —— 查一下出处那一栏的写法');
  process.exit(1);
}

// 版本钉死 —— PATH 上的 vlint 可能是个旧版,数就不一样(踩过:全局是 0.3.3,
// 报出来的色相问题比 0.5.2 多一大截)。CI 里 npm i -g visionlint@0.5.2 装的就是它,
// npx 会直接用它。
const VLINT = ['npx', '-y', 'visionlint@0.5.2'];
// 豁免清单:多色相但那是故意的(流程图的节点、分子模型的原子、调色盘的颜料)
const IGNORE_FILE = join(ROOT, 'lint-ignore.json');

const problems = [];
let total = 0;

for (const cat of selfCats) {
  const dir = join(ICONS, cat);
  let out;
  try {
    out = execFileSync(VLINT[0], [...VLINT.slice(1), 'check', dir, '--scope', 'logo',
                                   '--at', '24', '--json', '--ignore', IGNORE_FILE], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (e) {
    // vlint 有 error 级的问题时会以非零码退出 —— 那正是我们要报的
    out = e.stdout;
    if (!out) {
      console.error(`量 ${cat} 失败:${e.message}`);
      process.exit(2);
    }
  }
  let report;
  try {
    report = JSON.parse(out);
  } catch {
    console.error(`量 ${cat}: 输出不是 JSON`);
    process.exit(2);
  }
  for (const r of report.reports || []) {
    total++;
    for (const f of r.findings || []) {
      problems.push({ file: relative(ROOT, r.file), rule: f.rule, level: f.level, message: f.message });
    }
  }
}

const byRule = {};
for (const p of problems) (byRule[p.rule] ||= []).push(p.file);
const errors = problems.filter((p) => p.level === 'error');

console.log(`量了 ${total} 枚自绘图标,${problems.length} 处问题`);
for (const [rule, files] of Object.entries(byRule)) {
  console.log(`  ${rule}: ${files.length}`);
}
if (problems.length) {
  console.log('');
  for (const p of problems.slice(0, 60)) console.log(`  [${p.level}] ${p.file}  ${p.rule}  ${p.message}`);
  if (problems.length > 60) console.log(`  …… 还有 ${problems.length - 60} 处`);
}

// error 是硬错(图形出了画布)—— 裁切时会少一截
if (errors.length) {
  console.error(`\n有 ${errors.length} 处硬错(图形出了画布)—— 裁切时会少一截,得改:`);
  for (const e of errors) console.error(`  ${e.file}`);
  if (process.env.LINT_LOGOS_STRICT) process.exit(1);
  console.error('(CI 已设 LINT_LOGOS_STRICT —— 这里会失败并卡住)');
}
