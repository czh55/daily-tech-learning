import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'seedance-26-metro-action-short.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#a78bfa,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-purple{background:#3b0764;color:#e9d5ff}
.tag-cyan{background:#164e63;color:#a5f3fc}
.tag-pink{background:#500724;color:#fbcfe8}
.tag-amber{background:#451a03;color:#fde68a}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.3);border-left:5px solid #a78bfa}
.card h3{font-size:22px;font-weight:700;color:#c4b5fd;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.card .highlight{background:#334155;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#e2e8f0;border-left:4px solid #38bdf8}
.card .pitfall{background:#450a0a;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#fecaca;border-left:4px solid #ef4444}
.card .quote{background:#0f172a;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#94a3b8;border:1px dashed #475569;font-style:italic}
.map{background:#1e293b;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.3)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#312e81,#4c1d95);border:2px solid #a78bfa;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#e9d5ff}
.arrow-sym{font-size:16px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#6d28d9,#0284c7);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#334155;padding:12px 16px;text-align:left;font-weight:700;color:#c4b5fd;border-bottom:2px solid #475569}
td{padding:12px 16px;border-bottom:1px solid #475569;color:#cbd5e1;vertical-align:top}
.correction{background:#422006;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fcd34d;margin-bottom:8px}
.rebuttal{background:#4c0519;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#f9a8d4;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#f472b6;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#fce7f3}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>Seedance 2.6：30 秒地铁动作戏实测</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-purple">Seedance 2.6</span>
  <span class="tag tag-cyan">AIGC 视频</span>
  <span class="tag tag-pink">原生音画</span>
  <span class="tag tag-amber">火山引擎</span>
</div>
<p class="subtitle">本文解决的核心问题是：在动作戏长期是 AI 视频短板的前提下，Seedance 2.6 的高动态、电影感与指令遵循能否支撑创作者用分镜式提示词直出 30 秒可看的打斗短片，以及相对 2.5 与竞品值得怎样的投入策略。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c4b5fd;margin-bottom:12px;text-align:center">从提示词到成片的创作链</h3>
  <div class="diagram">
    <div class="node">分镜提示词<br>+ 负面词</div>
    <span class="arrow-sym">→</span>
    <div class="node">Seedance 2.6<br>720P 起</div>
    <span class="arrow-sym">→</span>
    <div class="node">动作顿挫<br>镜头跟拍</div>
    <span class="arrow-sym">→</span>
    <div class="node">原生对白<br>打斗音效</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fcd34d;font-size:16px">升级重点不是「分辨率数字变大」，而是<strong>高动态武打可读性、空间一致性、音画同出</strong>；取消样片模式意味着试错成本上升，但成片下限也抬高。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Seedance 2.6 三大升级方向</h3>
  <p><strong>在讲什么问题：</strong>以往 AI 打戏易滑冰式匀速、穿模、镜头一换人就变脸，创作者只能绕开动作戏。</p>
  <p><strong>关键理解：</strong>① 高动态：起势/出招/击打停顿可辨 ② 画面美感：透视与影调跨镜头统一 ③ 指令遵循：复杂分镜与负面约束更稳。</p>
  <p><strong>典型场景：</strong>短视频剧情、武侠/都市对抗、需要一镜跟拍的长窄空间（地铁车厢）。</p>
  <p><strong>边界：</strong>字幕/UI 文字仍会乱码；长叙事仍要拆段；精确「停 2 秒、机位再低一点」仍靠抽卡。</p>
  <p class="quote">原文：Seedance 2.6 集中升级了高动态表现、画面美感、指令遵循三个长期被诟病的方向；起步分辨率从 480P 提到 720P，样片模式取消。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】地铁动作戏提示词工程</h3>
  <p><strong>核心思路：</strong>用 0–30 秒分镜表锁定时序，每 0.8–1.2 秒一个动作节拍；宗师虚影领先 0.3–0.5 秒再跟主角招式，避免糊成鬼影。</p>
  <p><strong>操作步骤：</strong>① 写 3D 电影感场景基调（冷色地铁、手持跟拍）② 分段写 0–3s、3–7s… 每段谁出手、镜头运动 ③ 负面词禁止虚影晚于动作、真人脸、血腥与慢节奏站桩 ④ 对比 2.5 同题材检查肢体与道具一致性。</p>
  <p><strong>落地亮点（作者实测）：</strong>过肩摔后有双方调整停顿；镜头跟人物走且座椅行李位置不乱；对白呼喝与掌声原生同步，无需后期对口型。</p>
  <p class="pitfall"><strong>避坑：</strong>结尾字幕仍可能夹语义不明杂字；语言控制不稳时开场对白可能变英文——重要台词要在负面词或分镜里重复强调中文。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Seedance 2.5 Flash vs 2.6（打戏维度）</h3>
  <table>
    <tr><th>维度</th><th>2.5 Flash</th><th>2.6</th><th>结论</th></tr>
    <tr><td>动作节奏</td><td>偏慢、焦灼感弱</td><td>顿挫、组合技可读</td><td>打戏题材优先 2.6</td></tr>
    <tr><td>道具稳定</td><td>金箍棒曾变两根</td><td>关键招式轮廓清晰</td><td>高速戏更看重 2.6</td></tr>
    <tr><td>音频</td><td>原生语音易混乱</td><td>与画面同生成</td><td>短剧省事</td></tr>
    <tr><td>试错</td><td>曾有样片模式</td><td>720P 起步无样片</td><td>预算与迭代次数要重估</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】创作者何时押注 Seedance 2.6</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>慎用</th><th>为什么</th></tr>
    <tr><td>30s 内武打/追逐</td><td>2.6 + 细分镜</td><td>作者称「终于能打了」</td><td>纯氛围慢镜头</td><td>2.6 优势在动态而非静帧</td></tr>
    <tr><td>需大量改字幕招牌</td><td>后期修字或等 3.0</td><td>生成文字仍是老毛病</td><td>指望一次生成准确 UI</td><td>模型能力未覆盖</td></tr>
    <tr><td>3 分钟以上长片</td><td>拆段 + 手工衔接</td><td>单段时长仍有限</td><td>一提示词直出长片</td><td>叙事连贯要人工</td></tr>
    <tr><td>精细镜头时长控制</td><td>多轮抽卡 + 参考素材</td><td>精确机位尚未完全听话</td><td>单机位像传统分镜表</td><td>仍需概率探索</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】实测残留问题</h3>
  <p><strong>坑：字幕乱入无关字</strong> — 原因：视频内文字生成弱 — 解法：成片后替换字幕轨 — 严重程度：小心。</p>
  <p><strong>坑：台词语言漂移</strong> — 原因：多语言混合训练 — 解法：分镜标明中文对白并写负面「不要英文开场」 — 严重程度：小心。</p>
  <p><strong>坑：无样片直接 720P 烧积分</strong> — 原因：产品策略调整 — 解法：先用短分镜试 5–10 秒再扩 30 秒 — 严重程度：可预算化。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】门槛从「能生成」到「会讲故事」</h3>
  <p><strong>原则：</strong>工具站到能打之后，竞争力回到创意与分镜设计，而非比谁更会抽第一张卡。</p>
  <p><strong>怎么落地：</strong>把脑海镜头写成带时间码的导演稿 + 负面词清单；用打戏当验收基准（最难骨头）。</p>
  <p><strong>对 3.0 的期待：</strong>更长单段、可控画面文字、更听话的镜头语言（作者推测春节前后）。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「官方与李连杰宣传片才算数，用户提示词不可复现」</p>
  <p class="rebuttal-text">作者用公开可用的分镜提示词在地铁狭长场景完成跟拍打斗并指出具体瑕疵，说明能力已下探到创作者工作流，只是文字与语言控制仍需后期兜底。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Seedance 2.6 在动作顿挫、空间跟拍、原生音画三方面显著改善 AI 打戏可用性</li>
    <li>720P 起步与取消样片抬高成本，但减少「废片率」的下限焦虑</li>
    <li>分镜 + 负面词 + 虚影先行时序是可控性的关键杠杆</li>
    <li>文字、长片、精确镜头仍是明显短板，3.0 才有望补齐</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>挑一个一直不敢做的动作镜头，按作者结构写 30 秒分镜表</li>
    <li>用同题材对比 2.5 与 2.6，记录肢体与音频差异</li>
    <li>成片计划独立字幕轨，不依赖模型内嵌文字</li>
    <li>关注火山引擎 Force 大会后续 Seedance 3.0 单段时长与文字能力</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>AI 视频竞赛焦点从「能不能出片」转向「高难度镜头能否稳定交付 + 创作者是否愿意写导演级提示词」。 </p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');