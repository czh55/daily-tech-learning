import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'doubao-workbuddy-ppt-agent-benchmark.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:30px;font-weight:900;background:linear-gradient(135deg,#fbbf24,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-agent{background:#7c2d12;color:#fdba74}.tag-ppt{background:#4c1d95;color:#ddd6fe}.tag-cost{background:#064e3b;color:#6ee7b7}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #fbbf24}
.card h3{font-size:22px;font-weight:700;color:#fcd34d;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#713f12,#92400e);border:2px solid #fbbf24;border-radius:14px;padding:12px 14px;text-align:center;min-width:80px;font-weight:700;font-size:11px;color:#fef3c7}
.node-em{background:linear-gradient(135deg,#1e3a5f,#312e81);border-color:#a78bfa;color:#ede9fe}
.arrow-sym{font-size:16px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#b45309,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#422006;padding:10px 12px;text-align:left;font-weight:700;color:#fde68a;border-bottom:2px solid #fbbf24}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #f472b6;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fbcfe8;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>同提示词同模型：豆包工作 vs WorkBuddy 办公 Agent 横评</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-agent">办公 Agent</span>
  <span class="tag tag-ppt">20 页 PPT + 九幕动画</span>
  <span class="tag tag-cost">账单对比</span>
</div>
<p class="subtitle">本文解决的核心问题是：在<strong>同一提示词、同一 DeepSeek-V4.1-Flash</strong>条件下，豆包工作与 WorkBuddy 谁更能交付可直接用于零基础大模型课的视觉物料，以及谁在额度/积分单价、倍率与工程优化上更「过日子」——案例贯穿「秋天的树叶是什么颜色？」走完整 Token→注意力→采样链路。</p>

<div class="map">
  <h3 style="font-size:20px;color:#fcd34d;margin-bottom:12px;text-align:center">实验流水线（两轮任务）</h3>
  <div class="diagram">
    <div class="node">固定提示词</div><span class="arrow-sym">→</span>
    <div class="node-em">锁定同一模型</div><span class="arrow-sym">→</span>
    <div class="node">轮1·20页PPT</div><span class="arrow-sym">→</span>
    <div class="node">轮2·九幕HTML</div><span class="arrow-sym">→</span>
    <div class="node-em">效果+账单</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">新号豆包工作约 2200 额度、WorkBuddy 约 2100 积分，起跑线接近；复杂任务手动锁模型，日常备课用豆包【自动】模式。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fbcfe8;font-size:16px">误解：PPT 红叉 = 模型不行。WorkBuddy 35 张 SVG 嵌图在 PowerPoint 无位图回退才全挂，属于<strong>交付兼容性</strong>问题；动画网页两轮相似度很高，说明规格明确时模型差距已缩小，差异在账单与打开即用。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】横评控制变量</h3>
  <p><strong>在讲什么：</strong>两轮任务——20 页动态科普 PPT + 单文件离线九幕动画网页，主题都是大模型如何处理用户问题。</p>
  <p><strong>关键理解：</strong>公平性靠「提示词一字不改 + 模型手动切 Flash」；比的是生成质量与精打细算，不是单一炫技。</p>
  <p><strong>落地：</strong>完整提示词在原文附录，可复制复现实验。</p>
  <p><strong>边界：</strong>结论绑定 2026-12 套餐单价与 0.01x 等活动，促销变化需重算。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】两轮账单（作者实测）</h3>
  <table>
    <tr><th>轮次</th><th>豆包工作</th><th>WorkBuddy</th><th>折元（套餐单价）</th></tr>
    <tr><td>20 页动态 PPT</td><td>18 额度</td><td>29 积分</td><td>≈0.14 元 vs ≈0.51 元</td></tr>
    <tr><td>九幕动画网页</td><td>25 额度</td><td>45 积分</td><td>≈0.19 元 vs ≈0.79 元</td></tr>
    <tr><td>合计</td><td>43 额度</td><td>74 积分</td><td><strong>0.33 元 vs 1.30 元（约 3.9×）</strong></td></tr>
  </table>
  <p>标准连续包月：豆包 68 元/9000 额度（0.0076 元/额度）；WorkBuddy 70 元/4000 积分（0.0175 元/积分），单位价约差 2.3×。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】PPT 交付差异怎么验</h3>
  <p><strong>步骤：</strong>PowerPoint 逐页打开 → 查修复提示 → 看图片是否可编辑。</p>
  <p><strong>豆包：</strong>20 页零外链图，全原生形状，文字箭头可选中改。</p>
  <p><strong>WorkBuddy：</strong>13 页嵌 35 SVG 无回退 → 封面神经网络等显示红叉；第 19 页「一图回顾」八格缩略全空，最宜截图页失效。</p>
  <p><strong>动画数：</strong>WorkBuddy 318 节点 vs 豆包 180，规格要求的五处动态（积木切分、词序、注意力、概率条、接龙）两边都有。</p>
  <p><strong>避坑：</strong>急着当天开课别赌 SVG 嵌图；先本地打开验一页再上台。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】九幕动画网页对比要点</h3>
  <p><strong>共性：</strong>约 60KB 单 HTML、离线可播、96 秒九幕、进度条跳转、1.0×/0.5×、键盘控制、示意值标注。</p>
  <p><strong>分词幕：</strong>豆包翻转后保留文字+ID；WorkBuddy 翻转后仅数字。</p>
  <p><strong>注意力幕：</strong>权重均标 0.62；豆包线条利落，WorkBuddy 节点光晕更饱。</p>
  <p><strong>耗时：</strong>WorkBuddy ~30 分钟完成动画，豆包 ~55 分钟——账单便宜不等于更快。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】豆包更省的三层原因</h3>
  <p><strong>单价层：</strong>额度单价约为积分一半多（2.3×）。</p>
  <p><strong>倍率层：</strong>Flash 标「限时 0.01x」+ 低消耗任务不扣额度，闲聊查资料近零成本。</p>
  <p><strong>工程层：</strong>先出结构再动手，少无效返工；Token 消耗受缓存、输出长度、是否过度推理影响。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】选购与使用提醒</h3>
  <p><strong>登录账号：</strong>豆包工作须个人豆包号；飞书账号看不到完整第三方模型也吃不到 0.01x。</p>
  <p><strong>复杂任务：</strong>手动指定模型，别让自动挑——作者两轮可控且省。</p>
  <p><strong>日常写稿：</strong>【自动】模式写逐字稿/提纲/标题，额度几乎看不出。</p>
  <p><strong>严重程度：</strong>错账号登录为致命（倍率全丢）；嵌图兼容性对「当天要用 PPT」为致命。</p>
</div>

<div class="card">
  <h3>【决策/选型表】你更像哪类用户</h3>
  <table>
    <tr><th>场景</th><th>更倾向</th><th>理由</th><th>慎重</th></tr>
    <tr><td>天天写稿备课、偶尔做 PPT</td><td>豆包【自动】</td><td>文字类低扣费</td><td>复杂活仍手动锁模型</td></tr>
    <tr><td>同预算跑更多 Agent 轮次</td><td>豆包 + 锁 Flash</td><td>实测 3.9× 价差</td><td>忽视打开即用的图片兼容</td></tr>
    <tr><td>要动画节点更密、更快出 HTML</td><td>可试 WorkBuddy</td><td>节点多、动画完成更快</td><td>PPT 嵌 SVG 先验机</td></tr>
    <tr><td>企业飞书一体</td><td>另评估</td><td>个人豆包权益可能不全</td><td>把飞书号当个人号用</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】规格明确的活，模型差距让位于账单与交付</h3>
  <p><strong>原则：</strong>提示词写清页数、动画位、离线单文件后，两边成品结构接近，选型看「折元」与「能不能直接开课」。</p>
  <p><strong>落地：</strong>大活锁模型小活自动；PPT 交付当天 PowerPoint 验图；动画用录屏即可进课。</p>
  <p><strong>边界：</strong>横评是一家之言+单案例；未覆盖协作、模版库、企业合规等维度。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：WorkBuddy 用户 / 生态绑定方</p>
  <p class="rebuttal-text">SVG 红叉改导出策略就能修，动画更多、速度更快；只比两元账单忽略协作与企业集成，是博主为豆包带货的窄指标。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>同提示词同 Flash：能力与九幕动画接近，差别在 PPT 能否在 PowerPoint 直接上手。</li>
    <li>账单：43 额度 vs 74 积分，折合约 0.33 元对 1.30 元（3.9×）。</li>
    <li>日常写稿用豆包自动模式，边际成本可忽略；复杂任务手动锁模型更可控。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>复制附录提示词各跑一轮，本地 PowerPoint 先验第 19 页类信息图页。</li>
    <li>记录自己账号套餐单价，别直接套用文内折元。</li>
    <li>备课流水线：自动模式写稿 → 复杂视觉再锁 Flash 并比账单。</li>
    <li>确认用个人豆包登录以拿到完整模型与 0.01x 倍率。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>选办公 Agent 不止看「能不能生成」，更要看「打开能不能用」和「同样活要烧多少额度」——后者对高频写作者比偶尔做 PPT 更决定留谁常驻。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');