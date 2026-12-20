import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'artex-go-autonomous-ai-penetration-testing.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#f97316,#ef4444);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-red{background:#450a0a;color:#fecaca}
.tag-orange{background:#431407;color:#fed7aa}
.tag-blue{background:#1e3a5f;color:#93c5fd}
.tag-green{background:#14532d;color:#bbf7d0}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.3);border-left:5px solid #f97316}
.card h3{font-size:22px;font-weight:700;color:#fb923c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.card .highlight{background:#334155;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#e2e8f0;border-left:4px solid #f97316}
.card .pitfall{background:#450a0a;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#fecaca;border-left:4px solid #ef4444}
.card .quote{background:#0f172a;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#94a3b8;border:1px dashed #475569;font-style:italic}
.map{background:#1e293b;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.3)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#431407,#7c2d12);border:2px solid #ea580c;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#fed7aa}
.arrow-sym{font-size:16px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#c2410c,#9a3412);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#334155;padding:12px 16px;text-align:left;font-weight:700;color:#fb923c;border-bottom:2px solid #475569}
td{padding:12px 16px;border-bottom:1px solid #475569;color:#cbd5e1;vertical-align:top}
.correction{background:#422006;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fcd34d;margin-bottom:8px}
.rebuttal{background:#4c0519;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#f9a8d4;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#f472b6;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#fce7f3}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#334155;padding:2px 6px;border-radius:4px;color:#fbbf24}`;

const body = `
<h1>ARTEX：Go 驱动的 AI 自主渗透测试</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-red">多 Agent</span>
  <span class="tag tag-orange">双图记忆</span>
  <span class="tag tag-blue">证据链</span>
  <span class="tag tag-green">私有化部署</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何让 LLM 不止「调一次 Nmap」，而是像团队一样持续规划、探索、取证并验证——ARTEX 用 Planner/Worker、Asset/Exploration 双图、事件驱动循环与 PoE 证据绑定，在 Go 工程里把自主渗透做成可审计的长期任务；防守拆解则提示：攻击技术未必更新，但操作节奏可从约 23.9 秒缩到约 1.4 秒。</p>

<div class="map">
  <h3 style="font-size:20px;color:#fb923c;margin-bottom:12px;text-align:center">自主渗透的「身体」与「头脑」分工</h3>
  <div class="diagram">
    <div class="node">用户授权目标</div>
    <span class="arrow-sym">→</span>
    <div class="node">Planner<br><span style="font-size:10px;font-weight:400">拆 Intent</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">Worker 队列<br><span style="font-size:10px;font-weight:400">工具执行</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">双图 + 证据<br><span style="font-size:10px;font-weight:400">状态演进</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fcd34d;font-size:16px">ARTEX 不是自训安全大模型，也不是「ChatGPT + 工具名列表」——它是<strong>编排平台</strong>：模型可换，调度、沙盒、持久化与护栏由 Go 代码掌控（Body vs Mind）。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Planner / Worker 如何解耦「想得远」与「干得稳」</h3>
  <p><strong>在讲什么问题：</strong>单体 Agent 上下文越滚越大，一次崩溃或幻觉会拖死整次测试。</p>
  <p><strong>核心机制：</strong>Planner 读任务状态→产出多个 Intent 入队；Worker 领单、调 Nmap/Nuclei 等、写回结果；队列 + 状态图变化再唤醒 Planner。</p>
  <p><strong>落地：</strong>自建 Agent 系统时，把「全局策略」与「工具副作用」分到不同进程/角色，避免把所有历史塞进同一 prompt。</p>
  <p class="quote">原文：Planner 并不直接承担所有工作，而是负责理解目标、分析当前状态、拆分任务。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Asset Graph 与 Exploration Graph</h3>
  <p><strong>在讲什么问题：</strong>跨任务要记住「世界里有什么」，单任务又要记住「我是怎么推到这个结论的」。</p>
  <p><strong>关键理解：</strong>Asset Graph 管目标资产关系（主机、服务、凭据线索）；Exploration Graph 管一次探索的推理链；数据结构由确定性代码维护，LLM 只观察与决策。</p>
  <p><strong>边界：</strong>图再漂亮也不能替代 Scope Gate——未授权资产不应被自动纳入攻击面。</p>
  <p class="pitfall"><strong>避坑：</strong>让模型直接改图结构易脏写；应固定 schema + 校验再落库（PostgreSQL）。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】扫描器 vs ARTEX 类自主平台</h3>
  <table>
    <tr><th>维度</th><th>传统扫描器</th><th>ARTEX 式自主系统</th><th>差异要点</th></tr>
    <tr><td>任务形态</td><td>一次性跑完出报告</td><td>长时间事件驱动循环</td><td>后者靠状态机持续推进</td></tr>
    <tr><td>知识</td><td>结果列表</td><td>双图 + 持久化</td><td>支持多 Worker 并行与回溯</td></tr>
    <tr><td>结论可信度</td><td>工具输出即真理</td><td>Evidence + Retester</td><td>防 LLM 幻觉进报告</td></tr>
    <tr><td>模型绑定</td><td>通常无</td><td>Model-agnostic</td><td>推理服务可热替换</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】Evidence-backed Findings 与 Autonomy with Brakes</h3>
  <p><strong>操作要点：</strong>MITM 代理录制流量→发现必须绑定 PoE（请求/响应等）→Retester 复测；Scope Gate、人工审批、沙盒限制工具与目标范围。</p>
  <p><strong>选型条件：</strong>企业红队/授权渗透需要可审计交付物时，应采用证据链；纯探索性 CTF 可放宽，但生产事故风险上升。</p>
  <p class="highlight"><strong>防守视角：</strong>拆解报告称 AI 未发明大量新技法，但操作间隔从约 23.9s 降至约 1.4s（约 17 倍）——防御不能再只靠封 IP/拦工具签名。</p>
</div>

<div class="card">
  <h3>【决策/选型表】防御方响应节奏升级</h3>
  <table>
    <tr><th>场景</th><th>旧做法</th><th>新优先级</th><th>为什么</th></tr>
    <tr><td>横向移动检测</td><td>静态 IOC 黑名单</td><td>身份与行为异常</td><td>攻击自动化后 IOC 时效极短</td></tr>
    <tr><td>凭据</td><td>长期 API Key</td><td>短期凭据 + 自动轮换</td><td>机器速度放大泄露窗口</td></tr>
    <tr><td>响应</td><td>人工研判后封禁</td><td>自动化遏制剧本</td><td>人类反应环慢于 Agent 环</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】Body vs Mind 的企业 Agent 范式</h3>
  <p><strong>原则：</strong>Go 后端管调度、队列、embed 前端、DB——这是「身体」；LLM 是可随时更换的「头脑」。</p>
  <p><strong>怎么落地：</strong>安全/运维类 Agent 优先投资执行环境隔离与审计日志，而非追逐单一最强模型。</p>
  <p><strong>边界：</strong>Human-in-the-loop 不是摆设——高危 Intent 必须能暂停等待审批（NotchNook 类产品解决的是同类「批准 UX」问题）。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「加更多安全工具集成就够了」</p>
  <p class="rebuttal-text">若缺 Planner 分解、缺图状态与证据绑定，只是把「慢人工」换成「快幻觉」——速度上去后错误结论会更早写入报告，红队信誉与蓝队误报同时受伤。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>ARTEX 代表自主安全测试从「工具脚本」走向「多 Agent + 持久状态 + 证据链」工程体系</li>
    <li>双图分离资产世界与探索推理，是长时间任务可恢复的关键</li>
    <li>防守侧核心威胁是<strong>执行节奏</strong>而非全新 0day 洪水</li>
    <li>Go 栈适合承载调度、沙盒与审计——与「模型无关」战略一致</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>读 Unsupervised Learning 防守拆解，对照自家 SIEM 检测延迟</li>
    <li>审计长期凭据与静态封禁规则，补行为基线</li>
    <li>若做 Agent 平台：拆分 Planner/Worker 进程与审批闸门</li>
    <li>仅在书面授权范围内试玩自托管 ARTEX，勿扫公网未知目标</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>安全竞赛的瓶颈从「会不会用 Nuclei」转向「机器决策环有多快、证据是否可复核」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');