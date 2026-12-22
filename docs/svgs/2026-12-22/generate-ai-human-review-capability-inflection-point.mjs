import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-human-review-capability-inflection-point.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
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
.node-red{background:linear-gradient(135deg,#fef2f2,#fee2e2);border-color:#fca5a5;color:#991b1b}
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
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#1e40af}
.quad-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
.quad-cell{padding:14px;border-radius:12px;font-size:14px;line-height:1.6}
.quad-tl{background:#ecfdf5;border:2px solid #6ee7b7;color:#065f46}
.quad-tr{background:#fff7ed;border:2px solid #fdba74;color:#9a3412}
.quad-bl{background:#eff6ff;border:2px solid #93c5fd;color:#1e40af}
.quad-br{background:#fef2f2;border:2px solid #fca5a5;color:#991b1b}`;

const body = `
<h1>当 AI 不再需要人类审核：能力拐点与验证体系升级</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Human in the Loop</span>
  <span class="tag tag-orange">审核四象限</span>
  <span class="tag tag-green">Anthropic PR 实践</span>
  <span class="tag tag-purple">工程验证体系</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI 生成速度碾压人类审核吞吐量、且「愿意审」与「能审懂」两条曲线又与模型可靠性在时间轴上交汇时，团队应如何把质量保障从逐项人工背书迁移到风险分级、Eval 与 Outer Loop 驱动的验证体系，并保留人类独立验证能力。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">从人工逐项审核到工程验证闭环</h3>
  <div class="diagram">
    <div class="node">审核意愿 × 能力<br><span style="font-size:11px;font-weight:400">四象限 + 时间轴</span></div>
    <span class="arrow-sym">+</span>
    <div class="node node-orange">AI 可靠性曲线<br><span style="font-size:11px;font-weight:400">拐点 ≠ 零错误</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">风险分类器</div>
    <span class="arrow-sym">→</span>
    <div class="node">Eval + 自动审批</div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">Outer Loop<br><span style="font-size:11px;font-weight:400">事故驱动调策略</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">Human in the Loop 并不等于人类真的验证了输出——<strong>拐点不是说 AI 不再犯错</strong>，而是逐项人工 review 的边际收益可能已低于时间与认知成本。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】审核意愿与审核能力为何必须拆开看</h3>
  <p><strong>在讲什么问题：</strong>业界默认「有人点 Approve」就等于质量过关，却把两个独立变量捆在一起。</p>
  <p><strong>核心机制：</strong>意愿（Willingness）是愿不愿花时间理解、质疑；能力（Capability）是够不够专业与上下文去判断对错。</p>
  <p><strong>关键理解：</strong>高能力 + 低意愿会滑向「惯性背书」——看得懂却走流程点按钮，长期不用能力还会退化。</p>
  <p><strong>四象限速览：</strong></p>
  <div class="quad-grid">
    <div class="quad-cell quad-tl"><strong>主动把关</strong>（高意愿·高能力）传统理想态</div>
    <div class="quad-cell quad-tr"><strong>惯性背书</strong>（低意愿·高能力）最需警惕</div>
    <div class="quad-cell quad-bl"><strong>力不从心</strong>（高意愿·低能力）复杂变更读不懂</div>
    <div class="quad-cell quad-br"><strong>盲签放行</strong>（低意愿·低能力）责任幻觉温床</div>
  </div>
  <p><strong>边界：</strong>模型幻觉只是风险之一；结构性错位（生成速度 vs 审核带宽）会让审核从保障退化为仪式。</p>
  <p class="quote">原文：愿意审核不代表有能力审核，有能力审核也不代表愿意持续审核。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】时间轴上的能力拐点</h3>
  <p><strong>在讲什么问题：</strong>静态四象限不够，要把人类审核状态与 AI 输出可靠性沿时间放进同一画面。</p>
  <p><strong>关键理解：</strong>一条曲线是 AI 可靠性总体上升；另一条是人类意愿下降、能力因依赖与负荷而下滑——交汇处即「拐点」讨论区。</p>
  <p><strong>典型场景：</strong>AI 多半正确时 review 变成确认「已做对」；变更跨模块、依赖爆炸时即使愿意审也读不完 PR。</p>
  <p><strong>怎么落地：</strong>承认拐点后应重设计验证机制，而非单纯加 reviewer 人头或再叠一层 AI Review。</p>
  <p class="highlight"><strong>自我强化循环（需警惕）：</strong>AI 越可靠人越放松 → 越少独立验证 → 维持审核能力的机会越少；可用定期人工挑战测试与 Outer Loop 打破。</p>
  <p class="quote">原文：当两条曲线逐渐接近甚至交叉时，人类逐项审核的边际收益，可能已经低于其时间和认知成本。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Anthropic：风险分类 + Eval + 自动化审批 + Outer Loop</h3>
  <p><strong>背景数据：</strong>2026 年 6 月至 11 月 PR 约每 45 天翻番，合并变更 23 周超 12 倍；约 96% 变更「一名人工或更少」，约三分之一在策略允许下零人工 Review（口径含提交者与审批者，非全无人工）。</p>
  <p><strong>操作要点：</strong>① 风险分类器按领域（支付、凭证、用户数据等）决定人工深度 ② Eval 用真实生产事故、公开 issue、fix-forward、canary 未晋级等建集，而非主观 review 评论 ③ 信号满足时低风险可减人工甚至自动合并 ④ Outer Loop 用线上 Revert/事故反馈调分类器与策略。</p>
  <p><strong>成效（内部）：</strong>Eval 捕获约 80% 真实事故；每千次合并 Revert 从 4.9 降至 1.6，同时合并量增逾 7 倍。</p>
  <p class="pitfall"><strong>避坑：</strong>无历史事故数据、无风险边界、无线上反馈时照搬自动审批，只是把风险从 Review 环节推到生产。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】逐项人工审核 vs 工程验证体系</h3>
  <table>
    <tr><th>维度</th><th>传统人工逐项 Review</th><th>风险分级 + Eval + Outer Loop</th><th>结论</th></tr>
    <tr><td>瓶颈</td><td>人类阅读带宽</td><td>策略与信号管道</td><td>AI 量产时代后者可扩展</td></tr>
    <tr><td>质量信号</td><td>Reviewer 是否看懂 diff</td><td>能否预测真实事故/回归</td><td>Eval 应对准结果而非评论风格</td></tr>
    <tr><td>责任落点</td><td>具体变更审批人</td><td>边界定义者、策略主人、关键决策人</td><td>需避免「无人懂全链」</td></tr>
    <tr><td>前置条件</td><td>专家时间与意愿</td><td>测试、监控、事故库、审批策略</td><td>缺基础设施则只剩「取消 Review」</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】变更风险如何配审核强度</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>低风险文档/样式/隔离模块</td><td>自动化测试 + 静态分析 + 策略内自动合并</td><td>边际人工审价值低</td><td>仍强制双人逐行</td><td>吞吐量被人工锁死</td></tr>
    <tr><td>中风险功能变更</td><td>自动化验证 + 抽样人工 + AI Review 作信号之一</td><td>平衡速度与盲区</td><td>仅多一层 AI Review 仍需人批每一条</td><td>人类仍是流水线瓶颈</td></tr>
    <tr><td>支付/安全/凭证/用户数据</td><td>严格人工 + 必要时双人审批</td><td>事故代价极高</td><td>一律零人工</td><td>策略不允许的高影响域</td></tr>
    <tr><td>组织尚无 Eval 与监控</td><td>先建事故追踪与风险边界再谈减审</td><td>验证体系先于减人</td><td>学 Anthropic 直接砍 Review</td><td>责任幻觉、生产接盘</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】审核自动化与责任迁移</h3>
  <p><strong>坑：只取消人工、不建验证系统</strong> — 原因：把签字权当质量 — 解法：Eval、监控、回滚、定期复评 — 严重程度：致命。</p>
  <p><strong>坑：用历史 Code Review 评论当金标准 Eval</strong> — 原因：主观且不完整 — 解法：对齐生产事故与真实回归 — 严重程度：小心。</p>
  <p><strong>坑：把全部理解外包给 AI</strong> — 原因：独立验证能力萎缩 — 解法：保留定期不用 AI 的推理与验证练习 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】Human's Ability to Verify</h3>
  <p><strong>原则：</strong>AI 时代要保留的不是每个流程里的 Human in the Loop，而是人类独立验证真伪的能力（Human's Ability to Verify）。</p>
  <p><strong>为什么重要：</strong>若人类失去判断答案对错的能力，交出去的就不只是审核工作，而是整个质量体系的根基。</p>
  <p><strong>怎么落地：</strong>专业人士价值转向定义正确结果、设计验证机制、划定风险边界、承担关键决策；低/中/高风险分级配不同自动化与人工深度。</p>
  <p><strong>适用边界：</strong>无 Outer Loop 与 Eval 的团队，仍应以人工深度审为主，不宜为赶 Agent 产量牺牲验证基建。</p>
  <p class="quote">原文：未来专业人士的价值可能不再是逐行检查 AI 写出的代码，而是定义什么是正确的结果。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「AI 代码必须资深工程师逐行审」保守派</p>
  <p class="rebuttal-text">当 PR 每 45 天翻番而审阅仍靠肉眼看 diff，瓶颈早已不是漏审一行而是系统性地装作用心审过——没有风险分级和事故驱动的 Eval，逐行审核只是延迟上线的责任戏剧。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>审核意愿与能力是独立变量；「惯性背书」比「力不从心」更隐蔽</li>
    <li>时间轴上 AI 可靠性上升与人类审核退化交汇形成拐点——拐点强调边际收益而非零错误</li>
    <li>Anthropic 用风险分类、结果导向 Eval、自动审批策略与 Outer Loop 把保障从「人看懂多少」迁到「系统能否拦住真事故」</li>
    <li>责任从变更审批人迁向边界与策略定义者；缺验证基建的「减审」易产生责任幻觉</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>对团队变更按支付/安全/数据等划风险域，写下各域最低人工参与要求</li>
    <li>用近一年生产事故、revert、用户 issue 起草 Eval 题集，衡量 review 管道而非评论口吻</li>
    <li>低风险路径明确可自动合并的自动化信号清单（测试、静态分析、策略闸门）</li>
    <li>每周留固定时间做不依赖 AI 的独立读码或推理，对抗认知退化</li>
    <li>建立 Revert 率与合并量的 Outer Loop 看板，驱动策略迭代</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>质量关从「人有没有点开每一个 PR」转向「组织是否有一套能随 AI 产量缩放、并能从事故里学习的验证系统」，同时人仍须保有独立验证的能力。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');