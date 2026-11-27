import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const docsDir = join(root, 'docs')
const mdName = '东南亚跨国公路车骑行计划.md'
const mdSrc = join(root, mdName)

if (!existsSync(join(distDir, 'index.html'))) {
  console.error('请先执行 vite build，保证 dist/index.html 存在')
  process.exit(1)
}

if (!existsSync(mdSrc)) {
  console.error(`未找到母版文档：${mdName}`)
  process.exit(1)
}

rmSync(docsDir, { recursive: true, force: true })
mkdirSync(docsDir, { recursive: true })
cpSync(distDir, docsDir, { recursive: true })
cpSync(mdSrc, join(docsDir, mdName))
writeFileSync(join(docsDir, '.nojekyll'), '')
writeFileSync(
  join(docsDir, 'README.md'),
  `# Pages 站点（\`main\` 分支 \`/docs\`）

GitHub Pages 从本目录发布。入口与文档：

| 内容 | 链接 |
| :--- | :--- |
| **交互网页**（总览 / 行程 / 地图） | [index.html](./index.html) |
| **完整母版 Markdown** | [${mdName}](./${mdName}) |

在线根地址：[https://ouyangmingke.github.io/southeast-asia-cycling-plan/](https://ouyangmingke.github.io/southeast-asia-cycling-plan/)

更新流程：改 \`src/\` 或母版 md → \`npm run build:pages\` → 提交 \`docs/\` 并 push。
`,
  'utf8'
)

console.log('已同步：dist/ → docs/，并复制母版 Markdown')