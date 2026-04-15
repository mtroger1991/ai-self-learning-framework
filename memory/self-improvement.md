# 自学习记录 - Self Improvement Log

> 每次 task 完成后，记录反思、经验教训、优化方向。
> 在 heartbeat 时回顾，持续进化。

## 学习框架

### 三层自学习机制
1. **任务反思** - 每次任务完成后，记录：什么做得好、什么失败了、下次怎么改进
2. **模式发现** - 当同类任务出现 3 次以上，自动创建标准化 Skill
3. **知识沉淀** - 有价值的发现写入 MEMORY.md，零散的放这里

### 反思模板（每次任务后填写）
```
## [日期] [任务关键词]
- ✅ 做对了什么
- ❌ 哪里出错了
- 💡 优化思路
- 🔄 是否需要创建 Skill
```

---

## 2026-04-15 Distribute AI 登录任务
- ✅ 用 playwright channel:"chrome" 成功触发了 Discord OAuth
- ❌ 密码登录返回 400，原因未明（可能是 Google OAuth 账号没有设置密码）
- ❌ Google OAuth 在 OpenClaw browser 中 session 保存失败（401 on /internal/auth/data）
- ❌ Discord OAuth 没有登录态，需要先登录 Discord
- 💡 优化：应该先确认账号注册方式（Google/Discord/邮箱），再有针对性地处理
- 💡 优化：浏览器自动化时，playwright 比 OpenClaw browser 更灵活
- 💡 优化：PowerShell 管道中 `$_` 变量被截断，应该用 cmd.exe 或写文件避免
- 💡 优化：qclaw-text-file skill 的 Python 被安全策略拦截，需要找替代方案
- 🔄 可以创建 Skill：Distribute AI 登录流程（等登录成功后标准化）

## 2026-04-15 Hermes Agent 对比研究
- ✅ 子任务委派高效，2分钟出完整报告
- ✅ 对比维度全面，结构清晰
- 💡 研究能力可以直接复用到其他项目对比
- 🔄 可以创建 Skill：产品/框架对比分析模板

---

## 待改进清单
- [ ] 搞清楚 qclaw-text-file 在 Python 被拦截时的替代方案
- [ ] 建立 Distribute AI 账号的完整登录流程
- [ ] 整理常用操作，识别可自动化的模式
