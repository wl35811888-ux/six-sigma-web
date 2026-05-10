# CAQ 六西格码绿带学习平台

面向 CAQ Six Sigma Green Belt 考试备考的 Next.js App Router 示例项目，适合质量工程师、制造工程师和现场改善人员使用。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui 风格本地组件
- 本地 JSON 题库与章节数据
- Repository 接口封装，便于后续替换为 SQLite 或数据库 API

## 页面路由

- `/` 首页：考试介绍、学习路径、开始学习入口
- `/outline` 学习大纲：按 DMAIC 阶段组织章节
- `/chapters/[slug]` 章节详情：读取 Markdown 内容
- `/practice` 题库练习：单选、多选、判断、计算题
- `/exam` 模拟考试：随机抽题、倒计时、提交评分
- `/mistakes` 错题本：记录错误题目和知识点
- `/dashboard` 学习仪表盘：章节完成率、题目正确率、薄弱知识点
- `/admin/questions` 管理后台：新增/编辑题目字段

## 数据结构

- `data/chapters.json`：章节元数据
- `content/chapters/*.md`：章节 Markdown 内容
- `data/questions.json`：本地题库
- `lib/repositories.ts`：数据访问接口与 JSON 实现

## 后续接入数据库

保留页面与组件不变，新增一个实现 `QuestionRepository` / `ChapterRepository` 的 SQLite 或 API Repository，然后在 `lib/repositories.ts` 中切换实例即可。

## 本地运行

```bash
npm install
npm run dev
```
