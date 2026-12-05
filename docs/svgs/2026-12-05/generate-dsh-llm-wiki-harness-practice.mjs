import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'dsh-llm-wiki-harness-practice.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#38bdf8,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-dsh{background:#1e3a8a;color:#93c5fd}.tag-wiki{background:#064e3b;color:#6ee7b7}.tag-practice{background:#7c2d12;color:#fdba74}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#1e3a5f,#312e81);border:2px solid #818cf8;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#e0e7ff}
.node-em{background:linear-gradient(135deg,#134e4a,#115e59);border-color:#2dd4bf;color:#ccfbf1}
.arrow-sym{font-size:18px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#0369a1,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#1e3a8a;padding:10px 12px;text-align:left;font-weight:700;color:#bfdbfe;border-bottom:2px solid #3b82f6}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #3b82f6;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#93c5fd;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>DSH 接入 LLM Wiki 实操篇</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-dsh">DeepSeek Harness</span>
  <span class="tag tag-wiki">LLM Wiki</span>
  <span class="tag tag-practice">安装 + 全流程</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何用一段自然语言让 DSH 自读 llm-wiki.net / GitHub 完成 Skill 安装，再借 <code>/wiki</code> 命令或对话驱动 init→ingest→compile→query，并以 model-reports 与 agent-architectures 两个 topic 走通人工智能知识库闭环（界面化留待下篇）。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">实操闭环</h3>
  <div class="diagram">
    <div class="node">DSH 安装<br/>LLM Wiki</div><span class="arrow-sym">→</span>
    <div class="node-em">init<br/>主题</div><span class="arrow-sym">→</span>
    <div class="node-em">ingest<br/>PDF</div><span class="arrow-sym">→</span>
    <div class="node">compile</div><span class="arrow-sym">→</span>
    <div class="node">query</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">安装后快捷命令出现 <code>/wiki</code> 体系；熟练流程后可用自然语言让 DSH 代为映射命令。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：必须背熟全部 slash 命令。作者主张熟流程、用自然语言——DSH 在底层调用对应 <code>/wiki:*</code>，人脑记「阶段」而非「语法树」。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】让 DSH 自主安装 LLM Wiki</h3>
  <p><strong>在讲什么：</strong>LLM Wiki 原生提供 DSH Skill（文件级）；把官网与 GitHub 地址交给 Agent，自读文档安装并输出使用说明。</p>
  <p><strong>操作：</strong>提示词写明目标（本地知识库）、仓库 https://github.com/nvk/llm-wiki 与站点 https://llm-wiki.net ，要求安装总结+完整说明。</p>
  <p><strong>验收：</strong>快捷命令是否出现 <code>/wiki</code> 技能族；是否生成可阅读的安装/使用文档。</p>
  <p><strong>避坑：</strong>装完不验证 <code>/wiki</code> 入口会导致后续 ingest 找不到技能。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】/wiki 命令地图（何时用）</h3>
  <p><strong>/wiki：</strong>状态总览，列全部 topics——刚进项目先看。</p>
  <p><strong>/wiki init：</strong>新研究域开工；可带一句范围描述。</p>
  <p><strong>/wiki:ingest：</strong>链/文件/PDF/文本进主题资料区（raw）。</p>
  <p><strong>/wiki:compile：</strong>资料≥约 5 篇后增量写成互相引用的 wiki 正文。</p>
  <p><strong>/wiki:query：</strong>只读问答，不改文件。</p>
  <p><strong>延伸：</strong>archive Inactive 主题；research 自动调研一条龙；lint --fix 修编译结果。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】人工智能知识库实例</h3>
  <p><strong>init（自然语言）：</strong>建 model-reports（跟踪大模型技术报告：架构/训练/评测）与 agent-architectures（Agent 范式与机制）。</p>
  <p><strong>ingest：</strong>把 files/ 下多篇 PDF（如 DeepSeek-V4.1-Flash、GLM-5.4、MiniMax-M3、Hermes、GEPA 等）分别注入对应 topic。</p>
  <p><strong>compile：</strong>分别编译两主题，得到互引 wiki。</p>
  <p><strong>query 示例：</strong>「请描述 DeepSeek v4.1 典型架构」——底层 <code>/wiki:query</code>，屏幕只读输出。</p>
  <p><strong>增量：</strong>新文档仍 repeat ingest → compile → query。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】实操常忘项</h3>
  <p><strong>跳过 compile：</strong>只有 raw 堆积，query 质量差——资料够量务必 compile。</p>
  <p><strong>主题混放：</strong>model 报告与 agent 架构应用不同 topic，避免索引污染。</p>
  <p><strong>只记命令不学流程：</strong>换 Harness 版本时 slash 名可能变，阶段思维更稳。</p>
  <p><strong>严重程度：</strong>不 compile 为功能性致命。</p>
</div>

<div class="card">
  <h3>【决策/选型表】slash 命令 vs 自然语言驱动</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>脚本化/文档复现</td><td>显式 <code>/wiki:*</code></td><td>可版本化、可审计</td><td>纯聊天无留痕</td></tr>
    <tr><td>探索期、批量 PDF</td><td>自然语言列文件清单</td><td>少打错 topic 名</td><td>手写十几条 ingest</td></tr>
    <tr><td>CI 定时编译</td><td>将来界面/插件（下篇）</td><td>作者已点出定时 compile 需求</td><td>指望人工每晚 compile</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】本篇实操 vs 原理篇</h3>
  <table>
    <tr><th>维度</th><th>原理篇</th><th>本篇（实操）</th><th>结论</th></tr>
    <tr><td>目标</td><td>Hub/Topic/raw/wiki 架构</td><td>DSH 安装与命令走通</td><td>先懂再干</td></tr>
    <tr><td>入口</td><td>概念与对比 RAG</td><td>一段安装提示词 + PDF 清单</td><td>Agent 主观能动性</td></tr>
    <tr><td>产物</td><td>认知框架</td><td>两 topic 可 query 的知识库</td><td>闭环可触摸</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】想法即应用起点</h3>
  <p><strong>原则：</strong>界面化 topic 管理、点选 ingest、夜间定时 compile 等「还能怎么做」——AI 时代缺的是点子而非传统全栈经验。</p>
  <p><strong>落地：</strong>本文闭环跑通后即列自己的三条效率痛点，为下篇 DSH 创造模式/插件改造铺路。</p>
  <p><strong>边界：</strong>当前仍偏 CLI/对话；企业权限与审计需自扩展。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：运维严谨的 SRE</p>
  <p class="rebuttal-text">让 Agent 自己读文档安装 Skill、用自然语言代跑 compile， reproducibility 和变更审计几乎为零，出了问题连版本都说不清。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>LLM Wiki 对 DSH 是一等 Skill，安装可全托管给 Agent 并需验收 <code>/wiki</code>。</li>
    <li>init→ingest→compile→query 是固定节拍；两主题 AI 库示例覆盖模型报告与 Agent 架构文献。</li>
    <li>自然语言是 slash 的 façade，但流程理解不可省。</li>
    <li>下篇指向 GUI 与定时 compile，把对话式/wiki 式推进到应用级。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>用文内安装提示词在本地 DSH 装 LLM Wiki 并保存 Agent 输出的说明。</li>
    <li>为自己领域建 1 个 topic，ingest 3–5 份 PDF 后 compile 再 query 一个深度问题。</li>
    <li>列出你想界面化的 3 个操作（topic 总览、选文件 ingest、定时 compile）。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>个人知识库工程的第一公里从「背命令」变成「验证 Agent 是否装对 Skill + 能否重复跑通四步循环」。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');