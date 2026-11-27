# 东南亚跨国公路车骑行计划

## 文档与阅读方式

| 用途 | 载体 | 说明 |
| :--- | :--- | :--- |
| **完整细化文档** | [`东南亚跨国公路车骑行计划.md`](./东南亚跨国公路车骑行计划.md) | 母版：五国行程总表、主/备方案分叉、计划原则、版本与对齐备注等全量内容 |
| **便携观看（网页）** | 源码 `src/`；构建产物 **`dist/`**（纳入版本库） | 总览、逐日行程、跨境与后勤；`npm run build` 后更新 `dist/` 并 push，由 Actions 发布到 Pages |

**在线地址（需先开启 Pages，见下）：** [https://ouyangmingke.github.io/southeast-asia-cycling-plan/](https://ouyangmingke.github.io/southeast-asia-cycling-plan/)

勿用仓库里的 `blob/.../dist/index.html` 链接——那是看源码，浏览器不会跑页面。

行程结构化数据在 `src/data/cyclingPlan.js`；网页与母版逐日表改一处需两边对齐（见下表）。

## 本地运行（网页）

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

改行程或页面后执行 `npm run build`，把生成的 `dist/` 一并提交并 push，Workflow 会把 `dist/` 发布到 GitHub Pages。`vite.config.js` 已设 `base: './'`，适合 `username.github.io/仓库名/` 子路径。

### 首次开启 GitHub Pages

1. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。
2. 把 `.github/workflows/pages.yml` 推到 `main`（或 Actions 里手动 Run workflow）。
3. 等部署完成后打开上表中的 Pages 链接（不是 `github.com/.../blob/...`）。

## 网页与母版文档对齐说明

网页展示面向出行阅读，母版里的版本/对齐备注只写在仓库文档，不挂在页面上。

| 项 | 约定 |
| :--- | :--- |
| 母版 | [`东南亚跨国公路车骑行计划.md`](./东南亚跨国公路车骑行计划.md) 第一节「五国行程总表」 |
| 主方案 A | 老挝 **A → 廊开**；泰国 **D37–D58**（TH-NK **考艾默认 A→大城→曼谷**，方案 B 为南穿备选；浮动日 + 海湾）；马来西亚 + 新加坡 **D59–D73** |
| 备方案 B | 与主方案分叉见母版；马新段日期约比主方案 **早 4 天** |
| 代码同步 | 总览 `principles`、`overviewFlexibility` 与母版「计划原则」一致；逐日数据以 `cyclingPlan.js` 为准，改表时同步改母版 |

轨迹数据在 `gpx/`（网页不加载，出行或地图软件自用）。