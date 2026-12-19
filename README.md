# Thunder 的笔记

静态博客站点，使用 [Astro](https://astro.build/) 从仓库内的 Markdown 文件构建，部署在 GitHub Pages。文章、评论、配置全部版本化在 Git 中；网页发布由 Cloudflare Worker 代理写入，前端与仓库中不包含任何 GitHub token。

演示：https://c6thunder.github.io/thunder.github.io/

## 技术结构

- **内容**：`src/content/posts/*.md`（Markdown + front matter）
- **构建**：Astro 静态生成，产物在 `dist/`
- **部署**：GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 GitHub Pages
- **网页写作**：`write` 页面内置编辑器，调用 Cloudflare Worker（`worker/`）读写仓库；Worker 持有仅限本仓库的 Fine-grained PAT，访客无需登录 GitHub 即可发布文章，可设置修改密码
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
├── worker/                   网页发布服务（Cloudflare Worker）
│   ├── index.js              文章列表/读取/保存/删除 API
│   └── wrangler.toml
└── .github/workflows/deploy.yml
```

## 写文章

### 网页里直接写

打开站点「写博客」页（`/write/`），无需登录 GitHub：

1. 选择「新建文章」或已有文章，填写标题、文件名（文章 ID）、日期、标签、摘要与正文，右侧实时预览（Markdown 由 marked 渲染在 sandbox iframe 中）。
2. 可选填写「修改密码」：
   - 设置了密码的文章：只有输入该密码才能修改或删除；密码以 PBKDF2-SHA256（30000 次迭代）加盐哈希保存到文章 front matter 的 `passwordHash` 字段，不保存明文。编辑时可输入新密码更换，或勾选「取消密码保护」恢复为所有人可修改。
   - 新建时不设密码的文章：任何访客都可以修改或删除。编辑无密码文章时可输入密码补设保护。
3. 点击「保存并发布」，页面调用网页发布服务（Cloudflare Worker），由 Worker 用仓库密钥提交 `src/content/posts/<ID>.md` 到 `main` 分支；GitHub Actions 构建完成（约 1 分钟）后站点更新。编辑已有文章会带上文件 sha，冲突时提示重新加载或重新输入密码；删除文章需二次确认及密码（若设置了密码）。
4. 旧版 `format: html` 文章仅支持查看，不能在网页编辑器中保存或删除，需在仓库中直接修改。

### 仓库内直接写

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

`format: html` 用于正文本身就是完整 HTML 文档的文章：页面通过 iframe 的 `srcdoc` 渲染（未启用 sandbox，文章内脚本与站点同源），保留文章自带的样式和脚本。从旧系统迁移过来的 6 篇文章使用该格式，网页编辑器对它们只读。

提交到 `main` 分支后，GitHub Actions 会自动构建并部署。

## 本地开发

需要 Node.js >= 22.23.4。

```bash
npm install
npm run dev      # 本地开发
npm run build    # 生成 dist/
npm run preview  # 预览构建产物
```

网页编辑器需要云函数地址，否则「保存」会提示未配置。在 `.env`（已被 git 忽略）或构建环境中设置 `PUBLIC_EDITOR_API_URL`，例如：

```bash
PUBLIC_EDITOR_API_URL=https://thunder-blog-editor.c6thunder-blog.workers.dev
```

Worker 的 `ALLOWED_ORIGIN` 已包含 `http://localhost:4321` 与 `http://127.0.0.1:4321`，本地 `npm run preview`（4321 端口）可直接联调；若改用其他端口需同步修改 `worker/wrangler.toml` 并重新部署。

站点部署在项目路径 `/thunder.github.io/`，`astro.config.mjs` 中 `site` 与 `base` 已按此配置。若更换域名或仓库名，需要同步修改：

- `astro.config.mjs` 的 `site`、`base`
- `src/pages/sitemap.xml.ts` 的 `ORIGIN`
- `public/robots.txt` 中的 Sitemap 地址

## 部署（GitHub Pages）

1. 推送本仓库到 `main` 分支。
2. 在仓库 `Settings → Pages → Build and deployment` 中把 `Source` 设为 **GitHub Actions**。
3. 工作流 `.github/workflows/deploy.yml` 使用 Node 24，执行 `npm ci`、`npm run build` 并发布 `dist/`。

## 网页发布服务（Cloudflare Worker）

网页写博客通过 `worker/` 下的 Cloudflare Worker 代理读写仓库。仓库密钥只保存在 Worker Secret 中，不会进入前端、构建产物或 Git 历史。

1. 创建 Fine-grained personal access token：`https://github.com/settings/personal-access-tokens/new`
   - Repository access：Only select repositories → `C6thunder/thunder.github.io`
   - Permissions → Repository permissions → `Contents: Read and write`（`Metadata` 自动只读）
2. 部署 Worker（需要 Cloudflare 账号，首次会打开浏览器登录）：

```bash
cd worker
npx wrangler login
npx wrangler secret put GITHUB_TOKEN
npx wrangler deploy
```

`wrangler secret put` 会提示输入密钥，粘贴上一步的 `github_pat_...` 即可（不要把注释跟在命令后面，否则会被当成参数）。

3. Worker 默认地址为 `https://thunder-blog-editor.c6thunder-blog.workers.dev`（已在 `src/config.ts` 中作为默认值）。若使用其他子域或自定义域名，可在 GitHub 仓库 `Settings → Secrets and variables → Actions → Variables` 新建变量 `PUBLIC_EDITOR_API_URL` 覆盖（本地开发写入 `.env`）。
4. 仓库名、分支、内容目录、允许的站点来源在 `worker/wrangler.toml` 的 `[vars]` 中配置，默认已对应本仓库与 `https://c6thunder.github.io`（另含本地开发来源 `http://localhost:4321`、`http://127.0.0.1:4321`）。若 Workers 使用自定义域名，请同步修改 `ALLOWED_ORIGIN`。
5. 限流配置在 `worker/wrangler.toml` 的 `[[ratelimits]]` 中：读接口每 IP 60 秒 120 次；写操作全局与每 IP 60 秒各 15 次；受保护文章的密码尝试每 IP+文章 60 秒 10 次。超限返回 429。

安全说明：

- 任何访客都可发布文章（按当前站点设定）；Worker 已内置 Cloudflare Rate Limiting binding，仍建议在 Cloudflare 控制台补充 WAF Rate limiting / Turnstile 等防护。
- 不设置密码的文章任何人可改可删；密码哈希保存在公开仓库中，弱密码可被离线爆破，请使用足够随机的密码。PBKDF2 迭代次数受 Workers Free 套餐 10ms CPU 限制设为 30000。
- 旧版 `format: html` 文章不可在网页编辑器中保存或删除；网页提交的文章只允许 Markdown。
- Markdown 渲染时会移除原始 HTML 并拦截 `javascript:` 等危险链接，避免访客文章造成 XSS。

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
- **安全提醒**：旧版前端曾内置可解密的 GitHub 写权限 token（且存在于本仓库 git 历史中）。请到 GitHub `Settings → Developer settings → Personal access tokens` 撤销/轮换该 token。新版由 Worker Secret 持有仓库密钥，站点代码、构建产物与仓库中不包含任何 Token。

## 许可证

MIT，见 [LICENSE](LICENSE)。
