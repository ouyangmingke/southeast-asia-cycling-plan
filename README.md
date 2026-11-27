# 东南亚跨国公路车骑行计划

## 文档与阅读方式

| 用途 | 载体 | 说明 |
| :--- | :--- | :--- |
| **完整细化文档** | [`东南亚跨国公路车骑行计划.md`](./东南亚跨国公路车骑行计划.md) | 母版：五国行程总表、主/备方案分叉、计划原则、版本与对齐备注等全量内容 |
| **便携观看（网页）** | 源码 `src/`；Pages 发布目录 **`docs/`** | 构建后同步进 `docs/`：交互网页 + 母版 md；见 [`docs/README.md`](./docs/README.md) |

**在线地址：** [https://ouyangmingke.github.io/southeast-asia-cycling-plan/](https://ouyangmingke.github.io/southeast-asia-cycling-plan/)

| 在线入口 | 链接 |
| :--- | :--- |
| 交互网页 | […/index.html](https://ouyangmingke.github.io/southeast-asia-cycling-plan/index.html) |
| 母版 Markdown（浏览器直接打开为文本） | […/东南亚跨国公路车骑行计划.md](https://ouyangmingke.github.io/southeast-asia-cycling-plan/%E4%B8%9C%E5%8D%97%E4%BA%9A%E8%B7%A8%E5%9B%BD%E5%85%AC%E8%B7%AF%E8%BD%A6%E9%AA%91%E8%A1%8C%E8%AE%A1%E5%88%92.md) |

勿用仓库里的 `blob/.../index.html` 链接——那是看源码，不会跑页面。

行程结构化数据在 `src/data/cyclingPlan.js`；网页与母版逐日表改一处需两边对齐（见下表）。

## 本地运行（网页）

```bash
npm install
npm run dev
```

## 构建并更新 GitHub Pages（`docs/`）

```bash
npm run build:pages
```

会执行 `vite build`（输出到 `dist/`），再把 **`dist/` 整站 + 根目录母版 md** 同步到 **`docs/`**（含 `docs/README.md` 跳转说明、`.nojekyll`）。

提交并 push `docs/` 后，Pages 即更新。`vite.config.js` 已设 `base: './'`，适配 `username.github.io/仓库名/`。

本地预览 Pages 目录：

```bash
npm run preview:pages
```

`dist/` 仍可用于 `npm run preview`，在线发布以 **`docs/`** 为准。

### 开启 GitHub Pages（从分支 / docs）

[仓库 Pages 设置](https://github.com/ouyangmingke/southeast-asia-cycling-plan/settings/pages)

1. **Source** → **Deploy from a branch**
2. **Branch** → `main`，**Folder** → **`/docs`**
3. **Save** 后等一两分钟访问上表在线地址

无需 GitHub Actions；不要在分支模式下去选 `/(root)`（根目录是开发用 `index.html`，线上会白屏）。

## 网页与母版文档对齐说明

网页展示面向出行阅读，母版里的版本/对齐备注只写在仓库文档，不挂在页面上。

| 项 | 约定 |
| :--- | :--- |
| 母版 | [`东南亚跨国公路车骑行计划.md`](./东南亚跨国公路车骑行计划.md) 第一节「五国行程总表」 |
| 主方案 A | 老挝 **A → 廊开**；泰国 **D37–D58**（TH-NK **考艾默认 A→大城→曼谷**，方案 B 为南穿备选；浮动日 + 海湾）；马来西亚 + 新加坡 **D59–D73** |
| 备方案 B | 与主方案分叉见母版；马新段日期约比主方案 **早 4 天** |
| 代码同步 | 总览 `principles`、`overviewFlexibility` 与母版「计划原则」一致；逐日数据以 `cyclingPlan.js` 为准，改表时同步改母版并跑 `build:pages` |

轨迹数据在 `gpx/`（网页不加载，出行或地图软件自用）。