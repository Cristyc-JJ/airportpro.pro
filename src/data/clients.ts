export interface ClientGuide {
  id: string;
  name: string;
  platforms: string;
  core: string;
  license: string;
  subSupport: string;
  summary: string;
  highlights: string[];
  tutorialHref: string;
}

export const CLIENTS: ClientGuide[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: 'Windows / macOS / Linux',
    core: 'Mihomo (Clash.Meta)',
    license: '开源免费',
    subSupport: 'Clash / Mihomo 通用订阅',
    summary: '桌面端目前最主流的 Mihomo 图形客户端，支持 TUN 全局模式、可视化分流规则与多订阅配置管理。',
    highlights: ['原生支持 VLESS、Hysteria2、AnyTLS 等现代协议', '内置系统代理与 TUN 模式一键切换', '支持定时自动更新订阅与节点延迟批量测速'],
    tutorialHref: '/articles/clash-verge-rev-subscription-tutorial/',
  },
  {
    id: 'mihomo',
    name: 'Mihomo 内核生态（FlClash / Clash Mi / Party）',
    platforms: 'Windows / macOS / Android / iOS',
    core: 'Mihomo (Clash.Meta)',
    license: '开源免费为主',
    subSupport: 'YAML 规则订阅',
    summary: '取代旧版 Clash 内核的现代规则引擎，决定机场订阅能否正确解析新协议与智能分流策略。',
    highlights: ['兼容绝大多数机场通用 Clash 订阅链接', '支持策略组自动故障转移（fallback / url-test）', '跨平台配置结构统一，便于桌面与移动端同步习惯'],
    tutorialHref: '/articles/mihomo-airport-subscription-guide/',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: 'iOS / iPadOS / Apple Silicon macOS',
    core: '自研轻量内核',
    license: 'App Store 付费买断（外区账号）',
    subSupport: '通用 Base64 / Clash / 节点链接',
    summary: 'iOS 生态覆盖率最高的通用代理工具，软件本身不含节点，需配合机场通用订阅链接使用。',
    highlights: ['支持扫码、一键导入与粘贴通用订阅链接', '分流规则与延迟测试响应快、省电表现稳健', '购买软件仅支付一次给 Apple Store，节点流量另行向机场购买'],
    tutorialHref: '/articles/shadowrocket-airport-import-tutorial/',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN / v2rayNG',
    platforms: 'Windows / Linux / Android',
    core: 'Xray-core / sing-box',
    license: '开源免费',
    subSupport: '通用订阅 / Xray / sing-box',
    summary: '轻量、极客向的经典客户端组合，支持多内核切换，适合注重精细路由与极简资源占用的用户。',
    highlights: ['安装包小巧，老旧设备运行同样流畅', '自由切换 Xray 与 sing-box 内核以适配不同机场协议', 'Android 端 v2rayNG 配合按应用分流实用度高'],
    tutorialHref: '/articles/v2rayn-airport-subscription-tutorial/',
  },
  {
    id: 'sing-box',
    name: 'sing-box（官方端 / Hiddify / Nekobox）',
    platforms: 'Windows / macOS / Linux / iOS / Android',
    core: 'sing-box',
    license: '开源免费',
    subSupport: 'sing-box JSON / 通用订阅转换',
    summary: '新一代高性能通用代理平台，统一全平台内核架构，对 Hysteria2、TUIC、Reality 等新协议支持迅速。',
    highlights: ['内存占用低、并发转发效率高', '支持规则集（rule-set）按需远程更新', '适合同时维护桌面、移动端与软路由的高阶用户'],
    tutorialHref: '/articles/sing-box-airport-configuration-guide/',
  },
];
