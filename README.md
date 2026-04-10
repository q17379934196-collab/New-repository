# 德语学习网站 MVP（Next.js + Supabase + OpenAI）

这是一个单用户、自用的德语学习工具，先实现最核心两块：

1. 学习内容录入 + 每日复习（最基础间隔复习）
2. 德语文本粘贴后朗读（可调速度、可设重复次数）

## 1. 项目目录结构

```text
.
├── supabase/
│   └── schema.sql              # 数据库结构
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── items/route.ts  # 录入学习内容
│   │   │   ├── review/
│   │   │   │   ├── due/route.ts# 今日到期内容
│   │   │   │   └── route.ts    # 提交复习结果
│   │   │   └── tts/route.ts    # OpenAI TTS
│   │   ├── review/page.tsx     # 今日复习页面
│   │   ├── tts/page.tsx        # 德语朗读页面
│   │   ├── layout.tsx
│   │   └── page.tsx            # 录入页（首页）
│   ├── components/
│   │   ├── AddStudyForm.tsx
│   │   ├── ReviewList.tsx
│   │   └── TTSPlayer.tsx
│   └── lib/
│       ├── env.ts
│       ├── review.ts
│       ├── supabase.ts
│       └── types.ts
├── .env.example
└── README.md
```

## 2. 数据库 Schema（MVP）

核心只有两张表：

- `study_items`：存你录入的学习内容 + 复习状态
- `review_logs`：记录每次复习结果（again/good）

请在 Supabase SQL Editor 执行：`supabase/schema.sql`。

## 3. 开发步骤（最短路径）

1. 在 Supabase 建项目并执行 `schema.sql`
2. 配置 `.env.local`（参考 `.env.example`）
3. 安装依赖并运行：`npm install && npm run dev`
4. 每天先在首页录入，再去“今日复习”处理到期内容
5. 在“德语朗读”页面粘贴文本，调速度与次数播放

## 4. 页面职责

- `/` 首页（录入）
  - 存储今日新内容
  - 支持类型、正面、释义、标签
- `/review` 今日复习
  - 自动抓取 `next_review_date <= 今天` 的条目
  - 点击“没记住/记住了”更新下次复习日期
- `/tts` 德语朗读
  - 粘贴文本
  - 调速度
  - 设重复次数
  - 调用 OpenAI TTS 播放

## 5. 间隔复习规则（基础版）

当前采用固定间隔天数（按 level）：

- level 0 → 1 天
- level 1 → 3 天
- level 2 → 7 天
- level 3 → 14 天
- level 4 → 30 天
- level 5 → 60 天

评分规则：

- again：回到 level 0
- good：level +1（最多 5）

## 6. MVP 取舍说明

- 单用户：通过 `DEFAULT_USER_ID` 固定，不做复杂登录
- 每日自动告诉：体现在 `/review` 页面每日自动计算到期项
- 不做复杂调度、统计、权限、多端同步优化

这版优先保证“能跑、够用、简单”。
