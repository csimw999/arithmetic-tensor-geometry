# 算术张量几何导读

[简体中文](README.md) | [English](README.en.md)

**Three-Point Math Circle** · [项目仓库](https://github.com/csimw999/arithmetic-tensor-geometry)

**在线阅读（GitHub Pages）**　[中文直达](https://csimw999.github.io/arithmetic-tensor-geometry/#zh-start) · [英文直达](https://csimw999.github.io/arithmetic-tensor-geometry/#en-start)  
**章节**　[第 1 章](zh/01.md) · [第 2 章](zh/02.md) · [第 3 章](zh/03.md) · [第 4 章](zh/04.md) · [第 5 章](zh/05.md) · [第 6 章](zh/06.md) · [第 7 章](zh/07.md) · [第 8 章](zh/08.md) · [第 9 章](zh/09.md) · [第 10 章](zh/10.md) · [第 11 章](zh/11.md) · [第 12 章](zh/12.md)

从第一章的三个顶点出发，我们用一个具体例子提出问题，用推导给出答案，再用反例检验答案能走多远。

| 小组成员 | 分工 |
| --- | --- |
| Three-Point Math Circle | 选题、教材编审与发布决策 |
| GPT 6.3 Astra · AI | 教材策划、编写与数学推导 |
| DeepSeek Flash · AI | 双语编写、资料整理、独立复算与网页工程 |

**v0.2 · 双语试读**　四篇十二章均可中英文对照阅读。第四篇把书内证明与引用的预印本估计分开，第十二章以 Schanuel 猜想为假设推导结论。试读稿尚未经人类同行评议。

三个开关只允许全开或全关。若把它们分别放在单位等边三角形的三个顶点，为什么扫过所有切口会读出 **1.5**？如果换成每条边各共享一个比特，为什么又变成 **3**？

| 阅读 | 中文 | 英文 |
| --- | --- | --- |
| 第 1 章 · 三角形里的一个比特 | [中文](zh/01.md) | [英文](en/01.md) |
| 第 2 章 · 张量积与换基 | [中文](zh/02.md) | [英文](en/02.md) |
| 第 3 章 · 秩、展平与退化 | [中文](zh/03.md) | [英文](en/03.md) |
| 第 4 章 · 张量幂与渐近秩 | [中文](zh/04.md) | [英文](en/04.md) |
| 第 5 章 · Strassen 的渐近谱 | [中文](zh/05.md) | [英文](en/05.md) |
| 第 6 章 · 凸包与张量的几何放置 | [中文](zh/06.md) | [英文](en/06.md) |
| 第 7 章 · 绝对值与完备化 | [中文](zh/07.md) | [英文](en/07.md) |
| 第 8 章 · 数域、赋值与阿代尔 | [中文](zh/08.md) | [英文](en/08.md) |
| 第 9 章 · 积分、周期与滤过 | [中文](zh/09.md) | [英文](en/09.md) |
| 第 10 章 · 算术张量几何的定义地图 | [中文](zh/10.md) | [英文](en/10.md) |
| 第 11 章 · 比较定理的输入与输出 | [中文](zh/11.md) | [英文](en/11.md) |
| 第 12 章 · 从周期到超越性 | [中文](zh/12.md) | [英文](en/12.md) |
| 目录 · 四篇十二章 | [中文](zh/README.md) | [英文](en/README.md) |
| 核心记录 · 结论与依赖 | [中文](NOTES.md) | [英文](NOTES.md) |

## 试一试

从 [中文 Pages](https://csimw999.github.io/arithmetic-tensor-geometry/#zh-start) 进入后前往 §1.3，将投影轴转到 90°，然后把顶点高度降为 0，观察方向宽度和扫线量的区别。也可以在本地下载 [index.html](index.html)，用浏览器打开；直接在本页阅读时使用上面的 Markdown 链接。

## 许可与使用

- 原创章节、习题、解答、图示、目录、自述及 [NOTES](NOTES.md) 中的数学说明采用 [CC BY-SA 4.0 国际版](LICENSES/CC-BY-SA-4.0.txt)。允许商用和改编；分享时须署名、标注来源和许可，并说明改动，分享改编作品时须以相同方式共享。
- 项目代码 `build.mjs`、`reader.js`、`book.css`、`check.mjs`：[GNU GPL-3.0-or-later](LICENSES/GPL-3.0-or-later.txt)。
- `index.html` 各部分沿用上述原许可；KaTeX、随附字体和其他第三方遵循各自许可。AI 训练、模型权重或生成输出不自动开源。详见[许可说明](LICENSING.md) · [英文许可说明](LICENSING.en.md)。

## 读者须知

这是 AI 辅助编写的独立学习笔记，尚未经人类专家审校。第一章只需矩阵秩、投影和初等积分即可理解主公式。§1.6 用一个直和反例说明了扫线量的适用边界。[欧氏预印本](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) 的相关陈述用来对照特例。我们尚未验证该文的一般证明或后续数论主张。

## 构建与勘误

Node.js 22+ · 在教材目录中执行：

```sh
npm ci --ignore-scripts
npm run build
npm test
```

网页内嵌公式和字体，可离线阅读。首次安装构建依赖需要网络或本地缓存。请修改两种语言的 Markdown 后重新构建。反馈数学问题时，附上语言、节号、原句、建议修改和理由。引用研究结论请注明原文版本、页码、定理号和前提。

<!-- ClawsGO Science Agent -->
