import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'octarine-review-iphone-script-rewrite.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0c1222,#1e1b4b);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#a78bfa,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-mobile{background:#312e81;color:#c4b5fd}.tag-content{background:#0e7490;color:#a5f3fc}.tag-wf{background:#065f46;color:#6ee7b7}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #8b5cf6}
.card h3{font-size:22px;font-weight:700;color:#c4b5fd;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#4c1d95,#6d28d9);border:2px solid #a78bfa;border-radius:14px;padding:12px 14px;text-align:center;min-width:90px;font-weight:700;font-size:11px;color:#ede9fe}
.node-em{background:linear-gradient(135deg,#0c4a6e,#0369a1);border-color:#38bdf8;color:#e0f2fe}
.arrow-sym{font-size:16px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#6d28d9,#0e7490);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
th{background:#4c1d95;padding:10px 12px;text-align:left;font-weight:700;color:#ddd6fe;border-bottom:2px solid #a78bfa}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#312e81;border:2px solid #a78bfa;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#c4b5fd;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #38bdf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#7dd3fc;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#7dd3fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#e0f2fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.hint{background:#0f172a;border-radius:8px;padding:10px 14px;font-size:14px;color:#a5b4fc;margin:8px 0}`;

const body = `
<h1>Octarine：iPhone 上用自定义指令改口播稿</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-mobile">iPhone 改稿</span>
  <span class="tag tag-content">口播 / Markdown</span>
  <span class="tag tag-wf">工作区同步</span>
</div>
<p class="subtitle">本文解决的核心问题是：在碎片化场景用手机把口播稿从「能读」磨到「能顺嘴念」——不用来回切对话 App，还能复用电脑上积累的中文改写指令，并在改前改后对比里守住事实与数字。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c4b5fd;margin-bottom:12px;text-align:center">碎片化改稿工作流</h3>
  <div class="diagram">
    <div class="node">Mac 写<br/>Markdown 初稿</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">iCloud /<br/>Git 工作区</div>
    <span class="arrow-sym">→</span>
    <div class="node">选中段落<br/>+ 斜杠指令</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">改前改后<br/>对比 Accept</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">指令存在 <code>.octarine/ai/slash_commands.json</code>，多端共用同一套「批改印章」。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#ddd6fe;font-size:16px">误解：Octarine 的 <strong>Skills</strong>（<code>.octarine/skills</code>）就是改稿入口。官方区分：<strong>Slash Commands</strong> 供写作助手改写；Skills 主要服务 Ask Octarine 跨笔记问答，别配错入口。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Octarine 解决的手机改稿痛点</h3>
  <p><strong>在讲什么：</strong>口播耗时在逐句去 AI 味、压短、口语化；作者常在路上用手机改几段回家直接录。</p>
  <p><strong>关键理解：</strong>网页 AI 对话要来回粘贴且无逐词对比；AI 输入法难管理几十条细分指令；纯 Markdown App 缺「选中即改」。</p>
  <p><strong>落地：</strong>四步——选中（含句号）→ 点自备指令 → 看 Changes 视图 → Accept / Try again / Undo。</p>
  <p><strong>边界：</strong>需 Pro + API Key；iOS 经 TestFlight 分发；改写时若用户改动选区，App 不会硬覆盖。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】iPhone 五步配置</h3>
  <p><strong>① 安装激活：</strong>Pro 邮箱领 TestFlight；License 最多 3 台设备。</p>
  <p><strong>② 工作区：</strong>Mac+iPhone 推荐 iCloud Drive 建「口播稿」；Win/Linux 用本机文件夹 + Git sync。</p>
  <p><strong>③ 接模型：</strong>Settings → AI 连 9 家内置或 Custom provider（OpenAI/Anthropic 格式）；作者常用 Gemini。</p>
  <p><strong>④ 指令：</strong>Settings → AI → Quick actions，模式选 <strong>Text selected</strong>；先建 1 条再钉 4 条常用。</p>
  <p><strong>⑤ 改写：</strong>工具栏 ✦ 写作助手，底部确认 Selection；满意 Accept，几秒内可 Undo。</p>
  <p><strong>避坑：</strong>选段务必连段尾句号一起选，避免模型补标点出「。。」类瑕疵。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】8 条可复制口播指令（节选逻辑）</h3>
  <table>
    <tr><th>分组</th><th>指令</th><th>何时用</th><th>跑完动作</th></tr>
    <tr><td>去 AI 味</td><td>去AI味·全套</td><td>公文腔/套话重</td><td>核对事实 Accept</td></tr>
    <tr><td>口语</td><td>口语·拆短句</td><td>长句念不完</td><td>默念一遍 Accept</td></tr>
    <tr><td>长短</td><td>长短·压到一半</td><td>超时需砍废话</td><td>确认要点在 Accept</td></tr>
    <tr><td>检查</td><td>检查·找AI味</td><td>只列问题不改稿</td><td>看完 Undo 回原文</td></tr>
  </table>
  <p class="hint"><strong>设计规矩：</strong>一条指令只干一件事；末尾锁「只输出正文、不改数字工具名」；补写类加「缺信息标（待补）」防编造。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】手机改稿方案</h3>
  <table>
    <tr><th>维度</th><th>Octarine 斜杠指令</th><th>外部 AI 对话</th><th>AI 输入法</th><th>结论</th></tr>
    <tr><td>切换成本</td><td>同 App 内四步</td><td>反复粘贴</td><td>低切换</td><td>高密度改段 Octarine 更省注意力</td></tr>
    <tr><td>指令可维护</td><td>JSON 版本化、40+ 分组</td><td>每次重述</td><td>难管多条</td><td>「印章化」指令可沉淀工作流资产</td></tr>
    <tr><td>对比体验</td><td>逐词 Changes 视图</td><td>整段替换</td><td>覆盖无 diff</td><td>口播要抠字眼，diff 是刚需</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】口播改写</h3>
  <p><strong>选区不含句号：</strong>模型自行补标点，出现双句号。（小心）</p>
  <p><strong>一条指令包办多件事：</strong>模型大改面目全非，难 Accept。（小心）</p>
  <p><strong>混淆 Skills 与 Slash：</strong>改稿命令建错位置不生效。（致命）</p>
  <p><strong>未锁输出格式：</strong>模型加「以下是修改版本」废话，念稿前还得删。（小心）</p>
</div>

<div class="card">
  <h3>【决策/选型表】什么场景值得上 Octarine</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不必上</th></tr>
    <tr><td>口播/短视频稿多端打磨</td><td>iCloud 工作区 + 快捷指令</td><td>与 Mac 初稿无缝</td><td>纯长文一次性改完</td></tr>
    <tr><td>大量自定义中文 prompt</td><td>slash_commands.json</td><td>电脑手机同源</td><td>偶发问 AI 一句</td></tr>
    <tr><td>只要听写不过改</td><td>AI 输入法可能够用</td><td>成本低</td><td>需要 diff 与事实锁</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】指令像刻好的批改印章</h3>
  <p><strong>原则：</strong>把反复口头交代模型的规矩写成斜杠指令，选中段落「盖一下」，而不是每次重新谈判。</p>
  <p><strong>落地：</strong>1→4→8 条渐进：先「去AI味·全套」跑通 3 段，再钉全套/拆短句/压一半/像聊天四键。</p>
  <p><strong>边界：</strong>模型非确定性，关键数字与功能表述改完仍要人眼过；检查类指令用 Undo 保持原文。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：免费记事 + 云端大模型对话派</p>
  <p class="rebuttal-text">为改口播单独买 Pro、配 API、维护几十条 JSON 指令是过度工程，手机上一键「润色」够快够省钱。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Octarine 把「选中段落 + 自备中文指令 + 改前改后」搬到 iPhone，填补碎片化口播润色场景。</li>
    <li>工作区级 <code>slash_commands.json</code> 让 Mac 积累的改写规则在手机上即点即用。</li>
    <li>8 条示例指令体现「一事一令、锁输出、防编造」的口播 prompt 设计法。</li>
    <li>Slash Commands 与 Skills 分工不同，配错入口是常见踩坑。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>用 iCloud 建口播工作区，先配 1 条「去AI味·全套」跑通 Accept/Undo。</li>
    <li>把最常用的 4 条钉到 Quick actions，选段务必含句号。</li>
    <li>从文末 8 条复制 prompt，按分组逐步扩展到完整库。</li>
    <li>数字、工具名改完默念一遍；疑点用「检查·找AI味」列清单后 Undo。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>手机改口播不是「小号的聊天框」，而是可版本化、可对比、可复用指令的流水线最后一环。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');