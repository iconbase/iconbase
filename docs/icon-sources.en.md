# Icon source list — commercial-use, free

The sources we have looked at, and the conclusion on **whether to take them into this library**.
When we checked (2026-11) we read each one's LICENSE file in the official repository.

## The rules for getting in

1. **SVG only** — the build fails on anything that is not SVG. Fonts (woff/ttf) and PNG are out.
2. **Copyright must be clean** — MIT / Apache-2.0 / ISC / CC0 and the like can go straight in;
   CC-BY / CC-BY-SA need attribution (CC-BY-SA is also copyleft), GPL does not.
3. **Trademarks are a separate matter** — a copyright licence on the artwork is not a trademark
   licence. Vendor and service marks are used indicatively, per each brand's own rules; if we
   cannot get the official SVG, **we do not take it**.
4. **Style** — what we draw ourselves is **coloured stroke with a soft tint**, not skeuomorphic.
   Vendor packs are the "SVG as published" (no recolouring, no reshaping). Pure line-art
   (stroke only) does not sit with our own set unless it fills a concept our own set cannot.

## Already in

| Category | Source | Licence | Style | Notes |
| --- | --- | --- | --- | --- |
| `aws` | AWS Architecture Icons, official pack | vendor trademark | as published | service marks |
| `azure` | Microsoft Azure Public Service Icons | vendor trademark | as published | service marks |
| `gcp` | Google Cloud official icon set | vendor trademark | as published | service marks |
| `aliyun` | Alibaba Cloud official vector pack (2022 orange) | vendor trademark | as published | service marks |
| `oci` | Oracle OCI Architecture Icons (V24.2) | vendor trademark | as published | service marks |
| `ibm` | IBM Cloud architecture-icons | vendor trademark | as published | architecture icons |
| `programming` `firebase` `elastic` `digitalocean` | Simple Icons | CC0 | monochrome | brand marks |
| `bootstrap` | Bootstrap Icons | MIT | line | imported whole |
| `iconpark` | ByteDance IconPark | Apache-2.0 | multi-colour fill | imported whole (brand category left out) |
| `infra` `db` `sec` `k8s` `dev` … two dozen more | drawn by us | Apache-2.0 | coloured stroke + tint | |

## Looked at, not taken (yet)

| Source | Licence | Style | Conclusion |
| --- | --- | --- | --- |
| [Material Design Icons](https://github.com/google/material-design-icons) | Apache-2.0 | filled monochrome | ⬜ Style fits, but the set leans on UI controls and does not line up with architecture concepts; take it as a **material pool** when a concrete need appears |
| [Tabler Icons](https://github.com/tabler/tabler-icons) | MIT | line | ⬜ Line art, does not fit; the largest set (6k+) — first to consider when concepts are missing |
| [Lucide](https://github.com/lucide-icons/lucide) | ISC | line | ⬜ Same; overlaps heavily with Tabler, so one of them is enough |
| [Heroicons](https://github.com/tailwindlabs/heroicons) | MIT | stroke + solid | ⬜ The solid set is usable; small (300+) |
| [Carbon Icons](https://github.com/carbon-design-system/carbon) | Apache-2.0 | monochrome | ⬜ IBM's own set, overlaps with `ibm:`; monochrome, does not fit the style |
| [Phosphor](https://github.com/phosphor-icons/core) | MIT | six weights (incl. fill and duotone) | ⬜ The duotone set fits the style and the size is enough (9k+); **a candidate** for when our own set cannot fill a concept |
| [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons) | MIT | solid | ⬜ Fits the style, size is enough (20k+); **a candidate** |
| [Remix Icon](https://github.com/remix-design/remixicon) | own licence v1.0 | line and fill mixed | ⬜ The licence is not a standard SPDX one and has to be read line by line — **not taken**: §3.2 forbids using the icons to build a competing icon library |
| [Boxicons](https://boxicons.com) / [Iconoir](https://github.com/iconoir-icons/iconoir) | MIT | line | ⬜ Line art, moderate size |
| [Devicon](https://github.com/devicons/devicon) | MIT | brand marks | ⬜ Mostly brands, high trademark risk; has to go through the per-brand licence record, cannot be imported whole |
| [Healthicons](https://github.com/resolvetosavelives/healthicons) | CC0 (icons) / MIT (site) | filled | ⬜ The artwork is clean (CC0) and could go in, but there is no demand for the medical subject yet |
| [Twemoji](https://github.com/jdecked/twemoji) | MIT | colour emoji | ⬜ Very bright, far from our style; revisit if an emoji category is wanted |
| [Noto Emoji](https://github.com/googlefonts/noto-emoji) | OFL-1.1 | colour emoji | ⬜ Same |
| [OpenMoji](https://github.com/hfg-gmuend/openmoji) | CC-BY-SA-4.0 | colour emoji | ⬜ **CC-BY-SA is copyleft** — not taken |
| [Solar](https://github.com/480-Design/Solar-Icon-Set) | **no licence file upstream** | stroke / fill / duotone | ⬜ **Not taken** — the upstream repository ships no LICENSE, so there is no grant to rely on |
| [Hugeicons](https://github.com/hugeicons/hugeicons) | MIT | stroke / solid / duotone | ⬜ Duotone fits the style, **a candidate** |
| [Google Material Symbols](https://fonts.google.com/icons) | Apache-2.0 | variable font | ⬜ It ships static SVGs as well (npm `@material-symbols/svg-400`), so it can go in — one extra step |
| [Font Awesome Free](https://fontawesome.com) | icons CC-BY-4.0 / code MIT | solid | ⬜ **Needs attribution**; Bootstrap Icons already covers the ground |
| [Iconify](https://iconify.design) | aggregator, each set keeps its own licence | various | ⬜ Not a source in itself but a **search entry point** — once you find a set there, still go to that set's own repository |

## Vendor packs (still being looked for / already checked)

| Vendor | Status |
| --- | --- |
| Cisco Network Topology Icons | ❌ Official downloads are EPS/JPG/Visio/PPT only, **no SVG to be had**; the terms also say the artwork may not be changed in shape or colour, and converting to SVG would be a change |
| Huawei | ❌ No comparable official pack found for download |
| OpenStack | ⬜ No packaged set of official service marks found |
| Outscale | ⬜ Same |
| Kubernetes component marks | ⬜ The official `kubernetes/community/icons` only has community and ecosystem project marks; components such as API Server have no official artwork, so our `k8s:` stays a self-drawn abstract symbol |

## Conclusions

- **Clean and commercial-use**: MIT / Apache-2.0 / ISC / CC0 / OFL — in this group Material
  Design Icons, Fluent, Phosphor, Hugeicons and Tabler can all go in; the only question is
  whether the style fits.
- **Needs care**: CC-BY (attribution), CC-BY-SA (copyleft), vendor icon packs (the trademark
  stays with the vendor — no recolouring, no reshaping, no implication of endorsement), and
  **packs that only ship PNG** (we take SVG only; if there is none, the source goes).
- **`mingrammer/diagrams` is a list in this repository, not a source of artwork**: it says
  which services each vendor covers, and the artwork comes from each vendor's own pack.
