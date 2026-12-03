import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'dsh-llm-wiki-knowledge-base-principles.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#38bdf8,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-dsh{background:#1e3a8a;color:#93c5fd}.tag-wiki{background:#064e3b;color:#6ee7b7}.tag-rag{background:#7c2d12;color:#fdba74}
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
<h1>DSH + LLM Wiki：个人知识库原理篇</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-dsh">DeepSeek Harness</span>
  <span class="tag tag-wiki">LLM Wiki</span>
  <span class="tag tag-rag">对比 RAG</span>
</div>
<p class="subtitle">本文解决的核心问题是：相较传统 RAG「切分即检索、查完即弃」，LLM Wiki 如何通过 Hub+Topic 目录、raw 不可变层与 wiki 编译层、级联 _index.md 索引，以及 init→ingest→compile→query 四步流程把原文沉淀为 concept/topic/reference 结构化知识，并说明 DSH 的 Skill 机制为何适合承载这套工作流（实操留待下篇）。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">LLM Wiki 数据流</h3>
  <div class="diagram">
    <div class="node">init<br/>主题</div><span class="arrow-sym">→</span>
    <div class="node-em">ingest<br/>→ raw</div><span class="arrow-sym">→</span>
    <div class="node-em">compile<br/>→ wiki</div><span class="arrow-sym">→</span>
    <div class="node">query<br/>读索引</div><span class="arrow-sym">→</span>
    <div class="node">溯源 raw</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">一个 Topic = 一个 Wiki；Hub 仅 wiki.json、全局 _index.md、log.md。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：LLM Wiki 完全取代 RAG。作者明确二者互补——RAG 适合低成本时效问答；Wiki 适合需深度沉淀、长期演化的主题库。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】传统 RAG 的两类硬伤</h3>
  <p><strong>在讲什么：</strong>规则切分→向量库→相似度 Top-K→拼 prompt 回答，大模型只参与最后一步。</p>
  <p><strong>盲人摸象：</strong>固定长度切分易拦腰截断语义，检索片段风马牛不相及。</p>
  <p><strong>查完即弃：</strong>问答不沉淀知识，重复检索+推理成本不降，像图书馆临时工每次临时抄几页。</p>
  <p><strong>边界：</strong>短文档、强时效、一次一问仍可用 RAG；复杂主题、反复深挖更适合 Wiki 路线。</p>
  <p><strong>原文：</strong>「知识没有沉淀，只有搬运。」</p>
</div>

<div class="card">
  <h3>【概念拆解卡】LLM Wiki 的「先编译、再检索」</h3>
  <p><strong>核心机制：</strong>像研究团队先读完书写百科：带目录、索引、参考文献，再问问题时从目录级联到细节。</p>
  <p><strong>目录：</strong>Hub（中枢）+ topics/ 下多 Wiki；每 Topic 含 raw（不可变原文）、wiki（编译出的 concepts/topics/references）、_index.md。</p>
  <p><strong>检索：</strong>Agent 先读 _index.md，禁止盲目全文扫描，降低 Token。</p>
  <p><strong>落地（下篇）：</strong>/wiki init、ingest 文件或 URL、compile 按 schema 沉淀、query 关联回答。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】concept / topic / reference</h3>
  <table>
    <tr><th>类别</th><th>定义</th><th>判断问题</th><th>典型篇幅</th></tr>
    <tr><td>concept</td><td>边界明确的机制</td><td>能否单独讲清？</td><td>1–3 页</td></tr>
    <tr><td>topic</td><td>串联多 concept 的大主题</td><td>是否在组织机制关系？</td><td>不限</td></tr>
    <tr><td>reference</td><td>清单、对照表、索引</td><td>读者来查表而非通读？</td><td>按表定</td></tr>
  </table>
  <p style="margin-top:12px"><strong>查询路由：</strong>问具体机制→concept；问路线取舍→先 topic/reference 再下钻 concept。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】官方 LLM Wiki 项目结构</h3>
  <p><strong>参考：</strong>llm-wiki.net、github.com/nvk/llm-wiki（社区常用实现）。</p>
  <p><strong>init 示例：</strong>model-reports（跟踪技术报告）、agent-architectures（Agent 架构范式）。</p>
  <p><strong>ingest：</strong>PDF、链接等进入对应 Topic 的 raw/，并更新 raw/_index.md。</p>
  <p><strong>compile：</strong>大模型按主题 schema 解析原文，写入 wiki 下 concepts/、topics/、references/。</p>
  <p><strong>维护：</strong>新内容必须先 ingest 再 compile，否则 query 无法享受编译收益。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】LLM Wiki 的隐性成本</h3>
  <p><strong>编译成本：</strong>全书消化耗 Token 与算力，非免费午餐。</p>
  <p><strong>更新滞后：</strong>原文变后要重 ingest+compile，否则百科过期。</p>
  <p><strong>编译幻觉 / 冲突：</strong>多文档矛盾需人工或流程治理。</p>
  <p><strong>权限安全：</strong>raw 层可含敏感 PDF，需与 Agent 文件权限一致。</p>
  <p><strong>严重程度：</strong>未 compile 就 query ≈ 仍用临时工翻 raw，失去 Wiki 优势。</p>
</div>

<div class="card">
  <h3>【决策/选型表】RAG vs LLM Wiki</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>客服 FAQ、日更文档</td><td>RAG</td><td>低成本、时效优先</td><td>每问全库 compile</td></tr>
    <tr><td>研究方向、技术报告库</td><td>LLM Wiki</td><td>深度沉淀、级联索引</td><td>纯向量 Top-K</td></tr>
    <tr><td>DSH 用户落地</td><td>DSH Skill 挂 LLM Wiki</td><td>Agent 并行派活+读写 FS</td><td>只靠聊天粘贴全文</td></tr>
    <tr><td>工程组合</td><td>热点用 RAG，核心用 Wiki</td><td>作者称互补非替代</td><td>二选一教条</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】DSH 与 Wiki 的分工</h3>
  <p><strong>原则：</strong>大模型负责研究、编译、沉淀、审计；DSH 智能体负责 Skill 调用、并行、命令与文件系统。</p>
  <p><strong>形态：</strong>官方 LLM Wiki 是文件系统 Skill，可接入 Claude Code、OpenCode；DSH 插件与创造模式可再封装应用。</p>
  <p><strong>边界：</strong>本篇仅原理与目录导读，init/ingest/compile/query 实操在下篇 DSH 专栏续篇。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：主张「向量库足矣」的 MLOps 工程师</p>
  <p class="rebuttal-text">compile 一次 encyclopedia 的账单与幻觉审计成本，在大多数团队比不上调好 chunk 与 rerank 的 RAG 流水线来得可预期。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>RAG 痛点是切分伤语义与问答不沉淀；LLM Wiki 用编译替代临时工式检索。</li>
    <li>Hub+Topic、raw→wiki→_index 级联是控制 Token 与溯源的关键结构。</li>
    <li>流程四步：init、ingest、compile、query；维护同样要走 ingest+compile。</li>
    <li>DSH Skill 机制适合承载 Wiki；与 RAG 应按场景互补选用。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>克隆官方 llm-wiki 仓库浏览 Hub/topics/raw/wiki 目录实例。</li>
    <li>列出自己一个研究主题的 schema（类似 model-reports 三焦点）。</li>
    <li>评估该主题更偏 RAG 时效还是 Wiki 沉淀，再决定是否跟进下篇 DSH 实操。</li>
    <li>为 raw 层设计权限与版本策略，避免 compile 幻觉无源纠错。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>个人知识库的核心之争不在「用不用向量」，而在愿不愿先付编译成本换可级联、可溯源的结构化百科。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');