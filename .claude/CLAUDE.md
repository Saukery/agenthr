# AgentHR — Project Context

## 项目定位
AI 数字员工人才库 — Agent Directory MVP。第一阶段只做可浏览、可筛选、可展示的目录站。

## 技术栈
- Next.js 14 (App Router) + TypeScript + TailwindCSS
- Prisma + SQLite (MVP) → PostgreSQL (生产)
- pnpm

## 项目结构
```
agenthr/
├── prisma/          # Schema + Seed
├── src/
│   ├── app/         # Next.js App Router 页面
│   │   ├── agents/      # Agent 列表 + 详情
│   │   ├── roles/       # 岗位页
│   │   ├── industries/  # 行业页
│   │   ├── tools/       # 工具页
│   │   ├── risk-levels/ # 风险等级
│   │   ├── docs/        # 文档页
│   │   └── admin/       # 管理页
│   └── lib/         # 共享库 (prisma client, constants)
├── docs/            # 产品文档
└── public/          # 静态资源
```

## 硬性边界
1. 不修改 OpenClaw / quant-mini / finance-dashboard
2. 不接真实支付
3. 不做真实 Agent 执行
4. 不托管 API Key
5. 不做金融自动交易、医疗诊断、法律结论
6. 不做真实外发（邮件/飞书/短信）
7. Admin 只读展示 mock 数据
8. R3/R4 Agent 标注 Coming Soon / Disabled

## 开发约定
- **端口**：AgentHR 固定使用 `127.0.0.1:3100`（`pnpm dev`）。quant-mini 固定使用 `3000`。AgentHR 禁止占用 3000。
- 所有页面为 Server Components（无 'use client'）
- 数据从 Prisma 查询，服务端渲染
- 使用 TailwindCSS utility classes
- 颜色：brand Indigo 系
- 风险等级配色：R0 #22c55e / R1 #3b82f6 / R2 #f59e0b / R3 #ef4444 / R4 #7c3aed
- 金融/医疗/法律行业页面必须显示合规提示
- 分类常量定义在 src/lib/constants.ts
