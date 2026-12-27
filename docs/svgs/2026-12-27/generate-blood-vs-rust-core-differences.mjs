import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-vs-rust-core-differences.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:36px;font-weight:900;background:linear-gradient(135deg,#0f172a,#475569);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-rust{background:#ffedd5;color:#9a3412}
.tag-blood{background:#ffe4e6;color:#9f1239}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #475569}
.card h3{font-size:22px;font-weight:700;color:#334155;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#f1f5f9;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#334155;border-left:4px solid #64748b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ffedd5,#fed7aa);border:2px solid #fdba74;border-radius:14px;padding:12px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#9a3412}
.node-blood{background:linear-gradient(135deg,#ffe4e6,#fecdd3);border-color:#fda4af;color:#9f1239}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0f172a,#334155);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:10px 14px;text-align:left;font-weight:700;color:#334155;border-bottom:2px solid #cbd5e1}
td{padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#f1f5f9;border:2px solid #64748b;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#334155;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#475569;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#1e293b}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:13px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#334155}`;

const body = `
<h1>没有生命周期的 Rust？Blood 语言到底特别在哪？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-rust">Rust 对照</span>
  <span class="tag tag-blood">Blood</span>
  <span class="tag tag-blue">needs / fails</span>
  <span class="tag tag-green">verify 工具链</span>
</div>
<p class="subtitle">本文解决的核心问题是：面向 Rust 开发者，Blood 如何在仍做编译期借用检查的前提下省掉显式生命周期标注，并把外部服务依赖与失败类型写进可检查签名，同时将属性测试与模型检查收进语言日常开发闭环。</p>

<div class="map">
  <h3 style="font-size:20px;color:#334155;margin-bottom:12px;text-align:center">Blood 函数「能力合同」三层</h3>
  <div class="diagram">
    <div class="node">输入 T<br>输出 U</div>
    <span class="arrow-sym">+</span>
    <div class="node node-blood">needs { 服务 }</div>
    <span class="arrow-sym">+</span>
    <div class="node node-blood">fails { 错误 }</div>
    <span class="arrow-sym">→</span>
    <div class="node">provide 替换<br>测试确定性</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「没有 <code>'a</code>」≠ 没有借用规则：Blood 用 <code>view</code> 与 <code>live_view</code> 在编译期拒绝移动仍被借用的所有者；也不是删掉借用检查改靠运行时。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】view 与无显式生命周期</h3>
  <p><strong>在讲什么问题：</strong>Rust <code>longer&lt;'a&gt;</code> 要在签名里写生命周期；复杂结构体/泛型时标注成本上升。</p>
  <p><strong>关键理解：</strong>Blood <code>fn longer(x: str, y: str) -> view str</code> 返回借用视图；<code>best</code> 存活期间 <code>move name</code> 会被 live_view 拒绝，最后一次使用后借据结束。</p>
  <p><strong>关系：</strong>与 Rust 借用检查同源目标（内存安全、无 GC），表达责任更多交给编译器推导。</p>
  <p><strong>落地：</strong>用 <code>blood check</code> / <code>blood test</code> 跑文中 longer 用例，注释/取消 <code>move name</code> 观察编译错误。</p>
  <p><strong>边界：</strong>并非任意引用关系都可表达；已知所有权检查仍有缺口（生态文另述）。</p>
  <p class="quote">原文：没有生命周期标注，不等于没有生命周期约束。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】needs · provide · fails 工作流</h3>
  <p><strong>needs：</strong><code>fn page_size() -> u64 needs { std.sys.Fs }</code> — 用文件则必须在签名声明，否则编译报服务依赖问题。</p>
  <p><strong>provide：</strong>测试块 <code>provide { std.sys.MemFs } { ... }</code> 注入内存 FS，生产代码不改。</p>
  <p><strong>fails：</strong><code>fn checked(n: u64) -> u64 fails { TooBig }</code> — 未声明/未处理的失败触发 <code>unhandled_failure</code>；调用方用 <code>?</code> 或 <code>try/catch</code>。</p>
  <p><strong>步骤：</strong>① 写纯函数（无 needs）→ ② 为有 IO 的函数补 needs → ③ 测试用 provide → ④ 为可失败操作写 fails 并处理。</p>
  <p class="pitfall"><strong>避坑：</strong>把 needs 当注释 — 编译器会强制；混用未声明的隐式 IO 会直接失败。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】验证三层：test · property · model</h3>
  <p><strong>单元测试：</strong>语言内建 <code>test "..." { assert ... }</code>，与 provide 同文件协作。</p>
  <p><strong>属性测试：</strong><code>verify.property(seed: 494, trials: 200) { mut t => ... t.draw&lt;u64&gt;() }</code> — 自动 shrink 失败用例；仍是有限次采样，非全证明。</p>
  <p><strong>模型检查：</strong>气闸室示例用 <code>verify.Model</code> 探索有限状态机，验证不变量「两门不能同时 Open」。</p>
  <p class="highlight"><strong>选型：</strong>具体例子用 assert；代数性质用 property；协议/并发状态机用 model。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】Rust 开发者转读 Blood 时</h3>
  <p><strong>坑：</strong>假设 fails 等价 Result 且语义完全一致 — <strong>原因：</strong>失败声明位与传播语法不同 — <strong>解法：</strong>按 unhandled_failure 规则逐函数迁移 — 严重程度：小心。</p>
  <p><strong>坑：</strong>属性测试当形式化证明 — <strong>原因：</strong>trials 有限 — <strong>解法：</strong>关键安全不变量叠加 model — 严重程度：致命（安全场景）。</p>
  <p><strong>坑：</strong>忽视增量检查对 Agent 工作流价值 — <strong>原因：</strong>Pre-alpha 改动面大 — <strong>解法：</strong>结合受影响测试选择缩短反馈 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【决策/选型表】继续深耕 Rust 还是并行试 Blood</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>生产系统、长期维护</td><td>Rust</td><td>生态、审计、工具成熟</td><td>全面替换为 Blood</td><td>Pre-alpha + 安全未知区</td></tr>
    <tr><td>厌倦生命周期标注的库作者</td><td>Blood spike</td><td>view 推导 + 能力合同清晰</td><td>期待零心智负担</td><td>仍有借用与 fails 规则</td></tr>
    <tr><td>重测试/可替换 IO 的领域</td><td>Blood needs+provide</td><td>语言级 DI，测试不碰真 FS</td><td>只靠 mock 框架习惯</td><td>需学习新语法</td></tr>
    <tr><td>Agent 高频改代码</td><td>评估 Blood 增量验证</td><td>缩短 check/test 回路</td><td>忽略 breaking changelog</td><td>版本仍快速变</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】Rust × Blood 核心设计</h3>
  <table>
    <tr><th>维度</th><th>Rust</th><th>Blood</th><th>一句话</th></tr>
    <tr><td>生命周期</td><td>显式 <code>'a</code> 当必要时</td><td><code>view</code> + 编译器推导</td><td>省标注不省约束</td></tr>
    <tr><td>外部依赖</td><td>trait/DI 约定</td><td><code>needs</code> 编译检查</td><td>副作用进类型面</td></tr>
    <tr><td>错误</td><td><code>Result</code> 返回</td><td><code>fails</code> 声明</td><td>合同更细，需重学传播</td></tr>
    <tr><td>属性/模型检查</td><td>proptest/loom 等生态</td><td><code>verify.*</code> 内置</td><td>少拼装，绑定语言发布节奏</td></tr>
    <tr><td>并发</td><td>Send/Sync + 库</td><td>结构化并发（作用域绑生命周期）</td><td>防任务泄漏的方向一致</td></tr>
    <tr><td>编译器</td><td>rustc 成熟</td><td>Blood 自举</td><td>自举证明可用性，仍年轻</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】重新设计的是「日常摩擦」而非目标</h3>
  <p><strong>原则：</strong>Blood 与 Rust 同追求无 GC 内存安全；差异在把生命周期、副作用、验证从「开发者拼装」推向「编译器合同」。</p>
  <p><strong>落地：</strong>用 Tony 文内 core-differences 示例仓库路径对照改代码；每学一特性写一条 fails/needs 清单。</p>
  <p><strong>边界：</strong>AI 时代语言还要优化 Agent 改码后的验证闭环——但替代不了你对领域安全的不变量定义。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Rust 语言团队支持者 / 「显式生命周期是特征不是缺陷」派</p>
  <p class="rebuttal-text">把生命周期藏进推导等于把复杂度推迟到编译器报错瞬间——Rust 二十年生态与审计过的 unsafe 边界，不是换套 needs 语法就能重写的安全证明。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood 保留编译期借用，用 view 省去 Rust 式 <code>'a</code> 标注</li>
    <li>needs/fails/provide 把 IO、失败与测试替身写成可检查契约</li>
    <li>test、verify.property、verify.Model 组成内置验证栈，服务 Agent 高频迭代</li>
    <li>选型上 Rust 仍是生产默认；Blood 适合设计研究与受控 spike</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>克隆/打开文中 longer、page_size、zigzag、airlock 示例并 <code>blood test</code></li>
    <li>把一个现有 Rust 小函数改写为 needs+provide 测试对</li>
    <li>为关键模块写一条 property（往返/单调性）而非只写固定 assert</li>
    <li>对照 PLDB/发布说明记录 Pre-alpha 限制清单</li>
    <li>团队内讨论：Agent 改码后是否缺「受影响测试」自动化——评估 Blood 增量能力是否值得试点</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>下一代系统语言之争不只在「比 Rust 快不快」，而在「能否让人与 Agent 在更短的验证回路里安全地改更多代码」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');