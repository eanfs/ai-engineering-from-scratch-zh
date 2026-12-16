# 架构总览 · hypit-productions

> 最后更新：2026-10-14 · 扫描：79 个源文件 / 4514 行 / 37 个测试用例 · 变更：基线建立（无历史版本）

## 这是什么

不是 Web 应用，而是**视频制作工程**：用 [Hypit](https://github.com/hypit-ai/hypit) 把课程讲稿编译成白板讲解片。
"代码"分两层——**手绘图形代码**（`deck.ts`，一集一个）和**共享渲染引擎**（`packages/board-kit`）。

两个独立子工程，无共享代码：

| 目录 | 角色 | 状态 |
|---|---|---|
| `ai-engineering-zh/` | 主工程，阶段 03/07/14 共 83 集 | 9 集已交付（3 批），74 集待制作 |
| `self-attention-whiteboard/` | 参考工程（阶段 07 第 02 课讲解片） | 已交付，作为模板与操作范本 |

## 分层

```mermaid
graph TD
  A["讲稿层<br/>episodes/*/lesson.json"] --> B["图形层<br/>episodes/*/deck.ts"]
  E["共享引擎<br/>packages/board-kit"] --> B
  B --> C["脚手架层<br/>tools/prepare-silent.mjs · tools/dub.py"]
  C --> D["作者层<br/>authors/*.svml · *.svs · runs/*.svrun"]
  D --> F["Hypit 编译器<br/>check / plan / build"]
  F --> G["渲染后端<br/>provider-hyperframes-local<br/>provider-media-local"]
  G --> H["成片<br/>output/*.mp4 · assets/*.srt"]
  H --> I["验收层<br/>tools/validate-delivery.py · evidence/*.json"]
  I --> J["交付层<br/>batches/*/index.html · delivery.html"]
```

## 端到端数据流

两条流水线共用前两步，从第三步分叉：

```mermaid
graph LR
  L["lesson.json"] --> D["deck.ts"]
  D --> S["prepare-silent.mjs<br/>静音版脚手架"]
  D --> U["dub.py<br/>配音版脚手架"]
  S --> T1["timing-silent.json"]
  U --> U2["豆包 TTS<br/>按句缓存"] --> T2["timing-dubbed.json"]
  T1 --> B1["hypit build"] --> V1["*-silent-vN.mp4"]
  T2 --> B2["hypit build"] --> V2["*-dubbed.mp4"]
  V1 --> VA["validate-delivery.py"]
  V2 --> VA
  VA --> EV["evidence/*.json"] --> PB["package-batch.py"] --> HTML["batches/NN/index.html"]
```

关键点：**时间轴由真实语音驱动**（配音版），或**由讲稿字数推算**（静音版，标记 `provisional: true`）。
`dub.py` 与 `prepare-silent.mjs` 共享同一组时间常量（fps 24 / 片头 5 s / 片尾 8 s / 场间隔 0.65 s）。
静音版总时长 = `开场 5 + 收尾 8 + 0.65 ×(场景数−1) + 字数 ÷ 5 字/秒`；
速率常数 5 字/秒取自已交付配音成片的实测语速（4.89–5.67，中位 5.05），见 `AGENTS.md` 的「视频时长由内容决定」。
历史分档估算值 6 场 165 s / 9 场 225 s / 12 场 330 s 只作参考，**不是上限**；第 1、2 批已交付的静音时间轴保留原样。

## 横切约束

| 约束 | 位置 | 强制方式 |
|---|---|---|
| 每场三个 beat 都必须有图元 | `board-kit/src/deck.ts` `assertDeck` | 构建前抛错 |
| 同集内各场景旁白句数一致 | 同上 | `assertDeck` 校验 `lines.length` 相等 |
| `camera.local.z` 长度 == 场景数 | 同上 | `assertDeck` 校验 |
| 场景局部 id 不得跨场景冲突 | `primitives.ts` `scoped()` | 自动加场景前缀 |
| 相机运动区间严格递增不重叠 | `camera.ts` `planCamera` | 测试 `camera.test.ts` |
| 成片规格 1280×720 / 24 fps | `tools/validate-delivery.py` | ffprobe 断言 |
| 密钥不入库 | 全局 | 只经 Keychain + `hypit.runtime.json` 引用 |

## 外部依赖面

`@hypit/hypit@0.2.17`（锁定）是唯一运行时框架，按子模块使用：
`author-kit` · `composition` · `media` · `timeline` · `spatial` · `temporal` · `temporal-markup` ·
`generation` · `model-kit` · `artifact` · `text` · `runtime-kit` · `endpoint-kit` · `hyperframes`。
本仓自有包 `@production/*` 全部以 `file:` 协议链接，无 npm 发布。
`dependency-audit.json` 记录 3 条告警：`@hypit/hypit` **high（直接依赖）**、`sharp` high（传递）、`esbuild` low（传递）。
修复路径是升到 `@hypit/hypit@0.3.1`，属破坏性升级（`isSemVerMajor: true`），尚未执行。

## 相关文档

- [backend.md](backend.md) — 构建与渲染引擎层
- [frontend.md](frontend.md) — 画面表现层
- [data.md](data.md) — 数据模型与契约
- `ai-engineering-zh/BRIEF.md` · `TREATMENT.md` · `PROGRESS.md` — 制作态与进度
- `self-attention-whiteboard/docs/视频制作操作手册.md` — 新接手入口
