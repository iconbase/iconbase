# Command line and SDK

The icon library is not just a website to browse — there is a command line and libraries too, for
scripts, for CI, for agents.

| | Published as | Install |
| --- | --- | --- |
| Rust | [crates.io](https://crates.io/crates/iconbase) | `cargo install iconbase` |
| JS | [npm](https://www.npmjs.com/package/@iconbase/cli) | `npm i -g @iconbase/cli` |

The source is in [iconbase/sdk](https://github.com/iconbase/sdk). Both are called `iconbase`, and
they take the same options.

## Where the data comes from — the same source as the website

```
data repository pushed to main
   └─ CI builds a release (62 assets: index, name table, semantic tables, one pack per category)
        ↓ fixed link
   https://github.com/iconbase/iconbase/releases/latest/download/<asset>
```

That redirect is CDN-backed — **not a single API call**: no token, no rate limit, and no
dependency on the website being up. The command line and the website read the same data, so the
same query returns the same hits on both.

Downloaded assets are cached under `~/.cache/iconbase/` — and the cache **follows the release**:
when the data repository publishes a new version, the command line picks it up instead of
serving the first copy it ever downloaded (it re-checks every six hours).

## Command line

```sh
iconbase search 虚拟机 --limit 5     # search — names, aliases, English names, ids
iconbase get infra:server             # one icon, SVG on stdout, byte for byte
iconbase icons --ids infra:server     # data URIs, for embedding
iconbase compose badge --icon infra:server --rl x2   # compose, computed locally
iconbase index                        # categories and how many icons each holds
iconbase api                          # print the bases
```

Another release: `--release <url>` or `ICONBASE_RELEASE`.

## Library

Rust:

```rust
let ib = iconbase::Iconbase::new();
for hit in ib.search("虚拟机", 5)? {
    println!("{} {}", hit.id, hit.zh);
}
let svg = ib.get("infra:server")?;
```

JavaScript:

```js
import { search, get, icons, compose } from 'iconbase';

const hits = await search('虚拟机', 5);
const svg = await get('infra:server');
```

## Two implementations, one set of rules

Rust and JavaScript each have one, and the rules are the same set (ported across). The
repository keeps them in step with a **parity harness**: the same requests go through both
command lines and the output has to match byte for byte — it runs in CI. A change to the rules
has to change both, or the website and the command line drift apart, and that kind of drift is
impossible to chase down later.

Composition exists in the JavaScript package only for now (porting it to Rust is tracked in
[mneme #20](https://github.com/iconbase/mneme/issues/20)).

## License

The SDK is Apache-2.0. The license of the icons themselves is in [NOTICE.md](../NOTICE.md) and
`licenses/`.
