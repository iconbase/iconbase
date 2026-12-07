# Licensing of third-party material

The icons in this repository fall into two kinds: **the ones we draw ourselves** (Apache-2.0) and
**third-party material** (under their own terms). This document sets out where the third-party
material comes from and how its licensing is handled.

Metadata has two layers, and both are machine-readable rules: **per category** in
[`cats.json`](../cats.json), **per icon** in [`si-manifest.json`](../si-manifest.json) (only
Simple Icons gives per-icon data).

## Simple Icons (the `si:` category)

SI v<!-- gen:si-version -->
v16.38.1
<!-- /gen:si-version -->, imported whole, **byte for byte** — not one byte changed.

**SI's package is CC0, but not every icon in it is.** SI's own disclaimer says: "Simple Icons is
released under CC0 — though that doesn't mean to imply that all icons within the project are also
CC0. Please see individual licenses where available." — Most icons carry no separate licence
entry (they fall back to the package default); the ones that do are governed by their own entry.

### What came in

<!-- gen:si-licences -->
| Licence | Count | How it is handled |
| --- | ---: | --- |
| CC0-1.0 (default / stated) | 3259 | used as is |
| Apache-2.0 / MIT / BSD-3-Clause / Unlicense | 84 | used as is |
| CC-BY-4.0 / 3.0 / 2.5 | 24 | **attribution required** — the credit and the licence link are recorded in `si-manifest.json` |
| CC-BY-SA-4.0 / 3.0 / 2.5 / 2.0 | 44 | **file-level copyleft** — it is that one file that is infected, not the repository; each keeps its own licence |
| GPL-2.0/3.0, AGPL-3.0, MPL-2.0 | 25 | same, file-level |

3436 in total.
<!-- /gen:si-licences -->

CC and GPL both state clearly that mere aggregation does not spread, so these files sit in an
Apache-2.0 repository without touching the others. The price is that "everything in this
repository is Apache-2.0" is no longer true — third-party material is under its own terms, and
each one is recorded in `si-manifest.json`.

**Trademarks are a separate matter.** The copyright entry governs the artwork file; trademark
rights stay with the brands. Where SI records usage guidelines for a brand, the link comes along
too (the `guidelines` field). Our use is **indicative reference** — marking "this is which brand"
in a diagram, with no implication of endorsement and no change of colour or shape.

### What did not come in

<!-- gen:si-excluded -->
| Licence | Why | Count | Brands |
| --- | --- | ---: | --- |
| custom | terms vary per item | 23 | Broadcom、Chia Network、Contentstack、Coreboot、Dify、Douban、Douban Read、Effect、FCC、Fedora、Flux、Graphite、Harbor、Kedro、Keycloak、Lemmy、MiniMax、Pleroma、Qase、Quasar、RustFS、Webex、Webpack |
| CC-BY-NC-4.0 | non-commercial | 4 | CocoaPods、Let's Encrypt、NodeBB、RuboCop |
| CC-BY-NC-ND-4.0 | non-commercial + no derivatives | 3 | GameBanana、PyCQA、Tauri |
| CC-BY-NC-SA-4.0 | non-commercial + copyleft | 3 | Misskey、Robot Framework、Vue.js |
| CC-BY-ND-4.0 | no derivatives | 2 | JPEG、Slint |
| CC-BY-NC-SA-3.0 | non-commercial + copyleft | 1 | Sass |
<!-- /gen:si-excluded -->

**Non-commercial** (CC-BY-NC) clashes directly with this library's promise of commercial use, so
none of those are taken.

The two **no-derivatives** (CC-BY-ND) ones get a note of their own:

> **JPEG** and **Slint** — CC-BY-ND-4.0, no adaptations. We collapse the SVG to a single line
> and inline the icon into a sprite; whether that counts as an adaptation is arguable (CC's FAQ
> says "merely changing the format is not a derivative", but collapsing to one line is closer to
> editing markup than to changing a format). Under the doubt we do not take them — two obscure
> icons are not worth a gamble. If someone gives a definite opinion, or we decide to keep the
> bytes as they are (mirror them, keep them out of the sprite), it can be revisited. They are
> recorded in the `excluded` section of `si-manifest.json`, not dropped quietly.

**Terms that vary per item** (custom) are a case where SI itself cannot give a single licence —
some brands (Broadcom) even have a separate logo application process. None of those are taken.

The list is whatever `si-manifest.json` says (it is updated on every sync).

### How `brand:` and `si:` divide the work

- **`si:`** — provided by Simple Icons, in bulk. **We do not maintain it**, we only sync it.
- **`brand:`** — marks that Simple Icons does not carry, but whose rights holder uploaded the
  official artwork to a public-domain channel (right now three of them: chatgpt / grok / openai
  — OpenAI and ChatGPT are one mark with two keys).

The two do not overlap: a brand Simple Icons carries is not put in `brand:` as well.

## The rest of the third-party material

| Category | Source | Licence | Terms |
| --- | --- | --- | --- |
| `aws` `azure` `gcp` `aliyun` `oci` `ibm` | the vendors' own official icon packs | the vendor's SVG as published; trademarks with the vendors | `NOTICE.md` |
| `bootstrap` | Bootstrap Icons (whole set) | MIT for the copyright | `licenses/bootstrap-icons/` |
| `iconpark` | IconPark (ByteDance, whole set) | Apache-2.0 | `NOTICE.md` |
| `twemoji` `fluent` `noto` | Twemoji / Microsoft Fluent / Google Noto | MIT / MIT / OFL-1.1 | `NOTICE.md` |
| `programming` `firebase` `elastic` `digitalocean` | Simple Icons (picked out of it) | CC0-1.0 | same source as `si-manifest.json` |
| `brand` | Wikimedia Commons (public-domain artwork uploaded by the rights holder) | PD-simple / PD-logo (the artwork); trademark rights are a separate matter | `NOTICE.md` |

The few dozen third-party icons that do draw a brand (alipay / github / wechat in bootstrap, and
the like) are other people's trademarks too: indicative reference only, no recolouring, no
reshaping, no implication of endorsement.
