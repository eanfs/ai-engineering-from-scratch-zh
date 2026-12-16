# 07-05 完整的 Transformer

## 来源与档位

- 课程：`phases/07-transformers-deep-dive/05-full-transformer/docs/zh.md`（类型 Build，Python，前置 07-02 / 07-03 / 07-04）。
- 代码：`phases/07-transformers-deep-dive/05-full-transformer/code/main.py`，纯标准库实现，2 层编码器 + 2 层解码器。
- 写稿依据的课程版本：`323dd341643ffaef45bc26975b6196416c4ca505`（`git log -1 -- phases/07-transformers-deep-dive/05-full-transformer/` 输出的最后一次改动，与 `episode.json` 的 `sourceCommit` 一致）。
- 档位：T-L 13 场（12 场正文 + 1 场开场回顾）/ 39 句；讲稿 1832 字，静音版按 5 字/秒推算 **387 秒**（净时长 366.4 + 开场 5 + 收尾 8 + 场间隔 0.65×12 = 7.8）。
- **为什么是 13 场而不是 12 场**：07-05 是全章的总装课，s01 必须先把 07-02 的 Q/K/V、07-03 的多头、07-04 的位置编码收拢成「一个注意力层」，才能引出「为什么还缺东西」；这篇回顾无法塞进 s02 的六部件里，因此单列一场开场回顾。场景数偏离分档表，理由记在此处与 `episode.json` 的 `reason`。

## 本集结构（封面 → 钩子 → 回顾 → 互动）

- **封面**：Hypit 标题卡「完整的 Transformer / 注意力是主角，其余都是让你能叠深的脚手架」。
- **钩子 + 先提问**：s01 回顾前三课的三块拼图（Q/K/V 三个投影、多头拆成的并行关系组、位置编码补上的顺序），把它们拼成一个注意力层，再抛出「一层注意力怎么往上叠几十层不崩」；s02 立刻把六个部件按「一个入口（嵌入加位置）+ 三个能力（自注意力、前馈、cross-attention）+ 两个深度守卫（残差、归一化）」重新分组。
- **视频回顾**：s12 本身就是回顾板，明确回顾六部件与两种 block（编码器两条子层双向 / 解码器三条子层带掩码与 cross）。镜头不再巡 s02→s04→s05→s06：`camera.recap` 把两段回顾都钉在 s12 这一块面板上（`{firstReview:[12],secondReview:[12],tailFrames:180,wideFloor:0.72}`），收尾也只是在该面板上从 `0.96` 轻拉到 `0.72`（`camera.overview`），不出整板全景。
- **互动反馈**：s13 邀请观众「猜一猜只留编码器、不要解码器会学到什么」，画面右下角同步提示，并预告下一课 BERT。

## 本集强化点

**一、先给骨架，再给零件。** 全片只讲「一个 block 长什么样、怎么接线」，五个 2026 年的零件替换（RMSNorm / SwiGLU / RoPE / GQA / 去偏置）放在 s08 一次性列完，明确说明「具体零件由后面几课分别讲」。这样 07-05 不会和 07-06 / 07-07 / 07-08 抢内容。

**二、每个结论都挂一个能核对的数字。** 不讲「残差很重要」，而是给实跑值与算术：

| 结论 | 画面上的数字 | 来源 |
|---|---|---|
| cross-attention 不是方阵 | 分数矩阵 **5 × 6**，自注意力 **5 × 5** | `evidence/shape-probe.txt` |
| SwiGLU 更贵 | 同为 d=8、r=2.0：ReLU block **512** 参数，SwiGLU **640**；前馈 **256 → 384** | `evidence/shape-probe.txt` |
| 注意力与前馈的占比 | `attn_4d2 = 256`、`ffn_swiglu_3dh = 384`、`ffn_relu_2dh = 256` | `evidence/shape-probe.txt` |
| 全模型前向的接线 | 源 6×8 → 编码器 6×8；目标 5×8 → 解码器 5×8 | `evidence/course-run.txt` |
| 一层 ≈ 198M、32 层 ≈ 6.3B | `4·4096² = 67M`、`3·2.6·4096² = 131M` | 课文正文算术，非本机测量 |

**制作注**：表格最后一行以及 s10 的三句是 **Llama-3-8B 量级估算**，不是本机测量。画面上这组数字必须带「估算 · 非本机测量」角标（沿用本工程已有的 estimate 角标写法），s10 第三句也已口播「不是本机测量」；后续任何复用这组数字的图卡都要保留该角标。前三行是 `evidence/shape-probe.txt` 的实跑值，不需要角标。

**三、给三种架构划清适用面。** s11 不排名，只并列：纯编码器做理解类任务、纯解码器做生成类任务（并说明它把 cross 整个省掉了）、编码器-解码器留给「输入有明确源序列身份」的任务（翻译、摘要、语音识别）。s06 的 5×6 正是这条边界在形状上的证据。

## 真实证据

```bash
cd /Users/lirichen/Work/GithubRepo/ai-engineering-from-scratch-zh
python3 phases/07-transformers-deep-dive/05-full-transformer/code/main.py
```

输出摘要（原文见 `evidence/course-run.txt`）：

- 形状：`source shape: (6, 8)`、`encoder output shape: (6, 8)`、`target shape: (5, 8)`、`decoder output shape: (5, 8)`。
- 编码器输出首行前 4 格：`+0.263  -1.338  -0.318  -0.039`；解码器输出首行前 4 格：`+0.578  -1.118  +2.352  -1.453`。
- 收尾两行自述：`stack: 2-layer encoder + 2-layer decoder, pre-norm, RMSNorm, SwiGLU.` / `this is the 2026 block skeleton (minus RoPE).`

参数与形状探针（从 `code/main.py` 导入，不改它；从仓库根直接运行，stdout 原文见 `evidence/shape-probe.txt`）：

```python
import sys, random
sys.path.insert(0, "phases/07-transformers-deep-dive/05-full-transformer/code")
import main as M
rng = random.Random(42); d, nh, r = 8, 2, 2.0
def count(p):
    n = 0
    for k in ("Wq", "Wk", "Wv", "Wo", "W1", "W2", "W3"):
        if not hasattr(p, k):      # ReLU 版只有 W1/W2，没有门控的 W3
            continue
        m = getattr(p, k); n += m.rows * m.cols
    return n
print("swiglu_block_params:", count(M.BlockParams(d, nh, r, rng)))
print("relu_block_params:  ", count(M.BlockParams(d, nh, r, rng, use_swiglu=False)))
print("attn_4d2:", 4*d*d, "ffn_swiglu_3dh:", 3*d*int(d*r), "ffn_relu_2dh:", 2*d*int(d*r))
src, tgt = M.randn(6, d, rng, 0.5), M.randn(5, d, rng, 0.5)
enc, dec = src, tgt
for i in range(2):
    enc = M.encoder_block(enc, M.BlockParams(d, nh, r, random.Random(100 + i)))
for i in range(2):
    dec = M.decoder_block(dec, enc, M.BlockParams(d, nh, r, random.Random(200 + i)))
p, h = M.BlockParams(d, nh, r, random.Random(1)), M.rms_norm(dec)
Q, K = M.matmul(h, p.Wq_x), M.matmul(enc, p.Wk_x)
S = M.matmul(Q, M.transpose(K))
print("cross_scores_shape:", (S.rows, S.cols))
Qs, Ks = M.matmul(h, p.Wq), M.matmul(h, p.Wk)
S = M.matmul(Qs, M.transpose(Ks))
print("decoder_self_scores_shape:", (S.rows, S.cols))
```

- `swiglu_block_params: 640`、`relu_block_params:   512`（d=8、n_heads=2、r=2.0，同参数对比）。
- `attn_4d2: 256 ffn_swiglu_3dh: 384 ffn_relu_2dh: 256`。
- `cross_scores_shape: (5, 6)`、`decoder_self_scores_shape: (5, 5)`——源长 6、目标长 5 的直接结果。
- 附加核对：post-norm 连叠 12 层，每层输出 RMS 恒为 `1.0000`，表格原文见 `evidence/norm-probe.txt`，解读见技术审校。

## 技术审校

- **全片不训练，只做前向与参数计数。** `code/main.py` 是 `random.Random(42)` 随机初始化，输出值只证明形状与接线，不证明任何语义；画面里出现的 `+0.263` 一类数字只作「这条线真的算出东西了」的凭证。
- **6700 万 / 1.31 亿 / 1.98 亿 / 63 亿 / 80 亿 是算术估算。** 按 `d=4096, r=2.6, layers=32`（大致 Llama 3 8B）从课文正文抄下：`4·4096² = 67M`、`3·2.6·4096² = 131M`、合计 198M、32 层 6.3B，再加约 1B 嵌入与输出头接近公布的 8B。不是本机测量；真实模型用 GQA（更小的 K/V 投影）与 `r = 3.5`（更宽 FFN），注意力降、前馈升，总量仍接近 8B。
- **32 层 / 198M / 6.3B 是 Llama-3-8B 量级的例子，不是 2017 年原论文的配置。** 论文的 base 模型是 6 层编码器 + 6 层解码器（`d=512`），顶层到 6 层就停；32 层是现代解码器模型的纵深。因此 s01 的问句写成「让这种层可以往上叠几十层、训练还不崩」——它说的是「现代模型能叠几十层」这个现象，不把 32 层归给 2017 年那篇论文；s10 才给出 32 层的具体数字，并明确标注是按 Llama 3 8B 量级估算。`episode.json` 的 `hook` 与 `SCRIPT.md` 的「本集结构」同步改成「几十层」，避免这处误归因。
- **「+1B ≈ 8B」的收尾算术。** 稠密估算：`198M × 32 = 6.34B`，嵌入与输出头不共享权重时 `2 × 128256 × 4096 ≈ 1.05B`，合计 `7.39B`——按这一档配置只到 7.4B，离 8B 还差 0.6B。换成真实配置后对齐：GQA 注意力 `41.9M`（`4096² + 2·4096·1024 + 4096²`）、`r=3.5` 的前馈 `3·3.5·4096² = 176.2M`，每层 `218.1M`，`218.1M × 32 = 6.98B`，加 `1.05B` 得 **8.03B**。所以旁白说的是「接近公布的 80 亿」而不是「等于」：稠密近似偏低、真实 GQA 配置正好落在 8.03B，两种口径都指向 8B 量级。
- **「没有残差梯度传不过约六层」来自课文正文表述**（`docs/zh.md` 六部件第 4 条），本集没有做梯度测量，画面不出现梯度曲线。
- **512 / 640 / 256 / 384 是本机对 `BlockParams` 的计数**（d=8、r=2.0，同参数对比），不代表真实模型比例；计数范围是自注意力四个投影 `Wq/Wk/Wv/Wo` 加前馈 `W1/W2(/W3)`，**不含**解码器 cross-attention 的 `Wq_x/Wk_x/Wv_x/Wo_x`（另 4·d² = 256），两侧同样不含，所以差值只反映前馈结构。
- **5 乘 6 与 5 乘 5 是本机形状探针的输出，可复现。** 探针用 `BlockParams.Wq_x / Wk_x` 与编码器输出相乘，直接得到 `(5, 6)`；自注意力用 `Wq / Wk` 得到 `(5, 5)`。
- **不采用「post-norm 叠 12 层激活爆炸」这个说法。** 练习 2 有此声称。本机核对见 `evidence/norm-probe.txt`：post-norm 连叠 12 层，`post_norm_rms` 列每层恒为 `1.0000`；`pre_norm_rms`（残差流进入子层前、尚未归一化的 RMS）从第 2 层起也恒为 `1.0000`——因为上一层刚被归一化过。这正是问题所在：post-norm 的输出必然被归一化，RMS 被定义钉死在 1，这个指标在数学上测不出「爆炸」，不能当证据，因此本集不放该数字；s07 只讲「不仔细 warmup 就难训深」这个课文结论。探针沿用 `BlockParams` + `rms_norm` + 单头自注意力，`d=8, n_heads=2, r=2.0, 12 层, random.Random(7)`，从仓库根直接运行即可复现 `evidence/norm-probe.txt`：

```python
import sys, random, math
sys.path.insert(0, "phases/07-transformers-deep-dive/05-full-transformer/code")
import main as M
rng = random.Random(7); d, nh, r = 8, 2, 2.0
x = M.randn(6, d, rng, 0.5)
def rms(X):
    return math.sqrt(sum(v * v for v in X.data) / len(X.data))
print("layer  pre_norm_rms  post_norm_rms")
for layer in range(12):
    p = M.BlockParams(d, nh, r, random.Random(1000 + layer))
    pre = rms(x)                                   # 残差流进入子层前、尚未归一化
    h = M.multi_head_attention(M.rms_norm(x), p.Wq, p.Wk, p.Wv, p.Wo, p.n_heads)
    x = M.rms_norm(M.add(x, h))                    # post-norm
    print(f"{layer + 1:5d}  {pre:12.4f}  {rms(x):13.4f}")
```
- **模型名单与时间线来自课文正文与公开配置**：post-norm 2019 年前后失宠、pre-norm 是 llama / Qwen / GPT-3+ / Mistral 的默认；纯编码器（BERT、DeBERTa、ModernBERT）、纯解码器（GPT、Llama、Claude、Qwen）、编码器-解码器（T5、BART、Whisper）三组归类同源。
- 画面里的 2× 方块图与 5×6 / 5×5 网格是**示意矩阵**，格子深浅不是 `code/main.py` 的软最大值输出；可核对的只有形状与参数计数。

## 逐场讲稿

### s01 三个部件已经就位
1. 回头看前三课：自注意力给出 Q、K、V 三个投影，多头把它拆成并行的几组关系，位置编码补上了顺序。
2. 拼在一起，我们手里是一个完整的注意力层；但它只是特征提取器，还不是能一层层堆起来的模型。
3. 问题就来了：2017 年那篇论文到底补了什么，让这种层可以往上叠几十层、训练还不崩？

### s02 六个部件：把一层变成一块砖
1. 那篇论文打包了六个部件：嵌入加位置、自注意力、前馈网络、残差、归一化，还有解码器专用的 cross-attention。
2. 入口是嵌入加位置，能力是自注意力、前馈和 cross-attention，深度靠残差和归一化。
3. 记住这个分工：注意力负责混合，前馈负责变换，残差和归一化负责让这些层叠得起来。

### s03 一个向量的旅程：残差流
1. 看一个向量怎么穿过一个 block：注意力跨位置混合，残差把它往前带，前馈逐位置变换，归一化稳住整条残差流。
2. 关键在残差：输出等于输入加上子层的输出，主干那条线从第一层到最后一层不断。
3. 没有它，梯度传不过大约六层就消失了，这才是深度真正的天花板，不是注意力不够聪明。

### s04 Encoder：两条子层，双向
1. 编码器 block 只有两条子层：自注意力和前馈网络，各自外面包一层残差。
2. 它不加掩码，所以是双向的：每个位置都能看到所有位置，包括它后面那些。
3. BERT、T5 的编码器、ModernBERT，用的都是这张图。

### s05 Decoder：三条子层
1. 解码器 block 有三条子层：带掩码的自注意力、cross-attention，还有前馈网络。
2. 掩码让每个位置只能看到它自己和它前面的位置，生成的时候看不到未来。
3. 中间那条 cross-attention，是编码器信息流进解码器的唯一通道，删掉它解码器就无从知道源句。

### s06 Cross-attention：唯一不是方阵的分数矩阵
1. 它和自注意力只差一处：Q 来自解码器，K 和 V 来自编码器输出。
2. 实跑的形状：解码器隐状态是 5 行 8 列，编码器输出是 6 行 8 列，分数矩阵就是 5 乘 6。
3. 解码器自注意力给的是 5 乘 5 的方阵，cross 给的是 5 乘 6——多出来的这一列，就是源序列的身份。

### s07 Pre-norm vs post-norm
1. 原论文用的是 post-norm：先做残差相加，再对结果做归一化。
2. 它在 2019 年前后失宠，原因很实际：不仔细做 warmup 就很难训深，学习率一高就发散。
3. pre-norm 把归一化挪到子层之前，Llama、Qwen、GPT-3 之后的模型、Mistral 现在全都用它。

### s08 2026 的 block：五个替换
1. 2017 年出厂配置是 LayerNorm 加 ReLU，2026 年的生产 block 把这两个都换掉了。
2. 归一化换 RMSNorm，砍掉均值中心化；前馈换 SwiGLU；位置换 RoPE；注意力换 GQA；线性层干脆去掉偏置。
3. 骨架一模一样，零件全部升级——这就是这节课只讲骨架、不讲具体零件的原因。

### s09 SwiGLU 的账：参数从哪来
1. SwiGLU 是把输入乘两个矩阵，一个过 Swish 当门，再乘第三个矩阵——三个矩阵，不是两个。
2. 同样 8 维、扩展比 2.0，本机计数：ReLU 的 block 是 512 个参数，SwiGLU 是 640，前馈部分从 256 涨到 384。
3. 所以扩展比从 4 降到 2.6：用更窄的前馈，换更好的激活，总参数才对得上。

### s10 参数量账：一层 198M，32 层 6.3B
1. 取 4096 维：注意力四个投影是 4 倍的 4096 平方，大约 6700 万参数。
2. SwiGLU 前馈是 3 乘 2.6 乘 4096 平方，大约 1.31 亿；加上注意力，一层合计约 1.98 亿。
3. 32 层就是 63 亿，再加约 10 亿的词嵌入和输出头，总量就接近公布的 80 亿——这是按 Llama 3 8B 量级估算，不是本机测量。

### s11 三种架构怎么选
1. 纯编码器做分类、嵌入、文本问答：BERT、DeBERTa、ModernBERT。
2. 纯解码器做生成、聊天、代码、推理：GPT、Llama、Claude、Qwen——它干脆把 cross-attention 整个省掉了。
3. 编码器-解码器留给输入有明确源序列身份的任务：翻译、摘要、语音识别，T5、BART、Whisper。

### s12 回顾：六部件与两种 block
1. 回顾一下：六个部件里，一个入口、三个能力、两个保证深度。
2. 编码器两条子层、双向；解码器三条子层、带掩码和 cross；两者外面都包着残差流。
3. 注意力分数里唯一不是方阵的，就是那个 5 乘 6 的 cross 分数——它是源句和解码器之间唯一的那座桥。

### s13 小结 + 互动
1. 所以 Transformer 的深度，不是靠更聪明的注意力，是靠残差和归一化把信号一路接住。
2. 2026 年换的是零件：RMSNorm、SwiGLU、RoPE、GQA；骨架还是 2017 年那副。
3. 下一个问题：如果只留编码器、不要解码器，模型到底能学到什么？评论区说说你的猜测——下一课，BERT。
