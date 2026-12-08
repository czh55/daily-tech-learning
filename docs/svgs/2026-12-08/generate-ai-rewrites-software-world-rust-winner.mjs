import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-rewrites-software-world-rust-winner.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#1a1a2e,#16213e);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#f97316,#fbbf24);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-rust{background:#7f1d1d;color:#fecaca}.tag-ai{background:#312e81;color:#c4b5fd}.tag-verify{background:#134e4a;color:#99f6e4}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #f97316}
.card h3{font-size:22px;font-weight:700;color:#fdba74;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#7c2d12,#c2410c);border:2px solid #fb923c;border-radius:14px;padding:14px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#ffedd5}
.node-em{background:linear-gradient(135deg,#134e4a,#0f766e);border-color:#2dd4bf;color:#ccfbf1}
.arrow-sym{font-size:18px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#c2410c,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#7c2d12;padding:10px 12px;text-align:left;font-weight:700;color:#fed7aa;border-bottom:2px solid #fb923c}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#431407;border:2px solid #fb923c;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fdba74;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.stat{display:inline-block;background:#0f172a;border-radius:8px;padding:6px 10px;font-size:14px;color:#fcd34d;margin:4px 4px 4px 0}`;

const body = `
<h1>AI 时代软件重写：Rust 红火，验证才是瓶颈</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-rust">Rust 重写潮</span>
  <span class="tag tag-ai">AI Agent 迁移</span>
  <span class="tag tag-verify">Shadow 验证</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI 把大规模代码迁移的成本压下来之后，团队用什么工程闭环证明「新实现与生产行为一致」——以及 Rust 的编译期约束在此扮演的角色，并不是选语言的终点。</p>

<div class="map">
  <h3 style="font-size:20px;color:#fdba74;margin-bottom:12px;text-align:center">重写经济账 → 语言护栏 → 验证闭环</h3>
  <div class="diagram">
    <div class="node">旧系统<br/>行为基准</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">AI 生成<br/>新实现</div>
    <span class="arrow-sym">→</span>
    <div class="node">编译器<br/>静态护栏</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">Shadow /<br/>多层 Loop</div>
    <span class="arrow-sym">→</span>
    <div class="node">可信上线</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">代码生成变便宜后，瓶颈从「写」转向「证」。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fed7aa;font-size:16px">误解：Rust Benchmark 漂亮就等于业务该重写。Laravel Rust 在特定只读 API 测试里吞吐高约 18×，但固定 50 RPS 下延迟接近，真实瓶颈常在 DB/依赖；<strong>语言选型要看验证成本与负载形态，不单看峰值 QPS。</strong></p>
</div>

<div class="card">
  <h3>【概念拆解卡】AI 改变的「重写经济账」</h3>
  <p><strong>在讲什么：</strong>过去因人力与并行演进成本，大型重写常被搁置；Agent 主要压低代码生成与模块迁移成本。</p>
  <p><strong>关键理解：</strong>生成便宜 ≠ 迁移无风险——隐含业务规则、边缘行为不会自动被 AI 发现。</p>
  <p><strong>落地对照：</strong><span class="stat">Bun：11 天 · 64 Agent · ~16.5 万美元 API</span><span class="stat">Anthropic Messages：约一周出首版核心路径</span></p>
  <p><strong>边界：</strong>仍需要明确迁移目标、测试基线与并行运行策略；无成熟验证条件的项目不宜盲目跟风的「11 天神话」。</p>
  <p><strong>原文：</strong>「AI 并不是让重写变成了零成本，而是让原本可能需要数年人力投入的工作，压缩到了更短的时间窗口。」</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Rust 编译器作为 AI 安全护栏</h3>
  <p><strong>机制：</strong>所有权/借用/生命周期在编译期拒绝大量内存与别名错误——AI 一次产出上千行时，人类难以逐行审计指针与释放路径。</p>
  <p><strong>关键理解：</strong>AI 加速写代码 + Rust 约束可编译性，测试再验行为——三角分工。</p>
  <p><strong>边界：</strong><code>unsafe</code>、逻辑 Bug、业务规则错误仍在；编译通过 ≠ 生产正确。</p>
  <p><strong>对比相邻：</strong>动态语言反馈快；Rust 用编译时间换更早暴露结构性错误，AI 可辅助解释编译器报错降低入门摩擦。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Rust / Go / C++ / Zig 在重写语境下</h3>
  <table>
    <tr><th>维度</th><th>Rust</th><th>Go</th><th>C/C++ / Zig</th><th>一句话</th></tr>
    <tr><td>静态安全护栏</td><td>所有权+借用强</td><td>GC，语法简单</td><td>控制力强，安全靠人</td><td>AI 海量生成时 Rust 护栏价值放大</td></tr>
    <tr><td>工程反馈</td><td>编译慢、约束多</td><td>构建快、运维成熟</td><td>因项目而异</td><td>瓶颈在网络/DB 时 Go 未必不如 Rust</td></tr>
    <tr><td>案例信号</td><td>Messages API、Bun、Laravel Rust</td><td>Laravel Go、Vitess</td><td>传统基建、Bun 曾用 Zig</td><td>流行度 ≠ 唯一答案</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】Anthropic 式 Shadow 验证</h3>
  <p><strong>步骤：</strong>① 旧系统持续演进并作为 Oracle；② 生产请求双跑新旧实现；③ 新结果先不返回用户，只比 diff；④ 差异喂给 Agent 修复后再过验证。</p>
  <p><strong>为何必要：</strong>98% 测试通过时，生产仅约 1/4 输入行为一致——测试覆盖不了真实组合；Claude 响应非确定性，逐字比对失效。</p>
  <p><strong>避坑：</strong>测试与实现一起被 AI 改写时，「全绿」可能是自证循环。</p>
  <p><strong>原文：</strong>「把生产环境本身变成持续运行的验证器。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】多层 Agent Loop</h3>
  <p><strong>内层：</strong>本地 Sandbox，Agent 自提假设、几秒级回归。</p>
  <p><strong>外层：</strong>Shadow Traffic 验证修复是否真解决生产差异。</p>
  <p><strong>最外层：</strong>人类判断沉淀为规则，供后续 Agent 复用。</p>
  <p><strong>选型：</strong>有状态系统（如数据库/PGRust）还要验持久化、事务与崩溃恢复——API 级 shadow 不够。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】AI 重写常见陷阱</h3>
  <p><strong>迷信 Benchmark：</strong>吞吐数字忽略负载形态与冷构建成本（Rust 冷构建中位 ~3 分钟 vs PHP ~27 秒）。（小心）</p>
  <p><strong>测试即正确：</strong>集成测试与实现同步被改、覆盖率≠生产行为。（致命）</p>
  <p><strong>停服大切换：</strong>Anthropic 经验是新旧并行、功能不冻结。（小心）</p>
  <p><strong>数据库当无状态 API 迁：</strong>Durability 与故障场景要单独验。（致命）</p>
</div>

<div class="card">
  <h3>【决策/选型表】该不该借此契机重写？</h3>
  <table>
    <tr><th>场景</th><th>倾向</th><th>理由</th><th>暂缓</th></tr>
    <tr><td>CPU/内存单位成本是主矛盾</td><td>评估 Rust + Shadow</td><td>Messages API -70% CPU 等案例</td><td>仅依赖外部 IO 的瓶颈</td></tr>
    <tr><td>团队缺验证基建</td><td>先建 Oracle/差分/模糊测试</td><td>Verification is the bottleneck</td><td>直接全量 Agent 重写</td></tr>
    <tr><td>需要最快交付迭代</td><td>Go / 渐进替换</td><td>反馈循环与 Laravel Go 路径</td><td>一刀切 Rust</td></tr>
    <tr><td>有状态核心（DB）</td><td>回归套件 + 状态机验证</td><td>PGRust 示范潜力与风险并存</td><td>只看代码行数通过</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】工程师角色：从写代码到定义正确性</h3>
  <p><strong>原则：</strong>人类定义目标、正确性标准、验证规则与风险边界；Agent 承担生成、迁移与差异定位。</p>
  <p><strong>落地：</strong>写清「哪些历史行为必须兼容」→ 设计 Shadow/多层 Loop → 语言选型服从验证与运维总成本。</p>
  <p><strong>边界：</strong>Agent 不能替代对回滚、持久化与合规的最终负责。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「稳态系统别动」派 / 渐进重构拥护者</p>
  <p class="rebuttal-text">在没 Shadow 与行为 Oracle 前搞 AI 全量重写，只是把技术债从「旧代码」换成「测不出来的新代码」，比维持 legacy 更危险。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Bun、Anthropic、Laravel 等说明 AI 让大规模迁移在时间上变得可行，但不消除隐含行为与并行演进风险。</li>
    <li>Rust 因编译期约束在「AI 海量生成」场景格外醒目，Go/C++/Zig 仍各有战场，切忌 Benchmark 一刀切。</li>
    <li>Anthropic 的生产 Shadow 与多层 Loop 揭示：验证才是新瓶颈，测试绿不等于线上同行为。</li>
    <li>工程师价值上移至定义正确性、验证机制与有状态系统的风险治理。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>任何重写立项先写「Oracle 是谁」：旧系统、影子流量还是形式化规格。</li>
    <li>禁止测试与实现同一 Agent 批次无审查地同步改写。</li>
    <li>压测看单位请求 CPU/内存、延迟分布与构建反馈，不单贴吞吐峰值。</li>
    <li>数据库/有状态组件单独列 Durability 与故障注入验收取证。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>AI 让重写变便宜；只有可靠的生成—验证—反馈闭环，才让重写变得可信——这比押注单一语言更能决定项目成败。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');