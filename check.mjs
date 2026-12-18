// Licensed under GPL-3.0-or-later: https://www.gnu.org/licenses/gpl-3.0.html
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const root = dirname(fileURLToPath(import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html');
const count = (text, re) => (text.match(re) || []).length;
const files = lang => readdirSync(join(root, lang), {withFileTypes: true})
  .filter(entry => entry.isFile() && /^\d+\.md$/.test(entry.name))
  .map(entry => ({num: Number(entry.name.match(/^(\d+)/)[1]), name: entry.name}))
  .sort((a, b) => a.num - b.num);
const zhFiles = files('zh');
const enFiles = files('en');
assert.deepEqual(zhFiles.map(f => f.num), enFiles.map(f => f.num), '中英章节文件必须成对一致');
assert.ok(zhFiles.length > 0, '至少需要一个章节');

const eqs = source => source.match(/```math\n[^]*?\n```|\$\$\n[^]*?\n\$\$|\$`[^`\n]+`\$|\$[^$\n]+\$/g) || [];
assert.equal(eqs('$$\na\n$$\n$b$\n```math\nc\n```\n$`d`$').length, 4, '公式提取应兼容旧新语法');
const sections = source => source.trim().split(/^## /m).slice(1).map(part => {
  const end = part.indexOf('\n');
  return {heading: (end < 0 ? part : part.slice(0, end)).trim()};
});
const isAnswers = section => /(解答|答案|solutions?)/i.test(section.heading);

let formulaCount = 0, sectionCount = 0, labCount = 0, answersCount = 0;
for (let i = 0; i < zhFiles.length; i++) {
  const zhSource = read(`zh/${zhFiles[i].name}`);
  const enSource = read(`en/${enFiles[i].name}`);
  for (const source of [zhSource, enSource]) {
    const title = source.match(/^# (.+)$/m)?.[1];
    assert.ok(title && html.includes(`<h1>${title}</h1>`), '保留章标题');
    assert.match(source, /^<!-- Licensed under CC BY-SA 4\.0 International: .* -->$/m, '章节源文件许可');
  }
  assert.doesNotMatch(zhSource + '\n' + enSource, /\\operatorname/, `第 ${zhFiles[i].num} 章不得使用 operatorname`);
  assert.ok(zhSource.includes('```math') && enSource.includes('```math'), `第 ${zhFiles[i].num} 章应使用 math 围栏`);
  if (zhFiles[i].num === 1) {
    const matrix = String.raw`\begin{pmatrix}1&0&0&0\\0&0&0&1\end{pmatrix}`;
    assert.ok(zhSource.includes(matrix) && enSource.includes(matrix), '第 1 章矩阵两行');
    assert.ok(zhSource.includes('$`B,C`$') && enSource.includes('$`B,C`$'), '第 1 章 B,C 行内');
    assert.ok(zhSource.includes('定义 1.1 · 切分对数秩（一刀的读数）'), '第 1 章定义 1.1 标题');
    assert.ok(enSource.includes('Definition 1.1 · Cut log-rank'), 'Chapter 1 Definition 1.1 title');
  }
  const zhEqs = eqs(zhSource), enEqs = eqs(enSource);
  assert.deepEqual(zhEqs, enEqs, `第 ${zhFiles[i].num} 章中英公式不一致`);
  assert.equal(sections(zhSource).length, sections(enSource).length, `第 ${zhFiles[i].num} 章中英节数不一致`);
  formulaCount += zhEqs.length;
  sectionCount += sections(zhSource).length;
  labCount += count(zhSource, /<!-- LAB -->/g);
  answersCount += sections(zhSource).filter(isAnswers).length;
}

assert.equal(count(html, /class="katex"/g), 2 * formulaCount, 'KaTeX 数量');
assert.equal(count(html, /class="lab"/g), 2 * labCount, '实验块数量');
assert.equal(count(html, /<section id=/g), 2 * sectionCount, '小节数量');
assert.equal(count(html, /<details class="answers">/g), 2 * answersCount, '解答折叠数量');
const chapterOne = zhFiles.find(file => file.num === 1);
const chapterOneSections = chapterOne ? sections(read(`zh/${chapterOne.name}`)).length : 0;
for (const lang of ['zh', 'en']) {
  for (const file of zhFiles) {
    assert.ok(html.includes(`id="${lang}-ch-${file.num}"`), `${lang} 章锚点 ${file.num}`);
    const sectionCount = sections(read(`zh/${file.name}`)).length;
    if (sectionCount >= 10) assert.ok(html.includes(`id="${lang}-ch-${file.num}-10"`), `${lang} 两位数小节锚点 ${file.num}-10`);
  }
  if (chapterOne) {
    assert.ok(html.includes(`id="${lang}-start"`), `${lang} 章首兼容锚点`);
    for (let i = 1; i <= chapterOneSections; i++) assert.ok(html.includes(`id="${lang}-${i}"`), `${lang}-${i} 旧链接锚点`);
  }
}
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
assert.equal(count(html, /class="cover"/g), zhFiles.some(file => file.num === 1) ? 2 : 0, '封面数量');
assert.ok(html.includes('双语试读本　/　0.2') && html.includes('BILINGUAL PREVIEW　/　0.2'), '中英版本标签 0.2');
assert.ok(html.includes('Three-Point Math Circle　/　0.2'), '页脚版本 0.2');
assert.ok(html.includes('协作模型：GPT 6.3 Astra、DeepSeek Flash') && html.includes('AI models: GPT 6.3 Astra &amp; DeepSeek Flash'), '双语模型署名');
assert.doesNotMatch(html.split('<body>')[1].split('<footer>')[0], /ClawsGO|&lt;!-- Licensed under/, '制作和许可标记不露在正文中');
assert.ok(html.includes('<summary>制作信息 · Production</summary>ClawsGO Science Harness</details>'), '单独记录制作信息');
assert.ok(html.includes('<summary>KaTeX · MIT License</summary>'), 'KaTeX 许可');
assert.doesNotMatch(html, /href="\.\.?\/LICENSES\/|href="LICENSES\//, '单文件版无外置许可依赖');
const footer = html.split('<footer>')[1].split('</footer>')[0];
for (const [file, label] of [
  ['CC-BY-SA-4.0.txt', 'CC BY-SA 4.0'], ['GPL-3.0-or-later.txt', 'GPL-3.0-or-later'],
  ['KaTeX-fonts-OFL-1.1.txt', 'SIL OFL 1.1']
]) {
  const terms = read(`LICENSES/${file}`).trim();
  const notices = [...footer.matchAll(/<pre>([^]*?)<\/pre>/g)].map(m => m[1].trim()
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&'));
  assert.ok(terms && footer.includes(label) && notices.includes(terms), `${file} 离线许可全文`);
}
for (const name of ['build.mjs', 'reader.js', 'book.css', 'check.mjs']) {
  assert.match(read(name), /^(?:\/\/|\/\*) Licensed under GPL-3\.0-or-later:/, name);
}
for (const name of ['README.md', 'README.en.md', 'zh/README.md', 'en/README.md', 'LICENSING.md', 'LICENSING.en.md']) {
  const doc = read(name);
  assert.ok(doc.includes('Three-Point Math Circle') && doc.includes('CC BY-SA 4.0') && doc.includes('GPL-3.0-or-later'), name);
  assert.doesNotMatch(doc, /@csimw999/, name);
  for (const [, target] of doc.matchAll(/\]\((?!https?:|#)([^)#\s]+)/g)) {
    assert.ok(existsSync(join(root, dirname(name), target)), `${name} → ${target}`);
  }
}
assert.doesNotMatch(html + read('NOTES.md'), /@csimw999/, '署名不含个人 GitHub 用户名');
assert.ok(html.includes('@media print'), '打印样式');

for (const lang of ['zh', 'en']) {
  const tocFile = join(root, lang, 'README.md');
  if (!existsSync(tocFile)) continue;
  const toc = read(`${lang}/README.md`);
  assert.match(toc, /^# /, `${lang}/README.md 首行应为标题`);
  assert.match(toc, /^\[/m, `${lang}/README.md 应保留单独一行导航`);
  for (const m of toc.matchAll(/\]\(([^)\s]+)\)/g)) {
    const filePart = m[1].split('#')[0];
    const chapterLink = /(?:^|\/)(\d+)\.md$/.exec(filePart);
    if (chapterLink && zhFiles.some(f => f.num === Number(chapterLink[1]))) {
      assert.ok(html.includes(`href="#${lang}-ch-${Number(chapterLink[1])}"`), `${lang} 目录链接 ${m[1]}`);
    }
  }
}

assert.doesNotMatch(html, /MATHNODE|katex-error|<script src=|<link rel=|url\(fonts\//);
assert.doesNotMatch(html, /href="(?!#|https?:|mailto:)[^"]*\.md/);
const script = html.match(/<script>([^]*?)<\/script>/)[1];
assert.equal(script, read('reader.js'));
assert.ok(html.includes(read('book.css')), 'book.css 应内嵌且与源文件一致');

const ctx = {};
vm.runInNewContext(script, ctx);
for (const [hash, expected] of [
  ['#zh-3', {lang: 'zh', chapter: 1, section: 3}],
  ['#en-start', {lang: 'en', chapter: 1, section: 0}],
  ['#zh-10', {lang: 'zh', chapter: 1, section: 10}],
  ['#zh-ch-2-10', {lang: 'zh', chapter: 2, section: 10}],
  ['#en-ch-12', {lang: 'en', chapter: 12, section: 0}]
]) {
  assert.equal(JSON.stringify(ctx.parseHash(hash)), JSON.stringify(expected), hash);
}
for (const hash of ['#fr-1', '#zh-3x', '#zh-ch-x']) assert.equal(ctx.parseHash(hash), null, hash);

const h = Math.sqrt(3) / 2;
assert.equal(ctx.measure(h, 0).width, 1);
assert.ok(Math.abs(ctx.measure(h, Math.PI / 2).width - h) < 1e-12);
let error = 0;
for (let i = 0; i <= 125; i++) {
  const y = i / 100;
  error = Math.max(error, Math.abs(ctx.sweep(y) - (.5 + Math.hypot(.5, y))));
}
assert.ok(error < 1e-5);
assert.equal(ctx.sweep(h).toFixed(3), '1.500');
assert.equal(ctx.sweep(0).toFixed(3), '1.000');

console.log(`多章检查通过：${zhFiles.length} 章、${sectionCount} 节；每版公式 ${formulaCount} 处；实验 ${labCount} 处；解答 ${answersCount} 节。`);
console.log('中英公式与节数一致；目录链接、章节/小节锚点（含旧版 #zh-N）、内嵌资源检查通过。');
console.log('126 组高度数值测试通过，最大绝对误差', error);

// One embedded projection diagram per language, identical to the Markdown asset.
const projectionImages = [...html.matchAll(/<img src="data:image\/svg\+xml;base64,([^"]+)"[^>]*class="projection"/g)];
assert.equal(projectionImages.length, 2);
for (const [, data] of projectionImages) {
  assert.deepEqual(Buffer.from(data, 'base64'), readFileSync(new URL('./figures/projection.svg', import.meta.url)));
}
assert.doesNotMatch(html, /A--[+]--B|<img src="[.][.]\/figures\//);
