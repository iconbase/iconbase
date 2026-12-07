---
name: iconbase
description: Fetch and use icons from the iconbase icon library — infrastructure, cloud vendor marks, database, K8s, security, observability, charts, travel and everyday concepts, addressable as <cat>:<concept>. Use when adding icons to diagrams, documentation, READMEs, slides, or when an agent needs a licensed, consistent SVG instead of an ad-hoc emoji or hand-rolled path.
---

# Getting icons from iconbase

```
https://x-cmd.com/iconbase/i/<cat>/<concept>.svg
```

Icons are addressed by `<cat>:<concept>` — cloud vendor marks, self-drawn concepts, charts, emoji.
Every one is a single-line, self-contained SVG that can be dropped straight into a document.

## 1. The core idea

**The key is the meaning.** In `<cat>:<concept>`, `cat` is the category (split by **where the
material comes from and how the licence is counted**) and `concept` is the concept name. The key
reads like the picture: `db:locked` = database + lock, `infra:disk-array` = disk array.

**One key, one picture.** The self-drawn categories iterate (v0 → v1 is what each round of review
produces), but **only the version that was picked is published**, and the key is the formal name
`<cat>:<concept>`. Old drafts stay in the review area and are not in the published catalogue.

**The licence is in the data.** Every icon knows where it came from and under what terms —
self-drawn is Apache-2.0, vendor packs are the vendor's SVG as published (the trademark stays with
the rights holder), and brand marks carry the per-icon licence the source gave us.

## 2. When to use it / when not to

**Use it**: illustrations for READMEs, docs and slides; node icons in architecture diagrams and
flowcharts; anywhere a **consistent and cleanly licensed** shape is needed; when an agent has to put
an image next to some text.

**Do not use it**: when you need photographic or illustrative quality (these are functional icons
on a 24×24 grid); when you want a brand's official logo asset (that is the `brand:` category, and
the trademarks belong to their owners); purely for decoration.

## 3. The workflow

1. **Pick the category** — work out which family the concept belongs to (cloud services →
   `aws`/`azure`/`gcp`; databases → `db`; security → `sec`; charts → `vis`; everyday concepts →
   `travel`/`food`/`weather`…). The category decides how the licence is counted — do not mix them.
2. **Look up the key** — `https://x-cmd.com/iconbase/search-index.json` is the slim index of the
   whole library (every icon's id, English name and shard), `names.zh.json` is the Chinese names,
   `concepts.json` holds the aliases and the cross-vendor concept groups; you can also search on the
   site, or use the command line `iconbase search <word>`.
3. **Fetch the file** — `curl` that `i/<cat>/<concept>.svg`, or take several at once with the data
   URI endpoint.
4. **Put it in the document** — in markdown, `![](https://x-cmd.com/iconbase/i/<cat>/<concept>.svg)`;
   in HTML or code, inline the SVG (self-contained, no external dependency).
5. **Check the licence** — self-drawn is free to use (Apache-2.0, keep the NOTICE); vendor marks
   are used as they are, no recolouring and no reshaping; for brand marks read the licence
   conclusion in the index, and `caution` means indicative reference only.

## 4. The categories

<!-- gen:cats -->
| cat | What it is | Licence |
| --- | --- | --- |
| `infra` | Infrastructure | Apache-2.0 |
| `db` | Databases | Apache-2.0 |
| `ai` | AI | Apache-2.0 |
| `k8s` | Kubernetes | Apache-2.0 |
| `sec` | Security | Apache-2.0 |
| `obs` | Observability | Apache-2.0 |
| `cat` | Cats | Apache-2.0 |
| `dog` | Dogs | Apache-2.0 |
| `animal` | Animals | Apache-2.0 |
| `phy` | Physics | Apache-2.0 |
| `mech` | Machinery | Apache-2.0 |
| `military` | Military | Apache-2.0 |
| `chem` | Chemistry | Apache-2.0 |
| `dev` | Development | Apache-2.0 |
| `github` | GitHub | Apache-2.0 |
| `circuit` | Circuits | Apache-2.0 |
| `music` | Music | Apache-2.0 |
| `food` | Food | Apache-2.0 |
| `network` | Network Devices | Apache-2.0 |
| `base` | Bases | Apache-2.0 |
| `frame` | Frames | Apache-2.0 |
| `common` | Common Symbols | Apache-2.0 |
| `travel` | Travel | Apache-2.0 |
| `vis` | Charts & Diagrams | Apache-2.0 |
| `nutrition` | Nutrition | Apache-2.0 |
| `transport` | Transport | Apache-2.0 |
| `people` | People | Apache-2.0 |
| `region` | Regions | Apache-2.0 |
| `filetype` | File Types | Apache-2.0 |
| `aviation` | Aviation | Apache-2.0 |
| `education` | Education | Apache-2.0 |
| `weather` | Weather | Apache-2.0 |
| `aws` | AWS | 厂商图标包(商标归 AWS) |
| `azure` | Azure | 厂商图标包(商标归 Microsoft) |
| `gcp` | GCP | 厂商图标包(商标归 Google) |
| `aliyun` | Alibaba Cloud | 厂商图标包(商标归阿里云) |
| `oci` | Oracle Cloud | 厂商图标包(商标归 Oracle) |
| `ibm` | IBM Cloud | 厂商图标包(商标归 IBM) |
| `brand` | Other brand marks | PD-simple / PD-logo(素材本身);商标权另论,各归其权利人 |
| `si` | Brand Marks (Simple Icons) | CC0-1.0(SI 包级);个别图标另有许可 |
| `programming` | Languages & Frameworks | CC0 |
| `firebase` | Firebase | CC0 |
| `elastic` | Elastic | CC0 |
| `digitalocean` | DigitalOcean | CC0 |
| `bootstrap` | Bootstrap | MIT(著作权) |
| `iconpark` | IconPark | Apache-2.0 |
| `twemoji` | Emoji (Twemoji) | MIT |
| `fluent` | Emoji (Fluent) | MIT |
| `noto` | Emoji (Noto) | OFL-1.1 |
<!-- /gen:cats -->

The full table, with a note on each: [`README.md`](README.md).

## 5. How to get icons

### 5.1 Listing every icon in the library

**`search-index.json` is the whole list** — one entry per icon, 18,664 of them, none missing:

```
https://x-cmd.com/iconbase/search-index.json
```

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

- **To list by category**: `index.json` has the 49 categories (with counts and the shards each one
  uses); filter `search-index.json` on the `id` prefix.
- **To list with Chinese names**: join against `names.zh.json`; join against `concepts.json` for
  the aliases and the cross-vendor concept groups.
- **Do not guess keys** — there are 18,664 of them, and a wrong key is a 404.

### 5.2 Downloading

```sh
# one icon
curl -O https://x-cmd.com/iconbase/i/infra/server.svg

# up to 300 at a time — { "id": "data:image/svg+xml;base64,…" }
curl 'https://x-cmd.com/iconbase/api/icons.json?ids=infra:server,db:locked'

# the whole library, as source — the public data repository
curl -L https://codeload.github.com/iconbase/iconbase/tar.gz/refs/heads/main | tar xz
```

- The path follows the key: `infra:server` → `i/infra/server.svg`.
- To inline an icon into SVG, slides or HTML, use the data URI endpoint (`ids=`, comma separated,
  up to 300 per request).
- **To pull everything programmatically**: read `search-index.json` for the keys, then fetch
  `api/icons.json` in batches of 300 — or the files under `i/` one by one if you want the SVG
  source rather than data URIs.
- The command line does the same thing: `iconbase search <word>`, `iconbase get <key> --out file.svg`,
  `iconbase icons --ids a,b`.

### 5.3 Composing

Composition (a badge, something inside a shape, text beside a shape) goes through the draw
endpoints — `https://x-cmd.com/iconbase/draw/badge?icon=infra:disk&text=x2` and the like; a
composed id can be used as an icon in its own right (`icon=infra:disk-array?rl=x2`).
The full engine is documented in the x-cmd/draw skill.

### When there is no trademark to find — express it with composition

The brand marks in the library are **other people's trademarks**, and some of them are not
redistributed at all (non-commercial, no-derivatives, terms that vary, unclear provenance).
**But that does not mean the meaning cannot be expressed** — composition is what it is for:

| To express | How |
| --- | --- |
| A team | `/draw/icon-text?icon=people:team&text=IBM` — a crowd plus a text label |
| A team in a particular role | `/draw/icon-text?icon=people:lawyer&text=IBM` — change the main shape and the meaning changes |
| An ecosystem | `/draw/icon-text?icon=people:crowd&text=(vue)` |
| A main shape plus a version | `/draw/icon-text?icon=people:team&text=IBM v2` |
| Something inside a shape | `/draw/in?icon=frame:browser&in=vis:bar` — the whiteboard, display and terminal each have a content area |
| A state badge on the corner | `/draw/badge?icon=infra:server&ll=@common:star` — a badge can carry an icon too |

**Use a text label, not somebody else's logo graphic** — that is the safest tier of indicative
use: the brand name appears as ordinary text, so it is text and not a trademark graphic, and it
never touches the copyright.

The badge (`/draw/badge`) is for **counts and states** (`rl=v2` puts a small "v2" bubble on the
upper right) — that is what it is for. But hanging a brand name on it covers the main shape and
looks bad: `?icon=people:team&ru=IBM` puts the bubble exactly over the middle person's head.
**Use `icon-text` for brand names.**

A badge can also **carry an icon**: put the icon id after `@`. An icon badge has **no ring** — the
shape is its own background and blends into the base (a text badge is dark ground with light
letters; the other way round, another ring would just cover the main shape). The corner keys
`lu= ru= ll= rl=` each carry one and can be mixed; there is also `c=` — dead centre rather than in
a corner: `?icon=infra:server&ll=@common:star&rl=@common:flag&ru=3&scale=0.8` — favourite,
country, count, one corner each. The centred one: `?icon=infra:server&c=@common:flag` — the flag
pressed into the middle of the shape. `scale=` sets the badge size (0.5–2).

**Which icons suit composition** is written in the `compose` field of the shard manifests
(`manifest.<category>.<shard>.json`): the stacked and the inside-a-frame combinations. The badge
kind is formulaic (any icon can carry a count), so it needs no lookup.

When two icons are combined into one, `d=` is the distance between their **centres**, in units of
the icon size: `1` = touching (the default), `0.5` = half overlapped (the "one is in front of the
other" relationship), `2` = a full icon's width between them. The canvas is the union of the two
shapes — change the distance and the canvas follows.

## 6. Keys and versions

| | Key | What you get |
| --- | --- | --- |
| Formal name | `infra:server` | **the one version** — whichever version review picked |

Versions are **a product of review** (v0 → v1 is what each round of scoring produced) and are
recorded in `versions.json`; **only the version that was picked is published**, and the key is the
formal name. Old drafts stay in the review area (`/rating`, `/travel`) and are not in the
published catalogue — so there should be no keys with a version in them.

## 7. Where the licence lines are

- **Self-drawn** (`infra` `db` `sec` `vis` …) is Apache-2.0; the credit is in `NOTICE.md`.
- **Vendor marks** (`aws` `azure` `gcp` …) are taken from the vendors' own official packs
  **as published**, with no recolouring and no reshaping; the trademark stays with the rights
  holder and is used indicatively only.
- **A company's mark** goes through `si:` (the whole of Simple Icons, three thousand-odd) /
  `brand:` (the ones Simple Icons does not carry) / `bootstrap:` (third-party libraries).
- **The metadata comes from the source itself**: per category in `cats.json`, per icon in
  `si-manifest.json` (the shape Simple Icons gave).
- Trademarks stay with their rights holders and are used indicatively — no recolouring, no
  reshaping, no implication of endorsement.

## 8. Contributing

To add or change an icon: see [`CONTRIBUTING.en.md`](CONTRIBUTING.en.md). The build catches what
you leave out: a file with no matching `catalog.tsv` row, a version directory that does not
exist — both fail loudly.

## 9. How to index

**Three places you always touch**:

| Where | The rule |
| --- | --- |
| `icons/<cat>/<concept>.svg` | single line, 24×24, self-contained; the filename is the concept name (lowercase, dashes) |
| `catalog.tsv` | `<id>\t<中文>\t<English>` — three columns; **write the concrete version's key** (`infra:server`), the alias is generated by the build and writing it makes the build fail |

**Only in special cases**: `versions.json` (registering the recommended version of a versioned
category), `cats.json` (a new category), `star.tsv` (picking two per category).

**Alias rule**: `<cat>:<concept>` always points at the category's currently recommended version —
aliases do not go in `catalog.tsv`, the build generates them. Categories imported wholesale
(`bulk: true` in `cats.json`) need no catalog rows.

Run `node scripts/check.mjs` when you are done — it lists everything at once (whether the index and
the files line up, whether the version is registered). CI runs it too.

## 10. How to analyse

**We do not analyse brands one by one** — the metadata comes from the source itself: per category
in `cats.json`, per icon in `si-manifest.json` (only Simple Icons gives per-icon data).

**When you do have to check**, the order is: ① the brand's own page (a direct link to the official
SVG/PNG, how the terms are worded) → ② the trademark policy page (what use is allowed, whether
application is needed, any no-recolouring / clear-space / minimum-size rules) → ③ where the
material came from (which file, under what copyright licence, which version) → ④ what the upstream
is doing (is this icon copied in from a third party, has that library withdrawn it, has the
trademark holder asked for it to go). **"We found nothing" has to be written down too** — an empty
result is not the same as no constraint.

**When not to take it**: CC-BY-NC-* (non-commercial, which clashes with this library's promise of
commercial use), CC-BY-ND-* (no derivatives — whether collapsing the SVG to one line counts as an
adaptation is arguable), custom (terms vary per item), withdrawn upstream (an upstream withdrawal
usually means the brand asked for it not to be redistributed). Write down what you do not take —
record it in the `excluded` section of `si-manifest.json`, do not drop it quietly.

**Red lines**: no recolouring and no reshaping, indicative reference only (no implication of
endorsement, never placed next to our own brand as a lockup); external references are for their
metaphor only, copying path shapes is strictly forbidden; scraped material goes in /tmp and never
into the repository.
