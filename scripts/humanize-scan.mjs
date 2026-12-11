import fs from 'node:fs';
import path from 'node:path';

const ROOTS = [path.resolve('src'), path.resolve('public/images/anime')];
const EXTS = new Set(['.astro', '.ts', '.js', '.css', '.md', '.svg']);

// Match pictographic emojis + decorative stars/sparkles/arrows-as-emoji
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}✦★☆✨⚡☁🐾💡✈🪜🛡🐱📋🗺📘📦💰🎈🚨🧭🔥🚀⭐✅❌⚠]/gu;

const CLICHE_PATTERNS = [
  '随着互联网', '在数字化时代', '在如今这个', '对于很多用户来说', '相信很多用户',
  '本文将为大家', '下面就让我们', '综上所述', '总而言之', '通过以上介绍',
  '希望本文能够', '相信你已经', '最强机场', '全网第一', '百分百稳定',
  '永久高速', '绝对安全', '最好用的机场', '全网最低', '立即探索',
  '开启你的精彩', '发现更多可能', '一站式解决方案', '打造极致体验', '为你带来全新',
];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (EXTS.has(path.extname(e.name))) out.push(p);
  }
  return out;
}

const files = ROOTS.flatMap((r) => walk(r));
const emojiHits = [];
const clicheHits = [];
let totalEmojiCount = 0;

for (const f of files) {
  const rel = path.relative(process.cwd(), f).replace(/\\/g, '/');
  const text = fs.readFileSync(f, 'utf8');
  const matches = text.match(EMOJI_RE);
  if (matches && matches.length) {
    totalEmojiCount += matches.length;
    const unique = [...new Set(matches)].join(' ');
    emojiHits.push({ file: rel, count: matches.length, chars: unique });
  }
  for (const pat of CLICHE_PATTERNS) {
    if (text.includes(pat)) {
      clicheHits.push({ file: rel, pattern: pat });
    }
  }
}

// Check unused files
const unusedCheck = [];
for (const candidate of ['src/components/BrandMonogram.astro', 'src/data/brands.json', 'scripts/import-brands.mjs']) {
  const full = path.resolve(candidate);
  if (fs.existsSync(full)) {
    const base = path.basename(candidate, path.extname(candidate));
    let refs = 0;
    for (const f of files) {
      if (path.resolve(f) === full) continue;
      if (fs.readFileSync(f, 'utf8').includes(base)) refs++;
    }
    unusedCheck.push({ file: candidate, refs });
  }
}

console.log(JSON.stringify({
  filesScanned: files.length,
  totalEmojiCount,
  emojiFilesCount: emojiHits.length,
  emojiHits,
  clicheHitsCount: clicheHits.length,
  clicheHits,
  unusedCheck,
}, null, 2));
