import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'tongren-acupuncture-mcp.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#1c1917,#292524);padding:48px 60px;color:#fafaf9}
h1{font-size:30px;font-weight:900;background:linear-gradient(135deg,#fbbf24,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-mcp{background:#422006;color:#fcd34d}.tag-3d{background:#14532d;color:#86efac}.tag-tcm{background:#7c2d12;color:#fdba74}
.card{background:#292524;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #f59e0b}
.card h3{font-size:22px;font-weight:700;color:#fcd34d;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#d6d3d1;margin-bottom:10px}
.map{background:#1c1917;border-radius:20px;padding:36px;margin-bottom:32px;border:1px solid #44403c}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#422006,#713f12);border:2px solid #fbbf24;border-radius:14px;padding:14px 16px;text-align:center;min-width:95px;font-weight:700;font-size:12px;color:#fef3c7}
.node-em{background:linear-gradient(135deg,#14532d,#166534);border-color:#4ade80;color:#dcfce7}
.arrow-sym{font-size:18px;color:#78716c;align-self:center}
.conclusion{background:linear-gradient(135deg,#b45309,#15803d);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
th{background:#422006;padding:10px 12px;text-align:left;font-weight:700;color:#fde68a;border-bottom:2px solid #f59e0b}
td{padding:10px 12px;border-bottom:1px solid #44403c;color:#d6d3d1;vertical-align:top}
.correction{background:#451a03;border:2px solid #fb923c;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fdba74;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #a78bfa;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c4b5fd;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#a8a29e;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>针灸铜人 MCP：3D 身体成为 AI 的输出画布</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-mcp">MCP App</span>
  <span class="tag tag-3d">Three.js 420 穴</span>
  <span class="tag tag-tcm">古籍 + 配穴结构化</span>
</div>
<p class="subtitle">本文解决的核心问题是：在中医这种容错率极低的领域，如何把 3D 穴位、国标定位、百万字古籍与配穴方用「穴位 code」单主键对齐，并封装成 MCP App，让 AI 在三维人体上点亮、检索与自测，而不是在聊天里画示意图或编造知识。</p>

<div class="map">
  <h3 style="font-size:20px;color:#fcd34d;margin-bottom:12px;text-align:center">数据与交互主轴</h3>
  <div class="diagram">
    <div class="node">points.code<br/>ST36 主键</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">统一选中事件<br/>分发</div>
    <span class="arrow-sym">→</span>
    <div class="node">3D / 古籍 / AI<br/>三订阅者</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">MCP 工具<br/>highlight 等</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fed7aa;font-size:16px">误解：有 AI 就能自动生成经络知识。作者规定<strong>知识性内容必须来自结构化典籍与开源数据，严禁 AI 生成写入知识库</strong>；AI 只做检索、解释与 UI 控制。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】穴位主键与事件总线</h3>
  <p><strong>在讲什么：</strong>五套数据（3D 坐标、国标、古籍、配穴方、AI 回答）若各维护选中态会组合爆炸。</p>
  <p><strong>关键理解：</strong><code>points.code</code> 唯一主键；所有选中走同一入口分发，分发期间回调再产生的事件丢弃，切断 A→B→A 环。</p>
  <p><strong>落地：</strong>点 3D、点古籍穴名、AI <code>highlight_points</code>、配穴「点亮整方」皆同一事件不同视图。</p>
  <p><strong>边界：</strong>经络循行按 <code>point_index</code> 逐穴 620ms 推进，非曲线插值动画。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】MCP App 双向工具</h3>
  <p><strong>打开：</strong><code>open_acupuncture_app</code> 在对话流挂载 Three.js 3D 视图（WorkBuddy/Codex 等支持 MCP App 的客户端）。</p>
  <p><strong>UI→AI：</strong>点击人体穴位进入 context，下一轮提问自带穴位图。</p>
  <p><strong>AI→UI：</strong><code>answer_question</code>、<code>highlight_points</code>、<code>query_guideline</code> 等在身体上点灯并写标注卡。</p>
  <p><strong>无 MCP App 客户端：</strong>仓库内置 Web 预览宿主，协议一致但无 AI 直嵌 UI。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】学习流四段闭环</h3>
  <p><strong>认穴：</strong>点 ST36 等看归经、穴类与骨度。</p>
  <p><strong>学经：</strong>经络视角亮起整经并可播放循行。</p>
  <p><strong>从病找穴：</strong>问「胃病取什么穴」一次性点亮中脘、足三里等并附指南出处。</p>
  <p><strong>自测：</strong>仿宋铜人盲测——定位、归经、穴类三题型。</p>
</div>

<div class="card">
  <h3>【决策/选型表】通用 Agent vs 领域 MCP App</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>要体表空间坐标</td><td>3D + 主键数据</td><td>420 穴精确标注</td><td>聊天里示意图</td></tr>
    <tr><td>容错率低的典籍</td><td>结构化 DB + 溯源</td><td>每字可追到卷篇/标准号</td><td>模型自由发挥</td></tr>
    <tr><td>快速科普</td><td>通用多模态</td><td>低成本</td><td>Clinical 定位</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】数据与定位免责</h3>
  <p><strong>临床定位：</strong>420 穴为学习用体表投影，reviewed 0/420——认位置可以，临床扎针不行。（致命）</p>
  <p><strong>AI 写库：</strong>破坏溯源铁律，社区 PR 须走 tcm-data-entry 七步入库。（致命）</p>
  <p><strong>书籍覆盖：</strong>当前 6 部 52 卷，关联仍待人工校准，欢迎捉虫。（小心）</p>
</div>

<div class="card">
  <h3>【跨概念对比表】RAG 聊天 vs LLM Wiki vs 本项目</h3>
  <table>
    <tr><th>维度</th><th>通用 RAG</th><th>本文 MCP+3D</th><th>结论</th></tr>
    <tr><td>输出媒介</td><td>文本块</td><td>可交互三维画布</td><td>空间类知识需专用 UI</td></tr>
    <tr><td>知识来源</td><td>易混入生成</td><td>强制典籍/开源结构化</td><td>中医场景偏前者</td></tr>
    <tr><td>配穴理解</td><td>列穴名</td><td>149 方整组同亮</td><td>看见空间呼应</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】古籍与身体「双向穿越」</h3>
  <p><strong>原则：</strong>翻书与看人体应是一件事——穴名是古籍里的活链接，点即同步镜头与标注。</p>
  <p><strong>落地：</strong>开源 <code>tongren-acupuncture-mcp</code>；可选 <code>tcm-guided-learning</code> Skill 走认穴→学经→找穴→自测闭环。</p>
  <p><strong>边界：</strong>教学工具，非医疗器械；坐标与条文持续社区校对。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：传统师承 / 「针灸靠手感不靠屏幕」派</p>
  <p class="rebuttal-text">3D 与 AI 再炫也只是投影和二手摘录，离临床筋肉手感与带教仍有鸿沟，把自学工具当成定论会培养「会点模型不会摸人」的从业者。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>难点在对齐不在渲染：单主键 + 事件总线消灭 N×N 同步地狱。</li>
    <li>MCP App 让 AI 输出落在可点击的三维身体上，并与典籍、配穴、指南同源。</li>
    <li>零 AI 生成入库铁律 + Skills 保障开源扩展不污染知识底座。</li>
    <li>学习流覆盖认穴、循经、辨证选穴与铜人式自测。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>Clone <code>DSXiangLi/tongren-acupuncture-mcp</code>，用内置 Web 宿主或 MCP 客户端打开模型。</li>
    <li>试一次「胃病取什么穴」观察 highlight 与指南出处。</li>
    <li>在古籍抽屉点穴名验证 3D 镜头联动。</li>
    <li>贡献数据前阅读 tcm-data-entry 七步流程。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>领域 AI 产品的护城河不是更会聊天，而是可信数据主轴 + 专用交互画布（这里是人体三维坐标）。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');