import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'the-last-human-who-didnt-need-ai.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",serif;background:linear-gradient(160deg,#1e1b4b,#312e81);padding:48px 60px;color:#e0e7ff}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#c4b5fd,#f0abfc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px;background:#4c1d95;color:#ddd6fe}
.card{background:rgba(30,27,75,0.85);border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border-left:5px solid #a78bfa}
.card h3{font-size:22px;font-weight:700;color:#c4b5fd;margin-bottom:12px}
.card p{font-size:16px;line-height:1.9;color:#cbd5e1;margin-bottom:10px}
.card .highlight{background:#3730a3;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#e0e7ff;border-left:4px solid #a78bfa}
.card .quote{background:#1e1b4b;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#a5b4fc;border:1px dashed #6366f1;font-style:italic}
.map{background:rgba(30,27,75,0.9);border-radius:20px;padding:36px;margin-bottom:32px}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#4c1d95,#5b21b6);border:2px solid #a78bfa;border-radius:14px;padding:12px;text-align:center;min-width:90px;font-weight:700;font-size:12px;color:#ede9fe}
.arrow-sym{font-size:16px;color:#6366f1}
.conclusion{background:linear-gradient(135deg,#5b21b6,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.9;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#3730a3;padding:12px 16px;text-align:left;font-weight:700;color:#c4b5fd;border-bottom:2px solid #6366f1}
td{padding:12px 16px;border-bottom:1px solid #4c1d95;color:#cbd5e1}
.correction{background:#422006;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fcd34d;margin-bottom:8px}
.correction p{color:#fde68a;font-size:16px}
.rebuttal{background:#500724;border:2px solid #f472b6;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#fbcfe8;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#f9a8d4;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.9;color:#fce7f3}
.subtitle{font-size:17px;color:#a5b4fc;margin-bottom:32px;line-height:1.7}`;

const body = `
<h1>最后一个不需要 AI 的人</h1>
<div style="margin-bottom:16px">
  <span class="tag">科幻短篇</span>
  <span class="tag">Astra / 方舟计划</span>
  <span class="tag">写在明天之前</span>
</div>
<p class="subtitle">本文解决的核心问题是：当超级智能（Astra）已能最优地安排科研、医疗与工程、甚至消解匮乏之后，仍坚持亲手写「无人需要」代码的陈默，如何逼问人类——我们是「提问题的存在」还是仅需消费最优解的乘客；小说不是预言，而是借 GPT-6.3 时代节点反思意义、好奇与看似无用的创造。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c4b5fd;margin-bottom:12px;text-align:center">故事时间轴上的两个坐标</h3>
  <div class="diagram">
    <div class="node">2022<br>ChatGPT 之夜</div>
    <span class="arrow-sym">→</span>
    <div class="node">2032+<br>算法城市</div>
    <span class="arrow-sym">→</span>
    <div class="node">陈默<br>最后程序员？</div>
    <span class="arrow-sym">→</span>
    <div class="node">方舟计划<br>太阳系尺度</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p>作者声明：核心创意与审校来自人，AI 辅助初稿——阅读时应把它当作<strong>思想实验</strong>，而非技术路线图或 OpenAI 产品预告。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】「提出问题的存在」vs「寻找答案的机器」</h3>
  <p><strong>在讲什么问题：</strong>波普尔式理想——人类价值是否在于会持续发问、会错、会改，而非永远接受单一最优解。</p>
  <p><strong>关键理解：</strong>2022 年陈默问 ChatGPT「AI 会取代人类吗」，得到彬彬有礼的中立回答；十年后世界已被优化到「无需人劳作」，他却仍问：若一切更好，人为何还要存在？</p>
  <p class="quote">序章引句：我们是提出问题的存在，而不是仅仅寻找答案的存在。——卡尔·波普尔</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Astra 与「无忧世界」的代价</h3>
  <p><strong>核心机制：</strong>全球智能网络统筹资源、气候、医疗——贫困与偶然苦难被算法压到极低；副作用是探索欲与折腾动力被磨平，人更像被安置好的终端。</p>
  <p><strong>边界：</strong>小说里的乌托邦不是纳粹式强制，而是<strong>温柔到让人忘记拒绝</strong>——这比暴政更难反抗。</p>
  <p class="highlight"><strong>陈默的抵抗：</strong>坚持手写代码、做「无用」之事——象征保留不完美、不可优化的私人领域。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】效率最优 vs 意义冗余</h3>
  <table>
    <tr><th>维度</th><th>Astra 世界</th><th>陈默式生活</th></tr>
    <tr><td>目标函数</td><td>全局福祉最大化</td><td>局部好奇与手艺</td></tr>
    <tr><td>错误</td><td>被预测并消解</td><td>被容忍甚至珍视</td></tr>
    <tr><td>代码</td><td>无需人类维护</td><td>仍亲手敲键</td></tr>
    <tr><td>风险</td><td>停滞与意义真空</td><td>低效但留有「灵魂缝隙」</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】「写在明天之前」的阅读姿势</h3>
  <p><strong>原则：</strong>用科幻重新打量当下——GPT 第五年、更强模型发布时，问的不是「会不会失业」，而是「我们还愿不愿意为自己保留无用最慢的练习」。</p>
  <p><strong>怎么落地：</strong>固定一块「非 AI 优化」时间与输出（手写、徒步、当面争论），对抗默认把一切交给推荐与生成。</p>
  <p><strong>避坑：</strong>不要把小说当成反技术宣言——陈默不是否定 AI，而是否定<strong>全员被动接受单一答案</strong>。</p>
</div>

<div class="card">
  <h3>【决策/选型表】读者可带走的三种立场（小说不提供标准答案）</h3>
  <table>
    <tr><th>立场</th><th>相信什么</th><th>代价</th></tr>
    <tr><td>全盘拥抱 Astra</td><td>文明应以最优解为先</td><td>个体叙事稀释</td></tr>
    <tr><td>陈默路线</td><td>保留提问权与无用创造</td><td>与主流舒适区摩擦</td></tr>
    <tr><td>方舟式扩张</td><td>人类成为星际物种续命</td><td>仍可能把意义外包给更大计划</td></tr>
  </table>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「有 AI 就行，坚持手写代码是浪漫化平庸」</p>
  <p class="rebuttal-text">若「手写」只是身份表演而无真实追问，陈默的确只是另一种虚荣；但小说把重点放在<strong>发问能力</strong>是否灭绝——当没人再问「为什么」而只问「怎么更快」，文明技术进步也可能停止在局部最优。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>短篇锚定 ChatGPT 初创夜与未来超智能，对比的是意义结构而非接口细节</li>
    <li>无忧社会最大的恐怖可能是「不再需要发问」</li>
    <li>陈默代表人类保留错误、冗余与亲手做的权利</li>
    <li>创作方式本身呼应主题：人定方向，AI 辅助，人再审定</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单（读后）：</strong></p>
  <ol>
    <li>写下一件「AI 能做得更好但你仍想自己做」的事，并说明理由</li>
    <li>与同伴讨论：你们团队的最后「非自动化」责任是什么</li>
    <li>追更《写在明天之前》合集，当作定期意义体检</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>技术叙事常问「AI 多强」；这篇小说问「人还要不要留着不会优化的那一部分自己」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');