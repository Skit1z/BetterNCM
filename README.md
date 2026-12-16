
<div align="center">
  <image width="120em" src="https://user-images.githubusercontent.com/66859419/183120498-1dede5b4-0666-4891-b95f-c3a812b3f12f.png" />
  </div>
<h1 align="center">BetterNCM</h1>

<h4 align="center">PC版 NCM 客户端插件管理器</h4>

  
<h4 align="center">
<a href=https://github.com/MicroCBer/BetterNCM/wiki/%E5%BC%80%E5%8F%91%E6%96%87%E6%A1%A3>开发文档</a> · 
<a href=https://www.bilibili.com/video/BV1k44y197Fb/>介绍视频</a> · 
<a href=https://v2e2npdz15.feishu.cn/docx/UZkSd9d46o4fVOxaPNBcGXSenme>用户文档（社区）</a> · 
<a href=https://microblock.cc/betterncm/>项目页面</a>

</h4>

<div align="center">
  <image src="https://user-images.githubusercontent.com/66859419/215995178-82ec6501-b70f-4503-9e11-528399726e3a.png" />
</div>

![image](https://github.com/MicroCBer/BetterNCM/assets/66859419/9765fc45-a22b-4469-a015-e6b33b14418c)


---

兼容版本：`2.10.* ~ 3.1.*`（基于最后一版 BetterNCM `1.3.4` 维护与修复）



# 安装

- **一键安装**：前往本仓库 [Releases](https://github.com/Skit1z/BetterNCM/releases) 下载 `BetterNCM-Installer.exe`，运行后点击安装即可~
- **手动安装**：从 [Releases](https://github.com/Skit1z/BetterNCM/releases) 下载 `BetterNCMII.dll`，放入网易云音乐安装目录并重命名为 `msimg32.dll`。

# 仓库整合与修复说明

本仓库已将 `BetterNCM` 核心、`src/js-framework`、`src/3rd/libcef` 与 `installer`（一键安装器）整合至同一仓库，并包含以下修复与优化：

- 修复网易云 `3.1.x` 顶栏 BetterNCM 图标换行错位及关闭按钮被挤出边界的问题
- 修复 64 位原生插件（如 `InfLink-rs` 的 `backend.dll.x64.dll`）占用导致的 `remove_all: 拒绝访问` 崩溃
- 插件启动改为增量解压（`.plugin.stamp`），缩短启动耗时
- 修复 `EasyCEFHooks` 中 `urlMap` 并发锁、大文件缓存未释放、`fillData` 64 KB 堆泄漏及退出时 `httpServer` 优雅关闭与 `/api/fs/*` 路径越界检查

# 其他
## 相关
- [BetterNCM 生态组织](https://github.com/BetterNCM)
- [插件商店 下载量统计 仓库](https://github.com/BetterNCM/BetterNCM-PluginMarket-Analyze)
- [插件商店 插件源 仓库](https://github.com/BetterNCM/BetterNCM-Plugins)
- [Star History](https://api.star-history.com/svg?repos=MicroCBer/BetterNCM&type=Date)
