# A Guide to Arithmetic Tensor Geometry

[简体中文](README.md) | [English](README.en.md)

**Three-Point Math Circle** · [Repository](https://github.com/csimw999/arithmetic-tensor-geometry)

**Read online (GitHub Pages)**　[English direct](https://csimw999.github.io/arithmetic-tensor-geometry/#en-start) · [中文直达](https://csimw999.github.io/arithmetic-tensor-geometry/#zh-start)  
**Chapters**　[Chapter 1](en/01.md) · [Chapter 2](en/02.md) · [Chapter 3](en/03.md) · [Chapter 4](en/04.md) · [Chapter 5](en/05.md) · [Chapter 6](en/06.md) · [Chapter 7](en/07.md) · [Chapter 8](en/08.md) · [Chapter 9](en/09.md) · [Chapter 10](en/10.md) · [Chapter 11](en/11.md) · [Chapter 12](en/12.md)

Our name comes from the three vertices in Chapter 1. We start with an example, work out the answer, then look for a counterexample that shows where it stops working.

| Team | Contribution |
| --- | --- |
| Three-Point Math Circle | Topic selection, editorial work and release decisions |
| GPT 6.3 Astra · AI | Editorial planning, writing and mathematical derivations |
| DeepSeek Flash · AI | Bilingual drafting, source research, independent calculations and web development |

**v0.2 · Bilingual preview**　All twelve chapters are available in Chinese and English. Part IV distinguishes proofs given here from estimates taken as hypotheses. The discussion of Schanuel’s conjecture is conditional. This draft has not undergone human peer review.

Put three switches on a unit equilateral triangle. Why does sweeping a line across them give **1.5** when they all share a bit, but **3** when each edge carries its own bit?

| Read | 中文 | English |
| --- | --- | --- |
| Chapter 1 · One Bit in a Triangle | [中文](zh/01.md) | [English](en/01.md) |
| Chapter 2 · Tensor Products and Change of Basis | [中文](zh/02.md) | [English](en/02.md) |
| Chapter 3 · Rank, Flattenings and Degeneration | [中文](zh/03.md) | [English](en/03.md) |
| Chapter 4 · Tensor Powers and Asymptotic Rank | [中文](zh/04.md) | [English](en/04.md) |
| Chapter 5 · Strassen's Asymptotic Spectrum | [中文](zh/05.md) | [English](en/05.md) |
| Chapter 6 · Convex Hulls and the Geometric Placement of Tensors | [中文](zh/06.md) | [English](en/06.md) |
| Chapter 7 · Absolute Values and Completion | [中文](zh/07.md) | [English](en/07.md) |
| Chapter 8 · Number Fields, Valuations, and Adeles | [中文](zh/08.md) | [English](en/08.md) |
| Chapter 9 · Integrals, Periods, and Filtrations | [中文](zh/09.md) | [English](en/09.md) |
| Chapter 10 · A Map of Arithmetic Tensor Geometry | [中文](zh/10.md) | [English](en/10.md) |
| Chapter 11 · Inputs and Outputs of Comparison Theorems | [中文](zh/11.md) | [English](en/11.md) |
| Chapter 12 · From Periods to Transcendence | [中文](zh/12.md) | [English](en/12.md) |
| Outline · Four parts, twelve chapters | [中文](zh/README.md) | [English](en/README.md) |
| Register · Claims and dependencies | [中文](NOTES.md) | [English](NOTES.md) |

## Try it

Open the [English Pages](https://csimw999.github.io/arithmetic-tensor-geometry/#en-start), go to §1.3, rotate the projection axis to 90°, then lower the vertex height to 0. Compare the directional width with the sweep integral. You can also download [index.html](index.html) and open it in a browser; for reading this page on GitHub, use the Markdown links above.

## Licensing and reuse

- Original chapters, exercises, solutions, illustrations, outlines, README pages and mathematical notes in [NOTES](NOTES.md): [CC BY-SA 4.0 International](LICENSES/CC-BY-SA-4.0.txt). Commercial use and adaptation are welcome. When sharing, credit the team, link to the source and license, and indicate changes. ShareAlike applies to shared adaptations.
- Project code `build.mjs`, `reader.js`, `book.css`, and `check.mjs`: [GNU GPL-3.0-or-later](LICENSES/GPL-3.0-or-later.txt).
- `index.html` parts retain the respective licenses above; KaTeX, its bundled fonts, and other third-party material follow their own terms. AI training, model weights, and generated outputs are not automatically open-sourced. See [Licensing](LICENSING.en.md) · [中文许可说明](LICENSING.md).

## Editorial note

These independent, AI-assisted notes have not undergone human expert review. Matrix rank, projections and elementary integration suffice for the main calculation. A direct-sum example in §1.6 shows a limitation of the sweep integral. We compare special cases with the [Euclidean preprint](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf). We have not verified its general proof or subsequent number-theoretic claims.

## Building and reporting errors

Node.js 22+ · From the book directory:

```sh
npm ci --ignore-scripts
npm run build
npm test
```

The web edition embeds the math and fonts for offline reading. Installing dependencies requires network access or a local cache. Edit the Markdown sources in both languages and rebuild. For corrections, include the language, section, original text, proposed change and reasoning. For research claims, cite the version, page, theorem and hypotheses.

<!-- ClawsGO Science Agent -->
