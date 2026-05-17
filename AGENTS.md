# 项目上下文

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **Database**: Supabase (PostgreSQL) + Drizzle ORM (仅 schema)
- **i18n**: 自定义 LocaleProvider + useLocale hook

## 项目概述

个人艺术展览网站——"未完成的故事"。以叙事驱动为核心，气质定位"粗粝真实"，
强调创作中的"未完成"与"正在进行"。支持中英双语切换。

## 目录结构

```
├── docs/
│   └── prd.md               # 产品需求文档
├── public/                   # 静态资源
├── scripts/                  # 构建与启动脚本
├── src/
│   ├── app/                  # 页面路由与布局
│   │   ├── api/              # API 路由
│   │   │   ├── config/       # 站点配置接口
│   │   │   ├── contact/      # 联系表单接口
│   │   │   ├── interactions/ # 访客互动接口
│   │   │   ├── journals/     # 创作手记接口
│   │   │   └── storylines/   # 故事线接口
│   │   ├── contact/          # 联系/合作页
│   │   ├── interact/         # 访客互动页
│   │   ├── journal/          # 创作手记页（列表+详情）
│   │   ├── globals.css       # 全局样式（粗粝真实设计体系）
│   │   ├── layout.tsx        # 根布局（含导航+双语）
│   │   └── page.tsx          # 首页/艺术家自述
│   ├── components/
│   │   ├── ui/               # Shadcn UI 组件库
│   │   └── site-header.tsx   # 站点导航栏
│   ├── hooks/
│   │   ├── use-locale.tsx    # 双语切换 Hook
│   │   └── use-mobile.ts     # 移动端检测
│   ├── lib/
│   │   ├── i18n.ts           # 国际化翻译表
│   │   └── utils.ts          # 通用工具函数
│   ├── storage/database/
│   │   ├── supabase-client.ts # Supabase 客户端
│   │   └── shared/schema.ts  # 数据库表结构定义
│   └── server.ts             # 自定义服务端入口
├── DESIGN.md                 # 设计规范
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 数据库表

| 表名 | 用途 | 关键字段 |
|------|------|---------|
| journals | 创作手记 | type (essay/sketch/process/collage), title_zh/en, content_zh/en |
| interactions | 访客互动 | target_id, target_type, type (like/comment/submission/continuation) |
| storylines | 社区故事线 | title_zh/en, seed_content_zh/en |
| contact_messages | 联系消息 | name, email, message |
| site_config | 站点配置 | key, value_zh/en |

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。

## 开发规范

### 编码规范

- 默认按 TypeScript `strict` 心智写代码
- 禁止隐式 `any` 和 `as any`
- 函数参数、返回值、事件对象应有明确类型
- Supabase 操作必须检查 `{ data, error }` 并 throw

### next.config 配置规范

- 配置路径不要写死绝对路径，使用 path.resolve/__dirname/process.cwd()

### Hydration 问题防范

- 严禁 JSX 中直接使用 typeof window / Date.now() / Math.random()
- 必须用 'use client' + useEffect + useState 确保动态内容仅客户端渲染
- 禁止非法 HTML 嵌套

### Supabase 规范

- **CRUD 用 Supabase SDK**（`client.from()`），不用 Drizzle ORM 查询
- **字段名 snake_case**
- **delete/update 必须带 filter**
- **不要删除 health_check 系统表**

### UI 设计规范

- "粗粝真实"视觉体系：焦茶褐、深炭灰、锈红色调
- paper-card、ink-splatter、pencil-line、torn-edge 等 CSS class
- 非对称布局、胶带粘贴感、做旧纸张质感
- 禁止光滑圆角卡片 + 科技蓝渐变
