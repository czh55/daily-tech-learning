import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'xiaozao-website-introduction.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#1a0f0a,#292018);padding:48px 60px;color:#fef3c7}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#fb923c,#fbbf24);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-ai{background:#7c2d12;color:#fed7aa}.tag-product{background:#4a044e;color:#f5d0fe}.tag-indie{background:#14532d;color:#bbf7d0}
.card{background:#292018;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #fb923c}
.card h3{font-size:22px;font-weight:700;color:#fdba74;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#fde68a;margin-bottom:10px}
.map{background:#1a0f0a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #78350f}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#7c2d12,#9a3412);border:2px solid #fb923c;border-radius:14px;padding:12px 14px;text-align:center;min-width:80px;font-weight:700;font-size:11px;color:#ffedd5}
.node-em{background:linear-gradient(135deg,#365314,#3f6212);border-color:#a3e635;color:#ecfccb}
.arrow-sym{font-size:14px;color:#a8a29e}
.conclusion{background:linear-gradient(135deg,#c2410c,#ca8a04);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#7c2d12;padding:10px 12px;text-align:left;font-weight:700;color:#fed7aa;border-bottom:2px solid #ea580c}
td{padding:10px 12px;border-bottom:1px solid #57534e;color:#fde68a;vertical-align:top}
.correction{background:#451a03;border:2px solid #ea580c;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fdba74;margin-bottom:8px}
.rebuttal{background:#3b0764;border:2px solid #c084fc;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#e9d5ff;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#d8b4fe;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#f3e8ff}
.subtitle{font-size:17px;color:#d6d3d1;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>学员实践：小灶介绍</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-ai">AI 做饭助手</span>
  <span class="tag tag-product">一屏一步</span>
  <span class="tag tag-indie">独立开发者</span>
</div>
<p class="subtitle">本文解决的核心问题是：学员 ALAN 如何用「约束型知识库 + 共享图片库 + 四层调用门禁」把 AI 做饭从「推荐菜名」延伸到灶台边可执行的烹饪模式，以及多模型分工下如何把 demo 级能力做成可运营的邀请制产品（入口 xiaozaocook.com）。</p>

<div class="map">
  <h3 style="font-size:20px;color:#fdba74;margin-bottom:12px;text-align:center">小灶用户路径</h3>
  <div class="diagram">
    <div class="node">拍冰箱/<br/>输食材</div><span class="arrow-sym">→</span>
    <div class="node">选口味</div><span class="arrow-sym">→</span>
    <div class="node-em">3–5 道菜<br/>+缺料</div><span class="arrow-sym">→</span>
    <div class="node-em">烹饪模式<br/>一屏一步</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#d6d3d1;margin-top:12px">示例教程免登录可进烹饪模式；识别/推荐/生成需邀请码登录。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fed7aa;font-size:16px">误解：大模型已懂全球菜谱，知识库越全越好。ALAN  deliberately 只存菜系风味/调料/技法约束，不存菜谱正文——模型负责生成，知识库负责划界与术语统一。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】从「告诉你做什么」到「站在灶台前带你做」</h3>
  <p><strong>在讲什么：</strong>菜谱页按 2 人份、调料不线性翻倍、公制/美制切换、海外替代食材（如白切鸡→带骨鸡腿）、74°C 中心温度等细节；烹饪模式深色大字号、火力档位、「看到这样就好」、可朗读与「好了，下一步」。</p>
  <p><strong>关键理解：</strong>痛点是一手锅铲一手屏幕——信息密度与触控目标必须为臂长操作优化，粤菜与意面共用同一交互骨架。</p>
  <p><strong>落地：</strong>先打开示例白切鸡/卡邦尼体验烹饪模式，再评估是否申请邀请码。</p>
  <p><strong>边界：</strong>完整识别与推荐链依赖登录与额度；无邀请则停留在示例。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】ALAN 三条工程心法</h3>
  <p><strong>知识库：</strong>按菜系存味型/调料/技法；AI 起草、人工终审；草稿/已审 gate，仅已审上线；规模小故无向量检索，探索页可浏览。</p>
  <p><strong>图片库：</strong>标准菜名+菜系共享示意图；推荐优先已有图；上线前预生成约 1000 道；文字先出、图后台补。</p>
  <p><strong>四道检查：</strong>登录、个人额度、全站日预算、输入校验 + 邀请制防盗刷。</p>
  <p><strong>模型分工（节选）：</strong>方案/架构 Claude Code Fable；主力开发 Opus；识别 terra；教程 sol；追问 terra；示意图 gpt-image-2。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】AI 应用常栽的坑</h3>
  <p><strong>只靠模型：</strong>无约束则风格漂移、术语混乱——demo 能亮，规模化难运营。</p>
  <p><strong>每菜现生成图：</strong>成本与延迟爆炸——共享库 + 预生成是刚需。</p>
  <p><strong>接口裸奔：</strong>无额度与全站预算易被刷爆——四道检查应默认内建。</p>
  <p><strong>严重程度：</strong>前三项对「能上线」为致命/高。</p>
</div>

<div class="card">
  <h3>【决策/选型表】任务该配哪类模型</h3>
  <table>
    <tr><th>任务</th><th>倾向</th><th>理由</th><th>避免</th></tr>
    <tr><td>架构与长篇方案</td><td>强推理编码助手</td><td>需一致约束与重构能力</td><td>轻量模型硬扛架构</td></tr>
    <tr><td>结构化教程正文</td><td>偏写作的 sol 类</td><td>步骤清晰、可朗读</td><td>同一模型包打识别+写作</td></tr>
    <tr><td>拍照识食材</td><td>多模态 terra</td><td>视觉输入</td><td>纯文本模型猜图</td></tr>
    <tr><td>菜品示意图</td><td>图像模型</td><td>与文本解耦控成本</td><td>每条请求现绘无缓存</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】小灶 vs 典型菜谱 App</h3>
  <table>
    <tr><th>维度</th><th>小灶</th><th>常见菜谱工具</th><th>结论</th></tr>
    <tr><td>知识存储</td><td>约束型知识库</td><td>全文菜谱库/UGC</td><td>小灶偏「管风格」非「堆条目」</td></tr>
    <tr><td>烹饪时 UX</td><td>一屏一步+感官提示</td><td>长文滚动阅读</td><td>灶台场景差异化核心</td></tr>
    <tr><td>海外场景</td><td>替代食材/双单位/食品安全</td><td>常缺本土化</td><td>华人/侨居用户粘性强</td></tr>
    <tr><td>获客</td><td>邀请制</td><td>开放注册</td><td>成本可控但增长慢</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】模型够用，边界先行</h3>
  <p><strong>原则：</strong>能力瓶颈往往在知识库、资产复用与风控，而非再换一个更大的 base model。</p>
  <p><strong>落地：</strong>上新菜系先扩「已审」约束条目；扩菜前先查图片库命中；任何新端点挂四层检查。</p>
  <p><strong>边界：</strong>邀请制与额度适合早期；大规模公开需重新设计成本模型。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「菜谱已是红海」的产品经理</p>
  <p class="rebuttal-text">烹饪模式再贴心也敌不过下厨房们十年的内容与社交壁垒，邀请制只会把天花板钉死在几千 DAU。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>小灶差异化在灶台边的一屏一步与海外下厨细节，而非菜名推荐本身。</li>
    <li>三条心法（约束知识库、共享图库、四层门禁）是可复制的 AI 产品工程模板。</li>
    <li>多模型按任务拆分比「一个模型全能」更贴近成本与质量曲线。</li>
    <li>翔宇视角：难点在边界设计，模型能力已非首要矛盾。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>免登录走一遍示例烹饪模式，记录步长与字号是否适合你的厨房距离。</li>
    <li>对照自家 AI 产品列出「约束库 / 资产库 / 调用门禁」三栏缺口。</li>
    <li>为识别、生成、追问、出图各画一条模型路由，避免单一密钥打全站。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>独立开发者做出「能用的 AI 应用」，关键从提示词技巧转向运营级约束与资产策略。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');