import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rust-vs-go-1m-loc-ai-coding-benchmark.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#00add8,#0891b2);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #0891b2}
.card h3{font-size:22px;font-weight:700;color:#0e7490;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ecfeff,#cffafe);border:2px solid #67e8f9;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#0e7490}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-purple{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border-color:#a78bfa;color:#6b21a8}
.node-red{background:linear-gradient(135deg,#fef2f2,#fee2e2);border-color:#fca5a5;color:#991b1b}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0e7490,#0891b2);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#0e7490;border-bottom:2px solid #cbd5e1}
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
<h1>Go 17:0 横扫 Rust？这份 AI 编程实测有点意外</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">AI Coding</span>
  <span class="tag tag-green">Go vs Rust</span>
  <span class="tag tag-orange">Brokk 基准</span>
  <span class="tag tag-purple">反馈循环</span>
  <span class="tag tag-red">Token 成本</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI Agent 在约 110 万行真实代码库上完成配对工程任务时，Go 与 Rust 在交付效率上的差距究竟来自哪里，这些数字能否用来重塑语言选型标准？</p>

<div class="map">
  <h3 style="font-size:20px;color:#0e7490;margin-bottom:12px;text-align:center">Mjolnir 对照实验的因果链</h3>
  <div class="diagram">
    <div class="node">统一编排器<br><span style="font-size:11px;font-weight:400">17 组同题任务</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-green">短反馈循环<br><span style="font-size:11px;font-weight:400">构建/测试快 3.26×</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-orange">低上下文摩擦<br><span style="font-size:11px;font-weight:400">Token 省约 41%</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-purple">交付速度<br><span style="font-size:11px;font-weight:400">Active Wall 17:0</span></div>
    <span class="arrow-sym">⇢</span>
    <div class="node-red">质量未证显著<br><span style="font-size:11px;font-weight:400">p=0.3323 · E2E 陷阱</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">测的是 Agent 工程交付效率，不是运行时吞吐或微基准跑分</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「Go 赢了所以 Rust 不适合写系统软件」。实验比较的是<strong>特定 Agent、编排器、本地 128 CPU 环境</strong>下完成 17 个任务的整体交付；Rust 的类型系统与内存安全价值仍在，且 Rust 用真实 Python 端到端测试抓住了 Go 单元测试漏掉的 P1 缺陷。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Active Union Wall 与净交付时间</h3>
  <p><strong>在讲什么问题：</strong>Brokk 在 BrokkAi/Mjolnir 约 110 万行代码库上，让同一 AI 编排器驱动 Go 与 Rust 各完成 17 组配对工程任务，比较谁更快把改动推到可评审状态。</p>
  <p><strong>核心机制：</strong>净交付时间中位数 Go 53.8 分钟、Rust 96.6 分钟（约快 1.82 倍）；Active Union Wall 17 组任务 Go 全部领先，窄范围任务 13 组亦然——指标刻画的是 Agent 从开工到交付的墙钟时间，而非二进制执行性能。</p>
  <p><strong>关键理解：</strong>高频 Agent 循环是「生成 → 编译 → 测试 → 读错误 → 再改」；墙钟时间每缩短一轮，乘上多轮试错就成为累积优势。</p>
  <p><strong>典型场景：</strong>评估「哪种语言更适合 AI 主导的大步迭代、跨模块改造」时引用此指标，而非单机算法竞赛。</p>
  <p><strong>边界说明：</strong>仅 17 组任务、单一项目形态；净交付时间排除了部分外部等待，且未观察所有任务最终 Clean 的全成本。</p>
  <div class="quote">「这里比较的不是 Go 和 Rust 的运行时性能，而是 AI Agent 使用两种语言完成真实软件工程任务的整体效率。」</div>
  <div class="relation"><strong>相关概念：</strong>与构建测试时间、Token 消耗、质量裁判评分共同构成「工程交付效率」维度，不等同于语言表达能力排名。</div>
</div>

<div class="card">
  <h3>【概念拆解卡】Token 消耗作为隐藏工程成本</h3>
  <p><strong>在讲什么问题：</strong>Go 总 Token 840.5M、Rust 1,416.5M，Go 约少 40.7%；生产代码新增 Go 7,918 行、Rust 9,583 行，说明「写得少」不等于「想得少」。</p>
  <p><strong>核心机制：</strong>Rust 侧类型约束、借用检查报错、以及 Cargo 锁等待会迫使 Agent 反复读上下文、解释编译器反馈；subtle Worker 上 Rust 输出 Token 约为 Go 的 2.03 倍，缓存读取 Token 约 5.16 倍。</p>
  <p><strong>关键理解：</strong>AI 编程账单 = 生成代码 Token + 为理解、编译、调试、修复付出的上下文 Token；语言越「啰嗦」地拒绝错误，Agent 越贵。</p>
  <p><strong>典型场景：</strong>团队按 Token 计费或上下文窗口受限时，选型需计入「修复一轮编译错误要再喂多少字」。</p>
  <p><strong>边界说明：</strong>Token 差异绑定具体模型与 Agent 实现；不能外推为所有 Rust 仓库的日常开发成本。</p>
  <div class="highlight"><strong>落地建议：</strong>在 Agent 流水线里分别统计「首次生成」「编译失败重试」「测试红字修复」三段的 Token，按语言/任务类型做仪表盘，避免只看提交行数。</div>
</div>

<div class="card">
  <h3>【跨概念对比表】Go 与 Rust 在本实验中的量化对照</h3>
  <table>
    <tr><th>对比维度</th><th>Go</th><th>Rust</th><th>一句话结论</th></tr>
    <tr><td>净交付时间中位数</td><td>53.8 分钟</td><td>96.6 分钟</td><td>快 1.82 倍，17:0 全胜</td></tr>
    <tr><td>构建与测试时间</td><td>12.6 分钟</td><td>48.5 分钟</td><td>快 3.26 倍（含 Cargo 锁等待放大）</td></tr>
    <tr><td>总 Token</td><td>840.5M</td><td>1,416.5M</td><td>Go 约省 40.7% 上下文成本</td></tr>
    <tr><td>质量裁判胜场</td><td>11</td><td>6</td><td>Go 略优但 p=0.3323，不显著</td></tr>
    <tr><td>双重评审 Clean</td><td>6</td><td>2</td><td>评审轮次↑ 不保证缺陷↓</td></tr>
    <tr><td>P1 缺陷审计</td><td>遗漏 2 个</td><td>0</td><td>Rust E2E 抓住 Go Mock 盲区</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】读懂 Brokk v2 报告时的检查清单</h3>
  <p><strong>标签：</strong>基准阅读 · 技术决策 · 勿断章取义</p>
  <p><strong>核心思路：</strong>先确认测的是 Agent 工程效率，再拆解速度、成本、质量三条线是否同向。</p>
  <p><strong>操作步骤：</strong>① 打开报告 <a href="https://mjolnir.slopcop.com/reports/rust-vs-go-bench-v2.html">rust-vs-go-bench-v2</a> 核对任务数与硬件；② 对照 Net Delivery Time 与 Build/Test 分项；③ 读质量章节的 p 值与缺陷审计表；④ 记录实验局限五条（任务数、编排器、Cargo 并发、Clean 全成本、主观评审）。</p>
  <p><strong>选型条件：</strong>团队正准备大规模引入 AI 编码 Agent、且项目接近「多模块服务 + 频繁集成测试」时，此数据可当风险提示；若目标是内核/实时/强不变量系统，应并列 Rust 安全优势而非单看墙钟。</p>
  <p><strong>避坑：</strong>不要把 11:6 质量分直接写成「Go 代码更好」；不要把 3.26× 构建差推广到所有 CI 环境。</p>
  <div class="quote">原文强调：两种语言都出现未被双重评审发现的缺陷，增加评审轮次不会让质量无限提高。</div>
</div>

<div class="card">
  <h3>【避坑清单卡】速度与评审双双误导的陷阱</h3>
  <p><strong>坑名：</strong>单元测试全绿但生产路径仍错（Go 的 P1 Mock 漏洞）</p>
  <p><strong>原因：</strong>测试只模拟 SQL 行，未验证真实 Relay Stream 投影；Agent 快速迭代放大了「测了什么」与「系统实际做了什么」之间的裂缝。</p>
  <p><strong>原文说法：</strong>Rust 用独立 Python 端到端测试发现问题，而 Go 路径上双重评审也漏掉。</p>
  <p><strong>解法：</strong>为 Agent 生成的测试设「覆盖契约」：关键外部边界必须 E2E 或契约测试，禁止仅用过度理想化的 Mock 作为合并门槛。</p>
  <p><strong>严重程度：</strong>致命</p>
  <p style="margin-top:14px"><strong>坑名：</strong>把统计不显著的质量差当胜利宣言</p>
  <p><strong>原因：</strong>p=0.3323 表示 11:6 可能在随机波动内。</p>
  <p><strong>解法：</strong>对外沟通用「略占优、待更大样本验证」，对内仍做缺陷审计表而非只看裁判分。</p>
  <p><strong>严重程度：</strong>小心</p>
</div>

<div class="card">
  <h3>【决策/选型表】AI 时代语言怎么选</h3>
  <table>
    <tr><th>场景</th><th>推荐倾向</th><th>核心理由</th><th>慎重选择</th><th>为什么不行</th></tr>
    <tr><td>Agent 高频试错、服务/backend 大面积改动</td><td>Go（结合本实验）</td><td>更短构建测试反馈、较低 Token 摩擦</td><td>仅凭「Rust 更酷」</td><td>Agent 墙钟与上下文成本可能暴涨</td></tr>
    <tr><td>内存安全、精细资源、并发不变量硬约束</td><td>Rust</td><td>类型系统编译期拦截、零成本抽象仍不可替代</td><td>因本基准否定 Rust</td><td>实验未覆盖所有安全关键形态</td></tr>
    <tr><td>质量门禁</td><td>双轨：裁判分 + 缺陷审计 + E2E</td><td>速度与评审轮次都不能替代真实边界测试</td><td>只靠 LLM 双重评审</td><td>实验证明仍会漏 P1</td></tr>
    <tr><td>成本核算</td><td>监控 Token 分段与构建时间</td><td>隐藏成本在调试上下文与锁等待</td><td>只看生成行数</td><td>行少不代表迭代便宜</td></tr>
    <tr><td>对外技术叙事</td><td>并列「人类体验」与「Agent 协同效率」</td><td>价值排序正在扩容新维度</td><td>单指标营销战</td><td>17 任务无法代表全行业</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】评价标准从「人写码」到「Agent 交付」</h3>
  <p><strong>原则：</strong>最好的语言未必表达能力最强，而是让 AI 最容易写对、改对、测对并最终交付的语言——在特定工程约束下。</p>
  <p><strong>为什么重要：</strong>若代码大部分由 Agent 生成，Compiler 报错、Cargo 锁、Trait 约束都变成计费事件；一次慢的测试循环会拖住整条自主修复链。</p>
  <p><strong>原文支撑：</strong>Tony Bai 归纳：未来选型除运行时性能、学习成本外，须增加 Agent 理解成本、自动修复难度、交付可预测性等维度；Rust 并未输光——它在部分任务胜、在 E2E 发现共享基线缺陷。</p>
  <p><strong>怎么落地：</strong>① 在架构评审模板加「Agent 迭代成本」一行；② 对关键模块保留 Rust/强类型路径并用 E2E 守门；③ 订阅报告更新与任务集扩展，避免一次性读 headlines。</p>
  <p><strong>适用边界：</strong>人力密集、变更极少或工具链未接入 Agent 的团队，人类 ergonomics 仍应是主权重。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：系统编程传统派 / 「安全与确定性优先」派</p>
  <p class="rebuttal-text">为省 Agent 墙钟而让编译器少拦几道错，长期会把数据竞争和不变量破坏留到运行时——快交付若靠弱化验证，产线事故账单的单位可不是 Token。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Brokk 在约 110 万行 Mjolnir 上用 17 组配对任务证明：Go 在 Agent 净交付时间上 17:0 领先（中位快 1.82 倍），构建测试快 3.26 倍，Token 约省 41%</li>
    <li>优势机制是短反馈循环 + 较低工程摩擦 + 统一工具链，使 Agent 的「生成-编译-测试-修复」迭代更便宜</li>
    <li>质量裁判 11:6 但 p=0.3323 不显著；Go 漏掉 2 个 P1（Mock 过窄），Rust 用 E2E 抓住，说明速度不能替代边界测试</li>
    <li>Rust 仍在类型表达、资源控制、部分任务胜场与缺陷拦截上成立；实验局限包括任务数、编排器、Cargo 并发与评审主观性</li>
    <li>语言选型应新增 Agent 理解成本、Token、构建速度、交付可预测性等维度，而非用单次基准否定另一方</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>阅读完整报告 <a href="https://mjolnir.slopcop.com/reports/rust-vs-go-bench-v2.html" style="color:#e0f2fe">rust-vs-go-bench-v2</a> 并对照自家 Agent 流水线的构建时间与 Token 分段</li>
    <li>为 Agent 生成代码强制关键路径 E2E/契约测试，禁止仅以 SQL 行级 Mock 作为合并依据</li>
    <li>在语言决策文档并列「人类维护成本」与「Agent 协同成本」两栏，避免单指标选型</li>
    <li>跟踪 Jonathan Ellis 后续任务集扩展，勿将 17 任务结论营销为全行业定律</li>
    <li>对 Rust 项目并行优化 CI（Cargo 锁、缓存）以降低本实验放大的等待，再复测自家数据</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>Rust vs Go 的比较正从「程序员谁写得爽」转向「Agent 谁能更快更省地完成可验证交付」——Rust 没有输掉安全底盘，但评价游戏的计分板已经多了几列。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');