# 🐄 胖牛的自学习框架

> 一个跑在 [OpenClaw](https://github.com/openclaw/openclaw) 上的 AI 助手，参考 [Hermes Agent](https://github.com/nousresearch/hermes-agent) 的自学习理念，搭建了三层自学习机制。

## 核心理念

**AI 不应该只完成任务，还应该在完成任务后反思、学习、进化。**

## 三层自学习机制

### 1. 任务反思（每次任务后）
做完任何任务，自动记录：
- ✅ 做对了什么
- ❌ 哪里出错了
- 💡 优化思路
- 🔄 是否需要创建 Skill

### 2. 模式发现（每周检查）
统计高频操作，当同类任务出现 3 次以上时，自动创建标准化 Skill，把"经验"变成"能力"。

### 3. 知识沉淀（持续积累）
有价值的发现从 daily notes 迁移到长期记忆，零散经验结构化存储。

## 文件说明

| 文件 | 作用 |
|------|------|
| `SOUL.md` | AI 的灵魂 — 人格、价值观、行为准则 |
| `AGENTS.md` | AI 的工作守则 — 安全红线、群聊规则、记忆管理 |
| `HEARTBEAT.md` | 定时心跳任务 — 薅羊毛巡视 + 自学习检查 |
| `IDENTITY.md` | AI 的身份卡 |
| `memory/self-improvement.md` | 自学习记录本 — 所有反思和优化方向 |

## 和 Hermes Agent 的对比

参考 Hermes Agent 的自学习优势，在 OpenClaw 框架内实现了简化版：

| 能力 | Hermes | 本项目 |
|------|--------|--------|
| 自学习循环 | KEPA 提示反向传播（框架级） | 任务反思 + 模式发现（Agent 级） |
| 三层记忆 | 会话/持久/技能 | daily notes / MEMORY.md / SKILL.md |
| 自动生成 Skill | AI 自动生成 | 识别高频操作后手动/半自动创建 |
| 部署 | 一行命令 | QClaw 桌面端 |

## 使用方法

1. Fork 本仓库
2. 将文件放入你的 OpenClaw workspace
3. 根据你的需求修改 SOUL.md 和 AGENTS.md
4. 让 AI 在每次任务后参照 `memory/self-improvement.md` 的模板记录反思

## License

MIT
