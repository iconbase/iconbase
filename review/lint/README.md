# 审美 lint 的图 —— 一条规则一张

`vlint check <目录> --scope logo` 报出来的图标,按规则画成表。
每格:96px 放大 + 24px 真尺寸 —— **真尺寸那一列才是判据**(24×24 的格子里缩不看得见的,
放大后谁也看不出来)。

本目录的 `icons/` 里是每枚一枚 PNG(issue 上那张大表用它们 —— 公开仓的图片才能被
GitHub 的图片代理取到,私有仓的取不到)。

重新生成:

```sh
cd iconbase/iconbase
mkdir -p /tmp/ib-lint-json
for c in $(python3 -c "
import json
c=json.load(open('cats.json'))
print(' '.join(k for k,v in c.items() if '自绘' in str(v.get('source'))))"); do
  vlint check "icons/$c" --scope logo --json > "/tmp/ib-lint-json/$c.json" 2>/dev/null || true
done
node ../mneme/scripts/render-lint-sheets.mjs /tmp/ib-lint-json review/lint
```
