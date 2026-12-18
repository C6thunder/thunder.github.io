# Thunder 的笔记

静态博客站点，使用 [Astro](https://astro.build/) 从仓库内的 Markdown 文件构建，部署在 GitHub Pages。文章、评论、配置全部版本化在 Git 中，前端不再包含任何 GitHub token 或运行时写操作。

演示：https://c6thunder.github.io/thunder.github.io/

## 技术结构

- **内容**：`src/content/posts/*.md`（Markdown + front matter）
- **构建**：Astro 静态生成，产物在 `dist/`
- **部署**：GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 GitHub Pages
- **评论**：giscus（GitHub Discussions）；旧评论以只读历史评论形式保留
- **样式与脚本**：`src/styles/global.css`、`src/layouts/BaseLayout.astro`（侧边栏、浅色/深色主题）

```
├── astro.config.mjs          site / base 配置
├── public/
│   ├── img/                  头像与 favicon
│   ├── robots.txt
│   └── pages/main_pages/     旧链接重定向页
├── src/
│   ├── config.ts             站点信息与 giscus 配置
│   ├── content.config.ts     内容集合 schema
│   ├── content/posts/        文章（Markdown）
│   ├── data/legacy-comments.json  迁移的旧评论快照
│   ├── layouts/BaseLayout.astro
│   ├── components/           Sidebar / Giscus
│   ├── lib/posts.ts
│   ├── pages/                首页、列表、详情、关于、写作指南、404、sitemap
│   └── styles/global.css
└── .github/workflows/deploy.yml
```

## 写文章

在 `src/content/posts/` 下新建 `<文件名>.md`，文件名即文章 ID（路由 `/note/<文件名>/`）。

```markdown
---
title: "文章标题"
date: 2026-12-18
tags: ["标签一", "标签二"]
excerpt: "列表页和首页显示的摘要"
author: "可选，默认使用站点作者"
format: markdown
---

正文使用 Markdown 编写。
```

front matter 字段：

| 字段 | 说明 |
| --- | --- |
| `title` | 标题（必填） |
| `date` | 日期，决定列表排序（必填） |
| `tags` | 标签数组，用于列表页筛选（可选，默认 `[]`） |
| `excerpt` | 摘要（可选，默认空） |
| `author` | 作者标识（可选） |
| `format` | `markdown`（默认）或 `html` |

`format: html` 用于正文本身就是完整 HTML 文档的文章：页面通过 iframe 的 `srcdoc` 隔离渲染，保留文章自带的样式和脚本。从旧系统迁移过来的 6 篇文章使用该格式。

提交到 `main` 分支后，GitHub Actions 会自动构建并部署。

## 本地开发

需要 Node.js >= 22.23.4。

```bash
npm install
npm run dev      # 本地开发
npm run build    # 生成 dist/
npm run preview  # 预览构建产物
```

站点部署在项目路径 `/thunder.github.io/`，`astro.config.mjs` 中 `site` 与 `base` 已按此配置。若更换域名或仓库名，需要同步修改：

- `astro.config.mjs` 的 `site`、`base`
- `src/pages/sitemap.xml.ts` 的 `ORIGIN`
- `public/robots.txt` 中的 Sitemap 地址

## 部署（GitHub Pages）

1. 推送本仓库到 `main` 分支。
2. 在仓库 `Settings → Pages → Build and deployment` 中把 `Source` 设为 **GitHub Actions**。
3. 工作流 `.github/workflows/deploy.yml` 使用 Node 24，执行 `npm ci`、`npm run build` 并发布 `dist/`。

## 评论（giscus）

`src/config.ts` 中已配置 giscus（仓库 `C6thunder/thunder.github.io`，分类 `Announcements`），文章页会自动加载评论，旧评论以只读历史评论形式显示在评论区上方。

启用前提：

1. 在仓库 `Settings → General → Features` 开启 **Discussions**。
2. 安装并授权 [giscus GitHub App](https://github.com/apps/giscus) 到本仓库。

如需更换仓库或分类：

1. 打开 https://giscus.app/zh-CN ，输入仓库并选择 Discussion 分类，复制生成的 `data-repo`、`data-repo-id`、`data-category`、`data-category-id`。
2. 填入 `src/config.ts`：

```ts
giscus: {
  repo: 'C6thunder/thunder.github.io',
  repoId: 'R_kgDOQSOcVA',
  category: 'Announcements',
  categoryId: 'DIC_kwDOQSOcVM4DNx1g'
}
```

3. 重新部署。评论按页面路径映射到 Discussions；页面主题切换会同步 giscus 的明暗主题。

## 旧数据迁移说明

- 旧站点通过 GitHub API 读写私有数据仓库 `C6thunder/thunder_os_data`（`notes.json`、`notecontent/*.html`、`comments/*.json`）。现已迁移：
  - 6 篇文章 → `src/content/posts/*.md`（`format: html`，正文为原完整 HTML）
  - 旧评论 → `src/data/legacy-comments.json`（`note-001` 的 1 条评论在页面显示；`note-1763063591369` 对应的文章已不存在，数据仅保留）
- 旧链接保持可用，重定向到新路由：
  - `pages/main_pages/note.html?id=<id>` → `note/<id>/`
  - `pages/main_pages/notes.html` → `notes/`
  - `pages/main_pages/write.html` → `write/`
  - `pages/main_pages/profile.html` → `about/`
- 旧数据仓库已不再被站点读取或写入，可归档或删除。
- **安全提醒**：旧版前端曾内置可解密的 GitHub 写权限 token（且存在于本仓库 git 历史中）。请到 GitHub `Settings → Developer settings → Personal access tokens` 撤销/轮换该 token。

## 许可证

MIT，见 [LICENSE](LICENSE)。
