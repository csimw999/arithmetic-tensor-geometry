// Licensed under GPL-3.0-or-later: https://www.gnu.org/licenses/gpl-3.0.html
import {readFileSync as read, writeFileSync, existsSync, readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const require = createRequire(import.meta.url);
const MarkdownIt = require('markdown-it');
const katex = require('katex');
const root = dirname(fileURLToPath(import.meta.url));
const katexDir = dirname(require.resolve('katex'));
const VERSION = '0.2';
const text = file => read(file, 'utf8').replace(/\r\n/g, '\n');
const md = new MarkdownIt({html: false});
// Keep the GitHub illustration and the single-file reader on the same artwork.
const projection = read(join(root, 'figures', 'projection.svg')).toString('base64');
const renderImage = md.renderer.rules.image;
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const image = tokens[idx];
  if (image.attrGet('src') === '../figures/projection.svg') {
    image.attrSet('src', `data:image/svg+xml;base64,${projection}`);
    image.attrSet('class', 'projection');
    image.attrSet('width', '480');
    image.attrSet('height', '318');
  }
  return renderImage(tokens, idx, options, env, self);
};
const css = text(join(katexDir, 'katex.min.css')).replace(
  /src:url\((fonts\/[^)]+\.woff2)\)[^}]+/g,
  (_, font) => `src:url(data:font/woff2;base64,${read(join(katexDir, font)).toString('base64')}) format("woff2")`
);
const license = text(join(katexDir, '..', 'LICENSE'));
const escape = md.utils.escapeHtml;
const byLang = (lang, zh, en) => lang === 'zh' ? zh : en;
const pad = n => String(n).padStart(2, '0');

function render(src) {
  src = src.replace(/^<!-- ClawsGO Science Agent -->\s*$/gm, '');
  const formulas = [];
  const renderMath = (tex, displayMode) => {
    let el = katex.renderToString(tex, {displayMode, throwOnError: true, strict: 'error', trust: false});
    if (displayMode) el = `<div class="formula">${el}</div>`;
    return `MATHNODE${formulas.push(el) - 1}END`;
  };
  src = src.replace(/^```math\n([^]*?)\n```$/gm, (_, tex) => renderMath(tex, true));
  src = src.replace(/\$\$\n([^]*?)\n\$\$/g, (_, tex) => renderMath(tex, true));
  src = src.replace(/\$`([^`\n]+)`\$/g, (_, tex) => renderMath(tex, false));
  src = src.replace(/\$([^$\n]+)\$/g, (_, tex) => renderMath(tex, false));
  return md.render(src)
    .replace(/<p>(MATHNODE\d+END)<\/p>/g, '$1')
    .replace(/MATHNODE(\d+)END/g, (_, i) => formulas[i])
    .replaceAll('<table>', '<div class="table"><table>')
    .replaceAll('</table>', '</table></div>');
}

function discover(lang) {
  const dir = join(root, lang);
  return readdirSync(dir, {withFileTypes: true})
    .filter(entry => entry.isFile() && /^\d+\.md$/.test(entry.name))
    .map(entry => ({num: Number(entry.name.match(/^(\d+)/)[1]), file: join(dir, entry.name)}))
    .sort((a, b) => a.num - b.num);
}

function parseChapter(raw) {
  const chunks = raw.replace(/^<!-- Licensed under CC BY-SA 4\.0 International: [^\n]+ -->$/m, '').trim().split(/^## /m);
  const intro = chunks.shift();
  const lines = intro.split('\n');
  let title = '';
  const titleAt = lines.findIndex(line => /^#\s+/.test(line));
  if (titleAt >= 0) title = lines.splice(titleAt, 1)[0].replace(/^#\s+/, '').trim();
  const sections = chunks.map(part => {
    const lineEnd = part.indexOf('\n');
    return {
      heading: (lineEnd < 0 ? part : part.slice(0, lineEnd)).trim(),
      body: lineEnd < 0 ? '' : part.slice(lineEnd + 1)
    };
  });
  return {title, lead: lines.join('\n').trim(), sections};
}

const zhFiles = discover('zh');
const enFiles = discover('en');
const zhNums = zhFiles.map(chapter => chapter.num).join(',');
const enNums = enFiles.map(chapter => chapter.num).join(',');
if (!zhFiles.length || zhNums !== enNums) {
  throw new Error(`章节文件必须中英成对且数量一致：zh=[${zhNums}] en=[${enNums}]`);
}
const chapters = zhFiles.map((zhFile, i) => ({
  num: zhFile.num,
  zh: parseChapter(text(zhFile.file)),
  en: parseChapter(text(enFiles[i].file))
}));
const chapterNums = chapters.map(chapter => chapter.num);

function headingParts(heading, i) {
  const match = heading.match(/^([0-9]+(?:\.[0-9]+)*)[\s　]+(.+)$/);
  return match
    ? {label: match[1], title: match[2]}
    : {label: pad(i + 1), title: heading};
}

function lab(lang, chapter, index, count) {
  const t = (zh, en) => byLang(lang, zh, en);
  const number = pad(chapter) + (count > 1 ? `-${index}` : '');
  return `<figure class="lab"><div class="labhead"><strong>${t(`实验 ${number}　旋转投影轴`, `Lab ${number}　Rotate the axis`)}</strong><button type="button" class="reset">↺ ${t('复位', 'Reset')}</button></div>
  <svg viewBox="0 0 440 300" class="plot" role="img" aria-label="${t('三角形、三条投影线和橙色投影区间', 'A triangle, its projection lines and the projected interval in orange')}"></svg>
  <div class="stats"><div>${t('当前投影宽度', 'Width at θ')}<output class="width"></output></div><div>${t('扫线量 · 数值积分', 'Sweep · numerical')}<output class="integral"></output></div><div>${t('半周长 · 精确式', 'Semiperimeter')}<output class="exact"></output></div></div>
  <label>${t('轴角 θ', 'Angle θ')}<input class="angle" type="range" min="0" max="180" step="1" value="0"><output></output></label>
  <label>${t('顶点高度 h', 'Height h')}<input class="height" type="range" min="0" max="1.25" step="any" value="0.8660254037844386"><output></output></label>
  <figcaption>${t('橙色线段表示投影区间。转到 90°，观察哪两个点的投影重合。试着把高度降至 0，再旋转投影轴。数值积分使用 720 个等分区间的中点。', 'The orange segment is the projected interval. At 90°, which two projections coincide? Lower the height to zero and rotate again. The numerical integral uses 720 midpoint samples.')}</figcaption></figure>`;
}

function renderLabbed(body, lang, chapter) {
  const chunks = body.split('<!-- LAB -->');
  let out = render(chunks[0]);
  for (let i = 1; i < chunks.length; i++) {
    out += lab(lang, chapter, i, chunks.length - 1) + render(chunks[i]);
  }
  return out;
}

function sectionHtml(lang, chapter, section, i) {
  const t = (zh, en) => byLang(lang, zh, en);
  let content = renderLabbed(section.body, lang, chapter);
  const isAnswers = /(解答|答案|solutions?)/i.test(section.heading);
  if (isAnswers) {
    content = `<details class="answers"><summary>${t('展开本节解答', 'Show solutions')}</summary>${content}</details>`;
  }
  const alias = chapter === 1
    ? `<span class="anchor-alias" id="${lang}-${i + 1}"></span>`
    : '';
  return `<section id="${lang}-ch-${chapter}-${i + 1}" data-index="${i + 1}" data-chapter="${chapter}">${alias}<h2>${escape(section.heading)}</h2>${content}</section>`;
}

function cover(lang) {
  const t = (zh, en) => byLang(lang, zh, en);
  return `<div class="cover"><svg viewBox="0 0 640 202" role="img" aria-label="${t('三角形三条边投影的长度之和等于宽度的两倍', 'The projected edge lengths add up to twice the width')}">
  <path d="M56 142H236L146 19Z" fill="#dce9e3" stroke="#11635e" stroke-width="2"/><path d="M56 147V176M236 147V176M146 24V176" stroke="#75a6a0" stroke-dasharray="3 4"/><path d="M56 175H236" stroke="#bc522f" stroke-width="5"/>
  <g fill="#105953"><circle cx="146" cy="19" r="5"/><circle cx="56" cy="142" r="5"/><circle cx="236" cy="142" r="5"/></g><g font-size="17" fill="#163b3b"><text x="32" y="146">A</text><text x="249" y="146">B</text><text x="161" y="24">C</text></g>
  <path d="M314 21V181" stroke="#c0d5ca"/><g fill="#23524f" font-size="17"><text x="350" y="55">AC</text><text x="350" y="90">CB</text><text x="350" y="125">AB</text><text x="350" y="175" fill="#ac4927">w</text></g>
  <path d="M400 49H492M492 84H584M400 119H584" stroke="#11635e" stroke-width="5"/><path d="M400 169H584" stroke="#bc522f" stroke-width="5"/><path d="M400 35V181M492 35V181M584 35V181" stroke="#75a6a0" stroke-dasharray="3 4"/></svg></div>`;
}

function chapterHtml(lang, chapterData, first) {
  const t = (zh, en) => byLang(lang, zh, en);
  const data = chapterData[lang];
  const num = chapterData.num;
  const title = data.title || t(`第 ${pad(num)} 章`, `Chapter ${pad(num)}`);
  const nav = data.sections.map((section, i) => {
    const parts = headingParts(section.heading, i);
    return `<a href="#${lang}-ch-${num}-${i + 1}"><small>${escape(parts.label)}</small>${escape(parts.title)}</a>`;
  }).join('');
  const sections = data.sections.map((section, i) => sectionHtml(lang, num, section, i)).join('\n');
  const isOpening = num === 1;
  const eyebrow = isOpening
    ? t('第一篇　/　从开关到张量', 'PART I　/　FROM SWITCHES TO TENSORS')
    : num >= 4 && num <= 6 ? t('第二篇　/　给几何量立规矩', 'PART II　/　RULES FOR GEOMETRIC MEASUREMENTS')
    : num >= 7 && num <= 9 ? t('第三篇　/　同一个数的不同尺度', 'PART III　/　DIFFERENT SCALES FOR THE SAME NUMBER')
    : num >= 10 && num <= 12 ? t('第四篇　/　带着问题读预印本', 'PART IV　/　READING PREPRINTS WITH QUESTIONS IN MIND')
    : t(`第 ${pad(num)} 章　/　CHAPTER ${pad(num)}`, `CHAPTER ${pad(num)}`);
  const legacyStart = isOpening ? `<span class="anchor-alias" id="${lang}-start"></span>` : '';
  return `<div class="chapter" id="${lang}-ch-${num}" data-chapter="${num}"${first ? '' : ' hidden'}>
  <div class="layout"><aside><div class="side-label">${t('本章导览', 'ON THIS PAGE')}</div><nav>${nav}</nav><button class="open-toc">${t('全书目录', 'Book outline')} ↗</button></aside>
  <main>${legacyStart}<div class="hero" data-index="0" data-chapter="${num}"><div class="eyebrow">${eyebrow}</div><h1>${escape(title)}</h1>
  <div class="credit">${t(`第 ${pad(num)} 章　·　双语试读本　/　${VERSION}`, `CHAPTER ${pad(num)}　·　BILINGUAL PREVIEW　/　${VERSION}`)}</div>
  <div class="byline" style="margin-top:1.2em;font:14px/1.6 var(--sans);color:#466763"><strong>Three-Point Math Circle</strong><br>${t('协作模型：GPT 6.3 Astra、DeepSeek Flash','AI models: GPT 6.3 Astra &amp; DeepSeek Flash')}</div>
  ${isOpening ? cover(lang) : ''}
  ${render(data.lead)}</div>${sections}<a class="top" href="#${lang}-ch-${num}">↑ ${t('回到章首', 'Back to top')}</a></main></div>
  </div>`;
}

function tocSource(lang) {
  const file = join(root, lang, 'README.md');
  if (!existsSync(file)) {
    const title = byLang(lang, '算术张量几何导读', 'A Guide to Arithmetic Tensor Geometry');
    return `# ${title}\n\n` + chapters.map(chapter => {
      const data = chapter[lang];
      const label = data.title || byLang(lang, `第 ${pad(chapter.num)} 章`, `Chapter ${pad(chapter.num)}`);
      return `- [${label}](#${lang}-ch-${chapter.num})`;
    }).join('\n');
  }
  return text(file).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label, target) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return whole;
    if (target.startsWith('../LICENSES/')) return label;
    const filePart = target.split('#')[0];
    const chapterLink = /(?:^|\/)(\d+)\.md$/.exec(filePart);
    if (chapterLink) {
      const num = Number(chapterLink[1]);
      if (chapterNums.includes(num)) return `[${label}](#${lang}-ch-${num})`;
      return label;
    }
    if (/\.md$/.test(filePart)) return label;
    return whole;
  }).replace(/0\.1(?!\d)/g, VERSION);
}

function edition(lang) {
  const chaptersHtml = chapters.map((chapter, i) => chapterHtml(lang, chapter, i === 0)).join('\n');
  const t = (zh, en) => byLang(lang, zh, en);
  return `<div class="edition" lang="${lang === 'zh' ? 'zh-CN' : 'en'}" id="${lang}"${lang === 'en' ? ' hidden' : ''}>
${chaptersHtml}
<dialog><form method="dialog"><button aria-label="${t('关闭', 'Close')}">×</button></form>${render(tocSource(lang))}</dialog></div>`;
}

function notice(label, file) {
  const terms = text(join(root, 'LICENSES', file));
  return `<details><summary>${label}</summary><pre>${escape(terms)}</pre></details>`;
}

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>算术张量几何导读 · A Guide to Arithmetic Tensor Geometry</title><style>${css}\n${text(join(root, 'book.css'))}</style></head><body>
<header><div class="bar"><span class="mark">△</span><strong id="brand">算术张量几何导读</strong><button id="outline">全书目录</button><div class="langs"><button data-lang="zh" aria-pressed="true">中文</button><button data-lang="en" aria-pressed="false">EN</button></div></div><div id="progress"></div></header>
${edition('zh')}${edition('en')}
<footer>Three-Point Math Circle　/　${VERSION} · <a href="https://github.com/csimw999/arithmetic-tensor-geometry"><span lang="zh">项目源码</span><span lang="en">Source</span></a>
<div>${notice('<span lang="zh">教材</span><span lang="en">Text</span> · CC BY-SA 4.0', 'CC-BY-SA-4.0.txt')} · ${notice('<span lang="zh">代码</span><span lang="en">Code</span> · GPL-3.0-or-later', 'GPL-3.0-or-later.txt')}</div>
<details><summary>KaTeX · MIT License</summary><pre>${escape(license)}</pre></details> · ${notice('KaTeX Fonts · SIL OFL 1.1', 'KaTeX-fonts-OFL-1.1.txt')} · <details><summary>制作信息 · Production</summary>ClawsGO Science Harness</details></footer>
<script>${text(join(root, 'reader.js'))}</script></body></html>`;
writeFileSync(join(root, 'index.html'), html);
console.log(`已生成 ${chapters.length} 章双语离线网页（v${VERSION}），字节数：`, Buffer.byteLength(html));
