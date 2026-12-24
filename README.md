# my-blog（FieldNote Console）使用与维护说明

博客前台是一个单文件静态页面（`blog-console/index.html`），所有文章源文件存放在 `docs/posts/` 目录下。平时写文章或改内容，只需要编辑对应的 Markdown 文件，再同步或推送到 GitHub 即可。

## 目录结构

```text
my-blog/
├── docs/posts/                  # 文章源文件（按 6 个专栏分文件夹）
│   ├── Agent与编排/             # 对应专栏：agent
│   ├── LLM推理与RAG/            # 对应专栏：rag
│   ├── CS与408底层/             # 对应专栏：cs
│   ├── 后端与系统工具/          # 对应专栏：infra
│   ├── 项目实战与UI/            # 对应专栏：projects
│   └── 思考与方法论/            # 对应专栏：thinking
├── scripts/sync-posts.mjs       # 将 docs/posts/*.md 同步写入 blog-console/index.html
├── blog-console/index.html      # 实际部署到 Vercel 的单文件页面
└── vercel.json                  # Vercel 构建配置（执行 npm run build:console）
```

## 日常增删改文章

### 1. 修改已有文章
直接到 `docs/posts/<对应专栏>/` 下打开中文 `.md` 文件修改保存即可。

### 2. 新增文章
把新建的 `.md` 文件放进对应的专栏文件夹（文件名可以直接用中文，如 `Go并发调度笔记.md`），脚本会自动按所在文件夹分配专栏，并在文件顶部按以下格式写 Frontmatter：

```markdown
---
title: 文章标题
date: 2026-12-24
tags: [Go, 并发, 后端]
roadmap: false
stage: 2
order: 10
summary: 一句话概括文章内容（不写会自动截取正文第一段）
keywords: [GMP模型:92, Channel:86, Context:80]
---

# 文章标题

正文内容……
```

常用字段说明：

| 字段 | 必填 | 说明 |
| :--- | :---: | :--- |
| `title` | 是 | 页面展示的文章标题，不写时默认取文件名 |
| `date` | 是 | 发布日期，格式 `YYYY-MM-DD`，列表按日期从新到旧排序 |
| `tags` | 建议 | 标签数组，如 `[Go, Redis]` |
| `summary` | 可选 | 列表与抽屉摘要；留空时脚本自动提取正文首个非标题段落 |
| `keywords` | 可选 | 词云与权重分析用，格式 `[关键词:权重]`；留空时自动从 `tags` 和正文加粗词提取 |
| `roadmap` | 可选 | `true` 表示收入首页「学习路线图」卡片，`false` 或不写则只归档到文章库（建议每阶段最多标 1–2 篇代表作，避免首页卡片过长） |
| `stage` | 可选 | 当 `roadmap: true` 时生效，填 `1` / `2` / `3`，对应路线图的 3 个阶段 |
| `order` | 可选 | 同阶段或同日期内的排序权重，数字越小越靠前 |
| `statusLabel` | 可选 | 状态徽章文案（如 `知识库合辑`、`已发布`），不写时脚本会自动推断 |

> 网页右上角的「撰写 / 上传文章」按钮只会把内容临时存到当前浏览器的 `localStorage`，方便快速试看，不会写入本地仓库。正式发文请直接修改 `docs/posts/` 下的 `.md` 文件。

### 3. 删除文章
直接删掉 `docs/posts/` 里对应的 `.md` 文件，再重新同步即可。

## 本地同步与预览

在项目根目录执行：

```powershell
# 1. 把 docs/posts/ 里的 Markdown 同步到 blog-console/index.html
npm run sync:posts

# 2. 启动本地静态预览（默认地址 http://127.0.0.1:4173/）
npm run dev:console
```

## 发布上线（GitHub + Vercel）

Vercel 已配置自动构建命令 `npm run build:console`（即 `node scripts/sync-posts.mjs`），每次推送到 `main` 分支都会自动重新同步并发布。

```powershell
npm run sync:posts
git add docs/posts blog-console/index.html
git commit -m "docs: 更新文章"
git push origin main
```

如果本地网络屏蔽了 SSH 22 端口，可改用 GitHub 官方 443 端口推送：

```powershell
git -c core.sshCommand="ssh -p 443" push ssh://git@ssh.github.com:443/Lfyu778/My-blog.git main
```
