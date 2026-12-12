# iconbase

Icon data — the icons themselves and their metadata.

> **Chinese** — this document has a Chinese version: [README.md](README.md).
> One document, one language: the two versions correspond to each other and are not mixed.

iconbase is an icon library for architecture diagrams: 18,795 icons in 48 categories,
addressed as `<cat>:<concept>` so the key reads like the picture. The icons come with their
provenance and their terms. Use them online at
`https://x-cmd.com/iconbase/i/<cat>/<concept>.svg`, or take the files from this repository.
For scripts and agents there is a command line and libraries — `cargo install iconbase` or
`npm i -g @iconbase/cli`, see [`docs/sdk.en.md`](docs/sdk.en.md). For agents, start at
[`llms.txt`](llms.txt); the other English docs are `CONTRIBUTING.en.md`, `SKILL.en.md` and
`docs/*.en.md`.

```
icons/            the icons (SVG, one self-contained line each)
catalog.tsv       the index: <id>\t<Chinese>\t<English>
versions.json     which version each category currently recommends
star.tsv          the picks: two per category
cats.json         where each category came from, and under what licence
licenses/         the licence texts of third-party material
NOTICE.md         attribution
si-manifest.json  per-icon metadata for Simple Icons (copied as-is)
compose.json      which icons compose well (stacked / nested in a frame) — baked into the manifest
```

The key `<cat>:<concept>` is an alias (pointing at the category's current recommended
version); `<cat>/v<n>:<concept>` is a specific version.

To use them: online at `https://x-cmd.com/iconbase/i/<cat>/<concept>.svg`, or take the files
from this repository. Contributions: [CONTRIBUTING.en.md](CONTRIBUTING.en.md).

The command line and SDK (`cargo install iconbase` / `npm i -g @iconbase/cli`) are documented in
[docs/sdk.en.md](docs/sdk.en.md) — the data comes from this repository's releases, the same
source the website uses.

## Key naming

```
<cat>:<concept>            concept key — an alias, points at the category's recommended version
<cat>/v<n>:<concept>      specific version — pinned to one
```

`cat` is the category, `concept` is the concept name inside it. Categories are grouped by
**where the material comes from and how its licence is counted**:

<!-- gen:cats -->
| cat | Source | What it is | Licence |
| --- | --- | --- | --- |
| `infra` | self-drawn (x-cmd/icon) | Infrastructure | Apache-2.0 |
| `db` | self-drawn (x-cmd/icon) | Databases | Apache-2.0 |
| `ai` | self-drawn (x-cmd/icon) | AI | Apache-2.0 |
| `k8s` | self-drawn (x-cmd/icon) | Kubernetes | Apache-2.0 |
| `sec` | self-drawn (x-cmd/icon) | Security | Apache-2.0 |
| `obs` | self-drawn (x-cmd/icon) | Observability | Apache-2.0 |
| `cat` | self-drawn (x-cmd/icon) | Cats | Apache-2.0 |
| `dog` | self-drawn (x-cmd/icon) | Dogs | Apache-2.0 |
| `animal` | self-drawn (x-cmd/icon) | Animals | Apache-2.0 |
| `phy` | self-drawn (x-cmd/icon) | Physics | Apache-2.0 |
| `mech` | self-drawn (x-cmd/icon) | Machinery | Apache-2.0 |
| `military` | self-drawn (x-cmd/icon) | Military | Apache-2.0 |
| `chem` | self-drawn (x-cmd/icon) | Chemistry | Apache-2.0 |
| `dev` | self-drawn (x-cmd/icon) | Development | Apache-2.0 |
| `github` | self-drawn (x-cmd/icon) | GitHub | Apache-2.0 |
| `circuit` | self-drawn (x-cmd/icon) | Circuits | Apache-2.0 |
| `music` | self-drawn (x-cmd/icon) | Music | Apache-2.0 |
| `food` | self-drawn (x-cmd/icon) | Food | Apache-2.0 |
| `network` | self-drawn (x-cmd/icon) | Network Devices | Apache-2.0 |
| `base` | self-drawn (x-cmd/icon) | Bases | Apache-2.0 |
| `frame` | self-drawn (x-cmd/icon) | Frames | Apache-2.0 |
| `common` | self-drawn (x-cmd/icon) | Common Symbols | Apache-2.0 |
| `travel` | self-drawn (x-cmd/icon) | Travel | Apache-2.0 |
| `vis` | self-drawn (x-cmd/icon) | Charts & Diagrams | Apache-2.0 |
| `nutrition` | self-drawn (x-cmd/icon) | Nutrition | Apache-2.0 |
| `transport` | self-drawn (x-cmd/icon) | Transport | Apache-2.0 |
| `people` | self-drawn (x-cmd/icon) | People | Apache-2.0 |
| `region` | self-drawn (x-cmd/icon) | Regions | Apache-2.0 |
| `filetype` | self-drawn (x-cmd/icon) | File Types | Apache-2.0 |
| `aviation` | self-drawn (x-cmd/icon) | Aviation | Apache-2.0 |
| `education` | self-drawn (x-cmd/icon) | Education | Apache-2.0 |
| `weather` | self-drawn (x-cmd/icon) | Weather | Apache-2.0 |
| `aws` | AWS official architecture icon pack | AWS | vendor icon pack (trademark © AWS) |
| `azure` | Microsoft Azure official icon pack | Azure | vendor icon pack (trademark © Microsoft) |
| `gcp` | Google Cloud official icon set | GCP | vendor icon pack (trademark © Google) |
| `aliyun` | Alibaba Cloud official vector icon pack (2022 orange) | Alibaba Cloud | vendor icon pack (trademark © Alibaba Cloud) |
| `oci` | Oracle OCI official architecture icon pack (V24.2) | Oracle Cloud | vendor icon pack (trademark © Oracle) |
| `ibm` | IBM Cloud official architecture icon pack (architecture-icons) | IBM Cloud | vendor icon pack (trademark © IBM) |
| `si` | Simple Icons | Brand Marks (Simple Icons) | CC0-1.0 (package level); some icons carry their own terms |
| `programming` | Simple Icons | Languages & Frameworks | CC0 |
| `firebase` | Simple Icons | Firebase | CC0 |
| `elastic` | Simple Icons | Elastic | CC0 |
| `digitalocean` | Simple Icons | DigitalOcean | CC0 |
| `bootstrap` | Bootstrap Icons | Bootstrap | MIT (copyright) |
| `iconpark` | IconPark (ByteDance) | IconPark | Apache-2.0 |
| `twemoji` | Twemoji | Emoji (Twemoji) | MIT |
| `fluent` | Microsoft Fluent Emoji | Emoji (Fluent) | MIT |
| `noto` | Noto Emoji | Emoji (Noto) | OFL-1.1 |
<!-- /gen:cats -->

For example: `aws:ec2`, `infra:disk-array`, `db:locked`, `vis:bar`, `si:php`.

> Want a company's mark? Go through `si:` (the whole Simple Icons library, three thousand plus)
> or `bootstrap:` (third-party libraries). Trademarks belong to their holders and are used
> indicatively only.

Where each category came from and under what licence is data, recorded in
[`cats.json`](cats.json).

## Versions

The self-drawn categories (everything except `aws` `azure` `gcp` `brand` `bootstrap`) keep
changing their look. A concept may have several versions — those are the **product of the
review rounds** (v0 → v1 is what the scoring produced). **Only the selected version is
published**, and its key is the official name:

| | Key | Points at |
| --- | --- | --- |
| **Official name** | `infra:gui` | the one version — whichever the review picked |

Old drafts live only in the review (`/rating`, `/travel`), not in the published tree — so
there should be no versioned keys in the distribution either.

- On disk: `icons/infra/v0/gui.svg`, `icons/infra/v1/gui.svg`
- Which version counts as "recommended" is written in [`versions.json`](versions.json):

  ```json
  { "infra": "v0", "vis": "v2" }
  ```

  That is **a human decision**, not "take the highest version automatically" — when a new
  version lands, the alias stays put; only once that version really is better do you change
  this line. The alias moves with it, and the old icon is still there.

- The flat categories from other sources (aws / azure / gcp / aliyun / oci / ibm / brand /
  bootstrap / iconpark) carry no version — for them `aws:ec2` is both the concrete key and
  the alias.
- `catalog.tsv` holds only **versioned** keys (`infra/v0:server`) — that is the shape of the
  source data ✓; the published keys are the official names (`infra:server`) ✓, generated by
  the build ✓.

`catalog.tsv` is the single source of truth — the build checks it against the files in
`icons/`: one line too many, one too few, or a wrong id fails the build.

## Getting icons

Online (already packed into sprites and manifests, fetched on demand):

| Thing | URL |
| --- | --- |
| The icon file | `https://x-cmd.com/iconbase/i/<cat>/<concept>.svg` |
| A slim index of the whole library (id / English name / which shard it is in) | `https://x-cmd.com/iconbase/search-index.json` |
| Chinese names | `https://x-cmd.com/iconbase/names.zh.json` |
| Semantics (aliases, cross-vendor concept normalisation, composable words) | `https://x-cmd.com/iconbase/concepts.json` |
| One icon's page (server-rendered, with licence and provenance) | `https://x-cmd.com/iconbase/icon/<key>` |
| The category index | `https://x-cmd.com/iconbase/index.json` |
| Data URIs by id (for programs) | `https://x-cmd.com/iconbase/api/icons.json?ids=<cat>:<concept>,…` |

The path follows the key: `infra:server` → `i/infra/server.svg`.

**Taking the files from this repository** works too — every SVG is a self-contained single
line; copy one into your repo and use it:

```sh
curl -O https://raw.githubusercontent.com/iconbase/iconbase/main/icons/infra/v0/server.svg
```

## The index: catalog.tsv

One entry per line, tab separated: `<id>\t<Chinese>\t<English>`.

```
infra/v0:server	服务器	Server
infra/v0:router	路由器	Router
```

(the second column is the Chinese name — the index carries both)

`catalog.tsv` holds **versioned** keys (`infra/v0:server`) — that is the shape of the source
data ✓; the published keys are the official names (`infra:server`) ✓, generated by the build ✓.

`catalog.tsv` is the single source of truth — the build checks it against the files in
`icons/`: one line too many, one too few, or a wrong id fails the build.

## Brand marks: provenance and licence

`si:` and `bootstrap:` hold **other people's trademarks**. The copyright layer (CC0 / MIT /
public domain) is easy; the trademark layer is where the risk is.

**Where the metadata comes from** — from the source itself, never invented by us:

| Layer | Where | What |
| --- | --- | --- |
| Category level | [`cats.json`](cats.json) | each category's source, licence, notes |
| Per icon | [`si-manifest.json`](si-manifest.json) | only SI provides these: title, source URL, licence type and text link, official brand guidelines link |

The other series (bootstrap / iconpark / emoji / vendor packs) are one licence for the whole
library, so the category level is enough — there is no per-icon metadata to write.

**How we use them**: indicatively — no recolouring, no reshaping, no implied endorsement, no
placing them side by side with our own brand in a lockup. The conclusions are recorded line by
line in [`NOTICE.md`](NOTICE.md); the research itself (which official page was read, how the
terms are worded, which brands have withdrawn their icon) is an internal record and is not
published.

## What is in here

```
icons/<cat>/<concept>.svg       the icon files — flat categories
icons/<cat>/v<n>/<concept>.svg  the icon files — versioned categories (the self-drawn ones)
catalog.tsv                    the index: <id>\t<Chinese>\t<English>, one per line (versioned keys only)
versions.json                  which version each category currently recommends
star.tsv                       the picks: two per category — the homepage loads this small pack first
cats.json                      where each category came from and under what licence
si-manifest.json               Simple Icons' per-icon licence, source and brand guidelines link
licenses/                      the licence texts of third-party material
docs/icon-sources.en.md        where each category's material came from
```

## Adding an icon

See [CONTRIBUTING.en.md](CONTRIBUTING.en.md). The rules are short: drop the file into
`icons/<cat>/`, add a line to `catalog.tsv`, register a new category in `cats.json` — the
build catches what you forget.

## Licensing

- The self-drawn icons in this repository: Apache-2.0 (see `LICENSE`).
- AWS / Azure / GCP marks: taken as-is from each vendor's own official icon pack
  ([AWS](https://aws.amazon.com/architecture/icons/),
  [Azure](https://learn.microsoft.com/en-us/azure/architecture/icons/),
  [Google Cloud](https://cloud.google.com/icons)); the trademarks belong to their holders and
  must not be recoloured or reshaped. See `NOTICE.md`.

## Where this repository sits

| Repository | What it holds |
| --- | --- |
| **iconbase/iconbase** (this one) | icon data + licence records — the publication source, where outside contributions land |
| `iconbase/service` | the site and the edge (closed source) |

Once a change here merges, the service repository takes the data from here and publishes it.
