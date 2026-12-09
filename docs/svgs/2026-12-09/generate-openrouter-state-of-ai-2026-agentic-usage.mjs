import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'openrouter-state-of-ai-2026-agentic-usage.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#1a1a2e,#16213e);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-agent{background:#312e81;color:#c4b5fd}.tag-cost{background:#134e4a;color:#99f6e4}.tag-open{background:#7f1d1d;color:#fecaca}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#1e3a5f,#2563eb);border:2px solid #60a5fa;border-radius:14px;padding:14px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#dbeafe}
.node-em{background:linear-gradient(135deg,#312e81,#4f46e5);border-color:#a78bfa;color:#ede9fe}
.arrow-sym{font-size:18px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#1e3a8a;padding:10px 12px;text-align:left;font-weight:700;color:#bfdbfe;border-bottom:2px solid #60a5fa}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#0c4a6e;border:2px solid #38bdf8;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#7dd3fc;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.stat{display:inline-block;background:#0f172a;border-radius:8px;padding:6px 10px;font-size:14px;color:#fcd34d;margin:4px 4px 4px 0}`;

const body = `
<h1>OpenRouter《State of AI 2026》：Agent 正在重写 API 经济学</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-agent">Agentic 流量</span>
  <span class="tag tag-cost">单价与缓存</span>
  <span class="tag tag-open">开源 vs 闭源</span>
</div>
<p class="subtitle">本文解决的核心问题是：在聚合网关视角下，2025→2026 年「人机请求」如何分化——Agent 为何占绝大多数 Token 却只占约一半账单、以及多模型 Hub-and-Spoke 与 ZDR 企业需求意味着什么。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">分类器 → 超长上下文 Agent → 路由与合规</h3>
  <div class="diagram">
    <div class="node">请求进入<br/>OpenRouter</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">分类器<br/>P(agentic)≥0.5</div>
    <span class="arrow-sym">→</span>
    <div class="node">Agent 链<br/>工具+多轮</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">Hub 模型<br/>3.2→4.6 个</div>
    <span class="arrow-sym">→</span>
    <div class="node">ZDR /<br/>企业合规</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">Token 体量、请求次数与美元支出三条曲线不再同向。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bae6fd;font-size:16px">误解：平台流量涨=收入按 Token 同比涨。数据是 Agent 占约 <strong>79% Token、54% Spend、21% Requests</strong>——单次人类对话仍更「值钱」，Agent 把盘面推向高输入、低完成价。（小心按请求定价的旧模型）</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Agentic vs Human：量级差在哪</h3>
  <p><strong>在讲什么：</strong>OpenRouter 用分类器（阈值 0.5）区分 agentic 与传统对话；Agent Token 占比从约 19% 升至约 79%。</p>
  <p><strong>关键理解：</strong>典型 Agent 单次约 <span class="stat">86,200 tokens/请求</span> vs 人类约 <span class="stat">3,500</span>；轮次约 <span class="stat">112 vs 6</span>；约 <span class="stat">80%</span> 步骤含工具调用。</p>
  <p><strong>输入结构：</strong>Agent 输入侧可占约 <strong>99%</strong> Token——上下文、工具结果、历史堆叠；输出相对稀薄。</p>
  <p><strong>边界：</strong>分类器有误分；人类长文档会话会模糊边界，但订单量级差异稳定。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Agent 与人类请求画像</h3>
  <table>
    <tr><th>维度</th><th>Agentic</th><th>Human chat</th><th>对平台含义</th></tr>
    <tr><td>Token/请求</td><td>~86k</td><td>~3.5k</td><td>缓存与长上下文 SKU 成刚需</td></tr>
    <tr><td>轮次/请求</td><td>~112</td><td>~6</td><td>网关侧会话状态与路由成本上升</td></tr>
    <tr><td>工具调用</td><td>~80% 步骤</td><td>低</td><td>非纯文本计费、可靠性 SLA 分化</td></tr>
    <tr><td>输入:输出比</td><td>极端偏高（报告中约 94:1）</td><td>较均衡</td><td>Prompt 缓存命中率决定毛利</td></tr>
  </table>
</div>

<div class="card">
  <h3>【概念拆解卡】单价崩塌与缓存红利</h3>
  <p><strong>机制：</strong>有效价格约从 <span class="stat">$0.88/M → $0.14/M tokens</span>（约 84% 降幅）——竞争、开源权重上升、缓存计费叠加。</p>
  <p><strong>缓存：</strong>Agent 流量中缓存命中从约 <span class="stat">55% → 91%</span>——重复前缀（系统提示、工具 schema、代码库）被反复命中。</p>
  <p><strong>关键理解：</strong>「更多 Token」不等于「更多收入」；厂商用缓存与开源压低边际，用闭源旗舰吃高价推理。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】开源权重 Token vs 闭源收入</h3>
  <table>
    <tr><th>指标</th><th>约 2025初</th><th>约 2026</th><th>解读</th></tr>
    <tr><td>开权重 Token 份额</td><td>~31%</td><td>~78%</td><td>Agent 批量任务偏好可自托管/廉价模型</td></tr>
    <tr><td>闭源收入份额</td><td>—</td><td>仍 ~75%</td><td>旗舰推理、工具质量与企业合约定价</td></tr>
    <tr><td>多模型/会话</td><td>~3.2</td><td>~4.6</td><td>Hub-and-Spoke：编排器+专家小模型</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】Hub-and-Spoke 与 Zero Data Retention</h3>
  <p><strong>Hub-and-Spoke：</strong>中心「编排」模型规划任务，轮询多个 Spoke（检索、代码、廉价 summarizer）——解释多模型数上升与 Token 重复前缀。</p>
  <p><strong>落地：</strong>路由层按步骤选模型；网关需一致的工具协议与失败重试，否则 Spoke 失败放大轮次。</p>
  <p><strong>ZDR：</strong>企业客户要求请求不落盘；与长上下文、调试、滥用检测张力——合规成差异化售卖点。</p>
  <p><strong>避坑：</strong>只看 Token 表盘忽略 Spend 结构，会高估单位流量 ARPU。</p>
</div>

<div class="card">
  <h3>【决策/选型表】面向 Agent 流量的产品取舍</h3>
  <table>
    <tr><th>场景</th><th>倾向</th><th>理由</th><th>暂缓</th></tr>
    <tr><td>高重复前缀（Agent IDE）</td><td>Prompt 缓存 + 长上下文定价</td><td>命中率 91% 级</td><td>按请求一口价</td></tr>
    <tr><td>成本敏感批处理</td><td>开权重 + 小 Spoke</td><td>Token 份额已倾斜开源</td><td>全程单一闭源旗舰</td></tr>
    <tr><td>受监管行业</td><td>ZDR + 专用路由</td><td>数据驻留与审计</td><td>默认日志全量保留</td></tr>
    <tr><td>编排复杂度高</td><td>Hub 模型 + 4+ Spoke</td><td>均值 4.6 模型/会话</td><td>单模型端到端硬扛</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】读报告时的误区</h3>
  <p><strong>Token=收入：</strong>79% Token 仅 54% Spend——定价与缓存扭曲。（致命）</p>
  <p><strong>忽略输入比：</strong>94:1 意味着优化输出 useless，应砍重复上下文。（小心）</p>
  <p><strong>开源=免费午餐：</strong>Token 大头开源但收入仍在闭源——能力与安全边界不同。（小心）</p>
  <p><strong>人类对话会消失：</strong>仍占请求约 21%，高价值交互与客服未亡。（致命）</p>
</div>

<div class="card">
  <h3>【心法/原则卡】从「聊天 API」到「Agent 电力市场」</h3>
  <p><strong>原则：</strong>按「会话长度 × 工具步 × 模型切换」设计计费与 SLA，而非按消息条数。</p>
  <p><strong>落地：</strong>前缀稳定化（缓存键）、Spoke 失败降级、Spend 仪表盘与 Token 仪表盘并列。</p>
  <p><strong>边界：</strong>分类器与第三方网关数据只代表路由层样本，非全网真理。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「Agent 全是泡沫」/ 单模型端到端信奉者</p>
  <p class="rebuttal-text">79% Token 可能夸大——长 Prompt 攻防、刷量 Bot 与错误分类都会抬升 agentic 标签；且多模型编排若治理不好，4.6 个模型/会话只是延迟与账单叠加，未必产出更好结果。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Agent 已从边缘变为 Token 主航道（约 19%→79%），但以更少请求贡献约一半支出——经济学按「巨输入+多轮工具」重写。</li>
    <li>单价约 84% 下滑与缓存命中约 91% 说明：谁稳住重复前缀，谁吃掉 Agent 流量的毛利空间。</li>
    <li>开权重吃 Token、闭源吃收入 + Hub-and-Spoke 多模型，是企业选型与网关产品的默认架构图景。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>为 Agent 产品单独看板：Token、Spend、Requests 三线分立，避免用 DAU .chat 指标误导。</li>
    <li>系统提示与工具定义版本化，最大化缓存键稳定；量测真实 94:1 场景下的截断策略。</li>
    <li>编排层为每个 Spoke 设成本上限与 fallback；受监管客户提前谈 ZDR 与日志边界。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>LLM API 正在分化成「人类短对话」与「Agent 长跑」两个品类——同一标价目录无法同时优化两者；路由与缓存即竞争力。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');