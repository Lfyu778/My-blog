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
          { text: 'Agent 与编排', link: '/posts/Agent与编排/什么是AI-Agent-从概念到实践' },
          { text: 'LLM 推理与 RAG', link: '/posts/LLM推理与RAG/RAG检索增强生成工程全解' },
          { text: 'CS 与 408 底层', link: '/posts/CS与408底层/TCP三次握手与四次挥手' },
          { text: '后端与系统工具', link: '/posts/后端与系统工具/后端工程全栈跃迁路线' },
          { text: '项目实战与 UI', link: '/posts/项目实战与UI/AI编程与Agent长期工程化实战' },
          { text: '思考与方法论', link: '/posts/思考与方法论/AI时代深度阅读与母题思考' },
        ]
      },
      { text: '留言板', link: '/guestbook' },
      { text: '关于', link: '/about' },
    ],

    // 侧边栏（按 6 专栏组织）
    sidebar: {
      '/posts/Agent与编排/': [
        {
          text: 'Agent 与编排',
          items: [
            { text: 'Coding Agent 底层架构与审核发布链路', link: '/posts/Agent与编排/Coding-Agent底层架构与审核发布链路' },
            { text: 'AI Agent 概念模型：从大模型到完整系统', link: '/posts/Agent与编排/AI-Agent概念模型-从大模型到完整系统' },
            { text: '如何开发一个 Agent：前置准备清单', link: '/posts/Agent与编排/如何开发一个Agent-前置准备清单' },
            { text: '什么是 AI Agent？从概念到实践', link: '/posts/Agent与编排/什么是AI-Agent-从概念到实践' },
          ]
        }
      ],
      '/posts/LLM推理与RAG/': [
        {
          text: 'LLM 推理与 RAG',
          items: [
            { text: 'LLM 底层机制与推理优化', link: '/posts/LLM推理与RAG/LLM底层机制与推理优化' },
            { text: 'RAG 检索增强生成工程全解', link: '/posts/LLM推理与RAG/RAG检索增强生成工程全解' },
            { text: '提示词工程：让 AI 真正听懂你的话', link: '/posts/LLM推理与RAG/提示词工程-让AI真正听懂你的话' },
          ]
        }
      ],
      '/posts/CS与408底层/': [
        {
          text: 'CS 与 408 底层',
          items: [
            { text: '并发编程与内存管理底层脉络', link: '/posts/CS与408底层/并发编程与内存管理底层脉络' },
            { text: 'DNS 概念与应用：从域名解析到 CDN', link: '/posts/CS与408底层/DNS概念与应用-从域名解析到CDN' },
            { text: 'TCP 三次握手与四次挥手', link: '/posts/CS与408底层/TCP三次握手与四次挥手' },
            { text: '进程与线程：到底有什么区别', link: '/posts/CS与408底层/进程与线程-到底有什么区别' },
          ]
        }
      ],
      '/posts/后端与系统工具/': [
        {
          text: '后端与系统工具',
          items: [
            { text: '后端工程全栈跃迁路线', link: '/posts/后端与系统工具/后端工程全栈跃迁路线' },
            { text: '终端、Shell 与 Linux 开发环境全解', link: '/posts/后端与系统工具/终端Shell与Linux开发环境全解' },
          ]
        }
      ],
      '/posts/项目实战与UI/': [
        {
          text: '项目实战与 UI',
          items: [
            { text: 'AI 编程与 Agent 长期工程化实战', link: '/posts/项目实战与UI/AI编程与Agent长期工程化实战' },
            { text: 'AI 辅助项目实战方法论：工作流、UI 与鸿蒙上架', link: '/posts/项目实战与UI/AI辅助项目实战方法论-工作流UI与鸿蒙上架' },
            { text: 'VitePress 个人博客从零搭建', link: '/posts/项目实战与UI/VitePress个人博客从零搭建' },
            { text: '教育类 Agent：我的下一个项目规划', link: '/posts/项目实战与UI/教育类Agent-我的下一个项目规划' },
          ]
        }
      ],
      '/posts/思考与方法论/': [
        {
          text: '思考与方法论',
          items: [
            { text: 'AI 时代深度阅读与母题思考', link: '/posts/思考与方法论/AI时代深度阅读与母题思考' },
            { text: '消除写作「AI 味」的实战系统', link: '/posts/思考与方法论/消除写作AI味的实战系统' },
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
