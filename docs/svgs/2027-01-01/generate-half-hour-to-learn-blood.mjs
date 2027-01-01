import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'half-hour-to-learn-blood.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff1f2,#fef2f2);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#b91c1c,#dc2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-red{background:#fee2e2;color:#991b1b}
.tag-slate{background:#e2e8f0;color:#334155}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-orange{background:#ffedd5;color:#9a3412}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #dc2626}
.card h3{font-size:22px;font-weight:700;color:#b91c1c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .pitfall{background:#fff7ed;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#9a3412;border-left:4px solid #f97316}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fee2e2,#fecaca);border:2px solid #f87171;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#991b1b}
.node-mid{background:linear-gradient(135deg,#ffedd5,#fed7aa);border-color:#fb923c;color:#9a3412}
.node-deep{background:linear-gradient(135deg,#dbeafe,#bfdbfe);border-color:#60a5fa;color:#1e40af}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#b91c1c,#dc2626);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#b91c1c;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#b91c1c}`;

const body = `
<h1>半小时学会 Blood：v0.0.28 语法地图</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-red">Blood</span>
  <span class="tag tag-blue">所有权·Effect</span>
  <span class="tag tag-orange">Go/Rust 开发者</span>
  <span class="tag tag-slate">Early Pre-alpha</span>
</div>
<p class="subtitle">本文解决的核心问题是：Go、Rust 背景开发者如何在不陷入设计争论的前提下，用一篇速查式长文读懂 Blood v0.0.28 的常见代码——从命名空间与 <code>let</code> 默认可变，到 Owner/View/<code>mut</code>/<code>move</code>、<code>fails</code> 错误、<code>needs</code> 服务依赖与契约语法，并知道下一步该深挖哪一块。</p>

<div class="map">
  <h3 style="font-size:20px;color:#b91c1c;margin-bottom:12px;text-align:center">Blood 语法学习路径（文章章节递进）</h3>
  <div class="diagram">
    <div class="node">基础语法<br><span style="font-size:11px;font-weight:400">let·类型·控制流</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">复合类型<br><span style="font-size:11px;font-weight:400">struct·enum·match</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-deep">所有权四操作<br><span style="font-size:11px;font-weight:400">view·mut·move·clone</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">泛型·Trait<br><span style="font-size:11px;font-weight:400">Discard 规则</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">错误·Effect<br><span style="font-size:11px;font-weight:400">fails·provide</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「半小时学会」指<strong>能读懂常见代码并建立地图</strong>，不是成为专家；且 v0.0.28 处于 Early Pre-alpha，API 可能不兼容变更。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Blood 相对 Go/Rust 的语法心智</h3>
  <p><strong>在讲什么问题：</strong>已有系统语言经验的人，最先会踩哪些「看起来像 Rust/Go 其实不是」的规则。</p>
  <p><strong>关键理解：</strong><code>let</code> 默认可重新赋值（非 Rust 式默认不可变）；<code>mut</code> 标在参数/借用上表示独占可变访问，而非声明变量可变。参数默认只读借用（View），显式 <code>move</code> 才转移 Owner。</p>
  <p><strong>典型场景：</strong>读开源 Blood 示例、对照 Tony Bai 系列前文继续深入。</p>
  <p><strong>边界：</strong>本文是语法速查，不替代编译器形式化证明与生态工具链成熟度评估。</p>
  <p class="highlight">无 GC、编译期所有权检查、显式 Effect，且<strong>不要求手写生命周期参数</strong>——借用关系由编译器推断 View 来源。</p>
  <p class="quote">先看一段代码，再比较设计哲学——作者建议第一次接触不要一上来就和 Rust 异同对线。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Go / Rust / Blood 速记</h3>
  <table>
    <tr><th>维度</th><th>Go</th><th>Rust</th><th>Blood</th></tr>
    <tr><td>默认可变性</td><td>容易误共享</td><td><code>let</code> 默认不可变，<code>mut</code> 修变量</td><td><code>let</code> 默认可变；<code>mut</code> 表独占可变借用</td></tr>
    <tr><td>借用标注</td><td>无</td><td><code>&amp;</code>/<code>&amp;mut</code> + 生命周期</td><td>默认 View；参数前 <code>mut</code>/<code>move</code></td></tr>
    <tr><td>错误模型</td><td>多返回 <code>error</code></td><td><code>Result</code> + <code>?</code></td><td><code>fails { E }</code> 声明 + <code>fail</code>/<code>?</code>/<code>catch</code></td></tr>
    <tr><td>副作用</td><td>签名不表达 I/O</td><td>无一等 Effect 语法</td><td><code>needs</code> + <code>provide</code> 编译期注入服务</td></tr>
    <tr><td>项目组织</td><td>module/package</td><td>crate</td><td>namespace + workspace/manifest</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】所有权四种操作落地</h3>
  <p><strong>核心思路：</strong>区分 Owner（负责释放）与 View（只读借用）；内存安全靠编译器跟踪，不靠隐藏引用计数。</p>
  <p><strong>操作步骤：</strong>① 只读用默认借用或 View ② 要改数据参数加 <code>mut</code> ③ 要拿走所有权用 <code>move</code> ④ 要独立副本用 <code>.clone()</code> 或 View 转 <code>.to_owned()</code>。</p>
  <p><strong>选型条件：</strong>短字符串可内联 24 字节表示；长数据优先借用，避免无意复制。</p>
  <p class="pitfall"><strong>避坑：</strong><code>move</code> 后原变量不可再用；别把 <code>linear</code> 当成普通变量修饰符——它是必须恰好消费一次的资源类型（如 FD）。</p>
  <p><strong>对比相邻：</strong>Rust 生命周期显式参数；Blood 由编译器推断 View 能否活过 Owner。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】错误与 Effect 语法上手</h3>
  <p><strong>错误处理：</strong>函数签名写 <code>fails { MathError }</code>，未声明的错误类型编译器拒绝；用 <code>fail</code> 产生、<code>?</code> 传播、<code>??</code> 给默认值、<code>catch</code> 分支处理；<code>defer</code>/<code>errdefer</code> 管清理（后进先出，<code>errdefer</code> 仅失败路径）。</p>
  <p><strong>Effect：</strong><code>needs { SystemClock }</code> 声明能力；<code>service</code>/<code>layer</code> 定义实现；调用处 <code>provide</code> 注入——测试可换固定时钟，无需运行时 DI 容器。</p>
  <p><strong>落地：</strong>读函数签名时同时看返回值、<code>fails</code> 与 <code>needs</code> 三列，才能知道能否在无文件系统/无真时钟环境编译运行。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】从 Rust/Go 迁来的高发误会</h3>
  <p><strong>把 <code>let</code> 当 Rust 不可变</strong> — Blood 默认可改 — 解法：理解 <code>mut</code> 在参数位置的语义 — 严重程度：小心。</p>
  <p><strong>闭包当函数值长期存储</strong> — 捕获闭包不能任意存成普通函数值 — 解法：用函数类型（无捕获）或内联传递 — 严重程度：致命（编译不过）。</p>
  <p><strong>泛型隐式 Discard</strong> — fn/impl/trait 泛型默认要可丢弃 — 解法：线性类型用 <code>[discard]</code> 等显式规则 — 严重程度：小心。</p>
  <p><strong>契约=已形式化证明</strong> — requires/ensures 与证明能力分离 — 解法：分清类型检查、运行时约束、形式化证明三层 — 严重程度：可忽略若只写业务。</p>
  <p><strong>版本漂移</strong> — Pre-alpha API 变 — 解法：示例以 v0.0.28 编译器为准 — 严重程度：致命（复制旧文代码）。</p>
</div>

<div class="card">
  <h3>【决策/选型表】读 Blood 代码时先盯哪一层</h3>
  <table>
    <tr><th>你在做什么</th><th>先读章节/语法</th><th>核心理由</th><th>别指望本文覆盖</th></tr>
    <tr><td>读懂业务逻辑</td><td>控制流·函数·方法</td><td>与主流语言最接近</td><td>标准库全貌</td></tr>
    <tr><td>查编译所有权错</td><td>Owner/View/mut/move/linear</td><td>占编译错误大头</td><td>LLVM 后端细节</td></tr>
    <tr><td>接外部依赖测试</td><td>needs·provide·layer</td><td>替代 Mock 框架路径</td><td>生产监控方案</td></tr>
    <tr><td>写库泛型 API</td><td>Trait·Discard·泛型约束</td><td>与 Rust 写法差异大</td><td>性能调优手册</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】半小时目标的正确打开方式</h3>
  <p><strong>原则：</strong>目标是读懂大部分常见代码，并知道「下一章该读所有权还是 Effect」。</p>
  <p><strong>怎么落地：</strong>安装对应版本编译器 → 跑通文中示例 → 选一段真实项目代码对照签名里的 <code>fails</code>/<code>needs</code>。</p>
  <p><strong>适用边界：</strong>不入门编译器实现、不比较生态就业面；那些留给作者系列其他文章。</p>
  <p class="quote">本文以 Blood v0.0.28 为基准——阅读时请以对应版本编译器和文档为准。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「又一门 Pre-alpha 语法课，生产团队该继续押 Go/Rust」</p>
  <p class="rebuttal-text">生态与岗位尚未成熟是事实，但若你已在跟进 Blood 系列设计文，不会语法就无法验证 ownership+Effect 是否真能在工程里落地——速查地图恰恰是决定是否继续投入的前提，而非替代成熟语言。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood v0.0.28 用 namespace/fn/表达式化控制流搭建可读语法表面</li>
    <li>内存安全核心是 Owner·View·mut·move·linear 与四操作（借用/转移/复制/to_owned）</li>
    <li>错误在签名层用 fails 显式化；副作用用 needs/provide 编译期组装服务</li>
    <li>与 Rust 最大体感差异之一：<code>let</code> 可变与无手写生命周期</li>
    <li>Pre-alpha 版本锁定是阅读与运行示例的前提</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>安装 Blood v0.0.28 并跑通作者文首 hello 示例</li>
    <li>手写四个片段：只读借用、<code>mut</code> 修改、<code>move</code> 转移、<code>fails</code>+<code>?</code> 传播</li>
    <li>为一个依赖时钟的函数写 <code>provide</code> 测试替身</li>
    <li>对照本文对比表，列出自己项目里 3 条 Go/Rust 习惯需改写</li>
    <li>继续读 Tony Bai Blood 系列中错误处理与工程化设计专题</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>从「找 Rust 替身」转为「同时读签名里的内存意图（mut/move）与外部能力（needs/fails）」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');