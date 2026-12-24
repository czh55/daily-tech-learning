import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'nvidia-noca-open-computer-agent.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#1e40af}`;

const body = `
<h1>NVIDIA NOCA：Computer Use 的安全执行基础设施</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Computer Use</span>
  <span class="tag tag-green">安全护栏</span>
  <span class="tag tag-orange">OpenShell 沙箱</span>
  <span class="tag tag-purple">Go 编排层</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI Agent 能像人一样操作桌面、浏览器和终端时，如何把凭证、权限、审批与完成验证放在模型之外的确定性软件里，使即使沙箱被攻陷或模型被误导，影响仍被限制在任务范围内且副作用可被核查。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">NOCA 三域架构与责任边界</h3>
  <div class="diagram">
    <div class="node">Operator Host<br><span style="font-size:11px;font-weight:400">CLI / 凭证 / 编排</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">Agent Sandbox<br><span style="font-size:11px;font-weight:400">规划与工具提议</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-orange">Target Machine<br><span style="font-size:11px;font-weight:400">三类 Controller</span></div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:8px">模型提出行动；Go/Python 基础设施决定能否执行、如何记录、何时算完成</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">五项 Runtime 级保护（协调而非重放、精确审批、证据门控完成）主要在 <strong>Native</strong> 模式由 NOCA 自带 Runtime 提供；Lite 模式直连 Controller 时<strong>不能假设</strong>这些保护自动生效。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Computer Use 与 NOCA 的定位</h3>
  <p><strong>在讲什么问题：</strong>API/MCP 覆盖不到的系统，人却能通过 UI/终端操作；Agent 要参与这类工作就必须 Computer Use，同时必须克制越权与误操作。</p>
  <p><strong>关键理解：</strong>NOCA（NVIDIA-Labs Open Computer Agent）是面向研究的开源工具包，目标不是「更聪明的模型」，而是「模型外的约束与验证」。</p>
  <p><strong>关系：</strong>相对纯浏览器自动化，多了桌面可访问性与持久终端会话；相对单一 Coding Agent，强调跨应用工作流与多 Controller 复用。</p>
  <p><strong>落地：</strong>研究可从 clone <code>github.com/NVIDIA/NOCA</code>、读官方文档与 NVIDIA Research《Five Controls…》对照五项机制。</p>
  <p><strong>边界：</strong>实验框架，遏制实验仍在进行；<strong>不能</strong>当作已充分验证的企业级安全产品直接上生产。</p>
  <p class="quote">原文：模型提出计划、操作和完成声明，周围的确定性软件负责决定 Agent 能访问什么、哪些操作可以生效，以及任务何时算真正完成。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】三类 Controller 能力与选型</h3>
  <p><strong>Computer Controller：</strong>截图 + 可访问性（Windows UI Automation / Linux AT-SPI / macOS Accessibility），处理鼠标键盘与 TOCTOU 校验。</p>
  <p><strong>Browser Controller：</strong>基于 CDP 与 browser-use，用页面结构与元素索引交互，优于纯截图点选。</p>
  <p><strong>Terminal Controller：</strong>持久 Shell、异步命令状态、读写文件系统。</p>
  <p><strong>操作步骤：</strong>① 独立部署目标机 Controller（FastAPI）② Sandbox 内 Agent 通过受控通道调用 ③ Lite 模式下由外部 Agent/人读状态再下发调用。</p>
  <p><strong>避坑：</strong>只封浏览器不等于封住数据外泄——同一账户还可走终端、剪贴板等其他路径。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】五项安全机制的使用前提</h3>
  <p><strong>坑：凭证放进 Sandbox</strong> — NOCA 要求 API Key/SSH 留在 Host，经 Host Relay 转发 — 严重程度：致命。</p>
  <p><strong>坑：拿过期截图点击</strong> — 必须用 Observation-bound Actions — 解法：让 Controller 拒执行并令 Agent 重新观察 — 严重程度：致命。</p>
  <p><strong>坑：网络中断后盲目重试表单</strong> — 应 Reconciliation，标记不确定并人工介入 — 严重程度：致命。</p>
  <p><strong>坑：批准「可以点击」而非批准具体调用</strong> — 需要 Exact-call Approvals 绑定参数与观察 — 严重程度：小心。</p>
  <p><strong>坑：相信模型口头「已完成」</strong> — Evidence-gated Completion 要求 Assessor + 本次执行的有效观察引用 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【决策/选型表】Native / Codex / Lite 与团队场景</h3>
  <table>
    <tr><th>场景</th><th>推荐模式</th><th>核心理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>端到端研究 NOCA 安全论文同款能力</td><td>Native</td><td>含规划、评估、恢复与 Runtime 五项控制</td><td>Lite 直连</td><td>缺协调/证据门控等</td></tr>
    <tr><td>已有 Codex 任务流</td><td>Codex</td><td>统一任务接口</td><td>假设与 Native 同等安全</td><td>需核对实际启用的控制</td></tr>
    <tr><td>自研 Agent 只要计算机操作面</td><td>Lite + 自建 Harness</td><td>复用 Controller</td><td>零改造接生产账户</td><td>继承目标账户全部权限</td></tr>
    <tr><td>企业最小权限</td><td>任意模式 + 专用低权账户 VM</td><td>沙箱不能替代账户策略</td><td>管理员账户当 Target</td><td>Agent 继承该账户能力</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】模型内推理 vs 模型外确定性地</h3>
  <table>
    <tr><th>维度</th><th>仅靠更强模型/提示词</th><th>NOCA 式外部控制</th><th>一句话</th></tr>
    <tr><td>凭证暴露面</td><td>易随 Agent 进程泄露</td><td>Host 持有，Relay 签名调用</td><td>失陷沙箱不等于拿到 Key</td></tr>
    <tr><td>副作用操作</td><td>可能幻觉重复提交</td><td>不确定则协调，禁止盲目重放</td><td>分布式不确定性处理</td></tr>
    <tr><td>完成判定</td><td>自然语言声明</td><td>计划拆解 + 证据引用</td><td>可审计的执行记录</td></tr>
    <tr><td>Go 开发者切入点</td><td>—</td><td>Cobra/Viper CLI、VM/沙箱生命周期、Model Router</td><td>编排面仍是 Go 主场</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】Agent 越强，Harness 越要像操作系统</h3>
  <p><strong>原则：</strong>真实世界影响力的 Agent 需要「提议—约束—记录—验证」闭环，而不是无限加工具。</p>
  <p><strong>落地：</strong>接入 Computer Use 前写清单：凭证放哪、审批绑什么参数、失败如何标记不确定、完成证据存哪（SQLite 审计）。</p>
  <p><strong>边界：</strong>证据门控保证引用来自本次运行，不自动保证证据充分——Assessor 判断仍可能错。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「模型会越来越好」派 / 反对安全开销的产品负责人</p>
  <p class="rebuttal-text">五项控制把每次点击都绑观察版本和一次性审批，交互延迟与集成成本会吃掉「让 Agent 像人一样干活」的效率红利，小规模团队更可能继续用高权限 RPA 赌模型别 hallucinate。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Computer Use 突破 API 边界，但把系统工程问题（权限、审批、验证）推到前台</li>
    <li>NOCA 三域分离 + 三类 Controller，让操作能力与规划逻辑 decouple，可供第三方 Agent 复用</li>
    <li>五项控制对应有界权威、预期效应、可验证结果；核心实现分布在 Controller 与 Native Runtime</li>
    <li>目标账户权限继承是硬边界：须配合最小权限账户、网络隔离与 OpenShell 策略</li>
    <li>Go 负责 CLI、生命周期、Relay 与路由——适合作为你自建 Agent 基础设施的参考分层</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>通读 NVIDIA Research 五项控制文章，对照自己 Harness 缺哪几条</li>
    <li>用虚拟机 + 非特权账户搭 Target，禁止直接绑日常开发机</li>
    <li>若用 Lite 模式，自行实现审批签名与完成证据存储，勿假设 NOCA Runtime 在场</li>
    <li>从街景定位或浏览器订票等官方 demo 拆执行日志，看观察—操作—证据链</li>
    <li>关注 NOCA 安全遏制实验进展，再评估生产试点范围</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>Computer Use 的竞争焦点正从「模型会不会点按钮」转向「周围确定性能不能把误点变成不可追责的灾难」。 </p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');