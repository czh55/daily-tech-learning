import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'the-best-decision-i-made-in-2026.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff7ed,#fef3c7);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#c2410c,#ea580c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-amber{background:#fef3c7;color:#92400e}
.tag-green{background:#d1fae5;color:#065f46}
.tag-blue{background:#dbeafe;color:#1e40af}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #f97316}
.card h3{font-size:22px;font-weight:700;color:#c2410c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fff7ed;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#9a3412;border-left:4px solid #f97316}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fff7ed,#ffedd5);border:2px solid #fdba74;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#c2410c}
.node-mid{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#047857}
.node-high{background:linear-gradient(135deg,#e0f2fe,#bae6fd);border-color:#38bdf8;color:#0369a1}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#ea580c,#c2410c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#fff7ed;padding:12px 14px;text-align:left;font-weight:700;color:#c2410c;border-bottom:2px solid #fed7aa}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>2026 年度复盘：把健康当作底层运行环境</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-amber">科学减重</span>
  <span class="tag tag-green">饮食结构</span>
  <span class="tag tag-blue">自我管理</span>
  <span class="tag tag-amber">程序员健康</span>
</div>
<p class="subtitle">本文解决的核心问题是：长期从事 IT 的程序员如何在「不打针、不靠极端节食」的前提下，用可长期坚持的饮食与生活习惯，从体检警钟出发实现持续减重并恢复日常精力——Tony Bai 以两个多月减 20 多斤的经历说明，健康才是最值得长期投资的「运行环境」。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c2410c;margin-bottom:12px;text-align:center">减重路径：从意志力对抗到系统设计</h3>
  <div class="diagram">
    <div class="node">体检触发<br><span style="font-size:11px;font-weight:400">94.5kg·脂肪肝</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">学习营养<br><span style="font-size:11px;font-weight:400">重设计结构</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">自炊带饭<br><span style="font-size:11px;font-weight:400">代价左移</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-high">体重↓20斤<br><span style="font-size:11px;font-weight:400">精力回升</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「少吃就行」<strong>不等于</strong>科学减重——单纯控饭量导致持续饥饿，消耗意志力，难以成为可维护的生活方式。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】热量缺口 vs 饮食结构</h3>
  <p><strong>在讲什么问题：</strong>减重原理是摄入小于消耗，但执行方式决定能否坚持。</p>
  <p><strong>关键理解：</strong>比「少吃」更重要的是蛋白质、复合碳水、蔬菜纤维与油盐的平衡——让身体在不挨饿的前提下形成稳定缺口。</p>
  <p><strong>典型场景：</strong>久坐程序员、已有脂肪肝等代谢警示、不愿用药减重者。</p>
  <p><strong>边界：</strong>本文不是医疗处方；严重代谢疾病需遵医嘱，运动强度因人而异。</p>
  <p class="quote">原文：比减少食物摄入量更重要的，是重新设计自己的饮食结构。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Tony 的日常饮食组合</h3>
  <p><strong>核心思路：</strong>不打针、不挨饿、不过度运动；保证营养同时控总热量。</p>
  <p><strong>操作要点：</strong>① 蔬菜+适量坚果水果 ② 优质蛋白（鸡胸/蛋/深海鱼）③ 土豆红薯燕麦替代精制米面 ④ 低油低盐 ⑤ 饭后散步+轻量抗阻稳肌肉代谢。</p>
  <p><strong>落地：</strong>两个多月未吃大米精面，但目标是减少精制碳水而非妖魔化碳水本身。</p>
  <p class="pitfall"><strong>避坑：</strong>把「不吃主食」当成唯一指标而忽略总热量与内脏脂肪——体重数字与代谢指标都要靠后续体检验证。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】减重代价左移</h3>
  <p><strong>原则：</strong>把决策从「饭点与食欲搏斗」前移到「采购、备餐、烹饪」。</p>
  <p><strong>为什么重要：</strong>前者每天消耗意志力；后者可习惯化，执行日反而轻松。</p>
  <p><strong>怎么落地：</strong>放弃不可控油盐的食堂，自炊带饭；周末批量备餐。</p>
  <p><strong>适用边界：</strong>时间极度紧张时需用可验证的轻食外购替代，而非退回随性聚餐。</p>
</div>

<div class="card">
  <h3>【决策/选型表】减重策略怎么选</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>需长期维持</td><td>结构优化+自炊</td><td>可持续、可控油盐</td><td>单纯饿肚子</td><td>意志力不可银行化</td></tr>
    <tr><td>有脂肪肝警示</td><td>降精制碳水+关注内脏脂肪</td><td>匹配代谢目标</td><td>只盯体重秤</td><td>内脏脂肪与 BMI 不同步</td></tr>
    <tr><td>同事用药见效</td><td>借鉴动机、自定「不打针」边界</td><td>尊重个人选择</td><td>盲目跟药</td><td>副作用与复胖风险需专业评估</td></tr>
    <tr><td>脑力工作者</td><td>保睡眠+餐后不过量</td><td>下午精力明显改善</td><td>熬夜换运动时间</td><td>睡眠是另一底层依赖</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】程序员减重常见坑</h3>
  <p><strong>坑：觉得身体还能再拖</strong> — 中年健康难「重启」— 严重程度：致命。</p>
  <p><strong>坑：把技术产出置于健康之上</strong> — 身体是长期运行的 OS — 严重程度：致命。</p>
  <p><strong>坑：极端节食后报复性进食</strong> — 未建立新结构 — 严重程度：小心。</p>
  <p><strong>解法：</strong>设定阶段目标（如春节前 160 斤）+ 体检复查脂肪肝，而不只看短期数字。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】短期项目 vs 长期工程</h3>
  <table>
    <tr><th>维度</th><th>短期减重项目</th><th>长期健康工程</th><th>结论</th></tr>
    <tr><td>目标</td><td>快速掉秤</td><td>BMI+代谢+精力</td><td>后者含体检与习惯</td></tr>
    <tr><td>手段</td><td>饿/猛练</td><td>结构饮食+轻运动</td><td>可维护性决定成功率</td></tr>
    <tr><td>身份认同</td><td>做完就停</td><td>2027 继续维护</td><td>作者明确是终身工程</td></tr>
  </table>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「拼命卷技术、熬夜赶项目才是程序员正道」</p>
  <p class="rebuttal-text">AI 与项目都能重启迭代，中年身体却很难 rollback——你把屏占比给代码，下午脑雾和代谢债会直接从交付质量和职业续航里扣利息。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>体检与同伴案例是触发点，但作者选择非药物的可持续路径</li>
    <li>从节食痛苦转向营养学学习与饮食结构重设计，是坚持的关键转折</li>
    <li>自炊带饭实现「代价左移」，两个多月减重 20+ 斤且午后精力改善</li>
    <li>体重、脂肪肝与精力是不同层指标，减重是长期工程而非一次性项目</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>预约或复查体检，记录 BMI 与脂肪肝等基线</li>
    <li>列出一周蛋白/复合碳水/蔬菜组合，试跑「不减营养只减精制主食」</li>
    <li>选一个你能坚持的备餐节奏（周末批量或每日极简自炊）</li>
    <li>设定三个月可验证目标（体重区间 + 主观精力 1–5 分）</li>
    <li>把睡眠与学习/工作并列为不可随意牺牲的依赖</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>从「身体没事就先搁着」到「健康是技术生涯最底层的运行环境」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');