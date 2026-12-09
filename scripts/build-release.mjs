// 打出 release 的资产 —— 给不依赖站点的工具(CLI、agent)用。
//
// 为什么是 release:iconbase/iconbase 是资源库,资源库发布版本。
// 工具认「latest release 的固定链接」就能自己取到数据,不依赖站点活着,
// 也不必知道哪个 commit —— https://github.com/iconbase/iconbase/releases/latest/download/<资产名>
//
// 产出(dist-release/):
//   index.json          分类与每类多少枚
//   names.zh.json       id → 中文名
//   search-index.json   id → 英文名(搜索用)
//   concepts.json       语义表:别名 / 跨厂商归一 / 关键词
//   cat-<分类>.tar.gz   该分类的图标本体(逐个文件)
//   <原样的小表>        keywords/modifiers/aliases/compose/catalog 等
//
// 用法:node scripts/build-release.mjs [--out dist-release]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const args = process.argv.slice(2);
const OUT = path.resolve(ROOT, args.includes('--out') ? args[args.indexOf('--out') + 1] : 'dist-release');

const readJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const exists = (f) => fs.existsSync(path.join(ROOT, f));

// ---- 读源 ----
const CATS = readJson('cats.json');
const VERSIONS = exists('versions.json') ? readJson('versions.json') : {};

/** catalog.tsv → id → {zh, en}。行是具体版本的键(`infra/v0:api`)。 */
const catalog = new Map();
for (const line of fs.readFileSync(path.join(ROOT, 'catalog.tsv'), 'utf8').split('\n')) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const [id, zh, en] = t.split('\t');
  if (id && zh && en) catalog.set(id, { zh: zh.trim(), en: en.trim() });
}

/**
 * 图标本体 → 每个分类一份。
 * 键有两形:具体版本(`infra/v0:api`)与别名(`infra:api`,指向该分类当前推荐的版本)。
 * 别名由构建生成 —— catalog.tsv 里不写别名(写了 check.mjs 会报错)。
 */
const icons = new Map(); // 分类 → [{id, file, viewBox}]
const aliasOf = (id) => {
  const cut = id.indexOf(':');
  const left = id.slice(0, cut);
  const slash = left.lastIndexOf('/');
  if (slash < 0) return id;
  const cat = left.slice(0, slash);
  const rec = VERSIONS[cat];
  return rec ? `${cat}:${id.slice(cut + 1)}` : id;
};

for (const cat of fs.readdirSync(path.join(ROOT, 'icons'))) {
  const dir = path.join(ROOT, 'icons', cat);
  if (!fs.statSync(dir).isDirectory()) continue;
  const list = [];
  const walk = (d, prefix = '') => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p, `${prefix}${e.name}/`);
      else if (e.name.endsWith('.svg')) {
        const raw = fs.readFileSync(p, 'utf8');
        const vb = raw.match(/viewBox="([^"]+)"/)?.[1] || '0 0 24 24';
        const concept = e.name.slice(0, -4);
        list.push({
          id: prefix ? `${cat}/${prefix.replace(/\/$/, '')}:${concept}` : `${cat}:${concept}`,
          file: path.relative(ROOT, p),
          viewBox: vb,
          concrete: prefix ? `${cat}/${prefix.replace(/\/$/, '')}:${concept}` : `${cat}:${concept}`,
        });
      }
    }
  };
  walk(dir);
  if (list.length) icons.set(cat, list);
}

// ---- 名与搜索索引(用别名键) ----
// 词表(关键词/别名/百搭词)记的是**具体版本键**(`ai/v0:agent`),
// 搜索索引用的是**别名键**(`ai:agent`,指向该分类当前推荐的版本)。
// 两边对不上就会漏 —— 所以先记一张 具体键 → 别名键 的表,查词表时用它换。
const concreteToAlias = new Map();
const names = {};
const search = [];
for (const [cat, list] of icons) {
  for (const it of list) {
    const key = aliasOf(it.concrete);
    concreteToAlias.set(it.concrete, key);
    const row = catalog.get(it.concrete) || catalog.get(key);
    // 整库搬入的那批(si / bootstrap)没有手写的描述 —— 但**照样进搜索索引**:
    // 站点能搜到它们,工具也得能搜到,不然两边的「库里有什么」对不上。
    // 描述就用概念名(php、bootstrap……),中文名没有就不给。
    if (row) names[key] = row.zh;
    const descEn = row ? row.en : it.concrete.split(':').pop();
    search.push({ id: key, descEn, viewBox: it.viewBox });
  }
}
/** 搜索索引里有的键(别名键) */
const ids = new Set(search.map((s) => s.id));
/** 词表里的 id(具体版本键)→ 搜索索引用的键(别名键);库里没有就 null */
const keyOf = (id) => {
  if (ids.has(id)) return id;
  return concreteToAlias.get(id) || null;
};

// ---- 语义表:别名 / 跨厂商归一 / 关键词 ----
function conceptTable() {
  const out = { alias: {}, concept: {}, conceptIds: {}, conceptZh: {}, kw: {} };

  // 跨厂商归一:mneme 的语义提取产出(发布到数据仓的 concepts.json)
  if (exists('concepts.json')) {
    const doc = readJson('concepts.json');
    for (const [k, v] of Object.entries(doc.alias || {})) {
      const key = keyOf(v);
      if (key) out.alias[String(k).trim().toLowerCase()] = key;
    }
    for (const [k, v] of Object.entries(doc.concept || {})) {
      const key = keyOf(k);
      if (key) out.concept[key] = v;
    }
    // conceptIds / conceptZh 的**键是概念名**,不是图标 id —— 只有值要换键
    for (const [concept, list] of Object.entries(doc.conceptIds || {})) {
      const ids2 = (list || []).map(keyOf).filter(Boolean);
      if (ids2.length) out.conceptIds[concept] = ids2;
    }
    for (const [concept, zh] of Object.entries(doc.conceptZh || {})) {
      out.conceptZh[concept] = zh;
    }
  } else {
    console.warn('build-release: 数据仓里没有 concepts.json —— 跨厂商归一与别名这一层会是空的');
  }

  // 人工补的别名(模型提取的短名单总有它想不到的)
  if (exists('aliases.json')) {
    for (const [k, id] of Object.entries(readJson('aliases.json').aliases || {})) {
      const key = keyOf(id);
      if (!key) {
        console.warn(`aliases.json: ${k} → ${id} —— 库里没这枚图标,跳过`);
        continue;
      }
      out.alias[String(k).trim().toLowerCase()] = key;
    }
  }
  // 关键词(相关的词而不是同义词)
  if (exists('keywords.json')) {
    for (const [id, v] of Object.entries(readJson('keywords.json'))) {
      const key = keyOf(id);
      if (!key) continue;
      const k = v.k || [];
      if (k.length) out.kw[key] = { k };
    }
  }
  // 百搭词的别名(国名/地区名那些 —— 它们不是概念,是修饰词)
  if (exists('modifiers.json')) {
    for (const [zh, e] of Object.entries(readJson('modifiers.json').modifiers || {})) {
      const key = keyOf(e.id);
      if (!key) continue;
      for (const a of e.alias || []) out.alias[String(a).trim().toLowerCase()] = key;
    }
  }
  // 人工整理的词表
  if (exists('vocab.json')) {
    for (const [term, id] of Object.entries(readJson('vocab.json').vocab || {})) {
      const key = keyOf(id);
      if (!key) continue;
      out.alias[term.trim().toLowerCase()] = key;
    }
  }
  return out;
}

// ---- tar(最小实现:只支持普通文件) ----
function tar(files) {
  const chunks = [];
  for (const [name, body] of files) {
    const nameBuf = Buffer.alloc(100);
    nameBuf.write(name.slice(0, 99));
    const head = Buffer.alloc(512);
    head.set(nameBuf, 0);
    head.write('0000644\0', 100); // mode
    head.write('0000000\0', 108); // uid
    head.write('0000000\0', 116); // gid
    head.write(body.length.toString(8).padStart(11, '0') + '\0', 124); // size
    head.write('00000000000\0', 136); // mtime
    head.write('        ', 148); // checksum 占位
    head.write('0', 156); // type: 普通文件
    head.write('ustar\0', 257);
    head.write('00', 263);
    let sum = 0;
    for (const b of head) sum += b;
    head.write(sum.toString(8).padStart(6, '0') + '\0 ', 148);
    chunks.push(head, body, Buffer.alloc((512 - (body.length % 512)) % 512));
  }
  chunks.push(Buffer.alloc(1024)); // 两个空块 = 结尾
  return Buffer.concat(chunks);
}

// ---- 写出来 ----
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const write = (name, body) => fs.writeFileSync(path.join(OUT, name), body);

write('index.json', JSON.stringify({ cats: Object.keys(CATS).filter((c) => icons.has(c)).map((c) => ({ cat: c, count: icons.get(c).length })) }));
write('names.zh.json', JSON.stringify(names));
write('search-index.json', JSON.stringify({ icons: search }));
write('concepts.json', JSON.stringify(conceptTable()));

// 原样带上的小表 —— 工具要用,自己拼反而会走偏
for (const f of ['catalog.tsv', 'cats.json', 'versions.json', 'keywords.json', 'modifiers.json', 'aliases.json', 'compose.json', 'si-manifest.json', 'nonindex.json', 'vocab.json', 'llms.txt']) {
  if (exists(f)) write(f, fs.readFileSync(path.join(ROOT, f)));
}

// 每个分类一份图标本体
let packed = 0;
for (const [cat, list] of icons) {
  const files = list.map((it) => [`${cat}/${path.basename(it.file)}`, fs.readFileSync(path.join(ROOT, it.file))]);
  write(`cat-${cat}.tar.gz`, zlib.gzipSync(tar(files), { level: 9 }));
  packed += list.length;
}

const n = fs.readdirSync(OUT).length;
console.log(`build-release: ${n} 个资产 → ${path.relative(ROOT, OUT)}/`);
console.log(`  图标 ${packed} 枚 / ${icons.size} 个分类;搜索索引 ${search.length} 条;中文名 ${Object.keys(names).length} 条`);
console.log(`  取法:https://github.com/iconbase/iconbase/releases/latest/download/<资产名>`);
