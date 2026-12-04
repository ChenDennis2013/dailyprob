# 洛谷每日一题

本地使用 Node.js 22，运行 `npm ci`，再运行 `npm run dev` 预览或 `npm run build` 构建。

Cloudflare Pages 的构建命令为 `npm ci && npm run build`，输出目录为 `dist`。将生产分支设为远程仓库中接收每日推送的分支。配置远程后首次运行 `git push -u origin HEAD` 以建立上游跟踪关系。

题目放在 `src/content/problems/YYYY-MM-DD.md`，日期采用北京时间。格式如下。

```markdown
---
date: "YYYY-MM-DD"
problem: P0000
title: "题名"
difficulty: "提高+/省选−"
tags: ["算法标签"]
---

写一段无剧透的推荐理由。
```
