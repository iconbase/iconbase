# iconbase: an icon library you don't have to worry about — for people and for agents

## The goal first: architecture diagrams

Architecture diagrams, flowcharts, slides, READMEs — icons are the **parts** of those things.
iconbase has exactly one goal: **give whoever is drawing (or their agent) an icon that is
semantically right, cleanly licensed, and safe to embed.**

Two things follow, and they are hard requirements:

1. **Semantics are right** — the key reads like the picture (`db:locked` = database + lock),
   and an alias always points at the currently recommended version.
2. **Licences are clean** — every icon knows where it came from and under what terms; if we
   are not sure, we do not take it ([the 36 we do not take](not-included.en.md)).

## What is in there now

| | |
| --- | --- |
| Icons | **18,798** across 49 categories |
| Self-drawn | 32 categories, 776 icons — 24×24 grid, coloured fill, Apache-2.0 |
| Third-party | 17 categories, 18,022 icons — vendor packs, Simple Icons, Bootstrap, IconPark, three emoji sets |
| Glyph fusion | Four techniques: text label / inside a frame / badge / side by side; a badge can carry an icon too; the output is SVG, cacheable, committable |
| Rating | AI blind review + human feedback; an average under 8 sends an icon to the redesign queue ([the rating system](rating.en.md)) |
| Site | https://x-cmd.com/iconbase/ |

The largest third-party sets: Twemoji 4,009, Noto 3,750, Simple Icons 3,436, IconPark 2,555,
Bootstrap 2,078, Fluent 1,231. 54.9 MB of SVG in total.

## Licensing

**Metadata has two layers, and both come from the source** — we do not make it up:

| Layer | Where | What |
| --- | --- | --- |
| Per category | [`cats.json`](../cats.json) | source, licence and description of every category |
| Per icon | [`si-manifest.json`](../si-manifest.json) | only Simple Icons gives this: title, source URL, licence type with a link to the text, official brand-guidelines link |

**Trademarks are a separate matter.** The copyright layer is clean (CC0 / MIT / Apache-2.0 /
public domain), but trademark rights stay with the brands. We treat every one of them as
**indicative use**: no recolouring, no reshaping, no implication of endorsement, never placed
next to our own brand as a lockup. Where Simple Icons records usage guidelines for a brand, the
link comes along too.

**Three tiers we do not take**: non-commercial (CC-BY-NC), no-derivatives (CC-BY-ND), and
terms that vary per item (custom). The reasons and the alternatives are in
[icons we do not take, and how to express them with glyph fusion instead](not-included.en.md).

**We make no claim over the artwork** — the self-drawn part is published under Apache-2.0, the
third-party part under its own terms. Attribution is in [`NOTICE.md`](../NOTICE.md) and
[`licenses/`](../licenses/). If a rights holder wants an icon removed, that is
[a takedown request](takedown.en.md).

## How to use it

**Get an icon**:

```
https://x-cmd.com/iconbase/i/<cat>/<concept>.svg          one SVG
https://x-cmd.com/iconbase/search-index.json              slim index of everything (machine-readable)
https://x-cmd.com/iconbase/index.json                     category index
https://x-cmd.com/iconbase/api/icons.json?ids=a,b         data URIs for the ids you name
```

**Glyph fusion**:

```
https://x-cmd.com/iconbase/draw/icon-text?icon=<id>&text=<text>
https://x-cmd.com/iconbase/draw/in?icon=<frame-id>&in=<content-id>
https://x-cmd.com/iconbase/draw/badge?icon=<id>&rl=<number>
https://x-cmd.com/iconbase/draw/stack?icons=<id1>,<id2>&layout=h
```

Key naming: `<cat>:<concept>` is an alias pointing at the category's currently recommended
version. A key **is** the formal name — one key, one picture. The index is in
`search-index.json`, and the [glyph fusion gallery](https://x-cmd.com/iconbase/compose) has
examples you can copy.

## Related

- [Letting an agent search iconbase](agent.en.md) — one prompt, llms.txt and the skill
- [Icons we do not take, and how to express them with glyph fusion instead](not-included.en.md)
- [The rating system](rating.en.md)
- [Takedown requests](takedown.en.md)
- [Contribution guide](../CONTRIBUTING.en.md)
