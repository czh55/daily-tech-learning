import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'programming-languages-for-ai-agents.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#eef2ff,#e0e7ff);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#4338ca,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-indigo{background:#e0e7ff;color:#3730a3}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #6366f1}
.card h3{font-size:22px;font-weight:700;color:#4338ca;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#eef2ff;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#3730a3}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eef2ff,#e0e7ff);border:2px solid #a5b4fc;border-radius:16px;padding:14px 18px;text-align:center;min-width:110px;font-weight:700;font-size:13px;color:#3730a3}
.node-human{background:linear-gradient(135deg,#f1f5f9,#e2e8f0);border-color:#94a3b8;color:#334155}
.node-agent{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#4338ca;border-bottom:2px solid #cbd5e1}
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
<h1>Go、Rust 之后，下一代编程语言为 AI Agent 而生</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-indigo">Agent-first PL</span>
  <span class="tag tag-purple">Truss · Alang · potetolang</span>
  <span class="tag tag-green">形式化验证</span>
  <span class="tag tag-orange">权限与 Trace</span>
  <span class="tag tag-blue">Human → Agent 编排</span>
</div>
<p class="subtitle">本文解决的核心问题是：当代码主要由 Agent 生成与维护时，编程语言的设计重心如何从「人类好写」迁移到「易验证、易组合、权限可声明、执行可审计」，以及 Truss、Alang、potetolang 三条实验路线分别押注什么。</p>

<div class="map">
  <h3 style="font-size:20px;color:#4338ca;margin-bottom:12px;text-align:center">软件生产链条变化</h3>
  <div class="diagram">
    <div class="node-human">人类<br><span style="font-size:11px;font-weight:400">目标与约束</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-agent">AI Agent<br><span style="font-size:11px;font-weight:400">设计/生成程序</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">验证器 / 运行时<br><span style="font-size:11px;font-weight:400">检查与执行</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-human">人类<br><span style="font-size:11px;font-weight:400">审核与担责</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">语法是否便于手写降级；可验证性、工具组合、副作用治理升级</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「Agent 语言会立刻取代 Go/Rust/Python」。作者认为海量遗留代码与成熟生态不会一夜消失；更可能是专用 Agent 语言表达约束，传统语言成为 Agent 的代码生成目标与运行时基础设施。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】设计对象从 Human 到 Agent</h3>
  <p><strong>在讲什么问题：</strong>主流语言几十年优化「人类表达成本」，Agent 时代还应否以手写 ergonomics 为第一优先级？</p>
  <p><strong>核心机制：</strong>生产关系变为人类定义意图 → Agent 构造程序 → 编译/验证/运行时守门 → 人类审核；评价指标转向生成稳定性、形式化验证、权限边界、可观测 Trace。</p>
  <p><strong>关键理解：</strong>不是人类退出软件生产，而是从代码作者转为架构与结果负责人。</p>
  <p><strong>典型场景：</strong>高自动化软件工厂、多 Agent 协作 PR、需要审计的企业流程自动化。</p>
  <p><strong>边界说明：</strong>观点偏趋势判断；Truss/Alang/potetolang 仍处原型，不宜直接当生产选型。</p>
  <div class="quote">「我们正在从 Human-oriented Programming Language 走向 Agent-oriented Programming Language。」</div>
</div>

<div class="card">
  <h3>【方法/工具卡】Truss：Contract 优先于「好写」</h3>
  <p><strong>标签：</strong>正确性 · 形式化验证 · 原型</p>
  <p><strong>核心思路：</strong>Package 原子单位是 Contract（前置/后置、内存读写 effects、终止性）；实现由 Provider 提供并附证明，使用者验证是否满足 Contract。</p>
  <p><strong>操作步骤：</strong>① 阅读 Truss README 对比表（优化验证而非编辑、愿多耗 Token 换长期正确性）；② 分析示例 Contract 如 <code>ReplaceElement</code> 的 requires/ensures/terminates/effects；③ 把它当作「Agent 应多花时间推理什么」的需求清单，而非立刻迁移业务代码。</p>
  <p><strong>选型条件：</strong>安全/关键模块、Agent 生成代码需可证明行为时关注 Truss 方向。</p>
  <p><strong>避坑：</strong>Truss 尚未成熟生产语言；勿因概念先进就跳过现有测试与代码审查流程。</p>
  <div class="relation"><strong>对比相邻：</strong>与传统语言「函数签名即接口」相比，Contract 把行为义务写进类型级规范。</div>
</div>

<div class="card">
  <h3>【方法/工具卡】Alang：Agent/Tool 一等公民与权限</h3>
  <p><strong>标签：</strong>编排 · Pipeline · Permission</p>
  <p><strong>核心思路：</strong><code>@tool</code> + <code>agent(...)</code> 直接描述职责、指令与工具；内置 Pipeline/Parallel/Distribute/Swarm；写文件、Shell、非只读 MCP 需批准，并记入 Trace。</p>
  <p><strong>操作步骤：</strong>① 对照文中 editor agent 示例理解「不是普通函数调用」；② 列出团队 Agent 需要的组合模式（顺序/并行/分发）；③ 将现有框架里的权限点映射到 Alang 式「语言级批准」设想，评估差距。</p>
  <p><strong>选型条件：</strong>多 Agent 工作流、需要内置 Trace 与审批的企业场景可关注 Alang 演化。</p>
  <p><strong>避坑：</strong>长期任务恢复、沙箱 Shell、完整 HTTP 客户端、长期记忆等在路线图，能力缺口需自行补齐。</p>
  <div class="highlight"><strong>落地建议：</strong>即使不用 Alang，也可在现有 Harness 中强制「高危工具 = 人工批准 + 结构化 Trace 字段」，向语言级权限靠拢。</div>
</div>

<div class="card">
  <h3>【概念拆解卡】potetolang 与「语言即 Harness」</h3>
  <p><strong>在讲什么问题：</strong>Harness 是否应从框架配置升级为专用语言？</p>
  <p><strong>核心机制：</strong>Lauren Tan 提出「the language you choose is a form of agent harness」——语言决定 Agent 如何工作，而不只是输出格式。</p>
  <p><strong>关键理解：</strong>若 Truss 偏正确性、Alang 偏编排，potetolang 可能把上下文、工具、权限、执行循环绑进语言语义（细节尚未公开）。</p>
  <p><strong>典型场景：</strong>观察其后续设计发布，对照自家 Agent 运行时缺的是语法还是库。</p>
  <p><strong>边界说明：</strong>截至发文仅命名投票与方向性言论，无可落地语法/spec，讨论应标为前瞻。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Truss vs Alang vs 传统 Go/Rust</h3>
  <table>
    <tr><th>对比维度</th><th>Truss</th><th>Alang</th><th>Go / Rust 等</th><th>一句话结论</th></tr>
    <tr><td>首要优化</td><td>可证明正确</td><td>Agent 编排与执行</td><td>人类工程效率</td><td>Agent 语言争的是验证与治理</td></tr>
    <tr><td>核心抽象</td><td>Contract / Provider</td><td>Agent、Tool、Permission</td><td>函数、类型、模块</td><td>一等公民集合不同</td></tr>
    <tr><td>副作用</td><td>effects 声明</td><td>分级批准 + Trace</td><td>惯例 + 外部沙箱</td><td>从框架外置到语言内</td></tr>
    <tr><td>成熟度</td><td>个人原型</td><td>实验实现</td><td>生产级生态</td><td>传统语言仍是默认载体</td></tr>
    <tr><td>并发模型</td><td>文中偏验证链</td><td>Pipeline/Parallel 内置</td><td>goroutine/async 等</td><td>委派与汇总可成语言内建</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】Agent 场景与语言形态</h3>
  <table>
    <tr><th>场景</th><th>推荐关注</th><th>核心理由</th><th>暂不优先</th><th>为什么</th></tr>
    <tr><td>软件工程 Agent</td><td>类型安全 + 验证（Truss 类）</td><td>生成代码需强约束与证明</td><td>纯语法糖 DSL</td><td>难防行为错误</td></tr>
    <tr><td>企业流程自动化</td><td>权限/审计语言（Alang 类）</td><td>合规要求决策可追溯</td><td>无 Trace 的脚本胶水</td><td>责任链断裂</td></tr>
    <tr><td>多 Agent 协作</td><td>编排原语为一等公民</td><td>委派、超时、聚合应内置</td><td>全靠 YAML 工作流</td><td>语义与代码割裂</td></tr>
    <tr><td>底层高性能服务</td><td>仍用 Go/Rust 作目标或运行时</td><td>生态与性能已验证</td><td>新语言重写基础设施</td><td>迁移成本极高</td></tr>
    <tr><td>垂直场景自动化</td><td>小而专 DSL</td><td>AI 降低实现 DSL 成本</td><td>强行统一 Agent 霸主</td><td>任务差异过大</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】百花齐放而非单一霸主</h3>
  <p><strong>原则：</strong>Agent 任务差异太大，更可能出现多种专用语言/DSL 共存，而非一门 Agent Python 统治一切。</p>
  <p><strong>为什么重要：</strong>软件工程、企业流程、安全敏感、数据分析 Agent 需要的语言能力强弱不同。</p>
  <p><strong>原文支撑：</strong>作者列表式对比各领域关注点，并指出 AI 降低编译器/运行时实现成本但不降低语义设计门槛。</p>
  <p><strong>怎么落地：</strong>团队先界定 Agent 场景的「验证、编排、审计」哪条是瓶颈，再决定跟 Truss 线、Alang 线还是强化现有语言 + Harness。</p>
  <p><strong>适用边界：</strong>通用业务仍可继续用 Go/Rust/Python 让 Agent 生成目标代码；专用语言适用于高约束或高编排复杂度。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】讨论 Agent 语言时的误区</h3>
  <p><strong>坑名：</strong>把原型项目当明天默认栈</p>
  <p><strong>原因：</strong>Truss/Alang 明确实验性质，生态与工具链未完成。</p>
  <p><strong>解法：</strong>用其设计问题清单改进现有流程，而非 big bang 换语言。</p>
  <p><strong>严重程度：</strong>致命</p>
  <p style="margin-top:14px"><strong>坑名：</strong>认为传统语言「没有未来」</p>
  <p><strong>原因：</strong>忽视遗留系统与 Agent 仍大量生成 Go/Rust/Python 的事实。</p>
  <p><strong>解法：</strong>分层架构：人类意图层、Agent 层、专用约束语言、传统运行时。</p>
  <p><strong>严重程度：</strong>小心</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：资深语言设计师 / 「PL 创新已死」派</p>
  <p class="rebuttal-text">Agent 仍可稳定生成 Go 与 Rust，再叠加测试与静态分析；为 Agent 另造语言只会碎片化生态，重复几十年 DSL 坟场的老路。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>编程语言设计对象正从人类手写体验转向 Agent 可验证、可组合、可审计</li>
    <li>Truss 押注 Contract 与证明；Alang 押注 Agent/Tool/Permission 与 Trace；potetolang 探索语言即 Harness</li>
    <li>Agent-first 语言倾向把权限、副作用、并发委派、可观测性沉入语言与运行时</li>
    <li>未来更可能多专用语言百花齐放，而非单一 Agent 语言霸主</li>
    <li>Go/Rust/Python 将长期作为基础设施与代码生成目标，而非立刻退场</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>阅读 Truss README 的对比表，列出团队最关心的一条「可验证性」指标</li>
    <li>画出现有 Agent Harness 的批准点与 Trace 字段，对照 Alang 权限模型找缺口</li>
    <li>关注 potetolang 后续公开 spec，判断是编排语言还是验证语言</li>
    <li>在现有仓库实验：Agent 生成代码 + 强化 Contract 测试/effects 文档，而非等待新语言</li>
    <li>对新人培训强调「需求定义与结果审核」技能，而非仅语法熟练度</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>语言不仅是人类思考的工具，也可能成为 Agent 的 Harness 与约束载体——选语言是在选 Agent 如何被允许思考与行动。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');