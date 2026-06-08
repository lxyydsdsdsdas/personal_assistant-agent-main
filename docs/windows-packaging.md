# Windows EXE 打包

项目使用两层打包：

- PyInstaller 将 Python 后端构建为独立可执行目录。
- electron-builder 将桌面壳、后端和 WebUI 资源构建为 NSIS 安装包与 Portable EXE。

目标机器无需预装 Python 或 Node.js。

## 构建

在仓库根目录运行：

```powershell
powershell -ExecutionPolicy Bypass -File scripts/build-windows.ps1
```

已安装全部依赖时可跳过安装步骤：

```powershell
powershell -ExecutionPolicy Bypass -File scripts/build-windows.ps1 -SkipInstall
```

产物位于 `dist/windows/`：

- `Personal Assistant Agent-Setup-*-x64.exe`：安装包
- `Personal Assistant Agent-Portable-*-x64.exe`：便携版

## 运行时数据

打包应用不会向安装目录写入配置和记忆。首次启动时，它会把只读种子资源复制到 Electron
的 `userData/workspace`，后续的 `memory/`、`.team/`、模型配置和本地偏好都保存在该工作目录。
升级或重装应用不会覆盖已有用户数据；WebUI 静态文件会随应用版本刷新。
构建规则会排除 `templates/**/*.local.md`，避免把构建机器上的本地用户资料带入安装包。

打包版将桌宠作为主 Electron 进程内的第二个透明窗口运行，不需要额外安装
`desktop-pet/node_modules`，也不会启动第二个 Electron 进程。WebUI 中的桌宠开关仍然有效。
