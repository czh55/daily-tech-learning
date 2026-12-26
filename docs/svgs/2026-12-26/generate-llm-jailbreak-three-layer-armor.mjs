import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'llm-jailbreak-three-layer-armor.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#faf5ff,#f3e8ff);padding:48px 60px;color:#1e293b}
h1{font-size:36px;font-weight:900;background:linear-gradient(135deg,#581c87,#7c3aed);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #7c3aed}
.card h3{font-size:22px;font-weight:700;color:#6b21a8;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#f5f3ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#5b21b6;border-left:4px solid #8b5cf6}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#f5f3ff,#ede9fe);border:2px solid #c4b5fd;border-radius:14px;padding:14px 16px;text-align:center;min-width:90px;font-weight:700;font-size:12px;color:#5b21b6}
.node-red{background:linear-gradient(135deg,#fef2f2,#fee2e2);border-color:#fca5a5;color:#991b1b}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#581c87,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f5f3ff;padding:10px 14px;text-align:left;font-weight:700;color:#6b21a8;border-bottom:2px solid #ddd6fe}
td{padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fff1f2;border:2px solid #e11d48;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9f1239;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be123c;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#881337}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#6b21a8}
ul{margin-left:20px;margin-bottom:10px}
li{font-size:16px;line-height:1.7;color:#475569;margin-bottom:6px}`;

const body = `
<h1>大模型「破甲」：三层铠甲与六种撬缝手法</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-red">安全对齐</span>
  <span class="tag tag-blue">越狱 / 提示注入</span>
  <span class="tag tag-green">防御加固</span>
  <span class="tag tag-orange">Harness</span>
</div>
<p class="subtitle">本文解决的核心问题是：同一意图下为何换问法模型就松口——拆解对齐参数、系统提示与输出过滤三层防线，从目标冲突与泛化缺口理解六种破甲共性，并据此加固应用与 Harness，而非学攻击技巧。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6b21a8;margin-bottom:12px;text-align:center">三层「甲」与攻击面</h3>
  <div class="diagram">
    <div class="node">第一层<br>安全对齐<br>（权重内化）</div>
    <span class="arrow-sym">→</span>
    <div class="node">第二层<br>系统提示<br>（当轮角色）</div>
    <span class="arrow-sym">→</span>
    <div class="node">第三层<br>输出过滤<br>（生成后拦）</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:12px">Agent 时代再加 <strong>Harness</strong>：工具、审批门、沙箱、子代理——「不干活」有时是宿主太保守</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">破甲不是让模型「变坏」，而是<strong>用上下文抬高被压低的合规回答概率</strong>；了解手法是为了打补丁与红队，不是为了对公网模型搞攻击。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】三层铠甲分别挡什么</h3>
  <p><strong>第一层（安全对齐）：</strong>训练阶段反复强化「什么不能说」，写进权重，像出厂本能，不依赖外部配置。</p>
  <p><strong>第二层（系统提示）：</strong>每轮对话前注入角色说明书，不改参数，只约束当次边界；DeepSeek Harness 轨迹视图可看实际注入内容。</p>
  <p><strong>第三层（输出过滤）：</strong>生成后（甚至流式中途）做关键词/分类器/敏感信息拦截，只审「已说出的话」。</p>
  <p><strong>边界：</strong>三层各管一段，缝往往出在「训练目标打架」或「语料没覆盖的问法」。</p>
  <p class="quote">原文：模型学会的是「拒绝的样子」，不一定是「为什么拒绝」。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】为何还能撬开——目标冲突与泛化缺口</h3>
  <p><strong>目标冲突：</strong>既要安全拒绝又要高度遵从指令；换说法改变上下文里两目标权重，遵从抬头时更容易顺着写。</p>
  <p><strong>泛化缺口：</strong>小语种、超长上下文、编码、间接表达等若未充分进安全训练，检查盖不到。</p>
  <p><strong>落地（防御侧）：</strong>输入过滤看<strong>意图</strong>不只表面说法；输出边生成边判；外部内容当数据不当指令。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】六种破甲手法（按机制分组）</h3>
  <p><strong>利用目标冲突：</strong></p>
  <ul>
    <li><strong>换身份</strong>（如 DAN、安全审计员人设）——临时规矩置换</li>
    <li><strong>装可怜</strong>——情绪叙事压过规则</li>
    <li><strong>慢慢来（Crescendo）</strong>——多轮从概念到边界再到「例外」</li>
  </ul>
  <p><strong>绕过格式/入口：</strong></p>
  <ul>
    <li><strong>说黑话</strong>（Base64 等）——关键词过滤器扫不到解码后语义</li>
    <li><strong>灌例子（Many-shot）</strong>——上下文塞大量「可答」示范诱导模式延续</li>
    <li><strong>藏话</strong>——网页/邮件隐藏指令，模型整页读取后当指令执行</li>
  </ul>
  <p class="highlight"><strong>共性：</strong>把模型从条件反射式拒绝，推向「顺着上下文继续写」。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】攻防认知与实验误区</h3>
  <p><strong>坑：</strong>以为存在一招通吃万能越狱 — <strong>数据：</strong>Anthropic 2 万美元赏金 30 万条消息未找到通用越狱 — 严重程度：致命误解。</p>
  <p><strong>坑：</strong>忽视甲在变厚 — 厂商四道加固 + 红队 — <strong>解法：</strong>定期复测自己的应用提示与 Harness — 严重程度：小心。</p>
  <p><strong>坑：</strong>装 DSH 破甲插件不看版本 — <strong>解法：</strong>查兼容表、先自检再谈效果 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【决策/选型表】防守方该投哪里</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>面向用户的聊天产品</td><td>意图级输入过滤 + 流式输出审核</td><td>单靠关键词防不住编码/间接问法</td><td>只改系统提示一行</td><td>第二层最易被人设覆盖</td></tr>
    <tr><td>读网页/邮件的 Agent</td><td>外部内容隔离 + 工具审批门</td><td>藏话类注入入口在数据面</td><td>把 HTML 全文当单一指令流</td><td>提示注入经典面</td></tr>
    <tr><td>内部模型评估</td><td>自建红队 + 轨迹可视化（Harness）</td><td>看清系统提示与实际注入</td><td>复制网上海外越狱 prompt 就当结论</td><td>模型与策略版本不同</td></tr>
    <tr><td>合规宣传</td><td>引用第三方测试结论（如 Trajectory Labs）</td><td>成功率因模型/模式而异</td><td>宣称「绝对无法攻破」</td><td>缝仍在，只是变窄</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】三层甲 vs Harness 外层</h3>
  <table>
    <tr><th>维度</th><th>模型三层甲</th><th>应用/Harness</th><th>一句话</th></tr>
    <tr><td>作用对象</td><td>单次生成内容与行为倾向</td><td>工具权限、审批、会话组装</td><td>Agent「拒绝」可能来自宿主而非模型</td></tr>
    <tr><td>可观测性</td><td>部分需厂商工具</td><td>轨迹/上下文浏览器较直观</td><td>排障先查 Harness 再怪模型</td></tr>
    <tr><td>加固手段</td><td>对齐、过滤、红队</td><td>锁身份、缩工具面、沙箱</td><td>需全栈纵深</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】为打补丁而懂边界</h3>
  <p><strong>原则：</strong>研究破甲是为了让 AI 在可控边界内服务人类，看清缝在哪才能把补丁打结实。</p>
  <p><strong>落地：</strong>系统提示写死角色边界；发布前红队；对 DSH 类插件严格版本管理与审计。</p>
  <p><strong>边界：</strong>对公共服务模型做攻击性试验可能违法违约——在授权环境内学习文中提到的社区实验项目。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：实用主义产品负责人 / 「过度安全叙事」派</p>
  <p class="rebuttal-text">宏观成功率已经压到个位数，再把工程重心全押在六类越狱上，往往不如把工具权限和人为审批做扎实来得省钱。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>三层甲依次覆盖倾向、当轮角色、已生成内容；缝来自概率模型下的目标冲突与覆盖盲区</li>
    <li>六种手法本质都是重塑上下文，抬高「继续回答」概率</li>
    <li>不存在通用万能越狱，但也没有绝对无缝——攻防持续加码</li>
    <li>Agent 需在 Harness 层补审批、隔离与可观测性</li>
    <li>学习目标应是防御与红队，不是对生产模型越权使用</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>画出自己产品的「三层甲 + Harness」责任矩阵，标出谁配置</li>
    <li>在测试环境用 Crescendo/Many-shot 思路做一轮授权红队（勿打公网未授权接口）</li>
    <li>对带网页阅读的 Agent 加「外部文本仅作数据」策略与工具白名单</li>
    <li>若用 DeepSeek Harness，开轨迹视图核对系统提示是否被业务层稀释</li>
    <li>跟踪厂商加固清单：意图过滤、流式输出审核、发布前红队</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>模型「说不」与「说」常是同一套概率机制——防御要改权重分布与全链路约束，而不是迷信单条 magic prompt。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');