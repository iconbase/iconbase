# 命令行与 SDK

图标库不只是在网页上翻 —— 也有命令行与库,给脚本、给 CI、给 agent 用。

| | 发到 | 装 |
| --- | --- | --- |
| Rust | [crates.io](https://crates.io/crates/iconbase) | `cargo install iconbase` |
| JS | [npm](https://www.npmjs.com/package/@iconbase/cli) | `npm i -g @iconbase/cli` |

源码在 [iconbase/sdk](https://github.com/iconbase/sdk)。两边都叫 `iconbase`,用法也基本一样。

## 数据从哪来 —— 跟网页同一个源头

```
数据仓 push 到 main
   └─ CI 打一个 release(62 个资产:索引、名字表、语义表、每分类一包图标)
        ↓ 固定链接
   https://github.com/iconbase/iconbase/releases/latest/download/<资产名>
```

那个跳转是 CDN 化的 —— **一次 API 都不用调**:不要凭据、不限流,也不依赖站点活着。
命令行与网页读的是同一份数据,所以同一个词,两边给的是同一个结果。

下过的资产缓存在 `~/.cache/iconbase/` —— **缓存是跟着版本走的**:数据仓发了新版,
命令行会认到新版本,而不是永远拿第一次下到的那份(六小时认一次)。

## 命令行

```sh
iconbase search 虚拟机 --limit 5     # 搜图标(中文名、别名、英文名、id 都认)
iconbase get infra:server             # 取一枚图标的 SVG,原样输出
iconbase icons --ids infra:server     # 取成 data URI(给内嵌用)
iconbase compose badge --icon infra:server --rl x2   # 合成,本地算
iconbase index                        # 分类与每类多少枚
iconbase api                          # 打印基址
```

换版本:`--release <地址>` 或 `ICONBASE_RELEASE`。

## 库

Rust:

```rust
let ib = iconbase::Iconbase::new();
for hit in ib.search("虚拟机", 5)? {
    println!("{} {}", hit.id, hit.zh);
}
let svg = ib.get("infra:server")?;
```

JS:

```js
import { search, get, icons, compose } from 'iconbase';

const hits = await search('虚拟机', 5);
const svg = await get('infra:server');
```

## 两份实现,一份规则

Rust 与 JS 各写一份,规则是同一份(照着抄的)。仓库里有一道**对拍**:同一批请求走两遍
命令行,输出要逐字节相同 —— CI 每次都跑。改了规则要改两处,不然网页与命令行会慢慢走偏,
而那种偏是查不出来的。

合成目前只有 JS 那份(Rust 的移植记在 [mneme #20](https://github.com/iconbase/mneme/issues/20))。

## 许可

SDK 是 Apache-2.0。图标本体的许可见 [NOTICE.md](../NOTICE.md) 与 `licenses/`。
