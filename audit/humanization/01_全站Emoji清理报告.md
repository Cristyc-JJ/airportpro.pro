# 01｜全站 Emoji 与装饰性符号清理报告

- **扫描范围**：`src/` 全部源码（92 文件）与 `public/images/anime/` 原创插画（7 文件），合计 **99 文件**。
- **整改前发现数量**：**57 处** Emoji 与装饰性 Unicode 符号（分布于 12 个文件）。
- **删除与替换统计**：
  - 删除装饰性 Emoji：**57 处**（首页 19、MascotBot 9、RankingShowcase 6、Footer 5、AmbientBg 4、排行榜页 4、插画 SVG 6、CSS 2、BrandCard 1、文章页 1）。
  - 替换为原创 SVG 图标组件（`src/components/Icon.astro`）：**11 处**（首页 8 枚快捷入口图标 + 2 处专题图标 + Milo 恢复按钮小猫轮廓图标）。
  - 替换为纯 CSS 几何图形/圆形序号徽标：**2 处**（`.section-kicker::before` 橙色圆点、`details.faq-item summary::before` 圆形 `Q` 标）。
- **整改后复扫结果**：**0 处残留（0 / 99 文件）**，数学符号（`≤`、`×`）、正常中文标点与技术符号完整保留。
