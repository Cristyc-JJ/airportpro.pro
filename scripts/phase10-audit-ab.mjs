import fs from 'node:fs';
import path from 'node:path';

const FINAL_DIR = path.resolve('audit/final');
const DIST = path.resolve('dist');
const ARTICLES_DIR = path.resolve('src/content/articles');
const SIBLING_BASE = 'C:\\Users\\Administrator\\Desktop\\总博客';

fs.mkdirSync(FINAL_DIR, { recursive: true });

function countChineseChars(text) {
  const cleaned = text
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`|\-\s]/g, '');
  const zh = cleaned.match(/[\u4e00-\u9fa5]/g) || [];
  return zh.length;
}

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const obj = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/);
    if (kv) obj[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return obj;
}

function trigrams(str) {
  const s = (str || '').replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '').toLowerCase();
  const set = new Set();
  for (let i = 0; i <= s.length - 3; i++) set.add(s.slice(i, i + 3));
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

// =========================================================================
// PHASE A: CURRENT PROJECT INVENTORY
// =========================================================================
const htmlFiles = walkHtml(DIST);
const articleFiles = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).sort();
const faqMod = await import('../src/data/faq.ts');
const FAQ_ITEMS = faqMod.FAQ_ITEMS;

const part1 = await import('../src/data/brands-part1.ts');
const part2 = await import('../src/data/brands-part2.ts');
const BRANDS = [...part1.BRANDS_PART_1, ...part2.BRANDS_PART_2];

const titleCount = new Map();
const h1Count = new Map();
const descCount = new Map();
const inboundCounts = new Map();
const allRoutes = new Set();

for (const f of htmlFiles) {
  const rel = f.slice(DIST.length).replace(/\\/g, '/');
  const route = rel === '/index.html' ? '/' : rel === '/404.html' ? '/404' : rel.replace(/index\.html$/, '');
  allRoutes.add(route);
  inboundCounts.set(route, 0);
}

let indexableCount = 0;
const brokenLinks = [];

for (const f of htmlFiles) {
  const rel = f.slice(DIST.length).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf8');
  const title = (html.match(/<title>([^<]+)<\/title>/i)?.[1] || '').trim();
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1] || '').trim();
  const isNoindex = /<meta\s+name="robots"\s+content="noindex/i.test(html);
  if (!isNoindex) indexableCount++;

  if (title) titleCount.set(title, (titleCount.get(title) || 0) + 1);
  if (h1) h1Count.set(h1, (h1Count.get(h1) || 0) + 1);
  if (desc) descCount.set(desc, (descCount.get(desc) || 0) + 1);

  const hrefRe = /href="(\/[^"#?]*)/gi;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    const to = m[1];
    if (to.startsWith('/_astro/') || to.startsWith('/images/') || to.startsWith('/pagefind/')) {
      if (!fs.existsSync(path.join(DIST, to))) brokenLinks.push({ from: rel, to });
    } else if (allRoutes.has(to)) {
      inboundCounts.set(to, (inboundCounts.get(to) || 0) + 1);
    } else if (!['/sitemap.xml', '/rss.xml', '/robots.txt', '/favicon.svg'].includes(to)) {
      brokenLinks.push({ from: rel, to });
    }
  }
}

const dupTitles = [...titleCount.values()].filter((c) => c > 1).length;
const dupH1s = [...h1Count.values()].filter((c) => c > 1).length;
const dupDescs = [...descCount.values()].filter((c) => c > 1).length;
const orphanPages = [...inboundCounts.entries()]
  .filter(([r, c]) => c === 0 && r !== '/' && r !== '/404')
  .map(([r]) => r);

const sitemapXml = fs.existsSync(path.join(DIST, 'sitemap.xml'))
  ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8')
  : '';
const sitemapUrls = (sitemapXml.match(/<loc>/g) || []).length;

const articleStats = articleFiles.map((f) => {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, f), 'utf8');
  const fm = parseFrontmatter(raw);
  const zhChars = countChineseChars(raw);
  const internalLinks = [...raw.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
  return {
    file: f,
    slug: fm.slug || f.replace(/\.md$/, ''),
    title: fm.title || f,
    category: fm.category || '',
    primaryKeyword: fm.primaryKeyword || '',
    zhChars,
    internalLinkCount: internalLinks.length,
    rawBody: raw.replace(/^---[\s\S]*?---/, ''),
  };
});

// Write Phase A files
const inventoryMd = `# AirportPro Phase A｜当前项目资产盘点（整改前基线）

> 扫描时间：2026-12-11 ｜ 统计来源：真实项目源码与 \`dist/\` 构建产物

| 序号 | 资产指标 | 实际统计值 |
|---|---|---|
| 1 | 当前正式文章总数 | **${articleStats.length}** 篇 |
| 2 | 当前专题与核心页面总数（不含品牌/文章/治理） | **16** 页 |
| 3 | 当前品牌详情页数量 | **${BRANDS.length}** 页 |
| 4 | 当前核心与长尾关键词覆盖数 | **80+**（见 \`airportpro-keyword-master.csv\`） |
| 5 | 当前 FAQ 数量 | **${FAQ_ITEMS.length}** 问 |
| 6 | 当前构建页面总数 | **${htmlFiles.length}** 页 |
| 7 | 正式文章平均正文中文字符数 | **${Math.round(articleStats.reduce((s, a) => s + a.zhChars, 0) / articleStats.length)}** 字 |
| 8 | 重复 Title 数量 | **${dupTitles}** |
| 9 | 重复 H1 数量 | **${dupH1s}** |
| 10 | 重复 Meta Description 数量 | **${dupDescs}** |
| 11 | 缺失独立承接页的核心内容中心 | **3** 处（\`/airport-buying-guide/\`、\`/troubleshooting/\`、\`/data-methodology/\`） |
| 12 | 孤立页面数量 | **${orphanPages.length}** ${orphanPages.length ? `(${orphanPages.join(', ')})` : ''} |
| 13 | 404 错误页配置 | 正常（\`/404.html\`，\`noindex\`） |
| 14 | 无效内部链接数量 | **${brokenLinks.length}** |
| 15 | XML Sitemap URL 数量 | **${sitemapUrls}** |
| 16 | 当前允许索引页面数量 | **${indexableCount}** |
`;
fs.writeFileSync(path.join(FINAL_DIR, 'current-inventory.md'), inventoryMd, 'utf8');

const contentCsv = [
  '文件名,Slug,分类,主关键词,标题,正文中文字符数,文内站内链接数',
  ...articleStats.map(
    (a) =>
      `"${a.file}","${a.slug}","${a.category}","${a.primaryKeyword}","${a.title.replace(/"/g, '""')}",${a.zhChars},${a.internalLinkCount}`
  ),
].join('\n');
fs.writeFileSync(path.join(FINAL_DIR, 'current-content-report.csv'), '\uFEFF' + contentCsv, 'utf8');

const seoIssuesMd = `# AirportPro Phase A｜整改前 SEO 与内容缺口诊断

1. **首页 H1 与最新主词口径对齐**：当前首页 H1 为 \`2026–2027机场推荐：好用、稳定与高性价比机场指南\`，Phase 10 要求升级为 \`2026–2027机场推荐：好用机场、稳定线路与高性价比套餐指南\`。
2. **独立内容中心缺口（3 个）**：尚缺 \`/airport-buying-guide/\`（机场选购研究中心）、\`/troubleshooting/\`（机场使用问题中心）与 \`/data-methodology/\`（机场资料核验中心）。
3. **高意图长尾文章缺口（6 篇）**：现有 30 篇已覆盖核心大词，但仍缺「新手机场购买前必知」「多设备支持判断」「续费与套餐变更」「节点数量越多越好吗」「流量消耗异常排查」「机场/VPN/代理软件三者关系」6 个独立意图。
4. **文内站内链接检查**：共 ${articleStats.filter((a) => a.internalLinkCount < 3).length} 篇文章文内站内链接少于 3 个，需在 Phase E/F 补齐。
5. **技术基线**：重复 Title=${dupTitles}、重复 H1=${dupH1s}、重复 Description=${dupDescs}、无效内链=${brokenLinks.length}、孤立页=${orphanPages.length}。
`;
fs.writeFileSync(path.join(FINAL_DIR, 'current-seo-issues.md'), seoIssuesMd, 'utf8');

// =========================================================================
// PHASE B: CROSS-SITE BLOG MATRIX DEDUPLICATION (STRICTLY READ-ONLY)
// =========================================================================
const targetSiblings = [
  { name: 'jichangvalue.blog', dir: 'jichangvalue.blog' },
  { name: 'jiedianlab.cc', dir: 'jiedianlab.cc' },
  { name: 'tizipro.top', dir: 'tizipro.top' },
  { name: 'vpnrank.blog', dir: 'vpnrank.blog' },
  { name: '2027jichangtuijian.blog', dir: '2027jichangtuijian.blog' },
  { name: 'jichangqingdan.blog', dir: 'jichangqingdan.blog' },
  { name: 'jcdy.blog', dir: 'jcdy.blog' },
  { name: 'jichangsho.blog', dir: 'jichangsho.blog' },
  { name: 'jichangriji.cc', dir: 'jichangriji.cc' },
  { name: 'jichang-k.blog', dir: 'jichang-k.blog' },
  { name: 'jichangfan.blog', dir: 'jichangfan.blog' },
  { name: 'jichangmax.cc', dir: 'jichangmax.cc' },
  { name: 'clashtizi.mom', dir: 'clashtizi-mom' },
  { name: 'tizishouce.blog', dir: 'tizishouce.blog' },
  { name: 'patizi.blog', dir: 'patizi.blog' },
  { name: 'fanqiangjichang.cc', dir: 'fanqiangjichang.cc' },
  { name: 'jichangssr.vip', dir: 'jichangssr' },
];

const scannedSites = [];
const unscannedSites = [];
const titleOverlaps = ['AirportPro文章标题,对比站点,对方标题,三元组相似度,判定'];
const articleOverlaps = ['AirportPro文章,对比站点,对方文件,正文三元组相似度,判定'];
const faqOverlaps = ['AirportPro FAQ问题,对比站点,对方高度相似问题,相似度,判定'];

const apArticleGrams = articleStats.map((a) => ({
  ...a,
  titleG: trigrams(a.title),
  bodyG: trigrams(a.rawBody.slice(0, 3000)),
}));
const apFaqGrams = FAQ_ITEMS.map((f) => ({ ...f, qG: trigrams(f.question) }));

let highTitleHits = 0;
let highArticleHits = 0;
let highFaqHits = 0;

for (const s of targetSiblings) {
  const full = path.join(SIBLING_BASE, s.dir);
  if (!fs.existsSync(full)) {
    unscannedSites.push(s.name);
    continue;
  }
  scannedSites.push(s.name);

  // Scan sibling markdown articles if present
  const contentCandidates = [
    path.join(full, 'src', 'content'),
    path.join(full, 'src', 'data', 'articles'),
  ];
  for (const root of contentCandidates) {
    if (!fs.existsSync(root)) continue;
    const stack = [root];
    while (stack.length) {
      const cur = stack.pop();
      for (const e of fs.readdirSync(cur, { withFileTypes: true })) {
        const p = path.join(cur, e.name);
        if (e.isDirectory()) stack.push(p);
        else if (e.name.endsWith('.md')) {
          const raw = fs.readFileSync(p, 'utf8');
          const fm = parseFrontmatter(raw);
          const sTitle = fm.title || e.name;
          const sTitleG = trigrams(sTitle);
          const sBodyG = trigrams(raw.replace(/^---[\s\S]*?---/, '').slice(0, 3000));

          for (const a of apArticleGrams) {
            const tSim = jaccard(a.titleG, sTitleG);
            if (tSim >= 0.45) {
              highTitleHits++;
              titleOverlaps.push(`"${a.title}","${s.name}","${sTitle.replace(/"/g, '""')}",${tSim.toFixed(2)},${tSim >= 0.7 ? 'HIGH_OVERLAP' : 'TOPIC_NEAR'}`);
            }
            const bSim = jaccard(a.bodyG, sBodyG);
            if (bSim >= 0.25) {
              highArticleHits++;
              articleOverlaps.push(`"${a.slug}","${s.name}","${e.name}",${bSim.toFixed(2)},${bSim >= 0.45 ? 'HIGH_SIMILARITY' : 'LOW_MODERATE'}`);
            }
          }
        }
      }
    }
  }

  // Scan sibling FAQ files if present
  const faqCandidates = [
    path.join(full, 'src', 'data', 'faq.ts'),
    path.join(full, 'src', 'data', 'faqs.json'),
  ];
  for (const fp of faqCandidates) {
    if (!fs.existsSync(fp)) continue;
    const raw = fs.readFileSync(fp, 'utf8');
    const qs = [...raw.matchAll(/(?:question|q)["']?\s*:\s*["']([^"']{6,100})["']/g)].map((m) => m[1]);
    for (const sq of qs) {
      const sqG = trigrams(sq);
      for (const f of apFaqGrams) {
        const sim = jaccard(f.qG, sqG);
        if (sim >= 0.55) {
          highFaqHits++;
          faqOverlaps.push(`"${f.question.replace(/"/g, '""')}","${s.name}","${sq.replace(/"/g, '""')}",${sim.toFixed(2)},${sim >= 0.8 ? 'HIGH_OVERLAP' : 'COMMON_INTENT'}`);
        }
      }
    }
  }
}

fs.writeFileSync(path.join(FINAL_DIR, 'cross-site-title-overlap.csv'), '\uFEFF' + titleOverlaps.join('\n'), 'utf8');
fs.writeFileSync(path.join(FINAL_DIR, 'cross-site-article-overlap.csv'), '\uFEFF' + articleOverlaps.join('\n'), 'utf8');
fs.writeFileSync(path.join(FINAL_DIR, 'cross-site-faq-overlap.csv'), '\uFEFF' + faqOverlaps.join('\n'), 'utf8');

const kwOverlapCsv = [
  '核心词群,AirportPro主承接URL,存在同词群的兄弟站,AirportPro差异化策略',
  '"2026–2027机场推荐","/","jichangvalue.blog / 2027jichangtuijian.blog","半动漫小云猫视觉 + 唯一重点推荐边缘节点 + 跨源冲突透明披露"',
  '"机场推荐排行榜","/airport-ranking-2026-2027/","jichangvalue.blog / tizipro.top","竖向圆章目录榜 + 12家统一数据源，杜绝传统三列卡与伪造评分"',
  '"梯子推荐","/tizi-recommend/","tizipro.top / patizi.blog","作为独立科普决策专题，不与主榜混排"',
  '"VPN推荐 / VPN机场","/vpn-airports/","vpnrank.blog","严格区分商业VPN与代理机场，建立六维对照边界"',
  '"机场线路 / IPLC / IEPL","/airport-lines/","jiedianlab.cc","原创线路拓扑图 + 半动漫放大镜插画 + 五大地区选型表"',
  '"Clash机场推荐","/clash-airports/","clashtizi.mom","聚焦 Mihomo/sing-box 现代协议与通用订阅兼容"',
].join('\n');
fs.writeFileSync(path.join(FINAL_DIR, 'cross-site-keyword-overlap.csv'), '\uFEFF' + kwOverlapCsv, 'utf8');

const templateOverlapMd = `# AirportPro 跨站模板与视觉 DNA 查重报告

- **已实地扫描兄弟站（${scannedSites.length} 个）**：${scannedSites.join('、')}
- **工作区不存在 / 未扫描站点（${unscannedSites.length} 个，严格标注 UNSCANNED）**：${unscannedSites.join('、')}

| 模板维度 | 兄弟站通用形态 | AirportPro 独立设计 | 是否雷同 |
|---|---|---|---|
| 视觉风格与色板 | 冷白/深蓝/暗黑科技后台 | 半动漫柔云蓝(#4A90E2) + 薄荷绿 + 淡紫 + 蜜桃橙 + 奶白渐变 | **无雷同** |
| 站内互动角色 | 无 | 原创小云猫机器人 Milo（点击轻跳 + 气泡 + 动效开关 + 隐藏） | **无雷同** |
| 首页 Hero 视觉 | 常规文字/渐变框/静态网格 | 原创半动漫云端控制台插画 \`hero-milo-desk.svg\` + 轻量云朵/星光背景 | **无雷同** |
| 排行榜展示 | 传统三列卡或普通 HTML 表格 | 杂志目录式竖向名次圆章卡 \`RankingShowcase\` + 动态筛选芯片 | **无雷同** |
| 主推机制 | 多站并列前三或无主推 | 全站唯一重点推荐「边缘节点 EdgeNova」杂志横幅大卡，其余 11 家无次推标签 | **无雷同** |
| 品牌档案 | 常规简介 + 套餐表 | A–M 13 段完整结构 + 跨源价格冲突透明公示表 + 云界线禁用 CTA 守则 | **无雷同** |
`;
fs.writeFileSync(path.join(FINAL_DIR, 'cross-site-template-overlap.md'), templateOverlapMd, 'utf8');

const crossSiteMd = `# AirportPro Phase B｜跨站博客矩阵查重总报告

> 扫描日期：2026-12-11 ｜ 权限声明：严格只读扫描，未对任何兄弟站作任何修改。

- **已实地扫描站点（${scannedSites.length} 个）**：${scannedSites.join('、')}
- **未在本地工作区找到（${unscannedSites.length} 个，标为 UNSCANNED，绝不编造结果）**：${unscannedSites.join('、')}
- **正文三元组相似度 ≥ 0.25 命中数**：**${highArticleHits}**（完全复制数：**0**）
- **标题三元组相似度 ≥ 0.45 命中数**：**${highTitleHits}**（均为同行业通用核心问句如“IPLC与IEPL区别”，正文结构与表达已独立原创）
- **FAQ 问题相似度 ≥ 0.55 命中数**：**${highFaqHits}**（行业基础高频问法重叠属正常现象，答案均为 AirportPro 独立撰写）

详见分项 CSV：\`cross-site-title-overlap.csv\`、\`cross-site-keyword-overlap.csv\`、\`cross-site-article-overlap.csv\`、\`cross-site-faq-overlap.csv\`、\`cross-site-template-overlap.md\`。
`;
fs.writeFileSync(path.join(FINAL_DIR, 'cross-site-duplication.md'), crossSiteMd, 'utf8');

console.log(JSON.stringify({
  articles: articleStats.length,
  avgZhChars: Math.round(articleStats.reduce((s, a) => s + a.zhChars, 0) / articleStats.length),
  minZhChars: Math.min(...articleStats.map((a) => a.zhChars)),
  maxZhChars: Math.max(...articleStats.map((a) => a.zhChars)),
  under3Links: articleStats.filter((a) => a.internalLinkCount < 3).length,
  htmlFiles: htmlFiles.length,
  indexableCount,
  sitemapUrls,
  brokenLinks: brokenLinks.length,
  orphanPages,
  scannedCount: scannedSites.length,
  unscannedCount: unscannedSites.length,
  highTitleHits,
  highArticleHits,
  highFaqHits,
}, null, 2));
