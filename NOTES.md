# 前三章结论与依赖 · Chapters 1–3 claim register

**v0.2** · 第 1 章：[中文](zh/01.md) / [English](en/01.md) · 第 2 章：[中文](zh/02.md) / [English](en/02.md) · 第 3 章：[中文](zh/03.md) / [English](en/03.md) · [Home](README.md) / [English home](README.en.md)

下表中的“本章推导”表示正文给出了论证。AI 辅助复核不等同于人类专家审校或形式化证明。数字实验只验证特定样例。 / “Derived here” means that the chapter supplies an argument. AI-assisted checks do not constitute expert peer review or a formal proof. Numerical tests cover individual cases only.

| ID | 位置与条件 / Location and assumptions | 结论与状态 / Claim and status | 依赖 / Uses |
| --- | --- | --- | --- |
| DEF-001 | §1.2 · 有限维非零实张量 / Nonzero real tensor in finite dimensions | 切分读数为展平秩的二进对数 · Log-rank in bits (definition) | Matrix rank |
| MOD-001 | §1.3 · 平面上固定带标号位置 / Fixed labeled sites in the plane | 扫线量 · Sweep integral (teaching model) | DEF-001 |
| LEM-001 | §1.4 · 线段 / Segment | 半圈积分乘二分之一得线段长度 · Normalized projection integral equals length (derived here) | Projection |
| THM-001 | §1.4, §1.8 · 三点共享一个标签 / One label shared by three sites | 半周长乘标签数的二进对数 · Semiperimeter times log₂ of the number of choices (derived here) | MOD-001, LEM-001 |
| LEM-002 | §1.6 · 固定位置、输出非零 / Fixed placement, nonzero output | 局部线性变换下单调 · Monotonicity under local linear maps (derived here) | MOD-001 |
| EX-001 | §1.6 · 固定单位等边三角形 / Fixed unit equilateral triangle | 归一化指数不满足逐点直和可加性 · The normalized exponential fails pointwise direct-sum additivity (derived here) | THM-001, MOD-001, block ranks |
| SRC-001 | §1.6 · 谱点表示要求站点集直径为正 / Spectral representation on sets of positive diameter | 共享标签公式与 THM-001 同值 · Shared-label formula agrees with THM-001 (statement checked only) | Source below |

**原始文献 / Source.** [Euclidean geometry in the asymptotic spectrum of tensors](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf), 2026-11-24 edition, p. 2, Theorem 1.1 and Figure 1. PDF SHA-256: `7800f8d812fefb03a080baf10662fa905cb932aaa3da94c8897eb8477fc385e5`.

三角形反例只需要谱点的直和律。即使不采用预印本的存在性结论，也能直接检验这个反例。 / The triangle example tests only the direct-sum law. It can be checked independently of the preprint’s existence claim.

## 第二章结论与依赖 · Chapter 2 claim register

| ID | 位置与条件 / Location and assumptions | 结论与状态 / Claim and status | 依赖 / Uses |
| --- | --- | --- | --- |
| DEF-002 | §2.2–2.3 · 有限维实空间 / Finite-dimensional real spaces | 张量积的双线性泛性质、基与典范同构 / Bilinear universal property of tensor products, bases and canonical isomorphisms (derived here) | Bilinear maps |
| LEM-003 | §2.4–2.5 · 被动/$N'$：可逆换基列矩阵 $P,Q$；主动：任意 $L,R$ / Passive/$N'$: invertible column change matrices $P,Q$; active: arbitrary $L,R$ | 被动 $M'=P^{-1}MQ^{-\mathsf T}$；主动 $M'=LMR^{\mathsf T}$；$N'$ 的转置 / Passive and active formulas; transpose for $N'$ (derived here) | DEF-002 |
| LEM-004 | §2.6 · 固定站点 / Fixed sites | 可逆局部映射保持展平秩；不可逆时可降；零输出时秩不等式仍成立 / Invertible local maps preserve flattening rank; noninvertible maps may lower it; rank inequality still holds for zero output (derived here) | LEM-003, matrix rank inequality |
| LEM-005 | §2.6 · 二阶张量 / Order-two tensors | 张量秩等于矩阵秩，逐点直和下相加 / Tensor rank equals matrix rank and adds under pointwise direct sum (derived here) | DEF-001 |
| THM-002 | §2.6 · 非平凡二分 / Nontrivial cuts | 逐点直和的展平秩在非平凡切分下相加 / Pointwise direct sum adds flattening ranks for nontrivial cuts (derived here) | DEF-001 |
| EX-002 | §2.6 · 空/全切分 / Empty and full cuts | 两个非零张量的空切分展平秩为 1，不相加 / Empty-cut flattening rank is 1 for two nonzero tensors, so additivity fails (derived here) | DEF-001（对照 THM-002） / DEF-001 (contrast THM-002) |
| SRC-002 | §1.6, §2.6 · 正直径有限站点集 / Finite site set of positive diameter | 按欧氏预印本第 2 页 Theorem 1.1 的陈述，价格形如 $W(S)\log_2 F_S(T)$；只核对陈述，一般存在性未核验 / Price has the form $W(S)\log_2 F_S(T)$ per Theorem 1.1, p. 2; statement checked only, general existence not verified | SRC-001 |

第 2 章中英文已经独立 AI 数学复核，未经人类专家审校或形式化验证。 / Chapter 2 in both Chinese and English has undergone independent AI mathematical review, but not human expert review or formal verification.

## 第三章结论与依赖 · Chapter 3 claim register

有限维实空间，极限按坐标理解。 / Finite-dimensional real spaces and coordinatewise limits.

| ID | 位置 / Location | 结论与状态 / Claim and status | 依赖 / Uses |
| --- | --- | --- | --- |
| DEF-003 | §3.2 | 张量秩是最少简单项数，零张量取空和 / Tensor rank is the minimum number of simple summands; the empty sum represents zero (definition) | DEF-002 |
| LEM-006 | §3.3 | 任意切分（含空侧）的展平秩给出张量秩下界 / Flattening rank across any cut, including an empty side, bounds tensor rank from below (derived here) | DEF-003, matrix rank subadditivity |
| EX-003 | §3.4 | W 与 D₂ 的三种非平凡展平秩均为 2，D₂ 的张量秩为 2 / W and D₂ have rank 2 across each nontrivial cut; D₂ has tensor rank 2 (worked example) | LEM-006, DEF-001 |
| THM-003 | §3.5 | W 的秩为 3：二维切片空间只有一个秩一方向 / W has rank 3: its two-dimensional slice space has only one rank-one direction (derived here) | DEF-003, slice dimension and determinant |
| DEF-004 | §3.6 定义 3.4 | 实三阶张量的边界秩为收敛到目标的序列所能达到的最小统一秩上界 / Border rank of a real order-three tensor is the least uniform rank bound attainable by a sequence converging to it (definition) | DEF-003 |
| LEM-007 | §§3.1, 3.6 | 非零参数差商秩至多 2；正整数 n 取参数 1/n 时最大系数误差至多为 1/n / The difference quotient has rank at most 2 for nonzero parameters; at 1/n for positive integer n its maximum entrywise error is at most 1/n (derived in proof) | DEF-003, multilinearity |
| LEM-008 | §3.6 | W 沿 A 展平的前两列子式为 −1，连续性排除秩至多 1 的逼近序列 / The first two columns of the A flattening of W give a minor of −1; continuity excludes approximation by tensors of rank at most 1 (derived in proof) | DEF-004, LEM-006, EX-003 |
| THM-004 | §3.6 命题 3.5 | W 的边界秩为 2 / W has border rank 2 (derived here) | DEF-004, LEM-007, LEM-008 |
| EX-004 | §3.9 第 6 题 | 正整数 n 固定，同站点重组后 W 的 n 次张量幂的边界秩至多为 2ⁿ / For fixed positive integer n the nth tensor power of W regrouped by site has border rank at most 2ⁿ (worked exercise) | DEF-004, LEM-007 |

§3.7 回访 EX-001、THM-002 与 EX-002。对两个非零输入，非平凡切分的对数读数在直和下相加当且仅当两项展平秩均为 2。 / For two nonzero inputs, log-ranks across a nontrivial cut add under pointwise direct sum exactly when both flattening ranks are 2.

第三章双语正文及习题经过独立 AI 数学复核，未经人类专家审校或形式化验证。 / The bilingual text and exercises in Chapter 3 received independent AI mathematical review, but no human expert review or formal verification.

**Three-Point Math Circle** · AI models: GPT 6.3 Astra & DeepSeek Flash
<!-- ClawsGO Science Agent -->
