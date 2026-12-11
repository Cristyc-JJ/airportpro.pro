---
title: "sing-box机场配置教程"
description: "从零掌握 sing-box 机场订阅配置：SFA/SFI/SFM 官方客户端安全下载、Remote Profile 订阅导入、规则与全局分流、TUN 接管及 DNS/时间同步排错。"
slug: "sing-box-airport-configuration-guide"
category: "客户端专题"
primaryKeyword: "sing-box机场订阅"
secondaryKeywords: ["sing-box教程", "sing-box客户端下载", "sing-box规则分流", "sing-box TUN配置"]
pubDate: "2026-12-11"
updatedDate: "2026-12-11"
readingMinutes: 9
isHowTo: true
featured: false
---

作为新一代通用代理平台，**sing-box** 凭借极高的运行效率、统一优雅的 JSON 配置结构，以及对 VLESS Reality、Hysteria2、TUIC v5、ShadowTLS、WireGuard 等现代协议的原生支持，正迅速成为跨平台代理生态的新标准。

与早期仅面向开发者的命令行内核不同，如今官方已经推出了覆盖全平台的图形客户端（SFA / SFI / SFM），第三方社区也涌现了 GUI.for.SingBox、Hiddify、NekoBox 等优秀外壳。本篇 **sing-box机场订阅** 配置教程将手把手带你完成官方安全下载、订阅导入、分流切换与核心排错。如果你想对比 Clash Verge Rev、Mihomo 或 v2rayN，可以先看[全平台客户端选型总览](/clients/)。

---

## 一、官方客户端版本与安全下载渠道

sing-box 官方团队（SagerNet）为不同系统维护了原生图形客户端，下载时务必认准官方发布源，远离搜索引擎中的“sing-box 中文破解版”仿冒站点：

- **iOS / iPadOS（SFI - sing-box for Apple）**：
  - 使用**非中国大陆区 Apple ID**，仅在 **App Store** 内登录并搜索 `sing-box VT`（开发者为 `Nekohasekai`）免费下载。切勿将外区共享账号登录到系统 iCloud。
- **macOS（SFM）**：
  - 可直接通过外区 Mac App Store 下载 `sing-box VT`，或前往 GitHub 官方仓库 `SagerNet/sing-box` 的 Releases 页面下载 `.dmg`（支持 Apple Silicon 与 Intel）。
- **Android（SFA）**：
  - 前往 GitHub `SagerNet/sing-box` Releases 下载 `SFA-x.x.x-universal.apk`，或通过 Google Play / F-Droid 官方渠道获取。
- **Windows / Linux 桌面用户**：
  - 官方核心为命令行版本；若习惯图形界面，推荐选用开源的 **GUI.for.SingBox**（GitHub Releases）或使用集成了 sing-box 核心的 **v2rayN** / **Hiddify**。

---

## 二、获取并导入 sing-box 机场订阅

sing-box 采用结构严谨的 **JSON** 配置文件，**不能直接导入老旧的 Clash YAML 或纯 Base64 链接**。因此导入前，请先确认你的机场是否支持 sing-box 专属订阅格式（可参考[主流机场协议与订阅兼容指南](/clash-airports/)）。

### 1. 检查订阅格式与转换方案

- **情况 A（最省心）**：机场后台直接提供“sing-box 订阅链接”，或订阅后端能识别 `sing-box` User-Agent 自动下发 JSON 配置。
- **情况 B（机场仅提供 Clash / 通用订阅）**：不要强行把 YAML 填进 sing-box（会直接报语法错误）。你可以借助可信的自建订阅转换工具（如 Sub-Store）将通用订阅转换为适配当前 sing-box 内核版本的 JSON 模板。

### 2. 在官方客户端（SFA / SFI / SFM）中导入步骤

1. 复制你的 sing-box 订阅链接（`https://...`）。
2. 打开 sing-box 客户端，切换到 **Profiles（配置）** 标签页。
3. 点击 **New Profile（新建配置）**：
   - **Name（名称）**：填写机场名称（如“主力机场”）。
   - **Type（类型）**：选择 **Remote（远程订阅）**。
   - **URL**：粘贴机场提供的 sing-box 订阅链接。
   - **Auto Update（自动更新）**：开启，并将 **Auto Update Interval** 设为 `1440` 分钟（每天自动更新一次）。
4. 点击右上角 **Create（创建）**，客户端会自动下载并校验 JSON 配置文件。
5. 回到 **Dashboard（仪表盘）**，确认顶部选中的是刚刚导入的配置，点击启动开关即可运行。

> **版本兼容提醒**：sing-box 在 1.11 / 1.12 等大版本迭代中逐步移除了部分旧字段（如旧版 `geoip`/`geosite` 改为 `rule_set` 规则集）。如果导入时提示 `unknown field` 或 `deprecated` 报错，通常是因为机场下发的 JSON 模板落后于你安装的最新版内核，请联系机场更新后端模板，或核对订阅链接是否需要附加版本参数。

---

## 三、规则模式（Rule）与全局模式（Global）切换

启动代理后，点击客户端的 **Groups（策略组）** 页面，可以看到配置文件中定义的 `selector`（手动选择）和 `urltest`（自动测速）分组。

### 1. 日常使用：规则分流（Rule）

sing-box 并没有像 Clash 那样在顶部硬编码一个“Rule/Global/Direct”三段切换栏，而是通过 JSON 里的 `route.rules` 与 `rule_set`（SRS 二进制规则集）驱动分流：
- **默认推荐**：在主节点选择组（通常命名为 `Proxy` 或 `节点选择`）中选定延迟低、稳定性高的海外节点，同时保持“国内直连”走 `direct` 出站。
- 优势：SRS 二进制规则集加载极快、内存占用极低（手机端尤为省电），国内网站自动直连，海外与 AI/流媒体服务按需分流。

### 2. 临时全局模式（Global）

如果你需要将所有流量临时强制走某个单一海外节点（例如排查规则漏判或测试纯净 IP）：
- 部分机场下发的 sing-box 模板会提供一个 `Global` 或 `Final` 策略组，只需将分流入口切到对应节点即可。
- 若使用第三方 GUI（如 GUI.for.SingBox 或 Hiddify），则可直接在仪表盘顶部的模式开关里一键切换 **Rule（规则）** 与 **Global（全局）**。

---

## 四、TUN 模式 vs 系统代理：sing-box 的核心优势

sing-box 在设计之初就把 **TUN 虚拟网卡** 作为一等公民，性能与稳定性在同类内核中表现尤为突出。

| 运行模式 | 适用平台与特点 | 使用建议 |
| :--- | :--- | :--- |
| **TUN 模式（虚拟网卡）** | iOS（SFI）、Android（SFA）、macOS（SFM）默认即通过系统 VPN/TUN 接口接管整机流量；Windows 需管理员权限开启 | **绝大多数平台的首选**，原生支持全栈 TCP/UDP 转发，命令行、游戏、聊天软件开箱即用 |
| **系统代理（Mixed Inbound）** | 仅在桌面端（Windows/macOS/Linux）将本地混合端口写入系统代理设置 | 适合无管理员权限的办公电脑，或仅需浏览器上网、不想改动系统路由表的场景 |

**桌面端开启 TUN 的注意点**：
- 在 macOS（SFM）首次启用时，按提示允许安装系统网络扩展（System Extension）；如果遇到局域网设备（如路由器、NAS）无法访问，确认配置里的 `tun` 入站已开启 `auto_route: true` 且 `route` 中包含 `ip_is_private -> direct` 规则。
- 在 Windows 第三方 GUI 中开启 TUN 后，请关闭“系统代理”开关，避免流量回环。

---

## 五、常见问题排查：JSON 报错、DNS 泄漏与时间同步

### 1. 启动报错 `parse config` 或 `decode inbound/outbound`

- **原因**：最常见的原因是订阅内容不是合法的 sing-box JSON（例如误填了 Clash 链接），或者内核版本与机场模板版本不匹配。
- **解决**：先确认从机场复制的是 sing-box 专用链接；如果确认链接无误仍报字段废弃错误，可查看报错日志中的具体字段名并反馈给机场客服更新模板。若机场长期无人维护或频繁失联，建议参考[机场风险与跑路预警观察](/risk-watch/)提前做好备选迁移。

### 2. 节点测速正常但网页打不开（DNS 与 FakeIP 排查）

- sing-box 的 DNS 模块高度灵活，但也容易因配置不当导致循环解析或 DNS 污染：
  - 确保配置中国内域名由国内直连 DNS（如 AliDNS / DNSPod）解析，海外域名走 `proxy` 出站的 DoH/DoT 解析，避免运营商污染。
  - 开启 TUN 且使用 `fakeip` 时，如果部分局域网服务或游戏异常，检查是否关闭了浏览器内置的“安全 DNS（DoH）”，防止浏览器绕过 sing-box 的 DNS 分流。

### 3. 全节点超时、TLS/Reality 握手失败（系统时间同步）

- 与其他客户端一样，sing-box 连接 VMess、VLESS Reality、Trojan 和 Hysteria2 时，**客户端与服务器时间误差不能超过 60–90 秒**。
- **解决**：在 Windows / macOS / iOS / Android 的系统“日期与时间”设置中开启自动同步，手动触发一次校时后重启 sing-box 即可恢复。

### 4. 移动端后台断流

- Android（SFA）用户请务必在系统电池优化设置中将 sing-box 设为 **无限制**，并在多任务界面锁定后台，防止国产 ROM 杀后台导致代理中断。

更多关于协议对比、节点倍率与流媒体解锁的实操问答，欢迎浏览我们的[机场与代理常见问题 FAQ](/faq/)。
