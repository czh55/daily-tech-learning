import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'domestic-llm-progress-slowdown.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#faf5ff,#f1f5f9);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#7c3aed,#db2777);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-qwen{background:#ede9fe;color:#5b21b6}.tag-arch{background:#fce7f3;color:#9d174d}.tag-ind{background:#ffedd5;color:#9a3412}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #8b5cf6}
.card h3{font-size:22px;font-weight:700;color:#6d28d9;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#f5f3ff,#ede9fe);border:2px solid #a78bfa;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:11px;color:#5b21b6}
.node-warn{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:14px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#6d28d9,#be185d);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f5f3ff;padding:10px 12px;text-align:left;font-weight:700;color:#5b21b6;border-bottom:2px solid #c4b5fd}
td{padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>为什么国产大模型进步放缓了？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-qwen">Qwen4-Max</span>
  <span class="tag tag-arch">GDN + QSA</span>
  <span class="tag tag-ind">降本增效</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 Qwen4-Max 等国产旗舰「参数更大、营销更强」却让用户体感「中规中矩」的背景下，进步放缓是评测错觉还是结构性约束——以及数据、算力、蒸馏三条通路同时变窄时，模型设计目标从「更聪明」转向「更便宜」意味着什么。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6d28d9;margin-bottom:12px;text-align:center">国产模型进步的三重挤压</h3>
  <div class="diagram">
    <div class="node-warn">高质量数据见底</div><span class="arrow-sym">+</span>
    <div class="node-warn">算力试错受限</div><span class="arrow-sym">+</span>
    <div class="node-warn">蒸馏门关</div><span class="arrow-sym">→</span>
    <div class="node">性价比路线<br/>（追平而非跃迁）</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:12px">同一天 GPT-6.2 也被吐槽「不如上一代」——降本增效是全球风向，但国产基数与资源更紧。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">误解：国产「没进步」= 技术躺平。实际上 Qwen4-Max 智力指数 43 对上一代 33 仍有明显提升，只是与 Claude/Gemini/GPT 54+ 梯队差距仍在，且用户期待的是跳档而非追平。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Qwen4-Max 成绩单与用户体感落差</h3>
  <p><strong>在讲什么：</strong>16 项官方基准里 Qwen4-Max 约 4 项第一，偏办公/法律/生物信息；终端编程 48.5 落后 Kimi K3.1 61.7，与 Opus 5.5 逐项比约 6 胜 10 负。</p>
  <p><strong>关键理解：</strong>演示型 Agent 案例惊艳，但开发者高频赛道并未同步领先。</p>
  <p><strong>关系：</strong>「智能效率双起飞」叙事与 coding 严谨性（一步错步步错）反馈分裂。</p>
  <p><strong>落地：</strong>选型时把宣传基准与自家任务（长链推理、终端编程）分开实测。</p>
  <p><strong>边界：</strong>单次版本不能代表全家中长期路线，但折射当下优先级。</p>
  <p><strong>原文依据：</strong>社区锐评「中规中矩」集中反映近期国产旗舰体感。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】GDN「记笔记」与 QSA「查目录」</h3>
  <p><strong>机制：</strong>GDN 用遗忘门/书写门滚动压缩历史，省上下文桌面；QSA 先索引打分再对子集做重注意力。</p>
  <p><strong>设计目标：</strong>论文强调用约 1/3 激活参数、1/3 训练 token、1/9 算力追平上一代 397B——是追平，首要 KPI 是成本。</p>
  <p><strong>与预期偏差：</strong>用户期待大版本号=架构革命+智商跳变；作者指出 Qwen4-Max 与 Qwen3.8-Next 架构几乎同构放大。</p>
  <p><strong>边界：</strong>百万上下文与 2.4T 参数量解决的是规模与窗口，不自动等于推理严谨性。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】「更聪明」vs「更便宜」设计目标</h3>
  <table>
    <tr><th>维度</th><th>智商优先路线</th><th>性价比优先（Qwen4-Max 论文叙事）</th><th>用户感知</th></tr>
    <tr><td>训练目标</td><td>拓展能力上限</td><td>同档算力追平上代旗舰</td><td>大版本体感小步</td></tr>
    <tr><td>架构创新</td><td>新范式验证</td><td>已验证混合架构规模化</td><td>「全新架构」争议</td></tr>
    <tr><td>商业阶段</td><td>研究探索期</td><td>要成绩单、要盈利</td><td>资源投向确定性方向</td></tr>
    <tr><td>评测亮点</td><td>推理/coding SOTA</td><td>办公长程、部分垂直榜</td><td>程序员赛道失落</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】三条路同时变窄</h3>
  <p><strong>数据：</strong>中文高质量语料本薄，垃圾内容井喷，全球语料被扫几遍后边际收益下降。</p>
  <p><strong>算力：</strong>禁运+烧钱投入期进入要 ROI 阶段，并行试错从十留一变成押确定性降本路线。</p>
  <p><strong>蒸馏：</strong>海外输出封锁、国产逼近 SOTA 后「抄答案」空间缩小。</p>
  <p><strong>例外：</strong>DeepSeek 等仍可能以新技术点突围，但行业整体节奏变慢。</p>
  <p><strong>原文：</strong>「三条路同时变窄，可以预见国产模型进步速度仍会变慢。」</p>
</div>

<div class="card">
  <h3>【决策/选型表】现阶段如何用国产旗舰</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>慎用</th></tr>
    <tr><td>办公/法律/生物信息 Agent</td><td>关注 Qwen4-Max 强项榜</td><td>官方 16 项中确有领先项</td><td>默认全能最强</td></tr>
    <tr><td>终端编程/长链自检</td><td>多模型实测 + 人工复核</td><td>终端编程分数落后竞品</td><td>单模型端到端无人监督</td></tr>
    <tr><td>预算敏感大规模调用</td><td>性价比路线模型</td><td>设计目标本就降本</td><td>期待智商同比跃迁</td></tr>
    <tr><td>战略研发</td><td>跟踪 DeepSeek 等新路线</td><td>行业未停滞</td><td>因慢而全面弃国产</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】读国产大版本发布</h3>
  <p><strong>只看 Demo：</strong>Blender/小游戏案例不代表你的 coding 场景。<strong>解：</strong>自建任务集复现。</p>
  <p><strong>混淆参数规模与架构新颖：</strong>2.4T 可能是同构放大。<strong>解：</strong>对照技术报告架构图。</p>
  <p><strong>忽视全球同步：</strong>GPT-6.2 同日挨骂说明非国产独有。<strong>解：</strong>分开看绝对水平与斜率。</p>
  <p><strong>预期失调：</strong>下一阶段价值可能是「同样预算办更多事」。<strong>解：</strong>用 TCO 指标而非仅看排行榜。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：国产模型乐观派——「智力指数涨了十分，落后只因西方基数高，放缓是错觉。」</p>
  <p class="rebuttal-text">绝对分数上涨与梯队差距并存不矛盾：当设计 KPI 是追平上代成本曲线时，体感「没大飞跃」恰是目标函数从智商极值改写的信号，不是测评失真。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Qwen4-Max 有垂直榜亮点，但 coding/严谨长链仍弱，大版本体感「中规中矩」有数据支撑。</li>
    <li>GDN+QSA 架构服务降本追平，与公众「更聪明」期待存在目标错位。</li>
    <li>数据见底、算力受限、蒸馏关门叠加，国产整体斜率放缓是结构性而非偶然。</li>
    <li>进步未停（如指数 33→43），但与全球前排差距与群内胶着仍明显。</li>
    <li>降本增效是全球风向；国产需在成本与能力两端同时发力。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>为生产任务维护小基准集，区分办公 Agent 与终端编程表现。</li>
    <li>读技术报告时标出「追平/省钱」与「SOTA」表述，避免被营销词带偏。</li>
    <li>关键长链推理保留人工或双模型交叉检查，不赌单模型自检。</li>
    <li>用单位任务成本衡量升级价值，而不只看参数量与上下文长度。</li>
    <li>持续关注 DeepSeek 等差异化技术，避免把「放缓」误读为「停滞」。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>国产大模型正从「蒸馏+规模速成」进入「资源约束下的性价比工程」阶段——短期少一些惊喜跳变，不等于长期没有下一阶段跃迁，但选型逻辑必须切换到场景实测与 TCO。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg);
console.log(`Wrote ${OUT} (${height}px)`);