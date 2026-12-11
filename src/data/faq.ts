export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  relatedHref?: string;
}

export const FAQ_CATEGORIES = [
  '机场基础知识',
  '机场推荐与选购',
  '套餐价格',
  '流量倍率',
  '线路技术',
  'VPN与机场区别',
  'Clash客户端',
  'iOS订阅',
  'Android订阅',
  'Windows客户端',
  '机场连接问题',
  '机场风险与退款',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  // 1. 机场基础知识 (4)
  {
    id: 'what-is-airport',
    category: '机场基础知识',
    question: '什么是“机场”？为什么大家都叫机场而不是梯子？',
    answer: '“机场”源自早期代理协议 Shadowsocks 的纸飞机图标，后来行业把提供多地区代理节点订阅的服务商统称为机场。用户向机场购买流量套餐后，把订阅链接导入 Clash、Shadowrocket 等开源或通用客户端，即可按规则分流访问海外网络。',
    relatedHref: '/articles/vpn-vs-airport-differences-explained/',
  },
  {
    id: 'universal-sub-vs-app',
    category: '机场基础知识',
    question: '通用订阅和专用客户端有什么区别？',
    answer: '通用订阅提供一个标准化的 URL（支持 Clash/Mihomo、Shadowrocket、v2rayN、sing-box 等第三方客户端），优势是可自由搭配开源软件、自定义国内外分流规则、同时管理多个机场备份；专用客户端则是由服务商打包的定制 App，上手门槛低但通常绑定单一服务商且透明度不及开源客户端。',
    relatedHref: '/clash-airports/',
  },
  {
    id: 'more-nodes-better',
    category: '机场基础知识',
    question: '机场节点越多越好吗？',
    answer: '并不是。节点数量多但共用同一条拥堵出口或超售严重的机场，晚高峰体验往往不如节点精简但带宽充裕、入口具备冗余的专线机场。选购时应优先看常用地区（香港、日本、新加坡、台湾、美国）的有效可用率与高峰抖动，而不是只看节点总数。',
    relatedHref: '/airport-lines/',
  },
  {
    id: 'what-is-sub-link',
    category: '机场基础知识',
    question: '机场订阅链接是什么？泄露了怎么办？',
    answer: '订阅链接是包含你专属鉴权 Token 的节点配置地址，客户端通过它自动拉取最新节点和端口变更。切勿在群聊或公开截图里暴露完整订阅链接；如怀疑泄露，应立即登录机场官网用户面板点击“重置订阅链接”，旧链接随即失效。',
    relatedHref: '/articles/airport-subscription-link-expired-fixes/',
  },

  // 2. 机场推荐与选购 (4)
  {
    id: 'how-to-choose-2027',
    category: '机场推荐与选购',
    question: '2027机场推荐怎么选择？新手应该按什么顺序筛选？',
    answer: '建议按“四步过滤法”选择：第一步明确每月实际流量和核心用途（文档/AI/流媒体/办公）；第二步确认是否支持通用订阅（Clash/小火箭）及设备数要求；第三步优先选择支持月付或低门槛短期套餐的品牌先验证本地运营商晚高峰表现；第四步在确认稳定后再考虑季付或年付，同时保留一个不限时流量包作为备用。',
    relatedHref: '/airport-ranking-2026-2027/',
  },
  {
    id: 'criteria-good-airport',
    category: '机场推荐与选购',
    question: '好用机场有哪些判断标准？',
    answer: '一个“好用”的机场至少满足五个条件：第一，晚高峰 20:00–23:30 能稳定打开常用网页、AI 工具与高清视频，不频繁断流；第二，支持主流通用订阅且节点命名清晰（标注地区与倍率）；第三，套餐流量与计费周期透明无隐藏扣费；第四，核心地区覆盖齐全；第五，官网公告与工单通道维持正常维护。',
    relatedHref: '/best-airports/',
  },
  {
    id: 'criteria-stable-airport',
    category: '机场推荐与选购',
    question: '稳定机场怎么判断？只看测速截图靠谱吗？',
    answer: '只看单次白天的峰值测速截图并不可靠。判断稳定性的关键指标是：晚高峰连续多日的连通率、丢包率、延迟抖动、敏感时段后的节点恢复速度，以及是否具备多入口冗余（例如多地 BGP 或 IPLC/IEPL 专线）。建议亲自用月付在不同运营商网络（宽带+蜂窝）观察一周。',
    relatedHref: '/stable-airports/',
  },
  {
    id: 'pre-purchase-checklist',
    category: '机场推荐与选购',
    question: '新手机场购买前需要注意什么？',
    answer: '下单前务必核对四项：实际首次支付金额（区分年付总价与折算月价）、流量重置周期与是否包含一次性不限时选项、是否支持自己设备上的客户端（特别是 iOS 是否需要外区 Apple ID 购买小火箭）、以及退款与设备限制条款。切忌首单直接买多年大额套餐。',
    relatedHref: '/articles/airport-pre-purchase-checklist/',
  },

  // 3. 套餐价格 (4)
  {
    id: 'monthly-vs-annual',
    category: '套餐价格',
    question: '机场月付和年付区别？什么时候才值得买年付？',
    answer: '月付单月成本略高，但试错成本极低，遇到线路波动或服务商维护不力可随时止损；年付或轻量年付折算月均价往往低 20%–55%，但需一次性预付全年费用并承担更长周期的服务变动风险。通用建议是：新品牌一律先月付验证，连续稳定使用 2–3 个月后再考虑年付。',
    relatedHref: '/articles/airport-monthly-vs-annual-plan-guide/',
  },
  {
    id: 'onetime-no-expiry',
    category: '套餐价格',
    question: '机场一次性不限时流量包怎么选择？真的永久有效吗？',
    answer: '不限时流量包按总流量一次性买断、不按月清零，非常适合用量极低的用户或作为主力机场故障时的“救急备用”。选购时需注意两点：一是部分套餐虽称一次性，但设有 1 年或 2 年有效期，必须核对条款；二是“不限时”前提是服务商持续运营，不宜一次性囤积过大流量。',
    relatedHref: '/articles/airport-no-expiry-traffic-pack-guide/',
  },
  {
    id: 'monthly-quota-needed',
    category: '套餐价格',
    question: '日常使用一个月需要多少机场流量？',
    answer: '仅浏览网页、查资料与使用 ChatGPT/Claude 文字对话，每月 30GB–60GB 通常足够；日常刷 YouTube 1080P、社交平台与远程办公，建议 100GB–200GB/月；高频观看 4K 流媒体、大文件云盘同步或多人共享，则建议 300GB–500GB/月 以上，并留意高倍率节点消耗。',
    relatedHref: '/airport-pricing/',
  },
  {
    id: 'cheap-airport-reliable',
    category: '套餐价格',
    question: '几块钱的便宜机场靠谱吗？低价套餐有哪些局限？',
    answer: '低价入门机场（如 ¥10–¥15/月 或低价年付）在轻量浏览、备用应急场景下具有实用价值，但受限于带宽采购成本，通常采用公网中转或有限带宽出口，晚高峰速率波动概率高于中高端专线机场。把它定位为“轻量入门或第二备用”，合理管理预期即可。',
    relatedHref: '/cheap-airports/',
  },

  // 4. 流量倍率 (3)
  {
    id: 'how-multiplier-works',
    category: '流量倍率',
    question: '机场倍率如何计算？1×、2× 和 0.5× 分别代表什么？',
    answer: '实际扣除流量 = 实际使用流量 × 节点倍率。例如使用 1GB 流量，在 1× 节点扣除 1GB，在 2× 高阶专线节点扣除 2GB，在 0.2× 或 0.5× 低倍率节点则仅扣除 0.2GB 或 0.5GB。选购前务必查看节点名称旁的倍率标识。',
    relatedHref: '/articles/airport-multiplier-and-traffic-calculation/',
  },
  {
    id: 'lower-multiplier-better',
    category: '流量倍率',
    question: '机场节点倍率越低越好吗？',
    answer: '不一定。低倍率（如 0.1×–0.5×）通常部署在低成本直连或普通中转线路上，适合非高峰大文件下载；而 1× 或更高倍率节点往往对应成本更高的专线入口或原生 IP 落地。应根据当前任务动态搭配，而非盲目只连最低倍率节点。',
    relatedHref: '/articles/airport-multiplier-and-traffic-calculation/',
  },
  {
    id: 'quota-fast-drain',
    category: '流量倍率',
    question: '为什么感觉机场流量消耗特别快？如何排查？',
    answer: '常见原因有四个：一是误选了 2×–5× 高倍率节点看高清视频；二是开启了全局代理（Global）导致国内视频、云盘和系统更新也走了代理；三是客户端规则集过旧导致国内域名未直连；四是后台 P2P/BT 下载软件未做分流排除。切回“规则模式（Rule）”并检查倍率即可大幅降低消耗。',
    relatedHref: '/articles/airport-multiplier-and-traffic-calculation/',
  },

  // 5. 线路技术 (4)
  {
    id: 'iplc-vs-iepl',
    category: '线路技术',
    question: 'IPLC 和 IEPL 有什么区别？普通用户选哪个好？',
    answer: 'IPLC（国际私用出租线路）偏传统点对点物理/私有专线，IEPL（国际以太网专线）基于二层以太网架构、带宽调度更灵活。对终端用户而言，两者在跨境段都能绕开公网国际出口拥堵，实际体验差异往往不在于名称本身，而在于服务商分配的冗余带宽、入口质量和超售控制程度。',
    relatedHref: '/articles/iplc-vs-iepl-differences/',
  },
  {
    id: 'what-is-bgp-airport',
    category: '线路技术',
    question: 'BGP 机场是什么？和专线机场有什么不同？',
    answer: 'BGP 机场在国内入口部署了电信、联通、移动三网 BGP 机房，让不同运营商用户都能就近高速接入，再通过优化中转或混合专线转发至海外。它的优势是跨网兼容好、价格更亲民；但在极端晚高峰时，纯公网中转 BGP 的抖动控制通常弱于纯 IPLC/IEPL 专线。',
    relatedHref: '/articles/bgp-airport-routing-explained/',
  },
  {
    id: 'relay-vs-direct',
    category: '线路技术',
    question: '中转机场和直连机场有什么区别？',
    answer: '直连机场由用户设备直接连往海外服务器，路径简单但极易受晚高峰国际出口拥堵和丢包影响；中转机场先连接到国内中转机，再经由加密隧道送往海外落地，能显著改善跨运营商连通性与速度稳定性，是目前主流经济型与性价比机场的基础架构。',
    relatedHref: '/articles/relay-vs-dedicated-line-airports/',
  },
  {
    id: 'choose-node-region',
    category: '线路技术',
    question: '香港、日本、新加坡、台湾、美国节点分别适合什么用途？',
    answer: '香港与台湾延迟最低，适合日常办公、网页浏览与繁中流媒体；日本和新加坡兼顾低延迟与 AI 工具（ChatGPT/Claude/Gemini）可用性，是最均衡的主力地区；美国节点跨洋延迟较高，但带宽充裕，适合美区流媒体、学术资源与美区服务注册。',
    relatedHref: '/articles/how-to-choose-airport-node-regions/',
  },

  // 6. VPN与机场区别 (3)
  {
    id: 'vpn-vs-airport',
    category: 'VPN与机场区别',
    question: 'VPN 和机场有什么区别？应该选商业 VPN 还是机场？',
    answer: '商业 VPN（如传统海外 VPN 品牌）通常采用官方一键客户端、侧重隐私加密与全局隧道，但在复杂网络环境下的分流精细度和晚高峰速度往往不如现代代理协议；机场基于 Shadowsocks、Trojan、VLESS、Hysteria2 等协议，配合 Clash/小火箭可实现毫秒级国内外智能分流，更适合日常高频使用。',
    relatedHref: '/vpn-airports/',
  },
  {
    id: 'tizi-and-airport-same',
    category: 'VPN与机场区别',
    question: '“梯子推荐”和“机场推荐”是一回事吗？',
    answer: '“梯子”是大众对跨境网络代理工具的泛称，既包括机场服务，也包括商业 VPN 和自建 VPS 节点。对于绝大多数希望省心、注重分流效率和性价比的用户而言，机场 + 开源通用客户端是目前最主流的梯子方案。',
    relatedHref: '/tizi-recommend/',
  },
  {
    id: 'ai-tools-vpn-or-airport',
    category: 'VPN与机场区别',
    question: '使用 ChatGPT、Claude、Gemini 等 AI 工具选机场要注意什么？',
    answer: '核心看两件事：一是落地地区是否位于支持区（避开香港等受限地区，优先日本、新加坡、台湾、美国节点）；二是落地 IP 纯净度（避免万人骑高风控数据中心 IP 触发人机验证或账号风控）。使用期间尽量固定单一地区节点，减少频繁跨国跳 IP。',
    relatedHref: '/vpn-airports/',
  },

  // 7. Clash客户端 (4)
  {
    id: 'clash-import-steps',
    category: 'Clash客户端',
    question: 'Clash 机场订阅怎么导入？',
    answer: '登录机场官网用户后台，找到“一键导入 Clash”或复制“Clash 订阅链接”；打开 Clash Verge Rev 等 Mihomo 客户端，进入“订阅 / Profiles”页面粘贴链接并点击导入；随后在“代理 / Proxies”页面切换为“规则（Rule）”模式并选择可用节点，最后打开“系统代理”即可。',
    relatedHref: '/articles/clash-verge-rev-subscription-tutorial/',
  },
  {
    id: 'clash-vs-mihomo',
    category: 'Clash客户端',
    question: '旧版 Clash for Windows 还能用吗？为什么要换 Mihomo？',
    answer: '旧版 Clash for Windows 已长期停止维护，且不支持 VLESS Reality、Hysteria2、AnyTLS 等新一代机场协议，导入新机场订阅时经常报错或节点缺失。建议全面升级到基于 Mihomo（Clash.Meta）内核的 Clash Verge Rev、FlClash 或 Clash Mi。',
    relatedHref: '/articles/mihomo-airport-subscription-guide/',
  },
  {
    id: 'clash-tun-vs-system-proxy',
    category: 'Clash客户端',
    question: 'Clash 的系统代理和 TUN 模式有什么区别？',
    answer: '系统代理仅接管遵守操作系统代理设置的浏览器和部分软件，资源占用低，适合日常网页浏览；TUN 模式创建虚拟网卡接管几乎所有应用和终端命令行流量，适合开发者终端、桌面客户端或不支持系统代理的应用，但开启时通常需要管理员权限。',
    relatedHref: '/articles/clash-verge-rev-subscription-tutorial/',
  },
  {
    id: 'clash-rule-vs-global',
    category: 'Clash客户端',
    question: 'Clash 应该用规则模式（Rule）还是全局模式（Global）？',
    answer: '95% 的日常场景都应保持“规则模式（Rule）”，这样国内网站自动直连不耗流量，海外网站自动走代理节点；仅在排查某站点是否因分流规则遗漏而无法访问时，才临时切到“全局模式（Global）”验证。',
    relatedHref: '/clash-airports/',
  },

  // 8. iOS订阅 (3)
  {
    id: 'ios-shadowrocket-apple-id',
    category: 'iOS订阅',
    question: 'iPhone 使用 Shadowrocket（小火箭）为什么国区 App Store 搜不到？',
    answer: 'Shadowrocket 仅在非中国大陆区的 App Store 上架，且为付费买断应用（约 $2.99）。需登录美区/港区等海外 Apple ID 下载安装。切勿在“系统设置 → iCloud”里登录来路不明的共享账号，只应在 App Store 商店内单独登录，以防设备被锁。',
    relatedHref: '/articles/shadowrocket-airport-import-tutorial/',
  },
  {
    id: 'ios-shadowrocket-import',
    category: 'iOS订阅',
    question: 'Shadowrocket 怎么导入机场订阅并开启分流？',
    answer: '复制机场后台的通用订阅链接后，打开 Shadowrocket 点击右上角“+”→ 类型选择“Subscribe”→ 粘贴 URL 并保存；随后进入底部“配置”确保启用合理的分流规则，回到首页将“全局路由”设为“配置（Config）”，点击顶部开关即可连接。',
    relatedHref: '/articles/shadowrocket-airport-import-tutorial/',
  },
  {
    id: 'ios-free-clients',
    category: 'iOS订阅',
    question: 'iOS 除了小火箭还有哪些支持机场订阅的客户端？',
    answer: '除 Shadowrocket 外，进阶用户常用 Stash（高度兼容 Clash/Mihomo 规则）、Quantumult X、Loon、Surge，免费开源方案可关注 Clash Mi、sing-box 官方客户端与 Hiddify，均需在外区 App Store 获取。',
    relatedHref: '/clients/',
  },

  // 9. Android订阅 (3)
  {
    id: 'android-best-clients',
    category: 'Android订阅',
    question: 'Android 手机推荐用哪款客户端导入机场订阅？',
    answer: '安卓端目前主流免费开源选择为 FlClash、Clash Meta for Android（CMFA）与 v2rayNG。如果机场主要提供 Clash/Mihomo 订阅，优先选 FlClash 或 CMFA；如果偏好轻量化和 VLESS/Xray 通用订阅，v2rayNG 非常稳健。',
    relatedHref: '/clients/',
  },
  {
    id: 'android-keep-alive',
    category: 'Android订阅',
    question: '安卓手机锁屏后代理总是自动断开怎么办？',
    answer: '这是因为国产定制系统的省电策略杀死了后台 VPN 进程。请在手机“应用管理”中为代理客户端关闭电池优化（设为“无限制”）、开启后台自启动，并在最近任务栏里把客户端卡片下拉锁定。',
    relatedHref: '/articles/airport-node-connection-failed-troubleshooting/',
  },
  {
    id: 'android-per-app-proxy',
    category: 'Android订阅',
    question: '安卓客户端如何设置分应用代理，让银行和国产 App 不走代理？',
    answer: '在 FlClash、CMFA 或 v2rayNG 的设置中找到“访问控制 / 分应用代理”，选择“绕过模式（黑名单）”，勾选国内银行、支付、外卖和地图类应用即可让它们完全直连，既节省流量又避免风控提示。',
    relatedHref: '/clients/',
  },

  // 10. Windows客户端 (3)
  {
    id: 'windows-best-client',
    category: 'Windows客户端',
    question: 'Windows 电脑新手最推荐装哪款机场客户端？',
    answer: '首选 Clash Verge Rev（基于 Mihomo 内核，界面现代、协议全、支持一键切换系统代理与 TUN 模式）；如果电脑配置较老或习惯轻量托盘工具，可选 v2rayN。务必从 GitHub 官方 Releases 页面下载，避免搜索引擎广告里的仿冒安装包。',
    relatedHref: '/articles/clash-verge-rev-subscription-tutorial/',
  },
  {
    id: 'windows-proxy-leftover',
    category: 'Windows客户端',
    question: 'Windows 关掉代理软件后网页全都打不开了怎么办？',
    answer: '通常是软件异常退出未清理 Windows 系统代理端口所致。打开“Windows 设置 → 网络和 Internet → 代理”，关闭“使用代理服务器”开关即可立即恢复正常上网。',
    relatedHref: '/articles/airport-node-connection-failed-troubleshooting/',
  },
  {
    id: 'windows-time-sync',
    category: 'Windows客户端',
    question: '为什么系统时间不准会导致 Windows 节点全部连不上？',
    answer: 'VMess、Trojan、TLS 证书校验等现代代理协议对时间戳极其敏感，如果本地系统时间与标准时间误差超过 60–90 秒，握手会直接失败。前往 Windows“日期和时间”点击“立即同步”即可解决。',
    relatedHref: '/articles/airport-node-connection-failed-troubleshooting/',
  },

  // 11. 机场连接问题 (4)
  {
    id: 'peak-hour-slow',
    category: '机场连接问题',
    question: '机场晚高峰（20:00–23:30）速度慢怎么办？',
    answer: '按顺序排查：第一，刷新订阅并切换同地区其他编号节点或冷门地区（如新加坡/日本替代拥堵香港）；第二，检查是否开启了本地限速软件或路由器 QoS；第三，用手机蜂窝网络对比宽带，确认是否为单一运营商晚高峰丢包；若全线持续慢速，说明当前机场出口拥堵，建议换用专线机场或启用备用节点。',
    relatedHref: '/articles/airport-peak-hour-slow-speed-fixes/',
  },
  {
    id: 'connection-failed',
    category: '机场连接问题',
    question: '机场节点突然全部连接失败怎么办？',
    answer: '先执行 5 步快速定位：1. 检查套餐是否到期或流量耗尽；2. 核对本地系统时间是否准确；3. 点击更新订阅获取机场最新更换的入口域名/IP；4. 切换手机 4G/5G 热点排除本地 Wi-Fi DNS 污染；5. 登录机场官网或官方公告频道确认是否在临时维护。',
    relatedHref: '/articles/airport-node-connection-failed-troubleshooting/',
  },
  {
    id: 'sub-update-failed',
    category: '机场连接问题',
    question: '机场订阅链接更新失败（报超时或 403/502）怎么办？',
    answer: '最常见原因是订阅域名在本地网络环境下无法直连拉取。可以尝试：1. 先连上一个尚能通的旧节点或开启代理后再点击更新订阅；2. 登录机场官网查看是否更换了最新备用订阅域名；3. 在客户端设置中将订阅拉取 UA 切换为默认 Clash/Mihomo 标识；4. 更换 DNS 为 223.5.5.5 或 119.29.29.29 后重试。',
    relatedHref: '/articles/airport-subscription-link-expired-fixes/',
  },
  {
    id: 'streaming-not-unlock',
    category: '机场连接问题',
    question: '连上机场后 Netflix 只能看自制剧或 ChatGPT 报错怎么办？',
    answer: '这属于落地 IP 解锁策略问题而非线路断开。请切换到机场明确标注“解锁 / 流媒体 / 原生 / AI”的日本、新加坡、台湾或美国节点，清除浏览器 Cookie 后重开无痕窗口测试；如使用移动 App，需彻底杀掉 App 进程后重新打开。',
    relatedHref: '/articles/how-to-choose-airport-node-regions/',
  },

  // 12. 机场风险与退款 (4)
  {
    id: 'free-trial-trustworthy',
    category: '机场风险与退款',
    question: '机场免费试用可信吗？试用时应该注意什么？',
    answer: '正规机场的小额免费试用或 ¥1–¥5 体验包是很好的验证入口，但注意不要仅凭 10 分钟白天试用就下大额年付单——部分商家会将试用节点与正式节点分开，或白天负载极低。试用时切勿使用常用主力密码注册，也不要安装来源不明的闭源安装包。',
    relatedHref: '/articles/airport-free-trial-checklist/',
  },
  {
    id: 'detect-outage-vs-runaway',
    category: '机场风险与退款',
    question: '如何判断机场是临时故障还是已经失联跑路？',
    answer: '不要把“官网打不开”直接等同于跑路（可能是域名被屏蔽需要换备用域），也不要把“官网能打开”等同于服务正常（存在“挂站收款”风险）。应交叉核验四个信号：全部节点是否连续 72 小时以上不可用、官方频道/公告是否停止更新或禁言解散、工单是否长期无人回复、支付渠道是否异常。',
    relatedHref: '/articles/how-to-verify-airport-service-status/',
  },
  {
    id: 'airport-refund-policy',
    category: '机场风险与退款',
    question: '机场买完觉得不好用可以退款吗？',
    answer: '绝大多数机场因虚拟流量商品特性，原则上不支持无理由退款，少数品牌仅在“购买 24 小时内且流量消耗低于极小阈值（如 1GB）”且确属全线不可用时提供工单退款。因此最稳妥的风控手段永远是“首单月付 + 购前核对条款”。',
    relatedHref: '/risk-watch/',
  },
  {
    id: 'backup-airport-strategy',
    category: '机场风险与退款',
    question: '为什么老用户常建议“主力月付 + 备用不限时”双机场策略？',
    answer: '任何单一机场都可能遇到上游机房割接、入口维护或突发波动。将 80% 预算放在稳定的主力机场（按月/季付），另花 ¥20–¥50 买一份不同上游的“不限时一次性流量包”作为备用，可在突发断网时 10 秒切走，把停工风险降到最低。',
    relatedHref: '/risk-watch/',
  },
];
