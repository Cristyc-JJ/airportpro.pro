# AirportPro（机场Pro）｜关键词数据库与全站 URL 映射表（V1.0）

> 原则：依据真实搜索意图分配唯一着陆页（One Intent, One Canonical URL），严禁把所有关键词堆砌到首页。

---

## 1. 核心落地页与 URL 映射总表

| 页面类型 | 规范 URL | 主攻核心词 | 辅助词 / 长尾意图 | JSON-LD 类型 |
|---|---|---|---|---|
| 首页 | `/` | `2026–2027机场推荐` | `2026机场推荐`、`2027机场推荐`、`机场推荐`、`最新机场推荐` | `Organization`, `WebSite`, `WebPage` |
| 年度排行榜 | `/airport-ranking-2026-2027/` | `2026–2027机场推荐排行榜` | `机场推荐排行榜`、`机场推荐哪个好`、`2026最新机场推荐排行榜`、`2027年机场推荐哪个比较好` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 稳定机场 | `/stable-airports/` | `稳定机场推荐` | `稳定机场`、`稳定机场节点`、`好用稳定的机场有哪些` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 好用机场 | `/best-airports/` | `好用机场推荐` | `好用机场`、`高速机场推荐`、`机场品牌推荐` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 高性价比 | `/value-airports/` | `高性价比机场` | `高性价比机场怎么判断`、`机场性价比`、`机场套餐推荐` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 便宜机场 | `/cheap-airports/` | `便宜机场推荐` | `便宜机场月付`、`便宜机场推荐月付`、`便宜VPN推荐` | `WebPage`, `BreadcrumbList`, `ItemList` |
| VPN 机场 | `/vpn-airports/` | `VPN机场推荐` | `VPN推荐`、`2026 VPN推荐`、`2027 VPN推荐`、`VPN推荐排行榜`、`稳定VPN推荐`、`高速VPN推荐`、`机场VPN区别` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 梯子推荐 | `/tizi-recommend/` | `梯子推荐` | `2026梯子推荐`、`2027梯子推荐`、`好用梯子推荐`、`稳定梯子推荐`、`VPN梯子推荐` | `WebPage`, `BreadcrumbList`, `ItemList` |
| Clash 机场 | `/clash-airports/` | `Clash机场推荐` | `Clash Verge Rev机场`、`Mihomo机场订阅`、`Clash机场订阅怎么选择`、`机场通用订阅是什么意思` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 机场套餐中心 | `/airport-pricing/` | `机场套餐价格` | `机场月付推荐`、`机场年付推荐`、`机场不限时流量包`、`机场流量套餐`、`机场套餐比较`、`机场倍率`、`机场流量计算`、`机场购买指南`、`机场价格排行榜`、`机场套餐怎么选比较划算`、`机场年付套餐值得买吗`、`机场一次性流量包怎么选择` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 线路知识中心 | `/airport-lines/` | `机场线路推荐` | `机场节点推荐`、`高速机场节点`、`IPLC机场推荐`、`IEPL机场推荐`、`BGP机场推荐`、`CN2 GIA机场`、`专线机场`、`中转机场`、`直连机场`、`香港/日本/新加坡/美国/台湾机场节点`、`IPLC机场和IEPL机场哪个好` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 机场品牌库 | `/brands/` | `机场品牌推荐` | `机场品牌测评`、`机场服务商比较`（29 家完整档案入口） | `WebPage`, `BreadcrumbList`, `ItemList` |
| 品牌详情页（29页） | `/brands/<slug>/` | `<品牌名>评测 / 套餐价格` | `<品牌名>怎么样`、`<品牌名>线路与套餐`、`<品牌名>优惠与核验` | `WebPage`, `BreadcrumbList`, `Article` |
| 机场测评中心 | `/reviews/` | `机场测评` | `机场品牌测评`、`机场试用`、`机场套餐续费`、`机场客服`、`机场退款规则` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 风险观察中心 | `/risk-watch/` | `机场风险观察` | `机场失联怎么办`、`机场跑路预警`、`机场节点超时`、`机场订阅失效`、`机场连接失败`、`机场晚高峰速度慢怎么办`、`机场节点失效如何排查` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 客户端教程中心 | `/clients/` | `机场客户端教程` | `Shadowrocket机场`、`小火箭机场推荐`、`v2rayN机场订阅`、`sing-box机场订阅`、`机场订阅链接`、`机场节点导入`、`机场订阅更新失败`、`Windows/iPhone/Android机场教程` | `WebPage`, `BreadcrumbList`, `ItemList` |
| 原创文章中心 | `/articles/` | `机场选购指南与技术文章` | 全部 30 篇独立专题/套餐/线路/客户端/风险文章索引 | `WebPage`, `BreadcrumbList`, `ItemList` |
| 独立文章页（30页） | `/articles/<slug>/` | 单篇精准长尾词 | 每篇解决 1 个独立搜索意图（详见第 3 节） | `BlogPosting`, `BreadcrumbList`（教程页加 `HowTo`） |
| FAQ 知识中心 | `/faq/` | `机场常见问题解答` | 40+ 独立问答（12 大分类），含 `新手机场购买前需要注意什么`、`机场节点倍率越低越好吗` 等 | `FAQPage`, `BreadcrumbList` |

### 治理与工具页面（全部可访问、完整内链）
- `/about/` — 关于机场Pro 与评测标准
- `/privacy/` — 隐私政策
- `/terms/` — 服务条款
- `/disclaimer/` — 免责声明与商业披露口径
- `/corrections/` — 内容纠错与资料更新反馈
- `/changelog/` — 全站更新记录与资料快照日志
- `/sitemap-html/` — HTML 站点地图
- `/search/` — 站内检索（Pagefind，`noindex, follow`）
- `/404` — 友好错误页（`noindex, nofollow`）
- `/sitemap.xml`、`/robots.txt`、`/rss.xml`

---

## 2. 六大关键词分组归属核对

1. **核心大词组（18 词）**：归属 `/`、`/airport-ranking-2026-2027/`、`/stable-airports/`、`/best-airports/`、`/value-airports/`、`/cheap-airports/`、`/reviews/`、`/brands/`、`/airport-pricing/`、`/airport-lines/`。
2. **梯子与 VPN 组（15 词）**：严格归属 `/vpn-airports/`、`/tizi-recommend/` 及独立对比文章，不污染主榜。
3. **套餐价格组（12 词）**：归属 `/airport-pricing/` 及 5 篇套餐专题文章。
4. **节点与线路组（15 词）**：归属 `/airport-lines/` 及 6 篇线路专题文章。
5. **客户端组（13 词）**：归属 `/clash-airports/`、`/clients/` 及 5 篇客户端实操教程。
6. **品牌评测与风险组（12 词）**：归属 `/reviews/`、`/risk-watch/`、`/brands/<slug>/` 及 6 篇风险与排障文章。
7. **长尾问题词（15 词）**：分别由对应专题页、独立文章与 `/faq/` 精准承接。

---

## 3. 首批 30 篇独立原创文章 URL 规划（Phase 06 执行蓝图）

### 年度核心专题（8 篇）
1. `/articles/2026-2027-airport-ranking-buying-guide/` — 2026–2027机场推荐排行榜：完整选购指南
2. `/articles/2027-best-airports-by-use-case/` — 2027好用机场推荐：不同需求如何选择
3. `/articles/stable-airports-line-and-experience-analysis/` — 稳定机场推荐：线路与实际使用体验分析
4. `/articles/high-value-airports-pricing-and-traffic-comparison/` — 高性价比机场推荐：套餐价格和流量比较
5. `/articles/cheap-airports-monthly-vs-onetime/` — 便宜机场推荐：月付与一次性套餐
6. `/articles/vpn-vs-airport-differences-explained/` — VPN推荐与机场推荐的区别
7. `/articles/2027-tizi-recommend-airport-and-vpn-guide/` — 2027梯子推荐：机场与VPN选购指南
8. `/articles/clash-airports-compatibility-and-subscription-guide/` — Clash机场推荐：客户端兼容性与订阅选择

### 套餐专题（5 篇）
9. `/articles/airport-monthly-vs-annual-plan-guide/` — 机场月付和年付怎么选
10. `/articles/airport-no-expiry-traffic-pack-guide/` — 机场不限时流量包选购指南
11. `/articles/airport-multiplier-and-traffic-calculation/` — 机场倍率与流量计算方法
12. `/articles/how-to-compare-airport-plan-pricing/` — 机场套餐价格比较方法
13. `/articles/airport-free-trial-checklist/` — 机场免费试用应该注意什么

### 线路专题（6 篇）
14. `/articles/what-is-iplc-airport/` — IPLC机场是什么
15. `/articles/what-is-iepl-airport/` — IEPL机场是什么
16. `/articles/iplc-vs-iepl-differences/` — IPLC与IEPL区别
17. `/articles/bgp-airport-routing-explained/` — BGP机场线路介绍
18. `/articles/relay-vs-dedicated-line-airports/` — 中转机场和专线机场区别
19. `/articles/how-to-choose-airport-node-regions/` — 机场节点地区如何选择

### 客户端专题（5 篇）
20. `/articles/clash-verge-rev-subscription-tutorial/` — Clash Verge Rev机场订阅完整教程
21. `/articles/mihomo-airport-subscription-guide/` — Mihomo机场订阅使用教程
22. `/articles/shadowrocket-airport-import-tutorial/` — Shadowrocket机场导入教程
23. `/articles/v2rayn-airport-subscription-tutorial/` — v2rayN机场订阅教程
24. `/articles/sing-box-airport-configuration-guide/` — sing-box机场配置教程

### 风险和选购专题（6 篇）
25. `/articles/airport-pre-purchase-checklist/` — 机场购买前核对清单
26. `/articles/airport-node-connection-failed-troubleshooting/` — 机场节点连接失败怎么办
27. `/articles/airport-peak-hour-slow-speed-fixes/` — 机场晚高峰速度慢怎么办
28. `/articles/how-to-verify-airport-service-status/` — 如何判断机场服务是否正常
29. `/articles/airport-subscription-link-expired-fixes/` — 机场订阅链接失效怎么办
30. `/articles/airport-risk-watch-and-verification-methodology/` — 机场风险观察与服务状态核验方法
