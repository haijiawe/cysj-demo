# 次元世界 CYSJ · 角色扮演 Agent 演示 Demo

> 把任何故事里的角色，变成能接住你话头的 Roleplay Agent。

面向角色扮演与故事创作者的轻量 Web Demo：**选世界 → 选模型 → 和角色对话 → 自动沉淀设定卡 → 导出 Markdown / JSON**。  
覆盖四大名著（西游记 / 三国演义 / 水浒传 / 红楼梦）与武侠、悬疑、科幻、西幻题材。纯前端、零配置、打开即演示；产品正在开发打磨中。

## 快速开始

环境要求：Node.js 18+（推荐 20+）与 npm。

```bash
npm install
npm run dev
```

打开终端提示的地址（默认 `http://localhost:5173`）。  
一条命令启动：`npm start`（等价于 `npm run dev`）。

生产构建与本地预览：

```bash
npm run build
npm run preview   # 默认 http://localhost:4173
```

类型检查：

```bash
npm run typecheck
```

## 环境变量

默认使用**演示模型（模拟回复）**，无需任何密钥；直接启动即可完整演示。  
如需接入真实模型，复制一份 `.env` 并填写（`.env` 已被 `.gitignore` 忽略，**不要提交密钥**）：

```bash
cp .env.example .env
```

| 变量 | 说明 | 示例 |
| --- | --- | --- |
| `VITE_AI_PROVIDER` | `mock`（默认）或 `api` | `mock` |
| `VITE_AI_API_BASE` | OpenAI 兼容接口地址，不含 `/chat/completions` | `https://api.example.com/v1` |
| `VITE_AI_API_KEY` | 接口密钥，仅放在本地 `.env` | `sk-...` |
| `VITE_AI_MODEL` | 模型名 | `your-model` |

接入逻辑在 `src/lib/ai.ts`：

- 默认走本地模拟回复，不发起任何网络请求；
- 当 `VITE_AI_PROVIDER=api` 且三项配置齐全时，会请求 `${VITE_AI_API_BASE}/chat/completions`；
- 接口异常或返回格式不符时自动回退到模拟回复，保证演示不中断；
- 浏览器直连第三方接口需对方支持 CORS；正式上线建议经自己的后端转发。

## 功能（P0）

1. **角色扮演 Agent 对话**：8 个世界、16 位角色（四大名著 + 武侠 / 悬疑 / 科幻 / 西幻）；每个角色预置开场对话与 3 条预设追问，支持手动输入、Enter 发送、Shift+Enter 换行。
2. **模型选择**：对话顶部提供模型选择器（CYSJ-RP-1 演示模型 + 豆包 / DeepSeek / GPT-4o 接入位）；当前演示统一由演示模型模拟回复，选择会被保存。
3. **设定卡自动沉淀**：首次新回复会自动把对话线索收成一张设定卡，也可随时点「从对话提炼」手动生成；右侧设定集支持按类型筛选、展开/收起、删除。
4. **本地保存与导出**：对话、设定卡、当前世界、模型和主题保存在浏览器 `localStorage`，刷新不丢；支持下载 Markdown、复制 JSON、一键重置演示数据。
5. **响应式与主题**：桌面三栏（世界 / 对话 / 设定集），手机改为底部三页签 + 全屏面板；支持星夜 / 纯白 / 纯黑三套主题。

明确不做：登录注册、支付、后台管理、复杂权限、原生 App、多人协作。

## 示例数据

- **8 个世界**：西游记、三国演义、水浒传、红楼梦（四大名著）；武侠江湖、雾夜探案、星海纪元、星辉学院（武侠 / 悬疑 / 科幻 / 西幻）
- **16 位角色**：孙悟空 / 唐三藏、诸葛亮 / 曹操、武松 / 林冲、林黛玉 / 贾宝玉、沈孤鸿 / 苏晚照、顾北辰 / 白露、零号 / 苏澜、艾琳 / 塞巴斯蒂安
- **48 条种子消息**：每位角色 3 条（角色开场 + 1 轮问答），打开对话即有上下文
- **16 张示例设定卡**：每个世界 2 张（设定卡 / 剧情卡 / 台词卡）
- **模型选项**：CYSJ-RP-1（演示模型）、豆包 · 角色扮演、DeepSeek · 角色扮演、GPT-4o · 角色扮演（后三者为接入中）
- 对话过程中会继续生成新的设定卡，全部数据位于 `src/data/worlds.ts`、`src/data/models.ts` 与 `src/lib/ai.ts`

## 项目结构

```text
CYSJ-demo/
├─ public/
│  └─ favicon.svg              # 站点图标
├─ src/
│  ├─ main.tsx                 # 入口
│  ├─ App.tsx                  # 全局状态、对话发送、卡片、导出、持久化编排
│  ├─ styles.css               # 三套主题令牌 + 响应式样式
│  ├─ types.ts                 # 数据类型
│  ├─ data/
│  │  ├─ worlds.ts             # 8 个世界、16 个角色、种子对话、示例设定卡
│  │  └─ models.ts             # 模型选项：演示模型 + 多模型接入位
│  ├─ lib/
│  │  ├─ ai.ts                 # 模拟回复 + 可选真实接口 + 卡片生成
│  │  └─ storage.ts            # localStorage、Markdown / JSON 导出、复制
│  └─ components/
│     ├─ Landing.tsx           # 首页：价值主张、世界选择、三步体验、项目简介
│     ├─ Workspace.tsx         # 工作区：世界栏 / 对话区 / 设定集 + 手机底部导航
│     ├─ Modals.tsx            # 演示指南、一页项目简介
│     ├─ WorldArt.tsx          # 内联 SVG 世界插画（不依赖外部图片）
│     ├─ Typewriter.tsx        # 回复逐字动画（尊重减少动效偏好）
│     ├─ ThemeSwitch.tsx       # 三主题切换
│     └─ Icons.tsx             # 内联图标
├─ .env.example                # 环境变量示例（无真实密钥）
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ README.md                   # 本文件
├─ DEMO.md                     # 2 分钟演示流程 / 录屏脚本 + 3 分钟演示清单
└─ PROJECT.md                  # 一页项目简介
```

## 数据存储与重置

- 存储键：`cysj-world-demo:v2`（`localStorage`）
- 保存内容：当前世界、上次访问世界、当前角色、全部会话、全部设定卡、主题、当前模型
- 刷新页面会停留在刚才的工作区，对话与设定卡保持不变
- 重置：工作区右上角刷新图标，或首页「演示指南」→「重置演示数据」
- 清理浏览器站点数据也会恢复初始状态

## 演示流程

- 2 分钟录屏脚本 / 演示流程：见 [DEMO.md](./DEMO.md)
- 3 分钟「照着做就能演示」清单：见 [DEMO.md](./DEMO.md#3-分钟演示清单照着做就能演)
- 一页项目简介：见 [PROJECT.md](./PROJECT.md)，或页面内「项目简介」/「演示指南」

## 部署说明

本项目是纯静态 Vite 应用，构建后把 `dist/` 部署到任意静态托管即可，无需数据库和后端。

### 通用步骤

```bash
npm ci
npm run build
# 将 dist/ 目录作为站点发布目录
```

### Vercel

- Framework Preset：Vite
- Build Command：`npm run build`
- Output Directory：`dist`
- 环境变量默认留空即可（使用 mock）；如接真实接口，在项目设置里配置 `VITE_AI_*`

### Netlify

- Build command：`npm run build`
- Publish directory：`dist`

### Nginx

```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /var/www/cysj-demo/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

### GitHub Pages

- 本仓库已配置 `.github/workflows/deploy.yml`，推送到 `main` 后自动构建并发布到 GitHub Pages
- `vite.config.ts` 已设置 `base: "./"`，可直接在仓库子路径（如 `https://<用户名>.github.io/cysj-demo/`）下运行，无需改配置
- 首次启用：仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**
- 也可手动运行 `npm run build` 后把 `dist/` 发布到任意静态托管

> 注意：真实模型的 API Key 属于浏览器可见配置，仅适合个人演示；公开部署建议通过服务端代理转发并做限流。

## 合理假设与边界

- 产品主题按「CYSJ 次元世界对外展示 Demo」理解，不接现有 CYSJ 正式后端，不修改原仓库。
- 优先保证演示：使用演示模型模拟回复与内置示例数据，不要求联网与大模型额度。
- 当前仅单浏览器本地保存，不含账号、云同步与跨设备共享。
- 手机端按 390×844 与 360 宽度布局验证；超窄屏自动隐藏次要文案。
- 代码中不写死任何密钥；`VITE_AI_API_KEY` 只从 `.env` 读取，示例文件仅占位。

## 自测记录

- `npm run build`：通过（TypeScript 严格模式 + Vite 生产构建）
- 桌面 1440×900：首页无横向溢出；8 个世界与题材筛选正常；模型选择可切换并持久化；预设追问可收到回复；首次回复自动新增设定卡；「从对话提炼」可再新增；刷新后消息、卡片与模型保持不变
- 手机 390×844 与 360×800：首页 / 对话 / 设定集无横向溢出；模型选择器完整可见；底部三页签切换正常
- 无头 Chrome 控制台：无 JS 异常，资源请求无 404
- 详细演示步骤与验收清单见 [DEMO.md](./DEMO.md)