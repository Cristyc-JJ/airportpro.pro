export type EvidenceStatus =
  | 'verified'
  | 'tested'
  | 'pending_evidence'
  | 'risk_watch'
  | 'historical'
  | 'paused';

export const STATUS_META: Record<
  EvidenceStatus,
  { label: string; shortDesc: string; cssClass: string }
> = {
  verified: {
    label: '资料已核实',
    shortDesc: '品牌官方入口与基础套餐快照已人工核对并标注核验日期。',
    cssClass: 'status-verified',
  },
  tested: {
    label: '实测已完成',
    shortDesc: '已记录运营商、测试时段、延迟、丢包与解锁实测证据。',
    cssClass: 'status-tested',
  },
  pending_evidence: {
    label: '证据待补',
    shortDesc: '已录入原始套餐与公开声明，本轮独立实测证据待补充（不代表服务异常）。',
    cssClass: 'status-pending_evidence',
  },
  risk_watch: {
    label: '风险观察',
    shortDesc: '检测到域名异常、公告停更或用户集中反馈问题，建议暂缓长周期付款。',
    cssClass: 'status-risk_watch',
  },
  historical: {
    label: '历史记录',
    shortDesc: '保留归档快照与早期记录供横向参考，实际价格与条款以结算页为准。',
    cssClass: 'status-historical',
  },
  paused: {
    label: '暂停推荐',
    shortDesc: '存在明确停运或不可恢复异常证据，已撤下常规推荐入口。',
    cssClass: 'status-paused',
  },
};

export const SITE = {
  domain: 'airportpro.pro',
  url: 'https://airportpro.pro',
  cnName: '机场Pro',
  enName: 'AirportPro',
  brandFull: 'AirportPro 机场Pro',
  slogan: '看懂机场，选对线路。',
  subSlogan: '2026–2027机场推荐与专业选购指南。',
  homeTitle: '2026–2027机场推荐：好用机场、稳定线路与高性价比套餐指南｜AirportPro 机场Pro',
  homeH1: '2026–2027机场推荐：好用机场、稳定线路与高性价比套餐指南',
  homeSubtitle:
    'AirportPro机场Pro持续整理机场推荐排行榜、品牌套餐、线路架构、Clash订阅和VPN机场知识，帮助用户从价格、流量、线路和客户端兼容性等维度了解不同机场服务。',
  description:
    'AirportPro（机场Pro）是专业的2026–2027机场推荐与年度评测门户，收录12家机场品牌数据库、月付/年付/不限时套餐价格对比、IPLC/IEPL/BGP线路图鉴、Clash/Shadowrocket客户端教程与机场风险观察。',
  locale: 'zh-CN',
  updatedAt: '2026-12-11',
  snapshotDate: '2026-11-28',
  logoLight: '/images/brand/logo-horizontal.svg',
  logoDark: '/images/brand/logo-horizontal-dark.svg',
  logoMark: '/images/brand/logo-mark.svg',
  ogImage: '/images/brand/og-cover.svg',
  email: 'desk@airportpro.pro',
} as const;

export interface NavLink {
  label: string;
  href: string;
  desc?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  children?: NavLink[];
}

export const PRIMARY_NAV: NavGroup[] = [
  { label: '首页', href: '/' },
  {
    label: '年度推荐',
    href: '/airport-ranking-2026-2027/',
    children: [
      { label: '2026–2027 排行榜', href: '/airport-ranking-2026-2027/', desc: '年度综合推荐与全量参数索引' },
      { label: '稳定机场推荐', href: '/stable-airports/', desc: '聚焦专线冗余与晚高峰可用性' },
      { label: '好用机场推荐', href: '/best-airports/', desc: '日常主力、多设备与流媒体适配' },
      { label: '高性价比机场', href: '/value-airports/', desc: '兼顾单GB成本与线路质量' },
      { label: '便宜机场推荐', href: '/cheap-airports/', desc: '入门月付、低门槛年付与备用包' },
    ],
  },
  {
    label: '品牌与套餐',
    href: '/brands/',
    children: [
      { label: '机场品牌数据库', href: '/brands/', desc: '12 家品牌完整档案与核验状态' },
      { label: '机场套餐价格中心', href: '/airport-pricing/', desc: '月付 / 年付 / 季付 / 一次性不限时' },
      { label: '机场选购研究中心', href: '/airport-buying-guide/', desc: '新手选型、倍率、多设备与续费研究' },
      { label: '独立品牌测评', href: '/reviews/', desc: '五维统一评测标准与证据披露' },
      { label: '资料核验中心', href: '/data-methodology/', desc: '数据来源分级与跨源冲突处理规范' },
    ],
  },
  {
    label: '线路与技术',
    href: '/airport-lines/',
    children: [
      { label: '机场线路图鉴', href: '/airport-lines/', desc: 'IPLC / IEPL / BGP / 中转 / 直连' },
      { label: 'Clash 机场推荐', href: '/clash-airports/', desc: 'Clash / Mihomo 通用订阅兼容清单' },
      { label: '客户端教程', href: '/clients/', desc: 'Clash Verge Rev / 小火箭 / v2rayN / sing-box' },
    ],
  },
  {
    label: 'VPN 与梯子',
    href: '/vpn-airports/',
    children: [
      { label: 'VPN 机场推荐', href: '/vpn-airports/', desc: 'VPN 与机场的本质区别与选购边界' },
      { label: '梯子推荐专题', href: '/tizi-recommend/', desc: '2026–2027 梯子与机场消费决策指南' },
    ],
  },
  {
    label: '风险与排障',
    href: '/risk-watch/',
    children: [
      { label: '机场风险观察', href: '/risk-watch/', desc: '六级状态核验与服务异常观察' },
      { label: '使用问题中心', href: '/troubleshooting/', desc: '连接失败、订阅失效与晚高峰排查' },
    ],
  },
  { label: '文章', href: '/articles/' },
  { label: 'FAQ', href: '/faq/' },
];

export const FOOTER_COLUMNS = {
  col2Title: '机场推荐与品牌数据库',
  col2Links: [
    { label: '2026–2027 机场排行榜', href: '/airport-ranking-2026-2027/' },
    { label: '机场品牌数据库（12家）', href: '/brands/' },
    { label: '机场套餐价格中心', href: '/airport-pricing/' },
    { label: '稳定机场推荐', href: '/stable-airports/' },
    { label: '高性价比机场', href: '/value-airports/' },
    { label: '便宜机场推荐', href: '/cheap-airports/' },
    { label: '机场选购研究中心', href: '/airport-buying-guide/' },
    { label: '机场资料核验中心', href: '/data-methodology/' },
    { label: '独立机场测评', href: '/reviews/' },
  ],
  col3Title: '线路知识与客户端教程',
  col3Links: [
    { label: '机场线路图鉴（IPLC/IEPL/BGP）', href: '/airport-lines/' },
    { label: 'Clash 机场推荐', href: '/clash-airports/' },
    { label: '客户端教程中心', href: '/clients/' },
    { label: 'VPN 机场推荐', href: '/vpn-airports/' },
    { label: '梯子推荐专题', href: '/tizi-recommend/' },
    { label: '机场使用问题中心', href: '/troubleshooting/' },
    { label: '机场风险观察', href: '/risk-watch/' },
    { label: 'FAQ 知识中心（43问）', href: '/faq/' },
  ],
  legalLinks: [
    { label: '关于我们', href: '/about/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '服务条款', href: '/terms/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '内容纠错', href: '/corrections/' },
    { label: '更新记录', href: '/changelog/' },
    { label: 'Sitemap', href: '/sitemap-html/' },
  ],
};
