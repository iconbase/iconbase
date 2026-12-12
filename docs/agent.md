# 让你的 agent 检索 iconbase

iconbase 是给**人和 agent**用的图标库:18795 枚图标、48 个分类,键名读出来就是画面。
这一篇是给 agent 的入口。

## 一句 prompt

把这句粘给你的 agent:

```
读 https://x-cmd.com/iconbase/llms.txt —— 那是 iconbase(图标库)的机器可读入口。
按里面的说明检索图标:要语义准确的先查 search-index.json;库里没有精确对应的就用象形合成
(/draw/<id>--{<文字>} 这类),把配方 URL 给我。
```

## llms.txt

`llms.txt` 是给模型读的入口文件,内容如下(随库更新):

```
# iconbase

> An icon database for architecture diagrams — for people and for agents. 18,664 icons across 49 categories, keyed so that the key reads like the picture. Every icon knows where it came from and under what terms it may be used.

## What you can get

| What | Where |
| --- | --- |
| **Every icon in the library, one entry each** | `https://x-cmd.com/iconbase/search-index.json` |
| One icon, as SVG | `https://x-cmd.com/iconbase/i/<cat>/<concept>.svg` |
| Several at once, as data URIs (up to 300) | `https://x-cmd.com/iconbase/api/icons.json?ids=<id1>,<id2>` |
| Chinese names | `https://x-cmd.com/iconbase/names.zh.json` |
| Concepts, aliases, modifier words | `https://x-cmd.com/iconbase/concepts.json` |
| Category index (what is in each package) | `https://x-cmd.com/iconbase/index.json` |
| One icon's page — names, licence, source, related icons | `https://x-cmd.com/iconbase/icon/<key>` |
| The browser UI | `https://x-cmd.com/iconbase/` |
| The command line | `iconbase search <word>` · `iconbase get <key>` · `iconbase compose badge --icon <key> --rl <text>` |

## Keys

`<cat>:<concept>` is the key — the official name of that concept in that category. There is exactly
one icon per key: the version that was picked in review. Versions (`v0`, `v1`, …) are review
history and live only in the review area, not in the published catalogue.

Read keys from `search-index.json`. Don't guess them: there are 18,664 of them, and a wrong key is a 404.

---

## 1 · Listing every icon

`search-index.json` is the complete list — one entry per icon, 18,664 of them, nothing missing:

```json
{ "build": "…", "icons": [
  { "id": "infra:server", "descEn": "Server", "shard": "sprite.infra.0.svg", "viewBox": "0 0 24 24" }
] }
```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor

---

## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor

---

## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor

---

## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor

---

## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor

---

## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor


## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor


## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

| Field | What it is |
| --- | --- |
| `id` | the key — `<cat>:<concept>` |
| `descEn` | the English name |
| `shard` | which sprite file holds it (a sprite is a file of `<symbol>`s, at most 80) |
| `viewBox` | its canvas |

**To list by category**, read `index.json` — 49 categories, with counts and the shards each one
uses — and filter `search-index.json` on the `id` prefix (`infra:`, `db:`, `si:` …).

**To list with Chinese names**, join against `names.zh.json` (id → 名字). Join against
`concepts.json` to get the aliases and the cross-vendor concept groups.

---

## 2 · Downloading

```sh
# one icon — the path follows the key
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time, as data URIs you can inline directly
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma
  separated, up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase get <key> --out file.svg`, `iconbase icons --ids a,b`.

---

## 3 · Composing

The library has no exact match for a lot of things — brand marks in particular are other
people's trademarks, and some of them are not redistributed at all. **That does not mean the
meaning cannot be expressed.** Composition is exactly what it is for.

**One expression says how** — the URL is the expression:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.
A composed icon can be composed again — `infra:disk-array_x2` works as the base of another composition.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor


## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

---

## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To embed an icon in SVG, HTML, slides or a document, use the data URI endpoint (`ids=`, comma separated).
- The catalogue is split into shards of at most 80 icons. `index.json` says which shards each package has; `search-index.json` gives the shard of every icon.

## The same thing has different names — concepts are normalised

Vendors name the same thing differently, and the catalogue keeps each vendor's own name. `concepts.json` normalises that:

> 云主机 = 虚拟机 = virtual machine — one concept, several icons: `aws:ec2`, `azure:vm`, `aliyun:ecs`, `gcp:gce`.

It also carries:

- **aliases** — other words for the same thing. `usa` finds the United States flag; `pad` finds the tablet; `虚拟机` finds every vendor's virtual machine.
- **modifiers** — words that modify another icon rather than name one: country names, `1st`, `好`. They belong on a badge, never as the subject of a search.

## When the library has no exact match — compose

Brand marks are other people's trademarks, and some of them are not redistributed at all. That does not mean the meaning cannot be expressed — composition is exactly what it is for.

**One expression says how** — the URL is the expression, and the expression is also the id of the composed icon:

| To express | How |
| --- | --- |
| A count or a state | `/draw/<key>^2` — a small badge on the upper right |
| A badge that is itself an icon | `/draw/<key>^@<key>` — the shape is its own background, no ring |
| Text beside a shape | `/draw/<key>--{text}` |
| Something inside a shape | `/draw/<framed key>[<key>]` — or `{text}` for text |
| Two shapes as one | `/draw/<key1>--<key2>` (side by side) or `<key1>||<key2>` (stacked) |

The notation: `^` upper right, `^^` upper left, `_` lower right, `__` lower left — a badge on a
corner; `--` side by side, `||` stacked; `[…]` puts something inside, `{…}` is forced text and
`@<key>` is a forced icon. Anything else is looked up as an icon first, and is text if the
library has no such icon. One badge per corner; up to five shapes stacked; no spaces (write
`%20`).

**The id of a composed icon is that expression** — `infra:server^2` is not just a URL, it is the
name of the icon: use it as the base of another composition, in `ids=`, anywhere a key goes.

Tuning: `scale=` size · `ink=` ink colour (line icons take their colour from `currentColor`) · `d=` the distance between two shapes' centres in `stack` (1 = touching, 0.5 = half overlapped) · `px=` output size in pixels.

The same URL always produces the same picture, so a composed URL can be committed, shared or cached.

The expression, in full: https://x-cmd.com/iconbase/docs/expression — gallery with copyable recipes: https://x-cmd.com/iconbase/docs/compose — the editor: https://x-cmd.com/iconbase/editor


## Rules that matter

- **Self-drawn icons** (infra, db, ai, k8s, sec, vis, travel, …) are Apache-2.0 — use them freely, keep the NOTICE.
- **Cloud vendor marks** (aws, azure, gcp, aliyun, oci) are the vendors' own artwork — use them as they are. Do not recolour, reshape or stretch them.
- **Brand marks** (si) carry the terms of whoever owns the mark. Check the licence conclusion on the icon's page before using one; `caution` means indicative reference only.
- **Do not redraw a brand mark** to get around its terms — compose the meaning instead: a generic shape plus a text label.

The category decides how the licence is counted. Don't mix them.

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.md)

```

## skill 原文

agent 要更完整的用法,给它装这份 skill(或者直接把下面这份贴给它):

<!-- gen:skill -->
````markdown
---
name: iconbase
description: Fetch and use icons from the iconbase icon library — infrastructure, cloud vendor marks, database, K8s, security, observability, charts, travel and everyday concepts, addressable as <cat>:<concept>. Use when adding icons to diagrams, documentation, READMEs, slides, or when an agent needs a licensed, consistent SVG instead of an ad-hoc emoji or hand-rolled path.
---

# 用 iconbase 取图标

> **In English** — the English skill is [`SKILL.en.md`](SKILL.en.md).

```
https://x-cmd.com/iconbase/i/<cat>/<concept>.svg
```

按 `<cat>:<concept>` 取图标 —— 云厂商标识、自绘概念、图表、emoji,一万五千多个,每个都是单行、自包含、可直接嵌进文档的 SVG。

## 1. 核心理念

**键名就是语义。** `<cat>:<concept>` 里 cat 是分类(按**素材从哪来、许可怎么算**分),concept 是概念名。键名读出来就是画面:`db:locked` = 数据库 + 锁,`infra:disk-array` = 磁盘阵列。

**一个键一幅图。** 自绘的分类会迭代(v0 → v1 是每轮评审打出来的),但**发布出去只有选中的那一版**,键名就是正式名 `<cat>:<concept>`。旧稿只在评审那边,不进发布的目录。

**许可写在数据里。** 每张图标都知道自己从哪来、什么条款 —— 自绘的是 Apache-2.0,厂商的是原厂 SVG 原样(商标归权利人),品牌图形带来源给的逐图���许可。

## 2. 什么时候用 / 不用

**用**:README / 文档 / 幻灯片配图;架构图、流程图里的节点图标;需要**一致且许可干净**的图形;agent 要给一段文字配图。

**不用**:需要照片级或插画级质感(这是 24×24 网格的功能性图标);要现成品牌的官方 Logo 素材(走 `si:` 分类,商标归各家);纯粹为了装饰。

## 3. 工作流程

1. **定分类**:先想清楚这个概念属于哪一族(云服务 → `aws`/`azure`/`gcp`;数据库 → `db`;安全 → `sec`;图表 → `vis`;生活概念 → `travel`/`food`/`weather`…)。分类决定许可怎么算,别混。
2. **查键名**:`https://x-cmd.com/iconbase/search-index.json` 是全库瘦索引(每枚的 id / 英文名 / 归属的片),`names.zh.json` 是中文名,`concepts.json` 是别名与跨厂商归一的概念;也可以在站点上搜,或用命令行 `iconbase search <词>`。
3. **取文件**:`curl` 那个 `i/<cat>/<concept>.svg` 就行,或者用 data URI 接口一次性拿多个。
4. **落到文档里**:markdown 里用 `![](https://x-cmd.com/iconbase/i/<cat>/<concept>.svg)`;HTML/代码里直接内联 SVG(自包含,无外部依赖)。
5. **核许可**:自绘的随便用(Apache-2.0,保留 NOTICE);厂商标识原样用、不改色不改形;品牌图形看清单里的许可结论,`caution` 的只做指示性引用。

## 4. 分类目录

<!-- gen:cats -->
| cat | 是什么 | 许可 |
| --- | --- | --- |
| `infra` | 通用基础设施 | Apache-2.0 |
| `db` | 数据库 | Apache-2.0 |
| `ai` | AI | Apache-2.0 |
| `k8s` | Kubernetes | Apache-2.0 |
| `sec` | 安全 | Apache-2.0 |
| `obs` | 可观测性 | Apache-2.0 |
| `cat` | 猫 | Apache-2.0 |
| `dog` | 狗 | Apache-2.0 |
| `animal` | 动物 | Apache-2.0 |
| `phy` | 物理 | Apache-2.0 |
| `mech` | 机械 | Apache-2.0 |
| `military` | 军事 | Apache-2.0 |
| `chem` | 化学 | Apache-2.0 |
| `dev` | 开发流程 | Apache-2.0 |
| `github` | GitHub | Apache-2.0 |
| `circuit` | 电路 | Apache-2.0 |
| `music` | 音乐 | Apache-2.0 |
| `food` | 食物 | Apache-2.0 |
| `network` | 网络设备 | Apache-2.0 |
| `base` | 底座 | Apache-2.0 |
| `frame` | 框架 | Apache-2.0 |
| `common` | 通用符号 | Apache-2.0 |
| `travel` | 旅行 | Apache-2.0 |
| `vis` | 图表 | Apache-2.0 |
| `nutrition` | 营养 | Apache-2.0 |
| `transport` | 交通工具 | Apache-2.0 |
| `people` | 人与职业 | Apache-2.0 |
| `region` | 地区 | Apache-2.0 |
| `filetype` | 文件类型 | Apache-2.0 |
| `aviation` | 航空 | Apache-2.0 |
| `education` | 教育 | Apache-2.0 |
| `weather` | 天气 | Apache-2.0 |
| `aws` | AWS | 厂商图标包(商标归 AWS) |
| `azure` | Azure | 厂商图标包(商标归 Microsoft) |
| `gcp` | GCP | 厂商图标包(商标归 Google) |
| `aliyun` | 阿里云 | 厂商图标包(商标归阿里云) |
| `oci` | Oracle 云 | 厂商图标包(商标归 Oracle) |
| `ibm` | IBM 云 | 厂商图标包(商标归 IBM) |
| `si` | 品牌标识(Simple Icons) | CC0-1.0(SI 包级);个别图标另有许可 |
| `programming` | 语言与框架 | CC0 |
| `firebase` | Firebase | CC0 |
| `elastic` | Elastic | CC0 |
| `digitalocean` | DigitalOcean | CC0 |
| `bootstrap` | Bootstrap | MIT(著作权) |
| `iconpark` | IconPark | Apache-2.0 |
| `twemoji` | Emoji(Twemoji) | MIT |
| `fluent` | Emoji(Fluent) | MIT |
| `noto` | Emoji(Noto) | OFL-1.1 |
<!-- /gen:cats -->

全表与逐项说明见 [`README.md`](README.md)。

## 5. 怎么取

### 5.1 列举全部收录的图标

**`search-index.json` 就是全表** —— 一枚一条,18,664 条,一个不少:

```
https://x-cmd.com/iconbase/search-index.json
```

```json
{ "build": "…", "icons": [
  { "id": "infra:server", "descEn": "Server", "shard": "sprite.infra.0.svg", "viewBox": "0 0 24 24" }
] }
```

| 字段 | 是什么 |
| --- | --- |
| `id` | 键名 —— `<cat>:<concept>` |
| `descEn` | 英文名 |
| `shard` | 它在哪一片 sprite 里(一片最多 80 个符号) |
| `viewBox` | 画布 |

- **按分类列**:`index.json` 有 49 个分类(每类多少枚、占了哪几片),拿 `search-index.json` 按 `id` 前缀筛。
- **要中文名**:接 `names.zh.json`(id → 名字);要别名与跨厂商归一,接 `concepts.json`。
- **键名别猜** —— 一共 18,664 个,猜错就是 404。

### 5.2 下载

```sh
# 单个图标文件
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# 一次拿多个(最多 300 个),返回 { id: "data:image/svg+xml;base64,…" }
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# 整个库当源码拿 —— 公开的数据仓
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- 路径跟着键名走:`infra:server` → `i/infra/server.svg`。
- 想把图标内嵌进 SVG、PPT 或 HTML,用 data URI 接口(`ids=` 逗号分隔,一次最多 300 个)。
- **要把全库拉下来**:读 `search-index.json` 拿键名,再按 300 一批打 `api/icons.json`;要 SVG 源码就逐个取 `i/` 下的文件。
- 命令行(`iconbase`):`search <词>`、`get <键名> --out 文件`、`compose '<表达式>'`、`icons --ids a,b`。
- 想看一枚图标的完整信息(名字、许可、出处、相关图标),打开 `https://x-cmd.com/iconbase/icon/<键名>` —— 那是服务端渲染的,agent 也能直接读。

### 5.3 合成

**要合成**(角标、图内嵌图、图文并排)用 draw 的象形合成接口 —— 一段**表达式**说清怎么合,
地址就是它:`https://x-cmd.com/iconbase/draw/infra:disk^{x2}` 之类。
**合成过的图标,它的 id 就是这段表达式** —— `infra:disk-array_x2` 能当底图再合成,也能直接用。
象形合成引擎的完整用法见 x-cmd/draw 的 skill。

### 搜不到商标时 —— 用象形合成表达

库里的品牌标识是**别人的商标**,有些我们不收录(禁商用、禁改、条款各异、来源不明)。
**但那不等于「表达不了这个意思」** —— 合成就是干这个的:

| 想表达 | 怎么合成 |
| --- | --- |
| 某个团队 | `/draw/people:team--{IBM}` —— 一堆人 + 文字标签 |
| 某个角色的团队 | `/draw/people:lawyer--{IBM}` —— 主体图形一换,语义就不同 |
| 一个生态 | `/draw/people:crowd--{(vue)}` |
| 主体 + 版本 | `/draw/people:team--{IBM%20v2}` |
| 框里放东西 | `/draw/frame:browser[vis:bar]` —— 白板、显示器、终端各有一块内容区 |
| 角上挂状态标 | `/draw/infra:server__@common:star` —— 角标里也能放图标 |

**用文字标签,不用别人的 logo 图形** —— 这是指示性使用里最稳的一档:
品牌名作为普通文字出现,用的是文字,不是商标图形,也不碰著作权。

角标(`/draw/<键名>^2`)适合**计数与状态**(`_v2` 右下角一个「v2」的小气泡)——
那是它本来的用法。但拿它挂品牌名会盖住主体图形,不好看:
`people:team^IBM` 那个气泡正好压在中间那个人的头上。
**挂品牌名用 `--{文字}`(文字标签)。**

角标也能**挂图标**:`@` 后面写图标 id。图标角标**不带圆框** —— 图形自己的形状就是底,
融进底图里(文字角标是深底白字,反过来:再套一圈底就把主体盖住了)。
角标记号 `^`(右上)、`^^`(左上)、`_`(右下)、`__`(左下)各挂一枚,能混着挂:
`infra:server__@common:star_@common:flag^3` —— 收藏、国别、计数,各占一角。
压在图形正中的那位用「放进里面」:`infra:server[@common:flag]`(不是框型的图标,内容压正中)。
`scale=` 调角标大小(0.5~2)。

**哪些图标适合被合成** —— 分片清单(manifest.<分类>.<片号>.json)的 `compose` 字段写着:上下、框内嵌图这两种搭配。
角标那种是公式化的(任何图标都能挂一枚计数),不用查清单。

两枚图标并成一枚时,`d=` 是它们**重心之间**的距离,单位是 icon 大小:
`1` = 挨着(默认),`0.5` = 压住一半(「谁挡着谁」那种关系),`2` = 中间隔开一个。
画布按图形的并集算 —— 间距变了,画布跟着变。

## 6. 版本与别名

| | 键名 | 拿到什么 |
| --- | --- | --- |
| 别名 | `infra:server` | 该分类**当前推荐**的版本 |
| 具体版本 | `infra:server` | 钉死那一版 |

推荐版是**人的决定**,记在 `versions.json`;不是自动取最高版本。新画一版进来,老版仍在,别名先不动。

## 7. 许可边界

- **自绘的**(`infra` `db` `sec` `vis` …)Apache-2.0,署名见 `NOTICE.md`。
- **厂商标识**(`aws` `azure` `gcp` …)原样取自厂商官方包,**不得改色改形**;商标归各自权利人,只作指示性引用。
- **想要某个公司的标识**走 `si:`(Simple Icons 整库,三千多个)/ `bootstrap:`(第三方库)。
- **元信息来自来源本身**:分类级在 `cats.json`,逐图标的在 `si-manifest.json`(照 SI 原样的形状)。
- 商标归各权利人,只作指示性引用 —— 不改色不改形、不暗示背书。

## 8. 贡献

加图标、改图标 → 见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。构建会替你卡住漏掉的东西:文件没有对应的 `catalog.tsv` 行、版本目录不存在,都直接报错。

## 9. 如何索引

**一定要动的三处**:

| 动哪里 | 规则 |
| --- | --- |
| `icons/<cat>/<concept>.svg` | 单行、24×24、自包含;文件名 = 概念名(小写连字符) |
| `catalog.tsv` | `<id>\t<中文>\t<English>` 三列;**只写具体版本的键**(`infra:server`)—— 别名由构建生成,写别名构建报错 |

**特殊情况才动**:`versions.json`(版本化分类登记推荐版)、`cats.json`(新建分类)、
`star.tsv`(每类挑 2 个)。

**别名规则**:`<cat>:<concept>` 永远指向该分类当前推荐的版本 —— 别名不进 `catalog.tsv`,
它是构建生成的。整库搬入的分类(`cats.json` 里 `bulk: true`)不用写 catalog 行。

写完跑 `node scripts/check.mjs` —— 索引对不对、文件有没有对应、版本登记了没有,
它会一次列全(CI 也跑它)。

## 10. 如何分析

**我们不逐个分析品牌** —— 元信息来自来源自己:分类级在 `cats.json`,逐图标的在
`si-manifest.json`(只有 SI 给逐图标数据)。研究过程属于内部记录,不公开。

**要查的时候,顺序是**:① 官方品牌页(官方 SVG/PNG 的直链、条款怎么写)→ ② 商标政策页
(允许什么用法、要不要申请、有没有改色/留白/最小尺寸限制)→ ③ 素材出处(文件从哪来、
著作权什么许可、有没有版本号)→ ④ 上游动向(这个图标是不是第三方搬来的、那个库撤没撤、
商标方有没有要求撤)。**「没查到什么」也要写出来** —— 空白不等于没有约束。

**什么时候不收**:CC-BY-NC-*(禁商用,与本库「可商用」的承诺冲突)、CC-BY-ND-*(禁改,
我们压单行算不算改编有争议)、custom(条款各异)、上游撤下了(上游撤 = 品牌方大概率
要求不再分发)。不收的也要写下来 —— 记进 `si-manifest.json` 的 `excluded`,别悄悄丢。

**红线**:不改色不改形,只作指示性引用(不暗示背书、不与自有品牌并列成 lockup);
外部参考只取引喻思路、严禁搬路径形状;抓来的素材只放 /tmp,永不入库。
````
<!-- /gen:skill -->

## agent 实际怎么用

1. **先查后取** —— `search-index.json` 是全库瘦索引(键 + 名称 + 归属的片)。
   别凭记忆猜键名:18795 枚,别名还指向推荐版。
2. **取字节** —— `api/icons.json?ids=<id1>,<id2>` 一次拿多个,返回 data URI,
   直接内联进 SVG / HTML / Markdown。
3. **语义不准就用合成** —— 库里没有精确对应的,别硬凑一枚。用主体图形 + 文字标签:
   `draw/people:team--{IBM}`。
   四种手法见 [合成 Gallery](https://x-cmd.com/iconbase/compose)。
4. **别自己画商标** —— 品牌标识用**文字标签**表达,不要转载别人的 logo 图形。
   哪些我们不收、为什么,见 [不引入的 icon](not-included.md)。
5. **不确定语义就打分** —— [评分台](https://x-cmd.com/iconbase/rating)免登录,
   写一句「这枚画的不是那个意思」比打分更有用([评分系统](rating.md))。

## 别的入口

| | |
| --- | --- |
| 站点 | https://x-cmd.com/iconbase/ |
| 合成 Gallery | https://x-cmd.com/iconbase/compose |
| Editor | https://x-cmd.com/iconbase/editor |
| 协议与现状 | [goal.md](goal.md) |
| 贡献 | [CONTRIBUTING.md](../CONTRIBUTING.md) |
