# 前六章结论与依赖 · Chapters 1–6 claim register

**v0.2** · 第 1 章：[中文](zh/01.md) / [English](en/01.md) · 第 2 章：[中文](zh/02.md) / [English](en/02.md) · 第 3 章：[中文](zh/03.md) / [English](en/03.md) · 第 4 章：[中文](zh/04.md) / [English](en/04.md) · 第 5 章：[中文](zh/05.md) / [English](en/05.md) · 第 6 章：[中文](zh/06.md) / [English](en/06.md) · [Home](README.md) / [English home](README.en.md)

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

## 第4章 · 张量幂与渐近秩 / Tensor Powers and Asymptotic Rank · [中文](zh/04.md) / [English](en/04.md)

有限维实三阶张量，积按站点重组，幂的份数为正整数。 / Finite-dimensional real order-three tensors; products regrouped by site, positive integer powers.

| 编号 / ID | 位置 / Location | 结论 / Claim | 依赖 / Uses |
|---|---|---|---|
| DEF-005 | 章首 | 同站点积及重组幂：取积再重排，简单项的积仍简单 | DEF-002、DEF-003 |
| EX-005 | 4.1–2 | 教学计算：W+sE111 在正实 s 上秩≤2；三点取回两份常数项 | DEF-005、THM-003 |
| LEM-009 | 4.3 | 坐标插值得精确秩≤(n+1)2ⁿ。n=4 得≤80，严格小于 3⁴ | EX-005、DEF-005、THM-003、因式定理 |
| LEM-010 | 4.4 | C=零串给互补排列子阵，精确秩≥2ⁿ | LEM-006、DEF-005 |
| DEF-006 | 4.5 | 渐近秩为幂秩开根极限，零取 0；见 THM-005 保证存在 | DEF-003、DEF-005 |
| LEM-011 | 4.5 | 幂秩次乘，非零张量的二进对数次可加 | DEF-003、DEF-005 |
| THM-005 | 4.5 | 渐近秩存在且是开根序列下确界，非零情形分块、零另计 | LEM-011、实数完备性与指数连续性 |
| THM-006 | 4.4–5 | W 渐近秩 2；用二项式夹逼，不以边界秩为前提 | LEM-009、LEM-010、DEF-006 |
| DEF-007 | 4.6 | 限制 S≼T：局部线性像，空间维数可变 | DEF-002 |
| LEM-016 | 4.6 | 限制为预序，在张量本身上不反对称，例 W、2W | DEF-007 |
| LEM-012 | 4.6 | 限制下精确秩、渐近秩单调 | DEF-003、DEF-005、DEF-007、THM-005 |
| LEM-015 | 4.6 | 非负整数 r，对角张量秩 r；秩≤r 当且仅当可从 Dᵣ 限制得到 | LEM-006、LEM-012、DEF-003 |
| EX-006 | 4.8–9 题5 | E000 是 D₂ 的限制，反向不成立 | LEM-012、LEM-015 |
| DEF-008 | 4.7 | 矩阵乘法张量：输出、左输入对偶、右输入对偶，正整数尺寸 | DEF-002、矩阵单位与对偶基 |
| LEM-014 | 4.7 | 乘积公式直接给秩≤mnp | DEF-008、DEF-003 |
| LEM-013 | 4.7 | 尺寸三元组逐分量相乘对应同站点积，经基重标识 | DEF-005、DEF-008 |
| LEM-017 | 4.7 | 边长 2ⁿ 的方阵乘法张量秩≤8ⁿ | LEM-013、LEM-014、LEM-011、LEM-012 |

## 第5章 · Strassen 的渐近谱 / Strassen’s Asymptotic Spectrum · [中文](zh/05.md) / [English](en/05.md)

实三阶张量全域，限制来源在右。谱定理采用第五章列明的外引特例。 / Real order-three tensors; the source of a restriction is on the right. The spectral theorem is invoked in the special case cited in Chapter 5.

| 编号 / ID | 位置 / Location | 结论 / Claim | 依赖 / Uses |
|---|---|---|---|
| DEF-009 | 5.2 定义 5.1 | 经典定义：全体实三阶张量上的普通谱点与谱；四条条件、值非负。CVZ §1.1–2 | DEF-005、DEF-007、LEM-015 |
| EX-007 | 5.1、5.4 | 教学比较：固定单位等边三角形，非零时 G 是扫线归一化指数，零另定；G 失加法、J 失乘法；均单调、保单位，各保另一运算 | MOD-001、EX-001、THM-002、LEM-020 |
| EX-008 | 5.2 | 精确秩不是谱点，四份 W 上界 80 小于 81 | THM-003、LEM-009、DEF-009 |
| LEM-018 | 5.3 | 本章推导：互为限制同值，零取零，对角下标即读数；非零可抽出 D₁，读数至少 1 | DEF-009、LEM-016 |
| LEM-019 | 5.4 | 经典线性代数，本章证明：矩形矩阵 Kronecker 积的秩相乘；可逆变换与配对指标 | DEF-002、矩阵秩标准形 |
| LEM-020 | 5.4 | 三种孤立一站的展平秩都是谱点，空侧切分不合格；本章证明 | DEF-009、THM-002、EX-002、LEM-004、LEM-019 |
| EX-009 | 5.3–5 | U,V 两向均不可限制，虽秩均为 2；U 的 C 列严格低于渐近秩 | EX-001、LEM-020、LEM-021 |
| LEM-021 | 5.5 | 本章自足推导 F(T)≤渐近秩≤精确秩，含零；不依赖谱定理 | LEM-015、LEM-018、DEF-009、THM-005 |
| DEF-010 | 5.6 定义 5.2 | 经典概念特例：对角来源 Dₚ，整数 p≥2；非负整数额外份数 o(n)，最终对每个 n 成立 | DEF-005、DEF-007、CVZ §1.1 |
| LEM-022 | 5.6、题6 | 本章推导：上述限制蕴含所有 F(X)≤p，亦给渐近秩≤p；额外 n 份仅给 p² 且可达 | LEM-015、DEF-009、LEM-018、DEF-010、THM-005 |
| EX-010 | 5.6、题4–5 | W 与 D₂ 单份两向不通；所有谱点满足 F(W)≤2，且由 D₂ 到 W 有插值给出的额外份数上界 ⌈log₂(n+1)⌉。不声称全谱同值 | THM-003、LEM-009、LEM-015、THM-006、LEM-020、LEM-021、DEF-010 |
| THM-007 | 5.6 定理 5.3 | 外引经典定理特例：全谱比较推出对角来源渐近限制；紧性与连续评价给最大值。核陈述，未重证 | DEF-009、DEF-010、CVZ 第6页 Theorem 1.1 及第7页全域说明 |
| THM-008 | 5.7 推论 5.4 | 经典结论，本章据外引定理推导：每个固定 T 的渐近秩等于全谱最大值；先固定块长再取幂极限，最后消除取整。对照 CVZ 第8页 Proposition 1.6 | LEM-018、LEM-020–022、LEM-015、THM-005、THM-007 |
| EX-011 | 5.7 末 | 扫线量不能在全部非零实三阶张量上用同一普通谱点的二进对数乘归一化均宽表示；仅限该固定三角形的反例，不否定其他价格 | EX-007、LEM-018、DEF-009 |
| LEM-023 | 题2 | 若 A 列秩为 1 则 B、C 列等秩；本章给基变换证明 | DEF-002、LEM-004、LEM-005 |
| EX-012 | 题3 | 三列最大值不保加法与乘法；X=U⊕V、Y 交换 X 的前两站，7≠8、12≠16。仅指三列 | LEM-020、EX-001 |
| LEM-024 | 题7 | 本章推导：三列固定非负权、和为 1 的线性组合是谱点当且仅当某一权为 1 | LEM-020、EX-001、DEF-009 |

## 第6章 · 凸包与张量的几何放置 / Convex Hulls and the Geometric Placement of Tensors · [中文](zh/06.md) / [English](en/06.md)

三标号允许重合，不合并因子；正均宽才作归一化。§6.6 假设三点互异，只论条件传递。 / Coincident sites retain their factors. Normalization requires positive width. Section 6.6 assumes distinct points and makes a conditional claim only.

| 编号 / ID | 位置与结论 / Claim | 依赖与证据 / Evidence |
|---|---|---|
| DEF-011 | §6.2 平面三点凸包为三点凸组合全体，允许重合 | 经典定义，实系数、非负、和为 1 |
| LEM-025 | §6.2 投影为最小至最大投影坐标的闭区间 | DEF-011，线性及端点连线，本章证明 |
| LEM-026 | §6.3 单点切分权重为两邻边减对边的一半，和为归一化均宽 | LEM-001、LEM-025、MOD-001，偏移区间距离恒等式，本章证明；全重合不归一化 |
| EX-013 | §§6.1、6.3 高度族中 D₂、U、V 扫线量分别为 ℓ+1/2、1、ℓ；沿底边四分之一处为 1、1、1/4 | LEM-026、THM-001、EX-001；主编核定 w_A=1/4,w_B=3/4,w_C=0 |
| EX-014 | §6.3 中点指数在 U、V 的直和上不相加 | LEM-026、THM-002、DEF-009；12 大于 6+4√2，后者因 √2<3/2 严格小于 12 |
|DEF-012|§6.4 固定有序三标号、可重合，正均宽，非零取加权几何平均，零张量另赋零|MOD-001、LEM-026，本书教学约定|
|LEM-027|§6.4 共享四值且一列固定，与 D₂ 直和，差为 (x−1)(2−x)，x=2^p|DEF-012、第二章逐点直和、LEM-020；表和因式分解|
|THM-009|§6.4 有限维实三阶张量全域，固定三标号，正均宽，指数为普通谱点当且仅当恰占两个位置|DEF-009、DEF-012、LEM-020、026、027；本书证明，不含合并因子|
|EX-015|§6.4 底边上移动的差，开区间严格为正，两端为零|EX-013、LEM-027、THM-009|
|LEM-028|§6.5 正均宽固定图，同一普通谱点下非零输入的均宽倍二进对数均为 a 时，直和读数 a+W|DEF-009、§5.3；本书条件推导，不主张特定谱点存在|
|EX-016|§6.5 固定单位等边图，两个非零输入的扫线量不能确定直和扫线量；对照 U⊕U、U⊕V 与换标变式|EX-001、LEM-026、028、第二章直和；本书反例|
|EX-017|§6.6 固定三标号，中点及四分之一处的 V 所需距离读数不同|EX-013、LEM-026；教学例|
|THM-010|§6.6 两图均为两两不同的平面三点，允许共线；同一实三阶普通谱点若已通过首图三项距离检验，则在次图通过当且仅当三条对应边同倍缩放|DEF-009、LEM-026、EX-017；本书比值证明，未主张谱点存在|
|LEM-029|§6.7–6.8 第4题，非零张量正整数份直和扫线增加均宽乘份数二进对数；正均宽下对数谱值相同增量|LEM-020、026、028；逐列证明|
|LEM-030|同上第5题，同一谱点在两图通过前两项则第三比值相同；首图第三项通过时传递|THM-010 的归一化、半周长公式；直接推导|
|EX-018|同上第6题，非零张量单位线段三次换中点可还原三列秩，不能保证唯一张量|LEM-026、EX-013；线性反演|

第四至六章已通过独立 AI 双语数学复核；未做人类专家审校或形式化验证。第六章的三个距离检验不代替预印本的一般相容条件。 / Chapters 4–6 underwent independent bilingual AI checks, not human peer review or formal verification. The three distance tests do not replace the preprint’s compatibility conditions.

**Three-Point Math Circle** · AI models: GPT 6.3 Astra & DeepSeek Flash
<!-- ClawsGO Science Agent -->
