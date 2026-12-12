# Letting your agent search iconbase

iconbase is an icon library for **people and agents**: 18,664 icons across 49 categories, keyed so
that the key reads like the picture. This page is the agent's entry point.

> The skill itself is in Chinese — [`SKILL.md`](../SKILL.en.md) is the English one, and
> [`SKILL.md`](../SKILL.md) the Chinese. Everything below is language-independent.

## One prompt

Paste this into your agent:

```
Read https://x-cmd.com/iconbase/llms.txt — that is the machine-readable entry point for
iconbase (the icon library). Search icons as it says: for an exact match, look in
search-index.json first; if the library has nothing that says it exactly, use glyph fusion
(the /draw/<id>--{<text>} family) and give me the recipe URL.
```

## llms.txt

`llms.txt` is the file models read. It looks like this (it is updated with the library):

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

## Keys

`<cat>:<concept>` is the official name of that concept in that category — one key, one icon:
the version that was picked in review. Versions (`v0`, `v1`, …) are review history; they live in
the review area, not in the published catalogue.

Read keys from `search-index.json`. Don't guess them: there are 18,664 of them, and a wrong key is a 404.

## Fetching

```sh
# one icon
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# several at once — { "id": "data:image/svg+xml;base64,…" }
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'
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

Details: [icons that are not included, and how to compose instead](https://github.com/iconbase/iconbase/blob/main/docs/not-included.en.md) · [terms and current state](https://github.com/iconbase/iconbase/blob/main/docs/goal.en.md) · [the skill, in full](https://github.com/iconbase/iconbase/blob/main/SKILL.en.md) · [contributing](https://github.com/iconbase/iconbase/blob/main/CONTRIBUTING.en.md)

## How an agent actually uses it

1. **Search before fetching** — `search-index.json` is the slim index of the whole library (keys,
   names, and which shard each icon is in). Don't guess keys: there are 18,664 of them.
2. **Fetch the bytes** — `api/icons.json?ids=<id1>,<id2>` takes several at once and returns data
   URIs, ready to inline into SVG / HTML / Markdown.
3. **Compose when the semantics are not exact** — if the library has nothing that says it
   exactly, do not force an icon. Use a main shape plus a text label:
   `draw/people:team--{IBM}`. Four techniques in the
   [glyph fusion gallery](https://x-cmd.com/iconbase/docs/compose).
4. **Never draw a trademark yourself** — express a brand mark with a **text label**, do not
   republish somebody else's logo. What we do not carry, and why, is in
   [icons we do not include](not-included.en.md).
5. **Rate it when the semantics are uncertain** — the
   [rating desk](https://x-cmd.com/iconbase/rating) needs no login, and one line saying "this
   drawing does not mean that" is worth more than a score
   ([the rating system](rating.en.md)).

## Other entry points

| | |
| --- | --- |
| Site | https://x-cmd.com/iconbase/ |
| Glyph fusion gallery | https://x-cmd.com/iconbase/docs/compose |
| Editor | https://x-cmd.com/iconbase/editor |
| Terms and current state | [goal.en.md](goal.en.md) |
| Contributing | [CONTRIBUTING.en.md](../CONTRIBUTING.en.md) |
