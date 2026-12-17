import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-vs-rust-planetscale-2026.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f0f9ff,#e0f2fe);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#0369a1,#0ea5e9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #0ea5e9}
.card h3{font-size:22px;font-weight:700;color:#0369a1;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#e0f2fe;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#0c4a6e;border-left:4px solid #0ea5e9}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#e0f2fe,#bae6fd);border:2px solid #7dd3fc;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#0369a1}
.node-go{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-rust{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0369a1,#0ea5e9);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#0369a1;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}`;

const body = `
<h1>Go vs Rust 2026：底层对决，该选谁？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">编译型</span>
  <span class="tag tag-green">内存模型</span>
  <span class="tag tag-orange">并发</span>
  <span class="tag tag-purple">选型</span>
  <span class="tag tag-red">PlanetScale</span>
</div>
<p class="subtitle">本文解决的核心问题是：当团队从 Python/PHP 等动态语言重写到 Go 或 Rust 时，编译产物、运行时、内存与并发在底层究竟差在哪里，以及应如何按延迟、内存、嵌入场景与交付速度做技术选型而非站队。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0369a1;margin-bottom:12px;text-align:center">同一编译起点，分叉的运行时哲学</h3>
  <div class="diagram">
    <div class="node">原生机器码<br><span style="font-size:11px;font-weight:400">静态类型</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-go">Go<br><span style="font-size:11px;font-weight:400">运行时+GC+调度器<br>快构建</span></div>
    <span class="arrow-sym">|</span>
    <div class="node node-rust">Rust<br><span style="font-size:11px;font-weight:400">借用检查+LLVM<br>裸二进制</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">性能差距来自「编译期付账」还是「运行时付账」，以及并发与内存安全由谁负责</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「都是编译型所以差不多」。原文强调二进制内容截然不同：Rust 不打包运行时适合嵌入 Postgres（如 pgrx）；Go 把 GC 与调度器链进每个二进制，在 C 宿主进程里 fork 易残缺，不适合同形态插件。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】编译器往二进制里放了什么</h3>
  <p><strong>在讲什么问题：</strong>为何 Laravel Cloud 基准里 Rust 冷构建约 3 倍于 Go（3 分 1 秒 vs 1 分 4 秒），而吞吐 Rust 仍更高？</p>
  <p><strong>核心机制：</strong>Rust 经 <code>rustc</code> 借用检查后在编译期注入释放逻辑，再交 LLVM 做多轮内联、死代码消除与循环优化；Go 用 <code>cmd/compile</code>，不做 LLVM 级重型优化，却把运行时、GC、goroutine 调度器打包进二进制以保构建速度。</p>
  <p><strong>关键理解：</strong>Rust 用更慢的构建换可预测性能与无运行时嵌入；Go 用更多 RAM 与偶发 GC 停顿换更简单模型与更快迭代。</p>
  <p><strong>落地：</strong>评估性能时用 <code>cargo check</code> 对比 <code>cargo build</code> 可感受 LLVM 成本；Go 内联策略可参考 Dave Cheney 一文。</p>
  <p class="quote">原文：Rust 生成没有附带运行时的「裸」二进制；Go 会把 Go 运行时打包进二进制处理内存与调度。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】内存与并发两条轴</h3>
  <table>
    <tr><th>维度</th><th>Rust</th><th>Go</th><th>一句话</th></tr>
    <tr><td>堆释放</td><td>所有权/借用，编译期插入 drop</td><td>逃逸分析 + 并发标记清除 GC</td><td>Rust 无 GC 尾延迟；Go 编程更简单</td></tr>
    <tr><td>典型并发单位</td><td>OS 线程（~2MB 栈）或 Tokio 任务</td><td>goroutine（~2KB 栈，运行时调度）</td><td>Go 写上万并发更顺手</td></tr>
    <tr><td>数据竞争</td><td>编译错误，需 Mutex 等</td><td>可编译通过，靠 <code>-race</code> 与测试</td><td>Rust 左移安全；Go 别拖到生产</td></tr>
    <tr><td>案例信号</td><td>Anthropic API 迁 Rust：CPU ↓约70%，内存 ↓80%+</td><td>Discord 曾因 GC 约每 2 分钟扫描出现延迟尖峰后转 Rust</td><td>严苛 p99/RAM 倾向 Rust；网络服务倾向 Go</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】选型与工程陷阱</h3>
  <p class="pitfall"><strong>坑：</strong>在 Go 里以为「编译过了就没有数据竞争」。<strong>原因：</strong>Go 不在编译期禁止并发写。<strong>解法：</strong>CI 跑 <code>go test -race</code>，共享状态用 <code>sync.Mutex</code> 与 <code>WaitGroup</code>。</p>
  <p class="pitfall"><strong>坑：</strong>用 Go <code>-buildmode=c-shared</code> 嵌 Postgres 指望像 pgrx。<strong>原因：</strong>fork 只复制单线程，Go 运行时后台线程不跟过去。<strong>解法：</strong>嵌入 C 宿主优先 Rust/pgrx；Go 更适合自包含进程。</p>
  <p class="pitfall"><strong>坑：</strong>纯看 QPS 基准忽视 p99 与 RAM。<strong>解法：</strong>原文 Laravel 基准：PHP 97/s，Go 1294/s，Rust 1774/s——仍要结合业务 SLA 与团队技能。</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时选谁</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>严格 p99、RAM 紧张、重 CPU</td><td>Rust</td><td>无 GC 尖峰、LLVM 优化、可控内存</td><td>纯 Go</td><td>GC 与额外内存开销可能伤尾延迟</td></tr>
    <tr><td>嵌入 Postgres/C 扩展</td><td>Rust（pgrx）</td><td>裸二进制、无完整 Go 运行时</td><td>Go 插件</td><td>fork/宿主边界与运行时冲突</td></tr>
    <tr><td>API、CLI、代理、分布式服务</td><td>Go</td><td>goroutine 简单、构建快</td><td>为极致微优化上 Rust</td><td>构建与心智成本可能超过收益</td></tr>
    <tr><td>快速从动态语言重写</td><td>Go 往往首选</td><td>学习曲线与并发模型友好</td><td>一刀切 Rust</td><td>编译期痛苦与构建时间拖慢迭代</td></tr>
  </table>
  <p class="highlight"><strong>落地：</strong>PlanetScale 自身 Go（Neki、Vitess）+ Rust（TIN/Lead Postgres FTS）并存——按子系统选语言，而非全栈单选。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】性能崇拜可以回归</h3>
  <p><strong>原则：</strong>对「绝对抽象与简洁」的迷信不必再是教条；为手头问题选最合适的工具。</p>
  <p><strong>为什么重要：</strong>工程师时间曾是瓶颈；今天机器与延迟预算重新成为重写动力（Python→Rust/Go 并非玩梗）。</p>
  <p><strong>怎么落地：</strong>新服务先画 SLA（p99、内存上限、是否嵌入）→ 对照上表 → 用一端原型压测再定栈。</p>
  <p><strong>边界：</strong>两种语言都非万能；Zig 等仍是另一套故事，本文不展开。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「动态语言 + 水平扩展够用」派</p>
  <p class="rebuttal-text">Anthropic 与 Laravel 数字背后是特定负载与重写成本；多数 CRUD 团队把 Rust 编译地狱和招人难度算进去，性能红利根本 Cover 不了交付延期。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Go 与 Rust 共享「原生码 + 静态类型」，差异在运行时是否进二进制、优化深度与谁负责内存/竞争安全</li>
    <li>Rust：编译期还债，适合低延迟、紧内存、嵌入与重 CPU；Go：运行时 + GC，适合高并发网络软件与快速构建</li>
    <li>真实迁移案例说明性能提升有底层原因，不是换语言标签 alone</li>
    <li>数据竞争：Rust 编译挡、Go 靠纪律与 <code>-race</code></li>
    <li>务实做法是按子系统混用，如 PlanetScale 的 Go 控制面 + Rust 扩展</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>为关键服务写下 p99、内存上限与是否需嵌入，对照选型表</li>
    <li>Go 项目在 CI 开启 <code>-race</code>；Rust 项目用 <code>cargo clippy</code> 与并发测试补强</li>
    <li>做重写 POC 时同时量构建时间、二进制体积与 GC/延迟曲线，不只测 QPS</li>
    <li>读 PlanetScale 原文与 pgrx，评估 Postgres 扩展是否必须 Rust</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>选 Go 或 Rust 不是信仰之战，而是在「编译期付账」与「运行时付账」之间为业务 SLA 与团队速度找平衡点。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');