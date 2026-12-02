import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'marmot-go-compiler-mlir-llvm.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#34d399,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-go{background:#064e3b;color:#6ee7b7}.tag-llvm{background:#1e3a8a;color:#93c5fd}.tag-perf{background:#7c2d12;color:#fdba74}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#134e4a,#115e59);border:2px solid #2dd4bf;border-radius:14px;padding:12px 14px;text-align:center;min-width:72px;font-weight:700;font-size:11px;color:#ccfbf1}
.node-em{background:linear-gradient(135deg,#1e3a5f,#1e40af);border-color:#38bdf8;color:#e0f2fe}
.arrow-sym{font-size:14px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#047857,#2563eb);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#1e3a8a;padding:10px 12px;text-align:left;font-weight:700;color:#bfdbfe;border-bottom:2px solid #3b82f6}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #3b82f6;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#93c5fd;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.pitfall{background:#450a0a;border-left:4px solid #f87171;padding:12px 16px;border-radius:8px;margin:12px 0;font-size:15px;color:#fecaca}`;

const body = `
<h1>Go 也有 LLVM 编译器了！Marmot：更小、更快，还有 Rust 风格的错误提示</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-go">Go 编译器</span>
  <span class="tag tag-llvm">MLIR / LLVM</span>
  <span class="tag tag-perf">实验性后端</span>
</div>
<p class="subtitle">本文解决的核心问题是：在保留 go/types、SSA 与标准库前端的前提下，Marmot 如何通过 Go Dialect 在 MLIR 中延续 Slice、Interface、defer 等语义，再交给 LLVM 做向量化与代码生成，从而在部分基准上显著提速、缩小二进制，并同时自研 Runtime 与面向 AI Agent 的结构化诊断，以及现阶段距生产可用还差多远。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">Marmot 编译流水线</h3>
  <div class="diagram">
    <div class="node">Go 源码</div><span class="arrow-sym">→</span>
    <div class="node-em">go/types<br/>+ SSA</div><span class="arrow-sym">→</span>
    <div class="node-em">MLIR<br/>Go Dialect</div><span class="arrow-sym">→</span>
    <div class="node">Go-aware<br/>优化</div><span class="arrow-sym">→</span>
    <div class="node">LLVM IR</div><span class="arrow-sym">→</span>
    <div class="node">Marmot<br/>Runtime</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">不是「Go 转 C」；是复用官方前端、替换代码生成与 Runtime，用 MLIR 留住语言语义再下沉 LLVM。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：有 LLVM 就一定全面碾压 gc。官方数据表明 43 项基准中仍有 10 项更慢，且循环 defer、树构建等场景 Go 官方编译器与 Runtime 多年积累仍占优。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Marmot 与官方 gc 的分工</h3>
  <p><strong>在讲什么：</strong>实验性独立 Go 编译器，标注 Experimental，复用类型检查与 SSA，把每 Package 变成 MLIR Module，再链到 LLVM 与自研 Runtime。</p>
  <p><strong>关键理解：</strong>价值不在「又多一个 build」，而在 MLIR 中自定义 Go Dialect，让优化器知道 go.index、接口调用、defer 等语义，而不是过早摊平成普通内存读写。</p>
  <p><strong>关系：</strong>与 gccgo、tinygo 同属替代后端思路，但走 MLIR+LLVM 全栈而非沿用官方机器码生成与官方 Runtime。</p>
  <p><strong>落地：</strong>源码构建后 <code>marmot build -release ./cmd/app</code> 求性能；开发迭代用 Dev 模式换编译速度。</p>
  <p><strong>边界：</strong>macOS Apple Silicon、Linux x86-64 为主；无 Plugin/Race/完整 Windows；735 项.compat 中 729 通过，非 100% 生态等价。</p>
  <p><strong>原文：</strong>「保留 Go 代码，替换编译器后端，借助 MLIR 和 LLVM 生成更小、更快的原生程序。」</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Go Dialect 为何要插在 LLVM 之前</h3>
  <p><strong>核心机制：</strong>Slice 索引在 MLIR 里仍是 <code>go.index</code>（含 len 与边界检查信息），LLVM 才能做边界消除与 NEON 向量化。</p>
  <p><strong>典型场景：</strong>数值循环、位运算、接口在类型已知时的去虚拟化——官方基准 Convolution 约 17.8×、Sum/Min/Max 约 8.9×。</p>
  <p><strong>反面边界：</strong>过早降到 LLVM IR 会丢掉「这是 Go slice」的信息，向量化与逃逸类优化机会变少。</p>
  <p><strong>原文：</strong>「Marmot 先利用 Go Dialect 保留语言层面的信息，再把适合的优化任务交给 LLVM。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】本地体验与观测中间表示</h3>
  <p><strong>环境：</strong>Go 1.27、LLVM/MLIR 22、CMake、Ninja；<code>git clone</code> → <code>make && make install</code> → <code>marmot doctor</code>。</p>
  <p><strong>操作：</strong><code>marmot run main.go</code>；<code>marmot test ./...</code>；<code>marmot build -emit mlir</code> / <code>-emit llvm</code> 查看降级过程。</p>
  <p><strong>AI 工具链：</strong><code>marmot fix</code>、<code>marmot explain</code>、<code>marmot check</code>、<code>marmot mcp</code>；Agent 环境可收 JSON 诊断与可应用编辑建议。</p>
  <p><strong>避坑：</strong>基准与体积数据来自项目 maintainers 自测（M3 Pro、Go 1.27），迁移前须在自有硬件与真实依赖下复测。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】何时不应把 Marmot 当默认 go build</h3>
  <p><strong>生产默认后端：</strong>官方仍标注 Experimental；Plugin、Race detector、部分 reflect/Wasm 缺口——替换生产构建风险高。</p>
  <p><strong>体积错觉：</strong>Hello World 148KB vs 1.68MB 受 Runtime 与链接策略影响，大型业务引入完整 fmt/net 未必同比例缩小。</p>
  <p><strong>语义差异：</strong>浮点、求值顺序、panic 栈布局可能与 gc 不一致；须跑全量测试而非只看 bench 几何均值 1.6×。</p>
  <p><strong>严重程度：</strong>defer-in-loop 类基准约慢 30%——依赖 defer 热路径的服务不宜盲目切换 Release 构建。</p>
</div>

<div class="card">
  <h3>【决策/选型表】Dev vs Release 与后端选择</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th></tr>
    <tr><td>日常改码迭代</td><td>marmot build（Dev）</td><td>快速代码生成；无改动重编约 0.05s（自编译 325 pkg 测）</td><td>每次 -release 等 LLVM 全程序优化</td></tr>
    <tr><td>算力密集 CLI/批处理</td><td>-release + 对比输出</td><td>循环/卷积类可能数倍提速</td><td>未验证 correctness 就上生产</td></tr>
    <tr><td>企业标准 Go 服务</td><td>官方 gc</td><td>Runtime/GC/跨平台/生态兼容成熟</td><td>为 bench 噱头全仓替换</td></tr>
    <tr><td>编译器/性能研究</td><td>Marmot + emit mlir/llvm</td><td>可观察 Go 语义如何下沉 LLVM</td><td>指望短期替代官方工具链</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】Marmot Runtime vs 官方 Runtime（节选）</h3>
  <table>
    <tr><th>维度</th><th>Marmot</th><th>官方 gc</th><th>结论</th></tr>
    <tr><td>GC</td><td>非移动 Mark-Sweep</td><td>并发三色 + 多年调优</td><td>延迟与吞吐 profile 需实测</td></tr>
    <tr><td>调度</td><td>多 goroutine 共享少量 OS 线程</td><td>成熟 netpoller 一体</td><td>高并发 IO 勿想当然等价</td></tr>
    <tr><td>Channel</td><td>无缓冲直交、有缓冲无锁环</td><td>官方长期优化实现</td><td>Channel 密集 benchmark 要对比</td></tr>
    <tr><td>标准库</td><td>尽量编官方源码，汇编/内部依赖需替换</td><td>一体维护</td><td>边角 API 兼容性持续跟进</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】双模式优化目标分离</h3>
  <p><strong>原则：</strong>开发期优化「多久能再编一次」，发布期优化「跑得有多快、包有多小」——应用不同构建模式而非一个开关走天下。</p>
  <p><strong>落地：</strong>改深层 package 增量编约 0.72–0.76s（自编译测）对比 gc 约 1.18–1.23s；发布前再切 Release 跑集成测试与输出 diff。</p>
  <p><strong>边界：</strong>增量仅重编变更包及其依赖；全量 clean 构建首次仍约 4.4s 级，与机器和依赖图相关。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：坚持「Go 工具链一体」的 release 工程师</p>
  <p class="rebuttal-text">自研 Runtime 与部分语义差异意味着你要为兼容性与安全更新付双倍税，几何平均 1.6× 抵不过一次 panic 栈或 GC 停顿行为不一致带来的线上事故。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Marmot 证明 Go 可复用官方前端并换 MLIR/LLVM 后端，Go Dialect 是性能故事的关键而非噱头。</li>
    <li>Release 在部分数值/循环场景极快、二进制可显著缩小，但慢场景与 Runtime 差异要求实测而非迷信榜单。</li>
    <li>自研 Runtime + 标准库替换是最大长期成本；729/735 compat 说明进展快但未收官。</li>
    <li>Rust 式诊断与 MCP/JSON 输出把编译器拉向 AI Agent 基础设施，与性能同样值得跟踪。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>clone 后 <code>marmot doctor</code>，对代表性模块跑 <code>marmot test</code> 与 gc 输出 diff。</li>
    <li>用 <code>-emit mlir</code> 看一次 Slice 循环如何出现 <code>go.index</code> 再向量化为 NEON。</li>
    <li>对最热的 CPU 路径试 Dev/Release 双模式，记录编译时间与 p99 延迟。</li>
    <li>关注 support matrix：Plugin、race、Wasm 是否触及你的技术栈。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>Go 不必终生绑定单一编译器实现；替代后端的现实门槛在 Runtime 与生态行为一致，而不在「能不能生成机器码」。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');