import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'agent-harness-unified-protocol-uhp.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#ecfdf5,#f0fdfa);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#0d9488,#0891b2);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-teal{background:#ccfbf1;color:#115e59}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #14b8a6}
.card h3{font-size:22px;font-weight:700;color:#0f766e;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#f0fdfa;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#115e59;border-left:4px solid #14b8a6}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ecfdf5,#ccfbf1);border:2px solid #5eead4;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#0f766e}
.node-mid{background:linear-gradient(135deg,#e0f2fe,#bae6fd);border-color:#38bdf8;color:#0369a1}
.node-high{background:linear-gradient(135deg,#fae8ff,#f3e8ff);border-color:#d8b4fe;color:#7e22ce}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0d9488,#0891b2);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#0f766e;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#0f766e}`;

const body = `
<h1>从 Model API 到 Harness API：UHP 与 HarnessRouter</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-teal">Unified Harness Protocol</span>
  <span class="tag tag-blue">HarnessRouter</span>
  <span class="tag tag-green">Task 生命周期</span>
  <span class="tag tag-orange">软件工厂解耦</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 Codex、Claude Code、Hermes 等 Agent Harness 自带 Loop、工具与会话环境时，企业应用如何像调用 Model API 一样，用统一契约驱动完整 Agent Runtime——Tony Bai 以 HarnessRouter 与 UHP 为例，说明抽象层正从「消息→Tokens」上移到「任务→执行→产物」。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0f766e;margin-bottom:12px;text-align:center">AI 基础设施抽象层演进</h3>
  <div class="diagram">
    <div class="node">Model API<br><span style="font-size:11px;font-weight:400">Completion</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">Agent Framework<br><span style="font-size:11px;font-weight:400">编排自建</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-high">Harness API / UHP<br><span style="font-size:11px;font-weight:400">Task = Job</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">统一 HTTP 形态或 OpenAI Responses 兼容<strong>不等于</strong>各 Harness 行为一致——UHP 统一的是交互契约与生命周期语义，底层能力差异仍需按 Harness 选型。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Agent Harness 与 Model</h3>
  <p><strong>在讲什么问题：</strong>GPT/Claude 是模型；Codex/Claude Code 是包在模型上的完整 Runtime。</p>
  <p><strong>关键理解：</strong>同模型不同 Harness 的 Loop、工具策略、上下文与错误恢复可让任务表现显著不同——选型从「只选模型」扩展到「模型 × Harness」。</p>
  <p><strong>典型场景：</strong>编程 Agent、长时间自主任务、需要 Shell/文件/浏览器的复杂作业。</p>
  <p><strong>边界：</strong>Harness 不能替代你在应用侧的业务编排与权限治理，只解决「如何标准化驱动 Runtime」。</p>
  <p class="quote">原文：The unit of exchange is a job, not a completion.</p>
</div>

<div class="card">
  <h3>【方法/工具卡】HarnessRouter 统一入口</h3>
  <p><strong>核心思路：</strong>应用只对接 Router，Router 做 Harness 发现、任务执行、会话、流式事件、文件输入与产物交付。</p>
  <p><strong>操作要点：</strong>① 通过 <code>/v1/responses</code> 提交任务 ② <code>metadata.harness_id</code> 指定 Codex 等 ③ <code>stream: true</code> 复用既有流式解析器 ④ Community Edition 自托管 vs Cloud 托管（凭据与隔离模型不同）。</p>
  <p><strong>落地：</strong>已有 Responses SDK/前端组件可少改即接入多 Harness。</p>
  <p class="pitfall"><strong>避坑：</strong>别把 API 兼容误解为「换 harness_id 结果可互换」——需为不同 Harness 准备验收与降级策略。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】UHP 覆盖的 13 类语义</h3>
  <p><strong>关键理解：</strong>UHP 是开放标准（HarnessRouter 是实现之一），含 Lifecycle/Harnesses/Tasks/Sessions/Streaming/Files/Security/Schema 等，Memories 等为可选能力需能力发现。</p>
  <p><strong>交互模型：</strong>任务提交 → Agent 执行 → 实时反馈 → 会话延续 → 结果与文件交付。</p>
  <p><strong>工程信号：</strong>OpenAPI 3.1、JSON Schema、Conformance Suite（约 111 项可运行检查）、版本 <code>2026-10-19</code> 仍为 Draft Standard。</p>
  <p><strong>怎么落地用：</strong>按规范自建 UHP Server 可避免锁定单一网关产品。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】UHP 与 MCP / A2A / AG-UI</h3>
  <table>
    <tr><th>协议</th><th>关注点</th><th>与 UHP 关系</th><th>一句话</th></tr>
    <tr><td>MCP</td><td>Agent 连外部工具与上下文</td><td>互补</td><td>UHP 启动 Harness，MCP 供工具</td></tr>
    <tr><td>A2A</td><td>Agent 间发现协作</td><td>互补</td><td>委派子任务时可叠加</td></tr>
    <tr><td>AG-UI</td><td>Agent 与 UI 交互</td><td>互补</td><td>前端展示执行过程</td></tr>
    <tr><td>UHP</td><td>应用统一驱动 Harness</td><td>新抽象层</td><td>消费现成 Runtime 而非自研 Loop</td></tr>
  </table>
  <p class="highlight"><strong>组合示例：</strong>AG-UI 展示 + UHP 调 Codex + MCP 访问 GitLab——非强制，但是软件工厂常见分层。</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时选哪类 Harness</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>小范围改码</td><td>轻量 Harness</td><td>成本与延迟低</td><td>重型长时 Harness</td><td>过度编排</td></tr>
    <tr><td>大重构/跨模块</td><td>强编程 Harness</td><td>工具与环境完备</td><td>纯 Chat Completion</td><td>无会话与文件语义</td></tr>
    <tr><td>数小时自主任务</td><td>长时执行型 Harness</td><td>会话/取消/产物交付</td><td>单次 Prompt</td><td>无 Task 生命周期</td></tr>
    <tr><td>多 Harness 企业平台</td><td>UHP + Router</td><td>二维选型 Harness×Model</td><td>每 Harness 一套适配器</td><td>集成成本线性爆炸</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】UHP 生产落地观察项</h3>
  <p><strong>坑：能力差异被协议「抹平」幻想</strong> — 工具/权限/执行策略仍不同 — 严重程度：致命。</p>
  <p><strong>坑：忽视多租户与 Shell 风险</strong> — CE 与 Cloud 隔离不等价 — 严重程度：致命。</p>
  <p><strong>坑：只有单一实现</strong> — 开放协议需多方 Conformance 通过才有生态 — 严重程度：小心。</p>
  <p><strong>坑：Draft 阶段锁死上层</strong> — 规范仍演进 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】把 Harness 当作可替换后端</h3>
  <p><strong>原则：</strong>软件工厂中层（调度/权限）与底层（Harness/模型）解耦，上层工作流不因新增 Harness 重写。</p>
  <p><strong>怎么落地：</strong>先统一任务提交、事件流、文件交付三件套；再按任务特征路由 harness_id 与模型。</p>
  <p><strong>适用边界：</strong>协议成熟前保留 per-Harness 特性开关与回退路径。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「又一个协议年，直接嵌 Claude Code SDK 就够了」</p>
  <p class="rebuttal-text">单 Harness 团队可以只绑一家，但一旦平台要同时接 Codex、Hermes 与客户自建 Runtime，重复适配的任务取消/会话/文件语义成本会随 Harness 数量线性上升——UHP 的价值正在多 Runtime 场景而非替代第一个集成。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Agent 基础设施抽象正从 Model API 上移到 Harness API，交互单位从 Completion 变为 Task/Job</li>
    <li>HarnessRouter 提供统一接入，UHP 定义可独立实现的开放契约（含 Conformance）</li>
    <li>UHP 与 MCP/A2A/AG-UI 分层互补，适合软件工厂式「编排层 + 标准 Runtime 后端」</li>
    <li>Draft 阶段需持续关注能力差异、安全隔离与多方实现生态</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>盘点现有 Agent 集成：是否重复实现任务/会话/文件/流式四类接口</li>
    <li>试点用 Responses 兼容层 + harness_id 路由第二个 Harness</li>
    <li>阅读 UHP Schema 与 Conformance Suite，评估自研 Server 或 Router CE 部署</li>
    <li>在架构图中标明 MCP（工具）与 UHP（Runtime）边界</li>
    <li>跟踪规范版本演进，避免在 Draft 期写死不可移植的私有字段</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>从「接哪家模型 API」转为「如何标准化消费完整 Agent Runtime 并交换工件」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');