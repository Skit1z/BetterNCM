<div align="center">
  <img width="120" src="https://user-images.githubusercontent.com/66859419/183120498-1dede5b4-0666-4891-b95f-c3a812b3f12f.png" />
  <h1>BetterNCM (Monorepo / NCM 3.1.x Fix)</h1>
  <p>PC 版网易云音乐客户端插件管理器（核心 DLL + JS Framework + 一键安装器 统一仓库）</p>
</div>

---

## 仓库结构

本仓库将原版分散的多个仓库（`BetterNCM` 核心、`js-framework`、`libcef`、`BetterNCM-Installer`）整合为单一仓库，克隆后无需额外拉取子模块：

```text
.
├── src/                    # BetterNCM 核心（C++20 / Detours / CEF Hook -> msimg32.dll）
│   ├── js-framework/       # 前端注入框架（TypeScript + React + esbuild）
│   └── 3rd/libcef/         # CEF 头文件与导入库
├── installer/              # 一键图形化安装器（Rust + Druid -> BetterNCM-Installer.exe）
├── resource/               # 内置 PluginMarket 插件资源
├── installer_releases.json # 安装器读取的版本与下载清单
├── BetterNCMII.sln         # Visual Studio 解决方案
└── vcpkg.json              # C++ 依赖清单
```

## 主要修复与优化（基于 BetterNCM 1.3.4）

1. **网易云 3.1.x 顶栏图标布局修复**：精准挂载到 `MiniModeIconBar_*` 并自适应 `HeaderRow_*` 网格尾列，解决图标换行与窗口关闭按钮被挤出边界的问题。
2. **修复 `remove_all: 拒绝访问` 崩溃**：同时检测 `native_plugin` 与 `.x64.dll`（如 `InfLink-rs`）占用状态，全部 `remove_all` 改用非抛异常重载。
3. **增量插件解压**：通过 `.plugin.stamp` 校验大小与修改时间，未变更插件跳过重复解压，提升启动速度。
4. **并发与内存泄漏修复**：为 `EasyCEFHooks` 的 `urlMap` 加互斥锁、及时释放已完成的缓存条目，修复 `fillData` 64 KB 堆泄漏及 `App::~App()` 优雅关闭与 `/api/fs/*` 路径越界检查。

## 安装方式

### 一键安装（推荐）
前往 [Releases](https://github.com/Skit1z/chromatic/releases) 下载 `BetterNCM-Installer.exe`，双击运行点击 **安装 / 重装更新** 即可自动部署 `msimg32.dll`。

### 手动安装
从 [Releases](https://github.com/Skit1z/chromatic/releases) 下载 `BetterNCMII.dll`，放入网易云音乐安装目录（如 `C:\Program Files\Netease\CloudMusic`）并重命名为 `msimg32.dll`。

## 从源码构建

### 1. 构建核心 DLL（`BetterNCMII.dll`）
```powershell
# 安装前端依赖
cd src/js-framework
npm install
cd ../..

# 安装 C++ x64 依赖（需 Visual Studio 2022 + vcpkg）
vcpkg install --triplet=x64-windows --x-install-root=./vcpkg_installed/

# 编译 Release|x64
msbuild BetterNCMII.vcxproj /p:Configuration=Release /p:Platform=x64 /m
```

### 2. 构建一键安装器（`BetterNCM-Installer.exe`）
```powershell
cd installer
cargo build --release --target x86_64-pc-windows-msvc
# 产物位于 installer/target/x86_64-pc-windows-msvc/release/betterncm_installer.exe
```
