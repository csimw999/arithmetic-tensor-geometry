# 算术张量几何导读 · A Guide to Arithmetic Tensor Geometry

**Three-Point Math Circle**　[项目仓库 / Repository](https://github.com/csimw999/arithmetic-tensor-geometry)

从第一章的三个顶点出发，我们用一个具体例子提出问题，用推导给出答案，再用反例检验答案能走多远。

Our name comes from the three vertices in Chapter 1. We start with an example, work out the answer, then look for a counterexample that shows where it stops working.

| 小组成员 / Team | 分工 / Contribution |
| --- | --- |
| [@csimw999](https://github.com/csimw999) | 项目发起、选题与发布决策 / Project lead, topic selection and publication decisions |
| GPT 6.3 Astra · AI | 教材策划、编写与数学推导 / Editorial planning, writing and mathematical derivations |
| DeepSeek Flash · AI | 双语编写、资料整理、独立复算与网页工程 / Bilingual drafting, source research, independent calculations and web development |

**v0.2 · 双语试读 / Bilingual preview**　本地工作稿已含前两章；其余十章为写作计划，尚未发布。 / The local working draft includes the first two chapters; Chapters 3–12 are planned. Not yet published.

三个开关只允许全开或全关。若把它们分别放在单位等边三角形的三个顶点，为什么扫过所有切口会读出 **1.5**？如果换成每条边各共享一个比特，为什么又变成 **3**？

Put three switches on a unit equilateral triangle. Why does sweeping a line across them give **1.5** when they all share a bit, but **3** when each edge carries its own bit?

| 阅读 / Read | 中文 | English |
| --- | --- | --- |
| 第 1 章 / Chapter 1 | [三角形里的一个比特](zh/01.md) | [One Bit in a Triangle](en/01.md) |
| 第 2 章 / Chapter 2 | [张量积与换基](zh/02.md) | [Tensor Products and Change of Basis](en/02.md) |
| 目录 / Outline | [四篇十二章](zh/README.md) | [Four parts, twelve chapters](en/README.md) |
| 核心记录 / Notes | [结论与依赖](NOTES.md) | [Claim and dependency register](NOTES.md) |

## 试一试 / Try it

下载 [index.html](index.html)，在本地浏览器中打开。前往 §1.3，将投影轴转到 90°，然后把顶点高度降为 0。观察方向宽度和扫线量的区别。直接在 GitHub 阅读时使用上面的 Markdown 链接。

Download [index.html](index.html) and open it in a browser. In §1.3 rotate the projection axis to 90°, then lower the vertex to zero. Compare the directional width with the full sweep integral. For reading directly on GitHub, use the Markdown links above.

## 读者须知 / Editorial note

这是 AI 辅助编写的独立学习笔记，尚未经人类专家审校。第一章只需矩阵秩、投影和初等积分即可理解主公式。§1.6 用一个直和反例说明了扫线量的适用边界。[欧氏预印本](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) 的相关陈述用来对照特例。我们尚未验证该文的一般证明或后续数论主张。

These independent, AI-assisted notes have not undergone human expert review. Matrix rank, projections and elementary integration suffice for the main calculation. A direct-sum example in §1.6 shows a limitation of the sweep integral. We compare special cases with the [Euclidean preprint](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf). We have not verified its general proof or subsequent number-theoretic claims.

## 构建与勘误 / Building and reporting errors

Node.js 22+ · 在教材目录中执行 / From the book directory:

```sh
npm ci --ignore-scripts
npm run build
npm test
```

网页内嵌公式和字体，可离线阅读。首次安装构建依赖需要网络或本地缓存。请修改两种语言的 Markdown 后重新构建。反馈数学问题时，附上语言、节号、原句、建议修改和理由。引用研究结论请注明原文版本、页码、定理号和前提。

The web edition embeds the math and fonts for offline reading. Installing dependencies requires network access or a local cache. Edit the Markdown sources in both languages and rebuild. For corrections, include the language, section, original text, proposed change and reasoning. For research claims, cite the version, page, theorem and hypotheses.

<!-- ClawsGO Science Agent -->
