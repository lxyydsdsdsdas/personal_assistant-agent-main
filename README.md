<h1 align="center">Personal Assistant Agent</h1>

<p align="center">
  <b>本地运行、可持续演进的个人智能体系统</b>
</p>


<p align="center">
  多 Provider · 主次模型路由 · 工具与子代理 · Agent Team · Scheduler · 三层记忆 · 流式 WebUI · Windows 桌面端
</p>


<p align="center">
  <a href="https://github.com/lxyydsdsdsdas/personal_assistant-agent-main">GitHub 仓库</a>
  ·
  <a href="docs/windows-packaging.md">Windows 打包说明</a>
  ·
  <a href="AGENTS.md">开发协作指南</a>
</p>


---

`Personal Assistant Agent` 是一个以 Python 为核心、默认在本地运行的个人 Agent 工程。它不是单轮聊天 Demo，而是一套包含模型调用、工具执行、长期记忆、任务调度、协作队友、权限控制和可恢复运行状态的完整系统。

项目内的主智能体人格名为 **MOSS**。你可以通过 CLI、WebUI 或 Windows 桌面端与它交互。

## 核心能力

- **多 Provider LLM 调用层**：支持 OpenAI、Anthropic、Gemini、DeepSeek、OpenRouter、DashScope、SiliconFlow、AWS Bedrock、Azure OpenAI、本地 Ollama/vLLM/LM Studio 和自定义 OpenAI-compatible endpoint 等。
- **主次模型路由**：每个模型条目同时配置主模型与次模型；复杂决策和写入任务走主模型，轻量读取、核验和记忆压缩优先走次模型，失败时自动降级。
- **工具调用与子代理**：内建命令、文件、搜索、网页、技能、Todo、Scheduler 和 Agent Team 工具；只读工具可并发执行。
- **Agent Team**：持久保存队友 roster、inbox 和独立上下文，通过消息按需唤醒队友协作。
- **本地 Scheduler**：持久支持 `at`、`every` 和 `cron` 任务，可触发主动 Agent turn、Team wake 和系统维护任务。
- **Ask / Plan / Auto 控制模式**：高影响操作先询问，Plan 模式只允许只读探索与计划提交，Auto 模式提供更高自动执行权限。
- **三层记忆与自动压缩**：工作记忆、情景记忆和长期记忆协同运行，支持历史归档、记忆快照、diff 和恢复。
- **流式 WebUI**：通过 WebSocket 展示消息增量、工具调用、子代理、队友、Scheduler、Ask 和 Plan 事件。
- **附件与多模态**：支持上传图片、PDF、JSON、CSV、文本和 Markdown；视觉模型可直接接收图片。
- **MCP 外部工具**：支持通过 stdio 或 SSE 接入 MCP 服务，并将工具统一注册到 Agent。
- **Windows 桌面端与桌宠**：Electron 桌面端可启动本地后端；Windows 打包版内置透明桌宠窗口。

## 界面模块

WebUI 提供以下工作区：

| 模块      | 用途                                           |
| --------- | ---------------------------------------------- |
| Chat      | 流式对话、工具轨迹、Ask / Plan 卡片、停止运行  |
| Model     | Provider 与主次模型配置、文本和视觉连通测试    |
| Tokens    | Token 用量、模型路由、缓存命中和 fallback 统计 |
| Skills    | 浏览和编辑项目技能                             |
| Tools     | 查看内建工具与 MCP 工具                        |
| Team      | 管理持久队友、消息与运行轨迹                   |
| Scheduler | 管理长期任务、运行历史和系统维护任务           |
| Configs   | 编辑可公开配置模板和本地用户档案               |
| MCP       | 管理外部 MCP 服务                              |
| Memory    | 查看长期记忆、版本快照、维护状态和 Watchlist   |

## 环境要求

- Python `>= 3.10`
- Node.js 与 npm，用于 WebUI、Electron 桌面端和桌宠
- Git
- Windows 打包需要 PowerShell

## 快速开始

### 1. 安装 Python 后端

Windows PowerShell：

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pip install -e .
personal_assistant-agent init
```

Linux / macOS：

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pip install -e .
personal_assistant-agent init
```

初始化向导会创建本地模型配置和 WebUI 偏好。API key 会写入被 Git 忽略的 `model_config.json`。

### 2. 启动 CLI

```bash
personal_assistant-agent chat
```

兼容入口：

```bash
python agent.py
```

### 3. 构建并启动 WebUI

```bash
npm --prefix webui install
npm --prefix webui run build
personal_assistant-agent web --open
```

默认地址：

```text
http://127.0.0.1:8765
```

前端开发模式：

```bash
npm --prefix webui run dev
```

Vite 会把 `/api` 和 `/ws` 代理到 `127.0.0.1:8765`，因此开发时还需要单独运行后端：

```bash
personal_assistant-agent web --no-open
```

### 4. 启动 Electron 桌面端

```bash
npm --prefix electron-webui install
npm --prefix electron-webui run start:fresh
```

桌面端会寻找可用 Python，启动本地 WebUI 后端，然后打开 Electron 窗口。如果 `8765` 端口已经运行本项目后端，桌面端会复用它。

### 5. 启用可选桌宠

```bash
npm --prefix desktop-pet install
personal_assistant-agent pet start
```

常用管理命令：

```bash
personal_assistant-agent pet status
personal_assistant-agent pet stop
personal_assistant-agent pet restart
```

## CLI 命令

```text
personal_assistant-agent init
personal_assistant-agent chat
personal_assistant-agent web [--host HOST] [--port PORT] [--open|--no-open]
personal_assistant-agent status
personal_assistant-agent doctor [--dev]
personal_assistant-agent pet status|start|stop|restart
```

也可以通过 `--root` 指定项目工作区：

```bash
personal_assistant-agent --root /path/to/workspace chat
```

## 模型配置

推荐使用初始化向导或 WebUI 的 Model 页面维护 `model_config.json`：

```bash
personal_assistant-agent init
```

每个模型条目至少包含：

```json
{
  "name": "my-model-entry",
  "provider": "deepseek",
  "mainModelId": "deepseek-reasoner",
  "secondaryModelId": "deepseek-chat",
  "apiKey": "",
  "apiBase": "https://api.deepseek.com"
}
```

- `mainModelId`：主 Agent、复杂决策、写入型子代理和 coder 队友。
- `secondaryModelId`：记忆压缩、轻量只读子代理、核验和 reader/reviewer 类队友。
- 次模型不可用时会自动 fallback 到主模型，并记录 fallback 原因。
- WebUI 返回模型配置时会脱敏 API key。
- 视觉测试通过后会为对应条目保存 `supportsVision=true`。

完整模板见 [`model_config.example.json`](model_config.example.json)。

## 权限模式

| 模式              | 行为                                                         |
| ----------------- | ------------------------------------------------------------ |
| `ask_before_edit` | 默认模式。读取和普通编辑可执行；危险、不确定、破坏性或高影响操作先询问 |
| `auto`            | 工具层不主动审批，但仍受路径安全、Schema 校验和工具异常保护约束 |
| `plan`            | 只允许只读探索、`ask_user` 和 `propose_plan`；计划批准或取消后恢复原模式 |

CLI 与 WebUI 支持：

```text
/mode ask
/mode auto
/mode plan
/mode status
/plan on
/plan off
/stop
```

Ask / Plan 的 pending 状态会写入本地控制状态，并可在刷新或重启后恢复。

## 记忆与运行恢复

系统将运行数据写入本地 `memory/`：

| 路径                                | 用途                            |
| ----------------------------------- | ------------------------------- |
| `memory/history.jsonl`              | 当前活跃对话历史                |
| `memory/history_archive/*.jsonl.gz` | 压缩后的原始历史归档            |
| `memory/MEMORY.local.md`            | 长期记忆                        |
| `memory/YYYY-MM-DD.md`              | 情景记忆                        |
| `memory/versions/`                  | 记忆版本快照                    |
| `memory/runtime/events.jsonl`       | WebUI 活跃行为事件              |
| `memory/scheduler/`                 | Scheduler 持久任务与 action log |
| `memory/external/state.json`        | External Bridge durable 状态    |
| `memory/_checkpoint.json`           | 未完成 turn 的恢复点            |

每个 turn 开始和工具批次结束后都会保存 checkpoint。异常退出后，系统优先从 checkpoint 恢复，并修复 tool call 与 tool result 配对。

当上下文用量达到阈值时，系统会压缩较旧历史，更新情景记忆、长期记忆和用户档案，同时把原始记录归档。

## Scheduler 与 Watchlist

Scheduler 支持：

- 单次任务：`at`
- 固定间隔：`every`
- Cron 表达式：`cron`
- 主动 Agent turn
- Team teammate wake
- 系统维护任务

WebUI 启动后会恢复持久任务，并注册受保护的系统任务：

- `memory-maintenance`
- `runtime-maintenance`
- `team-stale-recovery`
- `token-ledger-maintenance`
- `watchlist-check`

`memory/watchlist.md` 用于记录希望系统长期关注的事项。Watchlist 会先使用次模型判断 `skip/run`，只有需要行动时才触发完整主动 turn。

## Agent Team 与子代理

子代理适合一次性的独立任务，拥有独立 history 和受限工具白名单。当前内置角色：

| 类型               | 适合任务           | 默认模型 |
| ------------------ | ------------------ | -------- |
| `xiaohuangmen`     | 快速确认、短命令   | 次模型   |
| `sili_suitang`     | 阅读代码、整理文档 | 次模型   |
| `dongchang_tanshi` | 网页抓取、资料探索 | 次模型   |
| `shangbao_dianbu`  | 审计、清点、核验   | 次模型   |
| `neiguan_yingzao`  | 修改代码、工程实现 | 主模型   |

Agent Team 适合长期协作。队友状态保存在 `.team/`，采用按消息唤醒，不启动后台常驻轮询。

## MCP 外部工具

在项目根目录创建 `mcp_config.json`：

```json
{
  "servers": {
    "filesystem": {
      "transport": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/workspace"],
      "enabled": true,
      "tool_overrides": {
        "read_file": {
          "read_only": true
        }
      }
    }
  },
  "defaults": {
    "read_only": false,
    "exclusive": false
  }
}
```

MCP 工具会注册为 `mcp_{server}_{tool}`。第三方 MCP 子进程只继承白名单环境变量，不会自动获得模型 API key。

## 项目结构

```text
agent/
├── cli.py                 CLI 命令入口
├── loop.py                系统装配与主循环
├── runner.py              单轮执行、工具循环与错误恢复
├── model_config.py        模型配置与脱敏
├── model_router.py        主次模型路由
├── memory.py              记忆与 checkpoint
├── compactor.py           历史压缩
├── control/               Ask / Plan 控制
├── permissions/           三模式权限策略
├── runtime/               WebUI 行为事件持久化
├── scheduler/             长期任务系统
├── watchlist/             主动检查与投递过滤
├── team/                  持久 Agent Team
├── external/              External Bridge 基础设施
├── providers/             Provider 实现
├── tools/                 内建工具
├── subagents/             子代理注册表
├── mcp/                   MCP 客户端
└── web/                   aiohttp HTTP / WebSocket 后端

webui/                     Vue 3 + Vite + Tailwind WebUI
electron-webui/            Windows Electron 桌面端
desktop-pet/               可选 Electron 桌宠
templates/                 Agent、用户、记忆与子代理模板
skills/                    项目技能
assets/                    品牌与桌宠素材
tests/                     Python 单元测试
scripts/                   质量检查与 Windows 打包脚本
```

更完整的模块地图和协作约定见 [`AGENTS.md`](AGENTS.md)。

## 开发与验证

安装开发依赖：

```bash
python -m pip install -r requirements-dev.txt
```

统一质量门禁：

```bash
make check
```

`make check` 会运行：

1. `git diff --check`
2. Python 编译检查
3. `ruff`
4. `pytest`
5. WebUI production build

Windows 没有 `make` 时，可分别运行：

```powershell
git diff --check
.\.venv\Scripts\python.exe -m compileall -q agent tests
.\.venv\Scripts\python.exe -m ruff check agent tests
.\.venv\Scripts\python.exe -m pytest -q
npm.cmd --prefix webui run build
```

本地诊断：

```bash
personal_assistant-agent doctor
personal_assistant-agent doctor --dev
```

## Windows 打包

构建独立 Python 后端、NSIS 安装包和 Portable EXE：

```powershell
powershell -ExecutionPolicy Bypass -File scripts/build-windows.ps1
```

产物写入 `dist/windows/`。打包版运行数据写入 Electron `userData/workspace`，不会写入安装目录。

详见 [`docs/windows-packaging.md`](docs/windows-packaging.md)。

## 隐私与安全

以下本地文件不会提交到 Git：

```text
.env
model_config.json
personal_assistant.local.json
templates/USER.local.md
memory/
.team/
logs/
webui/dist/
webui/node_modules/
desktop-pet/node_modules/
electron-webui/node_modules/
build/
dist/
```

注意事项：

- `model_config.json` 可能包含明文 API key，只应保存在本地。
- External Bridge 当前只提供基础设施，不内置真实飞书、Slack 或 Telegram adapter。
- 所有外部消息必须汇入唯一主线，不创建平台独立会话。
- `/api/*` 未处理异常只返回安全错误与 `errorId`，详细 traceback 仅写入本地日志。
- Plan 模式和 pending Ask / Plan 状态会阻止高影响 WebUI mutation，避免绕过权限控制。

## License

本项目采用 [MIT License](LICENSE)。
