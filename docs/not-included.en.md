# Icons we do not include, and how to express them with glyph fusion instead

> Some brand marks we **do not carry** — not because they are hard to find, but because they
> cannot be taken: the terms ban commercial use, ban derivatives, or vary so much they cannot be
> checked one by one. This page lists which ones, where the official artwork is, and **how to
> get the meaning across with glyph fusion**.

## First, glyph fusion: not in the library, still drawable

iconbase's icons are 24×24 functional shapes; **glyph fusion** assembles them into a new one by a
recipe — a main shape plus a label, a shape inside a shape, a badge on a corner, two shapes side
by side.

```
https://x-cmd.com/iconbase/draw/icon-text?icon=people:team&text=IBM
```

What that one is: "a crowd of people + an IBM label next to them" — it says IBM this team, without
using IBM's logo artwork. **The brand name appears as ordinary text — text, not the trademark
graphic** — which is the safest tier of indicative use and sidesteps the question of whether we
may redistribute that logo at all.

Four techniques:

| Technique | Recipe | Example |
| --- | --- | --- |
| Text label | `/draw/icon-text?icon=<icon id>&text=<text>` | `icon-text?icon=infra:disk-array&text=(vue)` |
| Inside a frame | `/draw/in?icon=<framed icon id>&in=<content icon id>` | `in?icon=frame:whiteboard&in=common:atom` |
| Badge | `/draw/badge?icon=<icon id>&rl=<number>` | `badge?icon=infra:cluster&rl=5` |
| Side by side | `/draw/stack?icons=<id1>,<id2>&layout=h` | `stack?icons=db:replication,db:cluster&layout=h` |

Look the icon ids up in
[`search-index.json`](https://x-cmd.com/iconbase/search-index.json) (the key is
`<cat>:<concept>`). More examples in the
[glyph fusion gallery](https://x-cmd.com/iconbase/compose).

## The 36 we do not carry

Every row below links to the **official artwork** (with `nofollow` — we do not endorse that
material and pass no weight to it) and to **how to express it with glyph fusion**. The shape in
the substitute is "the one that explains what it is for", with a brand-name label beside it.

| Key | What it is | Terms | Why not | Official artwork | Substitute (glyph fusion) |
| --- | --- | --- | --- | --- | --- |
| `Broadcom` | semiconductors | custom | terms vary per item | <a href="https://www.broadcom.com/support" rel="nofollow noopener">www.broadcom.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=infra:cpu&text=broadcom` |
| `Chia Network` | blockchain storage | custom | terms vary per item | <a href="https://www.chia.net/branding/" rel="nofollow noopener">www.chia.net</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=infra:storage&text=chia` |
| `CocoaPods` | iOS dependency management | CC-BY-NC-4.0 | non-commercial | <a href="https://github.com/CocoaPods/shared_resources/tree/3125baf19976bd240c86459645f45b68d2facd10" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:supply-chain&text=cocoapods` |
| `Contentstack` | content platform | custom | terms vary per item | <a href="https://www.contentstack.com" rel="nofollow noopener">www.contentstack.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:code&text=contentstack` |
| `Coreboot` | core boot | custom | terms vary per item | <a href="https://coreboot.org/assets/images/banner.svg" rel="nofollow noopener">coreboot.org</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:assembly&text=coreboot` |
| `Dify` | AI application platform | custom | terms vary per item | <a href="https://github.com/langgenius/dify/blob/48f6b2e885eb40230dfe318fe4d3fb71b50dbc02/web/public/logo/logo.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=ai:agent&text=dify` |
| `Douban` | content community | custom | terms vary per item | <a href="https://www.douban.com/about" rel="nofollow noopener">www.douban.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=people:meeting&text=douban` |
| `Douban Read` | reading | custom | terms vary per item | <a href="https://read.douban.com" rel="nofollow noopener">read.douban.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:doc&text=douban%20read` |
| `Effect` | TypeScript library | custom | terms vary per item | <a href="https://effect.website" rel="nofollow noopener">effect.website</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:javascript&text=effect` |
| `FCC` | regulator | custom | terms vary per item | <a href="https://www.fcc.gov/logos" rel="nofollow noopener">www.fcc.gov</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=sec:audit&text=fcc` |
| `Fedora` | Linux distribution | custom | terms vary per item | <a href="https://docs.fedoraproject.org/en-US/project/brand/" rel="nofollow noopener">docs.fedoraproject.org</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:release&text=fedora` |
| `Flux` | cluster orchestration | custom | terms vary per item | <a href="https://github.com/cncf/artwork/blob/c2e619cdf85e8bac090ceca7c0834c5cfedf9426/projects/flux/icon/black/flux-icon-black.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=infra:cluster&text=flux` |
| `GameBanana` | game asset site | CC-BY-NC-ND-4.0 | non-commercial + no derivatives | <a href="https://gamebanana.com/tools/3474" rel="nofollow noopener">gamebanana.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=common:gear&text=gamebanana` |
| `Graphite` |  | custom | terms vary per item | <a href="https://graphite.art/logo" rel="nofollow noopener">graphite.art</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=common:gear&text=graphite_editor` |
| `Harbor` | container registry | custom | terms vary per item | <a href="https://github.com/cncf/artwork/blob/ff2b2b5216e22f001ddd444ca580c484dd10302e/projects/harbor/icon/black/harbor-icon-black.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=infra:container&text=harbor` |
| `JPEG` | image format | CC-BY-ND-4.0 | no derivatives | <a href="https://jpeg.org/contact.html" rel="nofollow noopener">jpeg.org</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:image&text=jpeg` |
| `Kedro` | data pipeline | custom | terms vary per item | <a href="https://github.com/kedro-org/kedro-brand-identity/blob/7f7b380cb1a2951c06ca292f0d2b442db895f804/icon/black/kedro-icon-svgo-black.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=vis:dataflow&text=kedro` |
| `Keycloak` | identity provider | custom | terms vary per item | <a href="https://github.com/keycloak/keycloak-misc/blob/dee033f2d6d6b5c3a6ce8eb84e285f7e5626dbf6/logo/icon-black.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=sec:key&text=keycloak` |
| `Lemmy` | federated forum | custom | terms vary per item | <a href="https://join-lemmy.org" rel="nofollow noopener">join-lemmy.org</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=people:meeting&text=lemmy` |
| `Let's Encrypt` | certificate authority | CC-BY-NC-4.0 | non-commercial | <a href="https://letsencrypt.org/trademarks/" rel="nofollow noopener">letsencrypt.org</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=sec:certificate&text=let%26%2339%3Bs%20encrypt` |
| `MiniMax` | large language model | custom | terms vary per item | <a href="https://github.com/MiniMax-AI/MiniMax-01/blob/57cf223b177e99636c7711a0f179e9fdc9c38e8a/figures/minimax.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=ai:llm&text=minimax` |
| `Misskey` | federated social | CC-BY-NC-SA-4.0 | non-commercial + copyleft | <a href="https://misskey-hub.net/appendix/assets.html" rel="nofollow noopener">misskey-hub.net</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=people:crowd&text=misskey` |
| `NodeBB` | forum software | CC-BY-NC-4.0 | non-commercial | <a href="https://github.com/NodeBB/assets/blob/c59a6d8db0d1be9b2666419e49b330d7b780f2b3/bb-svg/bb.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:code&text=nodebb` |
| `Pleroma` | federated social | custom | terms vary per item | <a href="https://pleroma.social" rel="nofollow noopener">pleroma.social</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=people:crowd&text=pleroma` |
| `PyCQA` | Python community QA | CC-BY-NC-ND-4.0 | non-commercial + no derivatives | <a href="https://github.com/PyCQA/meta/blob/ac828d8d7eb55501addefb0ceb6496ab15e85ca5/logo/pycqa1-02.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:python&text=pycqa` |
| `Qase` | test management | custom | terms vary per item | <a href="https://qase.io" rel="nofollow noopener">qase.io</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:test&text=qase` |
| `Quasar` | Vue framework | custom | terms vary per item | <a href="https://github.com/quasarframework/quasar-art/blob/6300e95687a923cd027dc4b8c356dd4e0cea618f/Brand/Logo/RGB/Icon/Monochrome/Cold%20Black/QUASAR_icon_mono_cold_black_RGB.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:javascript&text=quasar` |
| `Robot Framework` | test framework | CC-BY-NC-SA-4.0 | non-commercial + copyleft | <a href="https://github.com/robotframework/visual-identity/blob/fadf8cda9f79ea31987a214f0047cca9626327b7/logo/robot-framework.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:unit-test&text=robot%20framework` |
| `RuboCop` | Ruby code checks | CC-BY-NC-4.0 | non-commercial | <a href="https://github.com/rubocop-semver/rubocop-ruby2_0/blob/5302f93058f7b739a73a7a6c11c566a2b196b96e/docs/images/logo/rubocop-light.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:code-review&text=rubocop` |
| `RustFS` | file system | custom | terms vary per item | <a href="https://github.com/rustfs/console/blob/3b632beee404cf195e55f558e94f343326e564f9/public/logo.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=infra:storage&text=rustfs` |
| `Sass` | stylesheet preprocessor | CC-BY-NC-SA-3.0 | non-commercial + copyleft | <a href="https://sass-lang.com/styleguide/brand" rel="nofollow noopener">sass-lang.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:css&text=sass` |
| `Slint` | GUI framework | CC-BY-ND-4.0 | no derivatives | <a href="https://github.com/slint-ui/slint/blob/10ae5cd60ab3fcd01ef89a300c97e2e0952bc750/logo/slint-logo-full-dark.png" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:design&text=slint` |
| `Tauri` | desktop application framework | CC-BY-NC-ND-4.0 | non-commercial + no derivatives | <a href="https://github.com/tauri-apps/tauri-docs/blob/b1cdfa9d7c6d0b17dae60a90266ddced40a7b384/static/img/tauri.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=infra:desktop&text=tauri` |
| `Vue.js` | frontend framework | CC-BY-NC-SA-4.0 | non-commercial + copyleft | <a href="https://github.com/vuejs/art/blob/a1c78b74569b70a25300925b4eacfefcc143b8f6/logo.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=filetype:javascript&text=vue` |
| `Webex` | video conferencing | custom | terms vary per item | <a href="https://github.com/momentum-design/momentum-ui/blob/970c5bec962a3f72e17e0b7ed69f2c38d298c405/icons-rebrand/svg/webex-helix-filled.svg" rel="nofollow noopener">github.com</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=people:meeting&text=webex` |
| `Webpack` | bundler | custom | terms vary per item | <a href="https://webpack.js.org/branding" rel="nofollow noopener">webpack.js.org</a> | `https://x-cmd.com/iconbase/draw/icon-text?icon=dev:assembly&text=webpack` |

## Why these three tiers

| Tier | Why |
| --- | --- |
| **Non-commercial (CC-BY-NC-*)** | Clashes directly with this library's promise of commercial use. NC bans **use**, not sharing, so we neither carry them nor pass them on. |
| **No derivatives (CC-BY-ND-*)** | We collapse the SVG to a single line and inline it into a sprite — whether that counts as an adaptation is arguable. Under the doubt, we do not take them. |
| **Terms that vary (custom)** | The brand's own conditions (some require a separate logo application), which we cannot check one by one. |

Everything else comes in: the CC0 default, MIT / Apache-2.0 / BSD, the ones needing attribution
(CC-BY — the credit and the licence link are recorded in
[`si-manifest.json`](si-manifest.json)), and the file-level copyleft ones (CC-BY-SA / GPL / AGPL /
MPL — it is that one file that is infected, not the repository, and each keeps its own licence).

## The machine-readable version

This list is data too: [`nonindex.json`](nonindex.json) — the keys, why each was left out, the
terms, and the link to the official artwork. It is updated whenever Simple Icons is synced.

## Wanting one of them?

- **It has official artwork and the terms allow it** → open an issue and we will take it through
  the process into `si:` ([contribution guide](../CONTRIBUTING.en.md))
- **Its terms do not allow it** (one of the 36 above) → it can only wait for the brand to
  loosen up, or be expressed with composition
- **You think we got it wrong** → open an issue too, and put the grounds out (the terms
  themselves, the brand's policy page)
