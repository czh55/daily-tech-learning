import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-design-philosophy-let-ai-absorb-complexity.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#991b1b,#dc2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #dc2626}
.card h3{font-size:22px;font-weight:700;color:#991b1b;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fef2f2,#fee2e2);border:2px solid #fca5a5;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#991b1b}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#991b1b,#dc2626);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#991b1b;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#991b1b}`;

const body = `
<h1>Blood 的设计哲学：让 AI 承担复杂度</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">系统编程</span>
  <span class="tag tag-green">Effect System</span>
  <span class="tag tag-orange">编译器反馈</span>
  <span class="tag tag-purple">AI 时代语言设计</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 Agent 参与实现、迁移与审查之后，编程语言的「复杂度预算」是否应重新分配——把生命周期推导、副作用解析和快速增量检查交给编译器与工具，让人类驾驶员专注意图与取舍，而不是继续背负为人工编码时代量身定做的全部负担。</p>

<div class="map">
  <h3 style="font-size:20px;color:#991b1b;margin-bottom:12px;text-align:center">Blood 设计思想链条</h3>
  <div class="diagram">
    <div class="node">AI 扩大<br>可探索方案空间</div>
    <span class="arrow-sym">→</span>
    <div class="node node-blue">编译期约束<br>+ 统一 DSL</div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">Origin 内存安全<br>Zero-cost Effects</div>
    <span class="arrow-sym">→</span>
    <div class="node">增量反馈<br>与演进自由度</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:8px">目标不是「只为 Agent 写代码」，而是人类使用工具时的反馈速度与可理解性</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">Blood 并不等于已超越 Rust 的成熟实现：所有权检查器仍有已知缺口，TLS 未完成安全审计，<strong>不能把设计愿景当成可上生产的现状</strong>。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】复杂度预算与 AI 时代语言设计</h3>
  <p><strong>在讲什么问题：</strong>独立造一门系统语言过去成本极高，许多理论上可行的设计因实现/验证负担被放弃。</p>
  <p><strong>关键理解：</strong>Kit Langton 用 55+ DeepSeek Agent 做调研、原型与审查，但人类仍定目标与取舍；变化的是「能承受的设计复杂度」，而非把设计外包给模型。</p>
  <p><strong>关系：</strong>与「让 Agent 更容易吐代码」不同，访谈强调瓶颈往往是编译/测试/CI 等待，而非生成速度。</p>
  <p><strong>落地：</strong>关注 <code>blood-lang.org</code> 与 Happy Path Programming 访谈，区分路线图与当前 File-first 实现。</p>
  <p><strong>边界：</strong>Pre-alpha；不适合替代现有生产栈，适合作为设计实验与社区讨论样本。</p>
  <p class="quote">原文：语言设计者能够探索的方案空间扩大了——过去难以承受的复杂度，现在可能变得可以接受。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Origin 系统：无显式生命周期标注的内存安全</h3>
  <p><strong>核心机制：</strong>编译器追踪数据来源（函数返回值与输入参数的产地关系），推导借用与生命周期，而非强制程序员手写 <code>'a</code> 与大量引用修饰。</p>
  <p><strong>关键理解：</strong>结合线性/仿射类型约束资源「恰好一次/最多一次」使用，仍在所有权模型框架内，不是放弃 Rust 式安全。</p>
  <p><strong>典型场景：</strong>希望 Rust 级安全但厌倦 OpenCode 等项目中生命周期认知开销的开发者。</p>
  <p class="pitfall"><strong>避坑：</strong>检查器缺口意味着不能假设「不写生命周期 = 已等价 Rust 成熟度」。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Zero-cost Effects 与 <code>needs { Clock }</code></h3>
  <p><strong>操作思路：</strong>在函数签名声明依赖的服务（如 <code>Clock</code>），由编译器在编译期绑定真实时钟或测试替身，生成直接调用而非通用运行时分发。</p>
  <p><strong>选型条件：</strong>需要可测试性又不想为依赖注入付出运行时抽象成本时优先考虑此模型。</p>
  <p><strong>对比相邻方法：</strong>不同于传统代数效应的 Handler/Continuation 路径，更强调静态解析实现。</p>
  <p><strong>边界：</strong>表达能力与组合方式有取舍，不能视为对所有 Effect System 的 drop-in 替代。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】把 Blood 当「Rust 无痛版」上车</h3>
  <p><strong>坑：</strong>忽视 Pre-alpha 与审计状态 — <strong>原因：</strong>设计目标与实现成熟度分离 — <strong>解法：</strong>只在实验分支/个人项目试水 — 严重程度：致命。</p>
  <p><strong>坑：</strong>认为「AI 能迁移就不需兼容」 — <strong>原因：</strong>跨组织 API、长期基础设施仍要契约 — <strong>解法：</strong>区分可自动化迁移的内部代码与对外稳定面 — 严重程度：小心。</p>
  <p><strong>坑：</strong>把统一 DSL 等同于剥夺人类可读性 — Kit 曾试过极端标识符方案并放弃，语言仍为人读而写 — 严重程度：可忽略（误解）。</p>
</div>

<div class="card">
  <h3>【决策/选型表】继续深耕 Rust / Go 还是跟踪 Blood</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>生产系统、合规与安全审计</td><td>Rust / 成熟栈</td><td>Blood 尚缺审计与完整检查器</td><td>Blood 主路径</td><td>成熟度不满足 SLA</td></tr>
    <tr><td>研究 Agent + 语言协同、编译反馈</td><td>跟踪 Blood + 访谈</td><td>增量检查、Definition-first 方向有启发</td><td>忽视编译循环</td><td>Agent 快但 CI 慢仍卡脖子</td></tr>
    <tr><td>团队需要最大招聘池与生态</td><td>Go/Rust</td><td>Blood 社区与岗位几乎为零</td><td>押注 Blood 为默认栈</td><td>组织风险过高</td></tr>
    <tr><td>探索 Effect 与少样板并发测试</td><td>读 Blood 示例 + 对比 ZIO/OCaml</td><td>编译期服务解析思路可移植到设计讨论</td><td>不加验证就照搬语法</td><td>语义与生态不同</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】Rust 体验痛点 vs Blood 回应</h3>
  <table>
    <tr><th>维度</th><th>Rust（Kit 的经历）</th><th>Blood 设计回应</th><th>一句话</th></tr>
    <tr><td>生命周期表达</td><td>手工标注与借用认知负担</td><td>Origin 自动追踪来源</td><td>安全目标类似，实现仍在演进</td></tr>
    <tr><td>副作用与测试</td><td>接口/DI 或运行时成本</td><td>编译期解析 <code>needs</code></td><td>可测性与零成本宣称需实测</td></tr>
    <tr><td>语法自由度</td><td>多范式、多写法</td><td>限定名、少 import 别名</td><td>利于人与 Agent 一致模式</td></tr>
    <tr><td>反馈循环</td><td>全量编译/测试偏重</td><td>增量检查、依赖追踪（部分落地）</td><td>与 Unison 启发相关但未完全 Store-first</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】约束解放：少选法，多保证</h3>
  <p><strong>原则：</strong>统一表达方式减少 Agent 复制的错误模式；约束不是限制创意，而是让系统可组合、可验证（呼应 Simple Made Easy / Go 的「一种写法」）。</p>
  <p><strong>落地：</strong>在自己语言/DSL 设计中问：若明天 Agent 改 50% 代码，哪些自由度会放大不一致？能否把不变量前移到编译期？</p>
  <p><strong>边界：</strong>公共 API 与多团队协同仍需要兼容策略，AI 降低迁移成本不等于消灭契约。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Rust 维护者 / 「生态与审计才是护城河」派</p>
  <p class="rebuttal-text">把复杂度塞进编译器和 55 个 Agent 原型，换来的是未审计运行时与残缺检查器，企业真敢用 Blood 顶替 Rust 的，多半是没背过生产事故。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>AI 扩大语言设计可探索空间，但人类驾驶员体验（反馈速度、可理解性）仍是北极星</li>
    <li>Blood 用 Origin、线性类型、Zero-cost Effects、统一 DSL 与增量编译回应 Rust 痛点</li>
    <li>对向后兼容的放松是条件性的：基础设施与对外 API 仍需要稳定面</li>
    <li>命名与叙事强调「人的创造力」——Rust 对机器，Blood 对人——是愿景而非技术定论</li>
    <li>当前阶段应读设计、做小实验，勿替代成熟系统语言栈</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>观看 Happy Path Programming 访谈，记录 Kit 对 Agent 瓶颈的原话（编译 vs 生成）</li>
    <li>打开 blood-lang.org，对照所有权检查器已知限制列风险清单</li>
    <li>在自己项目里度量一次「改一行 → CI 绿」耗时，评估增量反馈优先级</li>
    <li>用一章 GPL 式「Before/Now」写法，梳理团队语言/框架的十年债务</li>
    <li>参与社区讨论时区分「设计假设」与「已发布能力」</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>AI 不仅在帮你写代码，也在改变「哪些语言复杂度值得为人类保留、哪些应交给工具链」的默认答案。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');