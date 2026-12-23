import { defineConfig } from 'vitepress'

export default defineConfig({
  // 站点标题和描述（SEO 核心）
  title: '我的技术博客',
  description: 'AI Agent 开发、CS 基础、项目实战——一个计算机专业学生的技术探索空间',
  lang: 'zh-CN',

  // 主题配置
  themeConfig: {
    // 站点标识
    logo: '/favicon.svg',
    siteTitle: '我的技术博客',

    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      {
        text: '文章',
        items: [
          { text: 'Agent 开发', link: '/posts/agent/what-is-agent' },
          { text: 'CS 基础', link: '/posts/cs/tcp-handshake' },
          { text: '项目实战', link: '/posts/projects/vitepress-blog' },
        ]
      },
      { text: '留言板', link: '/guestbook' },
      { text: '关于', link: '/about' },
    ],

    // 侧边栏（按分类组织）
    sidebar: {
      '/posts/agent/': [
        {
          text: '🤖 Agent 开发',
          items: [
            { text: 'LLM 底层机制与推理优化：从分词注意力、约束解码到 KV Cache 与 PagedAttention', link: '/posts/agent/llm-inference-and-foundations' },
            { text: 'RAG 检索增强生成工程全解：六种切块策略、双路检索与落地选型', link: '/posts/agent/rag-engineering-guide' },
            { text: 'Coding Agent 底层架构与审核发布链路：从 ReAct 源码机制到四阶段代码审核', link: '/posts/agent/harness-and-ai-code-review' },
            { text: '什么是 AI Agent？从概念到实践', link: '/posts/agent/what-is-agent' },
            { text: '提示词工程：让 AI 听懂你的话', link: '/posts/agent/prompt-engineering' },
            { text: 'AI Agent 概念模型：从大模型到完整系统', link: '/posts/agent/agent-concept-model' },
            { text: '如何开发一个 Agent：前置准备清单', link: '/posts/agent/agent-dev-prep' },
          ]
        }
      ],
      '/posts/cs/': [
        {
          text: '💻 CS 基础',
          items: [
            { text: '后端工程全栈跃迁路线：从语言、MySQL 与 Redis/MQ 到高可用与容灾架构', link: '/posts/cs/backend-roadmap-and-architecture' },
            { text: '并发编程与内存管理底层脉络：从进程线程协程到栈堆、GC 与 Rust 所有权', link: '/posts/cs/concurrency-and-memory-model' },
            { text: '终端、Shell 与 Linux 开发环境全解：从手写 Go Shell 到 PowerShell 与 WSL 远程链路', link: '/posts/cs/shell-terminal-dev-env' },
            { text: 'TCP 三次握手与四次挥手', link: '/posts/cs/tcp-handshake' },
            { text: '进程与线程：到底有什么区别', link: '/posts/cs/process-vs-thread' },
            { text: 'DNS 概念与应用：从域名解析到 CDN', link: '/posts/cs/dns' },
          ]
        }
      ],
      '/posts/projects/': [
        {
          text: '🔧 项目实战',
          items: [
            { text: 'AI 编程与 Agent 长期工程化实战：从上下文机制到 Harness 三马具', link: '/posts/projects/ai-coding-context-harness' },
            { text: 'AI 时代深度阅读与母题思考：读论文四象限与八条可跨问题复用的母题提示词', link: '/posts/projects/ai-reading-and-meta-prompts' },
            { text: '消除写作「AI 味」的实战系统：从叙事逻辑归因到采访式逐字底稿与科普复述法', link: '/posts/projects/interview-writing-and-ai-habits' },
            { text: 'AI 辅助项目实战方法论：从五步工作流、去 AI 味 UI 细节到鸿蒙上架闭环', link: '/posts/projects/ai-fullstack-ui-harmonyos-workflow' },
            { text: 'VitePress 个人博客从零搭建', link: '/posts/projects/vitepress-blog' },
            { text: '教育类 Agent：我的下一个项目规划', link: '/posts/projects/education-agent' },
          ]
        }
      ]
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lfyu778' }
    ],

    // 页脚
    footer: {
      message: '写下即是思考，思考即是成长',
      copyright: 'Copyright © 2026'
    },

    // 本地搜索
    search: {
      provider: 'local'
    },

    // 文章目录（右侧 TOC）
    outline: {
      label: '本页目录',
      level: [2, 3]
    },

    // 上一篇/下一篇
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    }

    // 注意：已移除 editLink，个人博客不需要"在 GitHub 上编辑"
  },

  // Markdown 配置
  markdown: {
    lineNumbers: true
  },

  // 字体预加载 + favicon
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    [
      'link',
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' }
    ],
    [
      'link',
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }
    ],
    [
      'link',
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;600;700&display=swap' }
    ]
  ]
})
