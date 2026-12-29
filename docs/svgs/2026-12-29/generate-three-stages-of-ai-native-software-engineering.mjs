import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'three-stages-of-ai-native-software-engineering.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f5f3ff,#e0e7ff);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#4f46e5,#7c3aed);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #6366f1}
.card h3{font-size:22px;font-weight:700;color:#4338ca;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#eef2ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#3730a3;border-left:4px solid #6366f1}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eef2ff,#e0e7ff);border:2px solid #a5b4fc;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#4338ca}
.node-mid{background:linear-gradient(135deg,#fae8ff,#f3e8ff);border-color:#d8b4fe;color:#7e22ce}
.node-high{background:linear-gradient(135deg,#ecfdf5,#ccfbf1);border-color:#5eead4;color:#0f766e}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#4338ca;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#4338ca}`;

const body = `
<h1>软件工程三重境界：从 AI 辅助到 Agent-native 基础设施</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-purple">Agent-centric SDLC</span>
  <span class="tag tag-blue">Harness Engineering</span>
  <span class="tag tag-green">验证闭环</span>
  <span class="tag tag-orange">范式差距</span>
</div>
<p class="subtitle">本文解决的核心问题是：AI 对软件工程的改变不只是写码更快，而是生产主体、协作与质控机制的整体迁移——Tony Bai 用「三重境界」串联 Anthropic 的 Harness/验证/Review 实践与 Boris Cherny 的 Software Singularity，并指出模型与 Token 分层可能把差距从「模型能力」放大成「Agent-first 工程范式」差距。</p>

<div class="map">
  <h3 style="font-size:20px;color:#4338ca;margin-bottom:12px;text-align:center">三重境界递进关系</h3>
  <div class="diagram">
    <div class="node">第一重<br><span style="font-size:11px;font-weight:400">人类主导·AI 辅助</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">第二重<br><span style="font-size:11px;font-weight:400">Agent 主导·人类工具</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-high">第三重<br><span style="font-size:11px;font-weight:400">Agent-native 基建</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">三重境界不是严格时间线，也不是第三重出现第二重就消失；它们是<strong>并存的工程成熟度</strong>，但方向是生产主体从人类转向 Agent。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】第一重 AI-assisted SDLC</h3>
  <p><strong>在讲什么问题：</strong>多数团队仍把 AI 嵌进传统 SDLC，人类指挥全流程。</p>
  <p><strong>关键理解：</strong>效率有上限——人类注意力与工作日仍是吞吐瓶颈，AI 再快也无法让团队产出「无限增长」。</p>
  <p><strong>典型场景：</strong>需求梳理、架构建议、单测补全、Review 辅助。</p>
  <p><strong>边界：</strong>适合渐进提效，不足以支撑「数十 Agent 并行交付」。</p>
  <p class="quote">原文：人类依旧是指挥官，AI 是能力出众的副驾驶。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】第二重 Anthropic 实践五件套</h3>
  <p><strong>核心思路：</strong>人类定目标与边界，Agent 执行、验证、Review 与交付后续。</p>
  <p><strong>操作要点：</strong>① Prompt→Setup/Harness（环境、权限、检查点）② Verification Loop（E2E/属性/差分测试作证据）③ Agent-first Review（机器审常规，人审高风险）④ Ship 自动化 CI/Revert/Merge 琐事 ⑤ Unhobbling Harness（随模型升级移除多余约束，Opus 5.5 多余重复验证可增成本约 23% 无收益）。</p>
  <p><strong>落地数据：</strong>Claude Code 团队约 90% 代码由 Claude 编写并审查；2026.6–9 月合并 PR 翻倍、Revert 比例降超 40%。</p>
  <p class="pitfall"><strong>避坑：</strong>第二重 Agent 仍跑在人类语言/OS/浏览器/Git 上——主体变了、基建未变，Harness 再强也受人类工具摩擦约束。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】第三重 Agent-native</h3>
  <p><strong>关键理解：</strong>当 Agent 是主要编程者，语言、浏览器、OS 可能围绕可验证性、结构化状态与最小权限重设计（Rattle、Blood、T3 OS 等实验）。</p>
  <p><strong>Agent 浏览器：</strong>不止 Computer Use 模拟点击，而是结构化页面状态、可验证交互与回放。</p>
  <p><strong>Agent OS 议题：</strong>进程语义身份、多 Agent 隔离协作、操作审计与结构化能力暴露。</p>
  <p><strong>边界：</strong>Omarchy 等不等于终态；第三重核心是工具链适应 Agent，而非 Agent 永远迁就人类 UI。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】三重境界核心维度</h3>
  <table>
    <tr><th>维度</th><th>第一重</th><th>第二重</th><th>第三重</th><th>结论</th></tr>
    <tr><td>生产主体</td><td>人类</td><td>Agent</td><td>Agent</td><td>二、三重主体已换</td></tr>
    <tr><td>人类角色</td><td>执行者</td><td>目标/监督</td><td>目标/治理</td><td>价值上移到定义与治理</td></tr>
    <tr><td>工具栈</td><td>传统</td><td>传统语言+Harness</td><td>Agent-oriented</td><td>基建差距是第三重焦点</td></tr>
    <tr><td>核心瓶颈</td><td>人效</td><td>模型+Harness+验证</td><td>基建与治理</td><td>每重瓶颈不同</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】团队该押哪一重</h3>
  <table>
    <tr><th>场景</th><th>推荐重心</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>小团队日常业务</td><td>第一重+局部第二重</td><td>先 Harness/验收标准，再扩 Agent 自主权</td><td>直接追求第三重新语言</td><td>实验语言风险高</td></tr>
    <tr><td>有预算的产品研发</td><td>第二重全套</td><td>验证闭环才可并行数十 Agent</td><td>只把 AI 当补全</td><td>Review 成新瓶颈</td></tr>
    <tr><td>模型/Token 受限</td><td>思维第二重、执行降级</td><td>委托/并行/验证/Harness 可先练</td><td>等顶级模型再转型</td><td>范式差距会自我强化</td></tr>
    <tr><td>平台/基础设施团队</td><td>关注第三重信号</td><td>语言/OS/浏览器可能被重写</td><td>忽视 Agent 权限与审计</td><td>治理成本后置爆炸</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】预算不足也要 Agent-first</h3>
  <p><strong>原则：</strong>装备（模型）落后时仍应建立作战思想（任务委托、并行 Agent、验证优先、Harness 沉淀、结果导向）。</p>
  <p><strong>怎么落地：</strong>按能力缩小任务范围与自主权限，但用完整需求+验收标准练委托；多 Session 分工架构/实现/测试/Review。</p>
  <p><strong>适用边界：</strong>复杂长程任务仍受模型约束，需更强验证与更小权限——思维可先到位，权限随模型升级放开。</p>
  <p class="highlight">真正分水岭：能否发现问题、转译约束、设计让 Agent 自主完成的工程系统、并指挥多 Agent 交付——而非个人写码速度。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】范式迁移常见误区</h3>
  <p><strong>坑：把一切押在 Prompt</strong> — Setup/Harness 才是长任务关键 — 严重程度：致命。</p>
  <p><strong>坑：无验证闭环就放大 Agent 规模</strong> — 无法并行百 Agent — 严重程度：致命。</p>
  <p><strong>坑：廉价模型=只能第一重</strong> — 会固化「逐文件改码+人工逐行验」习惯 — 严重程度：小心（长期掉队的自我强化）。</p>
  <p><strong>坑：Harness 永不删约束</strong> — 新模型下重复验证纯增成本 — 严重程度：小心。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「第二重是大厂 PR，普通团队离不开人写每一行」</p>
  <p class="rebuttal-text">Anthropic 公开的是可复制的机制组合（Harness、属性/E2E 验证、Agent Review、Ship），并非顶级模型独占魔法——预算不足时第二重实践可降级规模，但否认范式迁移等于把「90% Agent 写码」当作团队永生达不到的神话。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>软件工程正从 Human-centric 走向 Agent-centric，三重境界描述生产主体、工具与瓶颈的迁移</li>
    <li>第二重已具工程证据：Harness+验证闭环+Agent Review 支撑高比例 Agent 写码与 PR 质量</li>
    <li>第三重指向 Agent-native 语言/浏览器/OS，摩擦成本下降使「定义目标与验证假设」比写码更核心</li>
    <li>模型与 Token 分层可能演变为工程范式差距，且强者会因更大委托而自我强化</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>为下一个功能写清验收标准，再整包委托 Agent（而非单函数补全）</li>
    <li>在项目里沉淀 Harness：权限、环境、检查点、项目知识库</li>
    <li>引入自动化测试作 Agent 交付证据，Review 流程改为机器初审</li>
    <li>每季度审视 Harness：删除对新模型多余的重复验证步骤</li>
    <li>跟踪 Rattle/Blood/T3 OS 等第三重实验，评估自家工具链长期路线图</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>从「AI 今天帮我写多少代码」转为「当 AI 能跑几十小时工程任务时，我是否已是系统指挥官」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');