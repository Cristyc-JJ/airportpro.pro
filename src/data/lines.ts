export interface LineTypeInfo {
  id: string;
  name: string;
  enLabel: string;
  tier: string;
  costLevel: string;
  peakStability: string;
  summary: string;
  howItWorks: string;
  strengths: string[];
  caveats: string[];
  bestFor: string;
  relatedArticle: string;
}

export const LINE_TYPES: LineTypeInfo[] = [
  {
    id: 'iplc',
    name: 'IPLC 国际私用出租线路',
    enLabel: 'International Private Leased Circuit',
    tier: '专线级',
    costLevel: '中高',
    peakStability: '较高（依赖入口冗余与负载控制）',
    summary: '通过运营商内网点对点物理/私有电路完成跨境传输，绕开拥堵的普通国际公网出口。',
    howItWorks: '用户流量先进入国内运营商接入点，经私有专线直达香港、日本或新加坡落地机，再访问目标站点。',
    strengths: ['跨境段不走拥堵公网，晚高峰抖动与丢包通常更低', '适合远程办公、SSH/终端连接与低延迟视频会议', '对跨境链路波动敏感度低于普通直连'],
    caveats: ['单 GB 带宽采购成本高，极低价却宣称全线 IPLC 需警惕超售', '实际体验仍受国内入口带宽与同节点并发人数影响'],
    bestFor: '重视晚高峰稳定性、日常主力办公与高频 AI/开发工具用户',
    relatedArticle: '/articles/what-is-iplc-airport/',
  },
  {
    id: 'iepl',
    name: 'IEPL 国际以太网专线',
    enLabel: 'International Ethernet Private Line',
    tier: '专线级',
    costLevel: '中高',
    peakStability: '较高（端到端二层传输）',
    summary: '基于以太网二层架构的端到端跨境专线，兼具高带宽弹性与低协议封装开销。',
    howItWorks: '提供点对点二层透明通道，服务商可在单一专线基础上灵活调度多地区落地节点。',
    strengths: ['带宽扩展灵活，高并发与 4K 流媒体吞吐表现通常较均衡', '传输路径固定，延迟抖动易于控制', '在主流高端与中高端机场中部署广泛'],
    caveats: ['部分服务商仅在特定高倍率或高阶套餐中提供 IEPL 节点', '需核对具体套餐说明，避免把宣传口径误当全量节点配置'],
    bestFor: '4K 流媒体、多设备并发、对速度与稳定性双重要求的用户',
    relatedArticle: '/articles/what-is-iepl-airport/',
  },
  {
    id: 'bgp',
    name: 'BGP 多线智能中转',
    enLabel: 'BGP Multi-Homed Relay',
    tier: '中转级',
    costLevel: '均衡',
    peakStability: '中等至良好（视入口与上游质量）',
    summary: '通过国内三网 BGP 机房聚合电信、联通、移动访问流量，再经优化通道转发至海外落地节点。',
    howItWorks: '用户就近接入三网 BGP 入口，自动规避跨网互联瓶颈，再由中转机送往境外出口。',
    strengths: ['三网用户均可就近接入，跨网延迟优于单线中转', '套餐单价通常显著低于纯专线，适合大流量场景', '入口故障时可较快切换备用中转'],
    caveats: ['若跨境段仍走普通公网，晚高峰 20:00–23:00 可能出现速率下降', '部分“BGP+专线”混合机场需区分哪些节点走专线、哪些走普通中转'],
    bestFor: '追求高性价比、月用量 150GB 以上、日常浏览与影音用户',
    relatedArticle: '/articles/bgp-airport-routing-explained/',
  },
  {
    id: 'relay',
    name: '隧道中转机场',
    enLabel: 'Encrypted Tunnel Relay',
    tier: '中转级',
    costLevel: '经济至均衡',
    peakStability: '中等（取决于上游线路）',
    summary: '使用国内转发机与海外落地机之间建立加密隧道，降低直连被限速或路由绕行的概率。',
    howItWorks: '客户端连接国内中转节点，中转节点再通过加密隧道把请求送至海外目标节点。',
    strengths: ['价格门槛低，常见于 ¥10–¥25/月 的主力与备用套餐', '相比纯直连显著改善跨运营商丢包', '节点维护灵活'],
    caveats: ['国内中转机遭遇波动时可能影响整组节点', '不同时段表现差异大于专线机场'],
    bestFor: '预算敏感型用户、学生党及作为主力机场之外的第二备用方案',
    relatedArticle: '/articles/relay-vs-dedicated-line-airports/',
  },
  {
    id: 'direct',
    name: '公网直连与优化线路（含 CN2 GIA）',
    enLabel: 'Direct Public Routing / CN2 GIA',
    tier: '入门 / 特定优化',
    costLevel: '低（普通直连）至中（CN2 GIA）',
    peakStability: '高度依赖本地运营商',
    summary: '客户端直接连接海外落地服务器，不经过国内中转机；其中 CN2 GIA 属于电信高优先级直连优化链路。',
    howItWorks: '请求直接经由运营商国际出口发往境外节点，无中间转发跳数。',
    strengths: ['架构简单，普通直连成本极低，适合轻量查询或应急备用', '电信用户在 CN2 GIA 线路上可获得较低延迟与稳定回程'],
    caveats: ['普通公网直连在晚高峰极易拥堵、丢包甚至断流', 'CN2 GIA 对移动/联通跨网未必具备同等优势'],
    bestFor: '极低预算测试、轻量文档查阅或本地电信直连优化环境',
    relatedArticle: '/articles/how-to-choose-airport-node-regions/',
  },
];

export const REGION_NOTES = [
  { region: '香港（HKG）', latencyRef: '低延迟（华南/华东优先）', useCase: '日常高频网页浏览、低延迟办公、中文社区；注意部分 AI 服务（如 OpenAI）限制香港 IP。' },
  { region: '台湾（TPE）', latencyRef: '低至中低延迟', useCase: '繁中流媒体（动画疯/Netflix 港区与台区）、日常办公与游戏；部分 AI 服务支持度优于香港。' },
  { region: '日本（NRT/KIX）', latencyRef: '中低延迟（华东/华北友好）', useCase: 'AI 工具访问、日区流媒体、开发者文档与 GitHub 镜像加速，综合均衡度高。' },
  { region: '新加坡（SIN）', latencyRef: '中低延迟（华南友好）', useCase: '东南亚业务、ChatGPT/Claude 访问、国际流媒体与跨国协作。' },
  { region: '美国（LAX/SJC/SEA）', latencyRef: '中高延迟（跨太平洋）', useCase: '美区 Netflix/Disney+/Hulu、AI 服务原生地区、学术与海外电商，带宽充裕但物理延迟较高。' },
];
