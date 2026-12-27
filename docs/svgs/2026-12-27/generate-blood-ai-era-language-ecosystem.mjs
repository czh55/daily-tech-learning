import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-ai-era-language-ecosystem.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff1f2,#ffe4e6);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#881337,#be123c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-red{background:#ffe4e6;color:#9f1239}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #be123c}
.card h3{font-size:22px;font-weight:700;color:#9f1239;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fff1f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#9f1239;border-left:4px solid #f43f5e}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ffe4e6,#fecdd3);border:2px solid #fda4af;border-radius:14px;padding:14px 18px;text-align:center;min-width:90px;font-weight:700;font-size:13px;color:#9f1239}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#881337,#be123c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#fff1f2;padding:12px 16px;text-align:left;font-weight:700;color:#9f1239;border-bottom:2px solid #fecdd3}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#f1f5f9;border:2px solid #64748b;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#334155;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#475569;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#1e293b}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#9f1239}`;

const body = `
<h1>开源不到一周，Blood 编程语言就杀进全球前100！</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-red">Blood</span>
  <span class="tag tag-blue">PLDB</span>
  <span class="tag tag-green">AI Coding</span>
  <span class="tag tag-purple">生态建设</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 AI Agent 可并行生成教程、库和应用的时代，一门 Pre-alpha 新语言如何在不到一周内同时冲上 PLDB Top 100 并长出多层社区基础设施——以及这些信号与真实成熟度之间该留多少折扣。</p>

<div class="map">
  <h3 style="font-size:20px;color:#9f1239;margin-bottom:12px;text-align:center">AI 时代语言生态建设闭环</h3>
  <div class="diagram">
    <div class="node">开源编译器<br>v0.0.19+</div>
    <span class="arrow-sym">→</span>
    <div class="node node-blue">PLDB 可观测<br>排名 #85</div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">社区并行层<br>书/课/库/应用</div>
    <span class="arrow-sym">→</span>
    <div class="node">Agent 参与<br>文档·实现·测试</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:8px">传统需数年的教程→库→应用链条，被 Agent 同时推进多个层次</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">PLDB 第 85 名 ≠ 全球开发者数量前五；Blood Tools 展示的 <strong>1,189 项目/3,343 万行</strong> 是目录统计口径，含测试与 vendored，不等于可上线产品数。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】PLDB 排名到底量什么</h3>
  <p><strong>在讲什么问题：</strong>新语言如何被外界「看见、比较、研究」而不只是 GitHub Star。</p>
  <p><strong>关键理解：</strong>PLDB 综合用户规模、岗位、影响力、语言谱系与可测量指标；Blood 记录 84 项指标，更像综合影响力索引。</p>
  <p><strong>关系：</strong>上榜说明讨论度与结构化条目出现，不能替代生产采用率审计。</p>
  <p><strong>落地：</strong>跟踪 <a href="https://pldb.com">PLDB</a> 条目变化时，对照真实 issue、breaking change 与审计状态。</p>
  <p><strong>边界：</strong>不适合作为选型唯一依据；适合作为「生态是否开始被建档」的早期信号。</p>
  <p class="quote">原文：PLDB 排名并不等于真实开发者数量，也不能直接代表语言成熟度。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】一周社区六类基础设施速览</h3>
  <p><strong>学习：</strong>The Book of Blood（16 章规划）、Blood Institute、Blood Tools（48 交互课 + Playground）。</p>
  <p><strong>对比：</strong>blood-vs-rust.vercel.app 系统化 Rust/Blood 差异。</p>
  <p><strong>索引：</strong>Blood Watch（ExtraBinoss）与 blood.tools Ecosystem Explorer；官方 blood-watch 仓库追踪器亦用 Blood 编写。</p>
  <p><strong>库：</strong>btorrent、mongo.blood、bson.blood、discord.blood 等早期第三方库。</p>
  <p><strong>应用：</strong>napkin-canvas、Bloodcraft、soundloop、Vampi、blood-browser 等跨桌面/游戏/Agent 方向。</p>
  <p><strong>官方迭代：</strong>v0.0.19 发布后数日内连推至 v0.0.25，含 Windows 包、CLI、API-diff 基线等。</p>
  <p class="highlight"><strong>操作：</strong>评估生态时按「学习入口→对比资料→可搜仓库→可装依赖→可跑应用」五层逐项打勾，而非只看 Star。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】被热度带偏的三种误判</h3>
  <p><strong>坑：</strong>把 PLDB/目录行数当生产成熟度 — <strong>原因：</strong>统计含生成与重复仓库 — <strong>解法：</strong>挑 2–3 库做依赖审计与 API 稳定性检查 — 严重程度：致命。</p>
  <p><strong>坑：</strong>忽略 Pre-alpha 破坏性变更 — <strong>原因：</strong>v0.0.24→25 仍有回归修复 — <strong>解法：</strong>锁版本、读 release note — 严重程度：致命。</p>
  <p><strong>坑：</strong>假设 AI 生成即安全 — <strong>原因：</strong>所有权缺口、密码学/TLS 未独立审计 — <strong>解法：</strong>安全敏感路径延后 — 严重程度：致命。</p>
</div>

<div class="card">
  <h3>【决策/选型表】你该不该现在入局 Blood 生态</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>研究下一代系统语言设计</td><td>读 Book + 对比站 + 小 demo</td><td>类型化 Effects、验证工具链是议题焦点</td><td>直接押注核心业务</td><td>API 与借用检查仍演进</td></tr>
    <tr><td>用 Agent 快速造轮子练手</td><td>Playground + 社区模板</td><td>AI 压缩文档/测试/发布链路</td><td>无审查地上生产依赖</td><td>第三方库多为早期</td></tr>
    <tr><td>Rust 团队评估迁移成本</td><td>读 Tony 对比文 + blood-vs-rust</td><td>生命周期/needs/fails 差异可量化</td><td>幻想「无生命周期=无约束」</td><td>仍有 view 与 live_view 规则</td></tr>
    <tr><td>投资/对标竞品语言</td><td>看 PLDB + 官方发布节奏</td><td>影响力建档速度快</td><td>仅看排名叙事</td><td>指标≠采用</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】传统语言冷启动 × AI 加速冷启动</h3>
  <table>
    <tr><th>维度</th><th>传统路径</th><th>Blood 首周现象</th><th>一句话</th></tr>
    <tr><td>教程/书</td><td>数年积累</td><td>独立 Book、48 课平台</td><td>Agent 降低作者启动成本</td></tr>
    <tr><td>第三方库</td><td>核心稳定后扩散</td><td>协议/DB/IM 库齐发</td><td>生成+修编译快，质量参差</td></tr>
    <tr><td>应用验证</td><td>Hello World 为主</td><td>游戏/OS/浏览器探索</td><td>想象力先行，维护未知</td></tr>
    <tr><td>竞争维度</td><td>语法/性能/生态</td><td>+「人机共建生态效率」</td><td>AI 时代新增评价轴</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】关注「建设速度」而非单点排名</h3>
  <p><strong>原则：</strong>语言竞争的一部分变成「人与 Agent 能否共同扩展生态」；Blood 是观察样本，不是胜利宣告。</p>
  <p><strong>落地：</strong>每周抽查官方 changelog、一个社区库、一个应用的 issue 活跃度；用清单区分「能跑」与「能托付」。</p>
  <p><strong>边界：</strong>Kit Langton 自托管故事说明工程仍靠人设计；AI 放大产能，不替代安全与语义正确性。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：成熟语言维护者 / 「生态需要时间发酵」派</p>
  <p class="rebuttal-text">一周刷出的教程与仓库大多是 Agent 速写与重复脚手架，没有十年积淀的调试器、招聘池与审计文化，PLDB 第 85 名换不来你愿意背的安全债。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood 开源约一周进入 PLDB Top 100，同时出现书、课、对比站、生态目录与多类应用</li>
    <li>AI Coding 压缩了「文档—库—应用」多层建设周期，官方工具链也在高频迭代</li>
    <li>数量与排名都是信号，不能替代 Pre-alpha 风险：API 变动、借用缺口、未审计加密栈</li>
    <li>新评价维度：语言是否利于人与 Agent 共同维护生态</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>浏览 The Book of Blood 与 blood.tools Playground，跑通最小示例</li>
    <li>打开 blood-vs-rust 对比站，列出与你 Rust 经验冲突的 3 个设计点</li>
    <li>在 Ecosystem Explorer 选 1 库 + 1 应用，看最近 commit 与 issue</li>
    <li>记录当前锁定版本（如 v0.0.25）与已知 breaking 区间</li>
    <li>若用 Agent 贡献社区项目，强制加属性测试/审查清单，勿跳安全审计</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>语言生态「十年苦练」不再是唯一剧本——但若把速度当成成熟度，你会在第一个 API 重置时付出代价。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');