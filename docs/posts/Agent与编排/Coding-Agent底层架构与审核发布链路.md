---
title: Coding Agent 底层架构与审核发布链路：从 ReAct 源码机制到四阶段代码审核
date: 2026-12-21
tags: [Agent, Harness, ReAct, 代码审核, 架构设计]
category: agent
roadmap: true
stage: 3
order: 1
statusLabel: 知识库合辑
summary: 整合本地知识库 3 篇 Harness 与审核专题：梳理 ReAct 报文协议、五层源码机制与权限边界，以及 AI 产出 90% 代码时的四阶段发布链路。
keywords: [Coding Agent:96, Claude Code 源码:92, 四阶段代码审核:90, Async Generator:84, MCP 协议:83]
---

# Coding Agent 底层架构与审核发布链路：从 ReAct 源码机制到四阶段代码审核

看 Claude Code、Codex 这类 Coding Agent，通常要看两件事：一是外层 Harness 怎么把模型输出变成受控的多轮工具调用；二是当 90% 的代码都由 AI 产出后，团队怎么靠分层发布把住线上质量。

## 一、最小闭环：4 角色 JSON 报文与 Harness 五大职责

大模型本身不会直接操作本地文件或终端，真正干活的是外层运行时 **Harness**。每次 API 请求核心包含 `messages` 与 `tools` 两块，其中 `messages` 用四种角色串联起完整记忆：`system`（岗位说明书） / `user`（用户输入） / `assistant`（模型推理与工具申请单） / `tool`（本地执行后的 `tool_result`）。

```text
用户输入 → 拼接 system + tools + messages → 发往 LLM API
   ├── 返回纯文本（无 tool_use）→ 输出结果，循环终止
   └── 返回工具申请单（tool_use）→ Schema 校验 → 权限/沙箱检查 → 本地执行
          → 追加 tool_result 到 messages → 进入下一轮 ReAct 循环
```

工程实践中一个高频坑点是协议不兼容：**Responses API**（`input` 字段）、**Chat Completions API**（`messages` 字段）与 **Anthropic API** 互不兼容，跨模型接入时必须在网关或中转代理层做格式适配。

### 四种 Harness 控制流对比

| 控制流形态 | 核心机制 | 适用边界 |
|------|------|------|
| 简易问答 | 单轮直出，无工具反馈 | 摘要、翻译、纯知识问答 |
| Workflow（DAG） | 预定义固定步骤与分支 | 路径确定的业务审批与数据管道 |
| ReAct Agent Loop | 每轮依据观察（Observation）动态决策下一步 | 路径无法穷举的编码、排错任务 |
| Multi-Agent | 多角色委派任务、独立上下文并行协作 | 大规模探索、读写分离评审 |

## 二、工业级 Coding Agent 五层源码解剖

以 Claude Code 这类成熟 Harness 为例，模块分工比较清楚：

1. **入口与界面层**：`main` 做进程级准备，`run` 加载配置、Git 状态、`CLAUDE.md`、`Skill` 与 `MCP Server` 组装工具池，再路由至 `REPL` 或非交互模式。核心循环用 **Async Generator（`async function*` + `yield`）** 向外持续吐出 `queryEvent` 事件流，让终端 UI、命令行和 SDK 各自独立。
2. **核心状态机（`queryLoop`）**：严格区分启动静态配置 `QueryParams` 与动态增长状态 `QueryLoopState`；并发工具执行器只允许标记 `concurrencySafe` 的只读工具并行，同文件写操作强制串行。
3. **Tool 双面契约与安全边界**：面向模型提供 `name / description / inputSchema`；面向运行时提供权限校验、读写分类与 `call` 执行。例如 `Bash` 工具先做静态只读分析，**无法可靠解析的复合命令一律保守拦截或转人工审批**。
4. **MCP 与渐进式上下文工程**：通过 **MCP** 把外部服务映射成统一内部工具；对大量 **Skill** 采用「先传 `name + description` 路由简介，命中后再按需读取正文」，并依靠 `/compact` 生成结构化摘要替换历史、保留最后一次输出以维持连贯。

## 三、90% 代码由 AI 产出后，如何审核与发布？

AI 生成代码的速度很快，逐行人工看不过来，完全不看风险又太大，只挑重点看也没法事先保证漏掉的不是出问题的那几行。更务实的做法是把审核拆进四阶段发布链路：

| 阶段 | 核心关卡 | 解决的痛点 |
|------|------|------|
| PR 前 | AI 自测举证（运行/截图） + **全新上下文 Agent 审代码** | 原会话带着写码惯性容易“考生自批试卷”，全新 Agent 不知前情反而更客观 |
| PR 中 | CI 确定性检查 → AI 审核（发现/筛选/硬阻塞处理） → 独立安全审核 → 按风险分级审批 | 机器先挡掉 90% 确定性错误，低风险免人批，中/高风险分别由 1–2 人把关 |
| 合并时 | 合并队列（Merge Queue） | 与最新 `main` 合并后再跑测试，拦截“各自正确但合在一起报错”的冲突 |
| 合并后 | 功能开关内部先行 → `latest` / `stable` 双渠道灰度 → 观察与秒级关开关回滚 | 即使偶发漏网，也能在影响放大前远程关闭止损 |

### 让 AI 审核真正可控的三项优化机制

- **用真实线上事故建评测集**：记录「线上故障 + 引入该故障的 PR」组成评测集，调 Prompt 或换模型必须跑分高于基准才保留。
- **同步度量无效意见率**：根据作者反馈（改了 / 误报 / 故意写 / 无所谓）及无问题 PR 测试，压低噪音意见，避免把省下来的时间重新耗在看废话上。
- **控制轮数防无限拉扯**：超过 3 轮未过强制停下来反思整体方案；前几轮看全局影响，后续轮次**只审新改的几行**；同类问题一次指出、不重复提旧意见。

## 四、人和 AI 的最终分工

整条流程背后的原则是 Humans steer, Agents execute。人的精力有限，应该花在机器替代不了的五件事上：判断哪些需求该做、审核计费和安全这类高风险代码、把关后续会被大量照抄的架构样板、核验机器给出的测试证据够不够充分，以及为线上结果负责。
