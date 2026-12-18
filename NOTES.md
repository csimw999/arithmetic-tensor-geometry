# 全书结论与依赖 · Chapters 1–12 claim register

**v0.2** · 第 1 章：[中文](zh/01.md) / [English](en/01.md) · 第 2 章：[中文](zh/02.md) / [English](en/02.md) · 第 3 章：[中文](zh/03.md) / [English](en/03.md) · 第 4 章：[中文](zh/04.md) / [English](en/04.md) · 第 5 章：[中文](zh/05.md) / [English](en/05.md) · 第 6 章：[中文](zh/06.md) / [English](en/06.md) · 第 7 章：[中文](zh/07.md) / [English](en/07.md) · 第 8 章：[中文](zh/08.md) / [English](en/08.md) · 第 9 章：[中文](zh/09.md) / [English](en/09.md) · 第 10 章：[中文](zh/10.md) / [English](en/10.md) · 第 11 章：[中文](zh/11.md) / [English](en/11.md) · 第 12 章：[中文](zh/12.md) / [English](en/12.md) · [Home](README.md) / [English home](README.en.md)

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

## 第三篇 · 同一个数的不同尺度 / Part III · Different scales for the same number

第 7–9 章为经典数学与教学构造，已做独立 AI 复算和双语对照，未经人类同行评议或形式化验证。第 8 章的数域计算限于有理数添根号二；第 9 章的次数滤过与积分配对是教学模型。 / Chapters 7–9 use classical mathematics and teaching examples. Independent AI checks are not human peer review or formal verification. The number field example is restricted to the rationals with the square root of two adjoined. The filtration and pairing in Chapter 9 are teaching models.


### 第 7 章 · [绝对值与完备化](zh/07.md) / [Absolute Values and Completion](en/07.md)

| 编号 / ID | 位置与结论 / Claim | 依据与条件 / Dependencies |
|---|---|---|
|EX-019|§7.1 非负整数左补零，末 k 位相同等价于差被 2 的 k 次幂整除；比较 17 和 18 到 1 的距离|带余除法，教学例|
|DEF-013|§7.2 固定素数 p，非零整数的整除指数、非零有理数的分子分母指数差|整数整除|
|LEM-031|§7.2 指数与分数写法无关，对非零有理数的乘积相加|DEF-013、素数整除乘积的性质|
|DEF-014|§7.2 有理数上的绝对值三条公理及 p 进归一化，零另赋零|DEF-013、LEM-031|
|THM-011|§§7.2–7.3 p 进绝对值满足三条公理和强三角不等式，两项绝对值不同时强式取等|DEF-014、LEM-031，分母不含 p 时通分|
|DEF-015|§7.3 用差的 p 进绝对值定义距离，说明超度量|THM-011|
|EX-020|§7.3 在 1、9、17 之间比较两条路径的各步与直达距离|DEF-015|
|DEF-016|§7.4 有理数列按给定距离趋于零的正误差判据|距离、实数序|
|EX-021|§7.4 正整数次幂在通常、2 进、3 进尺度下的读数；首个严格小于百分之一的 2 进读数下标为 7|DEF-014 至 DEF-016|
|EX-022|§7.4 从 1 开始的 n 项倍增和在 2 进距离下趋于 −1|EX-021、有限等比和|
|DEF-017|§7.5 度量空间中的收敛与柯西列，分别固定极限和统一控制两下标|DEF-015、DEF-016|
|EX-023|§7.5 二进等比部分和，后项与第 n 项距离为 2 的负 n 次方|EX-022、DEF-014|
|LEM-032|§7.5 收敛列必为柯西列；超度量下柯西等价于相邻距离趋零|DEF-017、有限次强三角不等式|
|EX-024|§7.5 通常距离下分段等步走过整数，相邻距离趋零仍非柯西|DEF-017|
|EX-025|§7.6 平方指数部分和的二进距离由第一项新增的幂确定|DEF-014、DEF-015|
|THM-012|§7.6 有理数对 2 进距离不完备：该列柯西而无有理极限|EX-025、LEM-032、THM-011、整数整除|
|DEF-018|§7.7 对固定素数 p，逐项距离趋零的有理柯西列视为同类，取类的集合|DEF-017、三角不等式|
|LEM-033|§7.7 逐项距离有实极限，与代表无关，给出超度量|DEF-018、实数完备性、THM-011|
|LEM-034|§7.7 常值列等距嵌入，代表列在新空间收敛到其类，像稠密|LEM-033、DEF-017|
|EX-026|§7.7 平方指数和的类到 19 距离为 1/512，不是常值列的类|EX-025、THM-012、LEM-034|
|DEF-019|§7.7 完备性及以稠密等距嵌入定义的度量完备化|DEF-017、LEM-034 中术语|
|THM-013|§7.7 对每个素数 p，所得超度量空间是有理数的 p 进完备化|DEF-019、LEM-033、LEM-034；逐项选有理近似|
|DEF-020|有理柯西列逐项加、取负和乘，取结果的类|DEF-018、LEM-033|
|LEM-035|有理 p 进柯西列的绝对值有上界|THM-011、DEF-017|
|LEM-036|和、负与积仍为柯西列且运算与代表无关|DEF-020、LEM-035、THM-011|
|DEF-021|类的绝对值为到零的距离，等于代表的绝对值的实极限|LEM-033、LEM-034|
|LEM-037|非零类的代表最终远离零；尾部逐项取倒数所得的类与代表及有限填值无关，乘回得 1|DEF-021、LEM-036、DEF-014|
|THM-014|上述运算使度量完备化成为完备域；常值列嵌入保留四则运算，绝对值乘法性和强三角律成立且诱导原距离|LEM-036、LEM-037、DEF-021、THM-013、实数极限乘法|
|EX-027|p 为 2，平方指数部分和的类减 19 后可逆，逆元绝对值为 512|EX-026、LEM-037、THM-014|
|EX-028|二的幂逐项非零但代表零，倒数列在 2 进距离下非柯西|EX-021、LEM-035|
|EX-029|负二等比部分和表示 1/3，第 n 项二进误差为 2 的负 (n+1) 次幂，下标从 0 起|DEF-014、LEM-034、有限等比和|
|DEF-022|§7.9 p 进整数定义为 p 进数域中绝对值至多为 1 的元素|DEF-021、THM-014|
|LEM-038|§7.9 有理数属于整数环当且仅当最简分母不含 p，零单列|DEF-013、DEF-014、DEF-022|
|LEM-039|§7.9 乘以不被 p 整除的整数再模 p 的 k 次幂取余，置换标准余数|整数整除、有限集计数|
|THM-015|§7.9 普通整数的闭包为整数环，每级有唯一标准整数近似，允许误差取等|LEM-034、LEM-038、LEM-039、THM-014|
|DEF-023|§7.9 整数同余、标准余数、含幺子环及单位的含义|整数除法、THM-015、THM-014|
|LEM-040|§7.9 整数环为含幺子环，单位恰为绝对值为 1 的元素|DEF-022、DEF-023、THM-014|
|EX-030|§§7.9–7.10 2 进下 1/2 到整数距离恒为 2，1/3 的六级余数为 1、3、3、11、11、43|EX-029、THM-015|
|LEM-041|§7.10 相邻标准余数相容，由带余除法提取一个数字|THM-015、DEF-023|
|THM-016|§7.10 p 进整数、相容的标准余数列与从第零位起的数字列一一对应|LEM-041、THM-013、THM-015|
|EX-031|§7.10 各位都为 p−1 的展开表示 −1|THM-016、有限等比和|
|LEM-042|§§7.11–7.12 第2、7题：超度量三角形最长边至少两条；两不同整数环元素的首异下标决定距离|THM-011、THM-014、THM-016|
|EX-032|§§7.11–7.12 第8题：平方位写1得到非有理的2进整数 T，模1024余531|THM-012、EX-026、THM-016|
|EX-033|§7.13 有理数 12/5 的通常、2、3、5进绝对值相乘为1，仅作例子|DEF-014|

### 第 8 章 · [数域、赋值与阿代尔](zh/08.md) / [Number Fields, Valuations, and Adeles](en/08.md)

| 编号 / ID | 位置与结论 / Claim | 依据与条件 / Dependencies |
|---|---|---|
|EX-034|§8.1 两个非零分数的缺格为 5、7；符号不能从读数辨别|EX-033、DEF-014|
|DEF-024|§8.2 有理数的实处和素数处、所用标准绝对值及非零有理数加法赋值|DEF-013、LEM-031、DEF-014|
|THM-017|§8.2 每个非零有理数的标准读数乘积为 1，只有有限多个因子异于 1|DEF-024、整数唯一分解|
|EX-035|§8.2 只平方 2 处绝对值时，2 的读数乘积为 1/2|THM-011、DEF-024|
|LEM-043|§8.3 实处和任意指定有限组素数处可同时趋零；非零有理数不能处处至多 1 且有一处严格小于 1|THM-017、素数无限性|
|EX-036|§8.3 六除以二十五的幂在指定三处从第 7 项起同时达标|DEF-024|
|DEF-025|§8.4 有理阿代尔及其受限直积基本邻域|THM-014、DEF-022|
|LEM-044|§8.4 逐处运算给出交换环，有理数对角嵌入|LEM-038、LEM-040、DEF-025|
|THM-018|§8.4 有理数对角像离散；实处取开区间的端点条件不可随意省略|LEM-044、THM-017|
|EX-037|§8.4 非零对角有理数列逐处趋零而不在阿代尔环中趋零|LEM-043、DEF-025、THM-018|
|DEF-026|§8.5 数域与扩张次数、二次共轭和实嵌入|有理向量空间、域运算|
|LEM-045|§8.5 系数唯一、四则运算封闭，除数非零，扩张次数为 2|根号二无理性、共轭求逆|
|THM-019|§8.5 恰有两个固定有理数的实嵌入|DEF-026、LEM-045、根的两个像|
|DEF-027|§8.6 域范数为乘法线性映射的行列式|LEM-045、相似矩阵的行列式|
|LEM-046|§8.6 范数等于两个实像之积，乘法性，有理数的范数为其平方|THM-019、DEF-027、行列式乘法|
|EX-038|§8.6 一加根号二的范数为负一，域范数并非距离|LEM-046|
|LEM-047|§8.7 非零元两实像绝对值的积乘范数的各素数读数为一|THM-017、LEM-046|
|EX-039|§8.7 取范数后再取 7 进绝对值，两个共轭元违反普通三角不等式|DEF-014、LEM-046|
| LEM-048 | §8.8 固定模 7 的初根，逐级提升存在且唯一 | §7.9；线性同余系数是单位，逆向降精度不漏根 |
| EX-040 | §8.8 两列标准根，第四级为 2166 和 235 | LEM-048；四级全枚举 |
| THM-020 | §8.8 在七进数域内恰有两个平方为 2 的元素 | LEM-048、§7.10 相容余数、§7.8 域运算；误差界与因式分解 |
| DEF-028 | §8.9 按根的首位标记两个嵌入及其拉回读数 | DEF-026、LEM-045、THM-020，固定有理数 |
| LEM-049 | §8.9 两栏分别满足强三角不等式，乘积等于域范数的七进读数 | DEF-028、LEM-046；非零元方可代回 LEM-047 |
| EX-041 | §8.9 两对共轭元、和与积；聚合读数丢失小量所在栏 | EX-039、EX-040、LEM-049；末位为零时须继续提高精度或用乘积 |
| LEM-050 | §8.10 整数读数至多为一时由普通三角推出强三角 | 二项式展开与第四章的开方极限 |
| THM-021 | §8.10 标准七进绝对值在 K 上恰有两个延拓 | LEM-048 至 LEM-050；先辨近哪一根，再用有理逼近和反三角估计确定每个读数 |
| EX-042 | §8.10 平方仍满足强三角，但把 7 读作 1/49 | DEF-028；说明固定尺度的必要性 |
|DEF-029|§8.11 绝对值的延拓，固定有理数上的尺度|DEF-028、THM-021 的限制条件|
|LEM-051|§§8.11–8.12 两个目标完备域中均无平方为 2 的根|§7.9；分别降至模 3 和模 4|
|THM-022|§8.11 唯一三进延拓为两个系数读数的最大值|LEM-046、LEM-050；归一化后范数为单位，共轭乘积迫使取等|
|EX-043|§8.11 两个共轭单位、同乘 3、分母含 3 的例子|THM-022；1+s/3 读作 3|
|THM-023|§8.12 唯一二进延拓按第二个系数附加半步刻度|LEM-046、LEM-050；两项非零时指数相差半整数，零项单列|
|EX-044|§8.12 1+s/2 与 1+s 的二进读数|THM-023；分别为根号二与 1|
|THM-024|§8.13 所有奇素数上的标准延拓按有根、无根分两类|LEM-048 至 LEM-050、THM-020 至 THM-022 的论证；模 p 非零导数或归一化范数，不要求只含一个 p 因子|
|DEF-030|§8.13 延拓集合与权重，双栏各 1、单栏 2|THM-023、THM-024；限本二次域|
|LEM-052|§8.13 非零元在几乎所有有限处读数为 1|DEF-030、LEM-046；排除系数分母与范数分子分母的素因子|
|THM-025|§8.13 两实处及全部标准有限延拓的加权乘积为 1，限非零元|LEM-047、LEM-052、THM-023、THM-024，逐素数代换|
|EX-045|§8.13 三种情形同现，漏权重则乘积为三倍根号二的一半|THM-025、EX-041；域范数为负 63/2|
|DEF-031|§8.14 处、局部完备化与原域嵌入|DEF-030、§§7.7–7.8|
|LEM-053|§8.14 完备域中等距稠密像给出完备化|柯西列等价与极限保运算|
|THM-026|§8.14 实处、双栏与单栏的全部局部模型|LEM-051、THM-022 至 THM-024、LEM-053；无根保证可逆，逐系数极限与带权最大距离保证完备性|
|DEF-032|§8.15 有限处整数环|THM-026 的闭单位球|
|LEM-054|§8.15 显式整数环及单位判据|DEF-032；有理稠密性排除二进系数在 1 与 2 之间的读数|
|DEF-033|§8.15 加性赋值与零值约定|负的以 p 为底的对数，素数赋值为 1|
|LEM-055|§8.15 赋值律及二进半步|DEF-033、THM-023、THM-026；S 的各整数次幂取尽半整数|
|DEF-034|§8.16 阿代尔、对角嵌入与受限直积邻域|DEF-031、DEF-032、§8.4|
|LEM-056|§8.16 环运算与对角像良定义|有限例外集取并，LEM-052|
|THM-027|§8.16 对角像离散|THM-025；两实处严格小于 1，有限处全部整|
|EX-046|§8.16 与第7题：两格可同时任意逼近，整表却有邻域避开全部对角点|LEM-048、THM-027；分母为七进单位，平移后再收紧一格|
|EX-047|第3题 范数为一与两格互消|EX-041、LEM-052；系数分母的必要性|
|EX-048|第4至6题 模17提升、二进半步与三进逆元|THM-024、LEM-054、LEM-055|
|LEM-057|第8题 阿代尔单位要求每处非零且几乎处处为当地单位|DEF-034、LEM-054；逆表的例外集也须有限|

### 第 9 章 · [积分、周期与滤过](zh/09.md) / [Integrals, Periods, and Filtrations](en/09.md)

| 编号 / ID | 位置与结论 / Claim | 依据与条件 / Dependencies |
|---|---|---|
|DEF-035、EX-049|§§9.1–2 黎曼积分，时间与位移累加|连续可积、中值定理与微积分基本定理外引|
|DEF-036、LEM-058|§§9.2–3 一形式线积分、重参数与反向|分段连续可导、单调换元、链式法则|
|EX-050|§9.3 两折线、重复绕行|LEM-058；一次与两次之别|
|DEF-037、THM-028|§9.4 恰当形式与端点公式|DEF-036、全局连续可微原函数|
|DEF-038、EX-051|§9.5 周期、对数与圆盘|Kontsevich–Zagier《Periods》开篇；有理数据、绝对收敛；链接未在线核验|
|LEM-059|§9.5 实周期至多可数|DEF-038、有限编码与实数不可数|
|DEF-039、LEM-060|§9.6 积分配对、实秩二、换基|教学构造，DEF-038、第二章；平方差积分给出严格下界|
|DEF-040、LEM-061|§9.7 有限步递增滤过与相伴分次总维数|商维数逐级相减，低端零、高端全空间|
|EX-052|§§9.7–8 代表依赖与消常数列|DEF-039、LEM-060、DEF-040；列在实扩张上，结果另有有理积分表示|
|LEM-062、EX-053|§9.9 保滤过映射诱导分次映射，平移丢失低层信息|DEF-040，核对代表差，两块恒等而配对改变|
|DEF-041、THM-029|§9.10 张量积滤过与分次维数卷积|同一底域，两份有限步滤过，按扩基标号求和|
|EX-054|§§9.12–13 八题八解|以上各项；三角形闭路为 1 与 −1；换基不改行列式；末题第二层两个方向|

## 第四篇 · 带着问题读预印本 / Part IV · Reading Preprints with Questions in Mind

第十章的高度与秩界在指定坐标和误差模型中推导。第十一章以预印本定理 1.1 为前提；第十二章关于圆周率与自然对数底的结论以 Schanuel 猜想为前提。已做独立 AI 复算与双语对照，未做人类同行评议或全书形式化验证。

Chapter 11 assumes Theorem 1.1 of the preprint. The conclusion about π and e in Chapter 12 assumes Schanuel’s conjecture. Independent AI checks do not establish the general preprint results.

原文 / Sources · OpenAI, 2026-12-11: *Arithmetic tensor geometry*, [Theorem 1.1](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L234-L268), [Corollary 1.2](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L279-L301); *Adelic comparison for tensors and Hodge filtrations*, [abstract only](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L121-L134). [Comparator 覆盖范围 / scope](https://github.com/openai/math/blob/main/lean/docs/382.md#L24).

| 编号 | 位置与结论 | 依赖、适用条件与证据 |
|---|---|---|
|DEF-042|§10.1 各处坐标范数、射影点和乘法高度|DEF-014、DEF-024；有限正维、有理数标准归一化|
|LEM-063|§10.1 非零向量仅有限多项偏离 1，乘积在换代表下不变|DEF-042、THM-017；排除分母素因子和一个非零分子的素因子|
|EX-055|§10.1 三个代表均得 5|LEM-063；实处和 2 处互补|
|DEF-043|§10.2 本原整数向量|非零，坐标最大公因数为一|
|LEM-064|§10.2 本原代表唯一至符号，高度即本原代表欧氏长度|DEF-043、LEM-063、清分母与整除性|
|THM-030|§10.2 固定有理坐标空间、固定高度上界时射影点有限|LEM-064，有限整数格点计数；不推一般数域定理|
|EX-056|§10.2 全部采用最大范数时先乘与先取最大值分别为 1 与 4|THM-017、DEF-042；与欧氏约定的 5 区别|
|LEM-065|§10.3 旧坐标等于 A 乘新坐标时原范数随 A 拉回|第二章、DEF-042；要求保留原有几何结构|
|EX-057|§10.3 斜基改变重设的实范数，非整可逆换基可改变有限处读数|LEM-065；实处 5 与根号 17，2 处 1/2 与 1|
|LEM-066|§10.4 非零纯张量的高度相乘|第二章、LEM-063；积基，实平方和与有限处最大值各自分解|
|THM-031|§10.4 非零收缩的高度上界|DEF-042、LEM-063；实处柯西–施瓦茨，有限处强三角不等式，指定对偶基|
|EX-058|§10.4 零收缩、严格上界与同秩不同高度|LEM-066、THM-031；零向量无射影高度|
|LEM-067|§10.5 二元共享张量的 n 次幂有 2 的 n 次方个对角 1，高度为其平方根|第一、四章，DEF-042、LEM-064；逐位比较三串|
|EX-059|§10.5 整体乘以 2 的 n 次方不改高度，实相对误差却发散|LEM-063、LEM-067；差的 2 进读数为 1|
|DEF-044|§10.6 整除部分 G、格点余量 L 和相对误差|DEF-014、LEM-067；仅量 L 的实范数，G 无实处上限|
|LEM-068|§10.6 可分拆当且仅当每格差乘 2 的 b 次方为整数；逐格最近倍数给出全局最小值|DEF-044；可行域逐坐标独立，平方和分离，中点允许两解|
|EX-060|§10.6 四格例最小相对误差平方 21/16，末格有两种选法|LEM-068；其余格为零|
|THM-032|§10.7 对角非零预算 m 在 0 至 2 的 n 次方间，最优相对误差平方为漏格比例；存在误差趋零的选择当且仅当预算比例趋一|LEM-067、DEF-044；漏格余量为奇整数，照抄取等。预算限制只数对角非零格|
|EX-061|§10.7 全部翻倍仍有误差；一大一小两项拆开可达标；全 1 纯张量占满却误差大|LEM-068、THM-032；满格不保证任意给定序列成功，不推出秩下界|
|DEF-045|§10.8 第一切分秩与抽列方阵；后两串相同的列给出目标单位阵|LEM-006、LEM-067|
|EX-062|§10.8 四行例相对误差 1/2，第一切分秩 3|DEF-044、DEF-045；前三阶主子式为 −3|
|LEM-069|§10.8 对角奇、其余偶的整数方阵在有理数上满秩|行列式按置换展开，唯一奇项|
|THM-033|§10.8 b=0 时展平秩至少为 N 减去余量平方和；张量秩预算 r 下最小相对误差平方为 1−r/N|LEM-006、LEM-069、DEF-044、DEF-045；删含奇数的余量行，照抄 r 项取等，整数 r 从 0 至 N|
|LEM-070|§10.9 各来源分别经三站点有理线性映射再求和，第一切分秩不超过来源该秩之和|DEF-045；生成列的像张成|
|THM-034|§10.9 b=0、相对误差趋零、来源份数为正且次指数时，最大来源第一切分秩的二进对数除以 n 的下极限至少为 1|THM-033、LEM-070；乘积最终至少为 2 的 n−1 次方。仅必要条件|
|EX-063|§10.9 至少需 15 份的例子；指数份数时每份秩可为 1|THM-034 的有限步估计、LEM-067|
|LEM-071|§10.10 一般 b 下第一切分秩至少为 N 减去 4 的 b 次方乘余量平方和|DEF-044、LEM-069；抽列后只保留余量全零的行和同编号列|
|EX-064|§10.10 半单位例仅揭示旧证明的缺口；b=n、q=n²、余量为目标除以 N 时新下界为零，实际满行秩|LEM-071；指数比趋零不足以让该估计有效|
|EX-065|§§10.14–15 题1–2：高度平方 13，界内八条直线，严格界内四条|LEM-063、LEM-064、THM-030；去除正负重复|
|EX-066|§§10.14–15 题3–4：换基的一次巧合；指定纯张量对任意非零输出均严格|LEM-065、LEM-066、THM-031；本原对偶代表长度至少为 1|
|EX-067|§§10.14–15 题5：最小相对误差平方 17/8，四组最优分拆|LEM-068；二进分母至多 2，整除部分逐项为 4 的整数倍|
|EX-068|§§10.14–15 题6：两种误差门槛下秩预算分别为 15、12|THM-033；整数余量、向上取整|
|EX-069|§§10.14–15 题7：第一切分秩总和同为 4，第三切分排除第二种方案|LEM-069、LEM-070；三站点分别映射，零相对误差允许偶整数差|
|EX-070|§§10.14–15 题8：二阶抽列块使整数余量旧界失效，并使含分母的新界取等|DEF-045、LEM-071；n=1、q=b≥1，未选列为零|
|THM-035|§§10.14–15 题8 解：固定正整数 b，对所有正整数 q 及规模统一成立的线性界中最小系数为 4 的 b 次方|LEM-071 给上界，EX-070 给必要性。系数乘余量平方和，左侧为第一切分秩，不声称任一固定 q 的最优性或张量秩取等|
|EX-071|§10.11 三条边分别共享一位与三人共享两位，三个单点展平秩均为 4|LEM-006、LEM-067；按行的非零支撑复算|
|LEM-072|§10.11 三边张量第一站点非零收缩得到两个相同的对角块，秩为 2 或 4|EX-071、对偶收缩、按公共位重排；有理或复系数|
|THM-036|§10.11 三边张量不能通过逐站点线性映射精确得到两位共享目标|LEM-072、EX-071；满展平秩迫使三映射可逆，目标有秩一收缩。仅单次精确限制，不外推至退化或近似|
|EX-072|§10.12 单位边补点后谱点值为 2 的三分之二次方；两例对数价格均为 3|SRC-ATG-001 的相容系统为前提，底域为复数；逐式复算。同价不保证可变换|
|LEM-073|§10.13 目标与整除项逐项为整数时，对提交或余量要求同一个二进分母上界等价|DEF-044，固定基，整数加减；仅分母条件等价|
|EX-073|§10.13 两种指数序列对照|EX-064、EX-070；指数比为 1 的情形不满足推论极限假设；指数比趋零也未必使删行估计有效|
|SRC-ATG-001|§§10.12–10.13 定理1.1 的相容性、共享指标值和双误差条件|手稿主张，核陈述及条件例子；非全证明|
|SRC-ATG-002|§10.13 推论1.2 的每份下界及加权线长下界|依赖 SRC-ATG-001。固定目标，两个极限；第二项另需次指数个线的乘积经限制后求和。原文推理已定位，依赖尚未独立验证|
|DEF-046|§§11.2–3 格数、相对误差与分母损失|SRC-ATG-001；固定有限平面点集正直径，二进对数、整数格|
|LEM-074|§11.3 门槛内输出非零且可移项|DEF-046；奇偶性|
|LEM-075|§11.4 幂后每份损失|LEM-074、LEM-066、SRC-ATG-001；格数取幂|
|THM-037|§11.5 每份价格下极限界|LEM-075；对应 SRC-ATG-002，相对误差与 b/q 均趋零；条件推导|
|THM-038|§11.6 最大线长下极限界|THM-037、SRC-ATG-001；次指数个线乘积来源，直和后限制求和|
|EX-074|§§11.7–9 排除每份 1.4，常数门槛 24|THM-038、LEM-075；不推出等号可构造|
|SRC-ATG-003|§11.7 阿代尔比较问题|OpenAI《Adelic comparison for tensors and Hodge filtrations》2026年12月11日版摘要 L121–134，仅核局部文本|
|DEF-047|§12.2 代数数、超越数及有理幂表|经典定义，清分母|
|LEM-076|§12.3 根号二整数线性式下界|第八章共轭，系数不全为零|
|LEM-077|§12.4 一次多项式乘法核|第二章张量积，比较系数|
|DEF-048|§12.5 代数独立与二元表|DEF-047；有理系数，全次数检验|
|EX-075|§§12.1–5 满秩不判无理，超越数与其平方相关|第九章积分配对、DEF-048；直接计算|
|THM-039|§12.6 假设 Schanuel 猜想则圆周率与自然对数底代数独立|DEF-048、欧拉公式、超越基交换定理及代数扩张不改变超越次数；条件推导|
|LEM-078|§12.7 固定正差距反证|THM-037；缺少关系到分拆的构造，不声称论文采用此路线|
|EX-076|§§12.8–9 乘法核维数、对数例与收缩差距|LEM-077、THM-039 所用假设、LEM-078|

**Three-Point Math Circle** · AI models: GPT 6.3 Astra & DeepSeek Flash
<!-- ClawsGO Science Agent -->
