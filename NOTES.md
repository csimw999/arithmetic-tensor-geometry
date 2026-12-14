# 第一章结论与依赖 · Chapter 1 claim register

**v0.2** · [中文](zh/01.md) · [English](en/01.md) · [Home](README.md)

下表中的“本章推导”表示正文给出了论证。AI 辅助复核不等同于人类专家审校或形式化证明。数字实验只验证特定样例。 / “Derived here” means that the chapter supplies an argument. AI-assisted checks do not constitute expert peer review or a formal proof. Numerical tests cover individual cases only.

| ID | 位置与条件 / Location and assumptions | 结论与状态 / Claim and status | 依赖 / Uses |
| --- | --- | --- | --- |
| DEF-001 | §1.2 · 有限维非零实张量 / Nonzero real tensor in finite dimensions | 切分读数为展平秩的二进对数 · Log-rank in bits (definition) | Matrix rank |
| MOD-001 | §1.3 · 平面上固定带标号位置 / Fixed labeled sites in the plane | 扫线量 · Sweep integral (teaching model) | DEF-001 |
| LEM-001 | §1.4 · 线段 / Segment | 半圈积分乘二分之一得线段长度 · Normalized projection integral equals length (derived here) | Projection |
| THM-001 | §1.4, §1.8 · 三点共享一个标签 / One label shared by three sites | 半周长乘标签数的二进对数 · Semiperimeter times log₂ of the number of choices (derived here) | MOD-001, LEM-001 |
| LEM-002 | §1.6 · 固定位置、输出非零 / Fixed placement, nonzero output | 局部线性变换下单调 · Monotonicity under local linear maps (derived here) | MOD-001 |
| EX-001 | §1.6 · 固定单位等边三角形 / Fixed unit equilateral triangle | 归一化指数不满足逐点直和可加性 · The normalized exponential fails sitewise direct-sum additivity (derived here) | THM-001, MOD-001, block ranks |
| SRC-001 | §1.6 · 谱点表示要求站点集直径为正 / Spectral representation on sets of positive diameter | 共享标签公式与 THM-001 同值 · Shared-label formula agrees with THM-001 (statement checked only) | Source below |

**原始文献 / Source.** [Euclidean geometry in the asymptotic spectrum of tensors](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf), 2026-11-24 edition, p. 2, Theorem 1.1 and Figure 1. PDF SHA-256: `7800f8d812fefb03a080baf10662fa905cb932aaa3da94c8897eb8477fc385e5`.

三角形反例只需要谱点的直和律。即使不采用预印本的存在性结论，也能直接检验这个反例。 / The triangle example tests only the direct-sum law. It can be checked independently of the preprint’s existence claim.

**Three-Point Math Circle** · Project lead: @csimw999 · AI models: GPT 6.3 Astra & DeepSeek Flash
<!-- ClawsGO Science Agent -->
