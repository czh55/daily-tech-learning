import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'the-llm-eats-agentic-software-factory.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#eef2ff,#e0e7ff);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#4338ca,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-indigo{background:#e0e7ff;color:#3730a3}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #6366f1}
.card h3{font-size:22px;font-weight:700;color:#4338ca;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#eef2ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#3730a3;border-left:4px solid #6366f1}
.card .relation{background:#f5f3ff;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#5b21b6}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eef2ff,#c7d2fe);border:2px solid #a5b4fc;border-radius:16px;padding:14px 18px;text-align:center;min-width:110px;font-weight:700;font-size:13px;color:#3730a3}
.node-old{background:linear-gradient(135deg,#fef3c7,#fde68a);border-color:#fbbf24;color:#92400e}
.node-new{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#4338ca;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}
.stat{display:inline-block;background:#fef2f2;color:#b91c1c;font-weight:700;padding:2px 8px;border-radius:6px;font-size:14px}`;

const body = `
<h1>Harness 越来越薄：大模型正在吞掉软件工厂</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-indigo">Agent Harness</span>
  <span class="tag tag-purple">软件工厂</span>
  <span class="tag tag-blue">Unhobbling</span>
  <span class="tag tag-green">治理边界</span>
  <span class="tag tag-orange">End-to-End</span>
</div>
<p class="subtitle">本文解决的核心问题是：当强模型逐渐内化规划、验证与协作能力时，我们应删减哪些为「弱模型时代」设计的流程性 Harness，又应固化哪些执行环境、验证与权限边界，以及「固定生产线式软件工厂」是否只是过渡形态。</p>

<div class="map">
  <h3 style="font-size:20px;color:#4338ca;margin-bottom:12px;text-align:center">Harness 职责迁移（非消失）</h3>
  <div class="diagram">
    <div class="node node-old">厚 Harness<br><span style="font-size:11px;font-weight:400">规定步骤/多 Agent/强制仪式</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-new">薄 Harness<br><span style="font-size:11px;font-weight:400">工具·环境·记忆·权限</span></div>
    <span class="arrow-sym">+</span>
    <div class="node">强模型<br><span style="font-size:11px;font-weight:400">自组织流程</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">删的是弥补认知不足的流程结构；留的是沙箱、审计、独立测试与高风险审批</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「Harness 变薄 = 不需要工程基础设施」。作者强调：基础设施与边界反而要更清晰；变薄的是手把手教模型怎么干的流程编排，不是执行环境与治理。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Harness 从流程手册到能力底座</h3>
  <p><strong>在讲什么问题：</strong>模型变强后，外围工程结构为何从「教它怎么做」转向「给它能做事的条件」？</p>
  <p><strong>核心机制：</strong>早期 Harness 用 Prompt、固定步骤、Reviewer/Planner、多 Agent 分工弥补规划、记忆、验证与协作短板；强模型内化后，这些流程层可能成为负担，Harness 重心转向 Shell/Git/沙箱、工具接口、上下文、资源与权限、交付标准。</p>
  <p><strong>关键理解：</strong>这是结构性职责迁移——从流程控制系统变为能力提供与边界约束系统。</p>
  <p><strong>典型场景：</strong>Claude Code 对 Opus/Fable 删减 80%+ 系统提示仍无性能损失，规则从「禁止加注释」改为「对齐仓库注释密度与风格」。</p>
  <p><strong>边界说明：</strong>涉及资金、生产、安全的高风险操作仍需独立审批；不能因删流程而放松治理。</p>
  <div class="quote">「把能力交给模型，把边界留给基础设施。」</div>
</div>

<div class="card">
  <h3>【概念拆解卡】软件工厂为何可能是过渡产品</h3>
  <p><strong>在讲什么问题：</strong>预置「Issue→计划→编码→测试→CR→MR」整条生产线，在模型具备端到端软件工程能力后是否仍必要？</p>
  <p><strong>核心机制：</strong>今日工厂大量工作是把人类软件工程经验显式编码成机器规则；当模型能自主读库、改码、测失败迭代时，固定产线流程可能被内化。</p>
  <p><strong>关键理解：</strong>下一代形态是模型按任务<strong>动态组装临时工厂</strong>——用通用 Infra、工具、Skills、治理层拼出当次生产流程，任务结束可销毁。</p>
  <p><strong>典型场景：</strong>简单 Bug 直接改测；复杂改造自建子 Agent + SQL 任务表；数据库迁移前自建测试环境并请求人工审批。</p>
  <p><strong>边界说明：</strong>未来尚未完全到来，成本、可靠性、组织责任仍待解决；但建设思路应区分「临时补丁流程」与「长期基础设施」。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】用 Anthropic 数据审计 Harness 反模式</h3>
  <p><strong>标签：</strong>成本治理 · 提示词减负</p>
  <p><strong>核心思路：</strong>对当前强模型重跑客服类 Benchmark，量化「为弱模型加的规矩」是否仍提升准确率。</p>
  <p><strong>操作步骤：</strong>① 列出强制验证仪式、每工具调用 Reviewer、固定七步工作流、强制 Specialist 委派；② 与基线对比成本与准确率；③ 对无收益项从系统提示/编排中删除或改为目标描述；④ 保留资金/生产/数据类操作的独立门控。</p>
  <p><strong>选型条件：</strong>模型已展现主动自检与规划时优先减负；弱模型或高合规场景保留仪式。</p>
  <p><strong>避坑：</strong>勿把 Benchmark 上的删减当成生产环境零审批——文章明确高风险仍需人类或独立审批。</p>
  <div class="highlight"><strong>原文数据：</strong>强制重复查询验证 → 成本约 <span class="stat">+23%</span> 无准确率增益；每次工具调用 Reviewer → <span class="stat">+89%</span>；强制 Specialist 查事实 → <span class="stat">+55%</span> 且常重复查询。</div>
</div>

<div class="card">
  <h3>【跨概念对比表】固定软件工厂 vs 动态临时工厂</h3>
  <table>
    <tr><th>对比维度</th><th>固定生产线工厂</th><th>模型动态组装工厂</th><th>一句话结论</th></tr>
    <tr><td>流程来源</td><td>人类预编码状态机/Webhook 链</td><td>模型按任务选路径</td><td>固定工厂教模型；动态工厂信任模型组织</td></tr>
    <tr><td>维护成本</td><td>数月定制、持续改编排</td><td>任务级组合，可销毁</td><td>投资重心转向可复用 Infra</td></tr>
    <tr><td>协作形态</td><td>预定义 Planner/Coder/Reviewer</td><td>单 Agent+Skills 或模型自建表协作</td><td>1000 Agent 用 Git/SQL 自组织，Token 约降至 1/3</td></tr>
    <tr><td>人的位置</td><td>逐步指导中间产物</td><td>两端：需求输入 + 关键审批/验收</td><td>审核粒度从代码行 → PR → 目标与交付</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】强模型时代的 Harness 反模式</h3>
  <p><strong>坑名：</strong>强制验证仪式（Verification ritual）</p>
  <p><strong>原因：</strong>模型已会择机自检，固定重复动作徒增 Token。</p>
  <p><strong>解法：</strong>改为交付标准与独立测试，而非逐步咒语。</p>
  <p><strong>严重程度：</strong>小心（成本）</p>
  <p style="margin-top:14px"><strong>坑名：</strong>每次工具调用都过 Reviewer Agent</p>
  <p><strong>原因：</strong>弥补不可靠的中间层在强模型下成昂贵冗余。</p>
  <p><strong>解法：</strong>仅对高风险工具/环境设门控。</p>
  <p><strong>严重程度：</strong>小心</p>
  <p style="margin-top:14px"><strong>坑名：</strong>固定多 Agent 编制优于单 Agent+Skills</p>
  <p><strong>原因：</strong>委派导致 Specialist 与主 Agent 重复劳动。</p>
  <p><strong>解法：</strong>让模型自选是否拆分；提供通用工具而非固定编制。</p>
  <p><strong>严重程度：</strong>小心</p>
  <p style="margin-top:14px"><strong>坑名：</strong>把今日补模型短板的流程当永久架构</p>
  <p><strong>原因：</strong>模型升级后流程即负债。</p>
  <p><strong>解法：</strong>版本化审视 Harness，与模型能力同步做减法。</p>
  <p><strong>严重程度：</strong>致命（架构债）</p>
</div>

<div class="card">
  <h3>【决策/选型表】流程删减 vs 边界加强</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>不推荐</th><th>为什么不行</th></tr>
    <tr><td>客服/内部工具模拟任务</td><td>删减固定仪式与全时 Reviewer</td><td>数据证明无准确率收益</td><td>层层照搬旧 Prompt</td><td>成本暴涨</td></tr>
    <tr><td>生产部署/资金/数据删除</td><td>独立审批 + 权限最小化</td><td>责任与合规不可内化给模型自律</td><td>因模型变强而放开生产写权限</td><td>治理失效</td></tr>
    <tr><td>大型企业遗留规范</td><td>Skills 沉淀架构/业务规则</td><td>模型不会自动知道组织约束</td><td>把规范全写成逐步流程</td><td>难维护且阻碍模型发挥</td></tr>
    <tr><td>超长协作（如形式化证明）</td><td>提供 Git/SQL 等通用协作工具</td><td>模型可自建任务表，Token 更低</td><td>专用重型协作平台绑死流程</td><td>限制自组织能力</td></tr>
    <tr><td>软件工厂投资决策</td><td>通用工具+执行环境+验证+治理</td><td>可跨模型任务复用</td><td>把当前模型缺的能力全部焊死</td><td>明天被模型能力淘汰</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】长期应投资什么</h3>
  <p><strong>原则：</strong>少投资「写死每一步」的编排，多投资可被不同模型与任务反复复用的基础能力。</p>
  <p><strong>为什么重要：</strong>今天最复杂的 Harness，可能是明天最该删除的对象。</p>
  <p><strong>原文支撑：</strong>五类长期资产——通用工具、组织 Skills、可靠执行环境、独立验证（测试/静态分析/形式化验证）、权限治理。</p>
  <p><strong>怎么落地：</strong>为 Agent 提供标准 Shell/Git/CI 接口；把业务规则写入 Skills；沙箱与审计与模型版本解耦；交付管线仍要求过独立测试。</p>
  <p><strong>适用边界：</strong>模型能力、成本、组织责任未就绪时，固定工厂仍是务实过渡，但应有演进与删减计划。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：企业软件工厂/OFS 建设者</p>
  <p class="rebuttal-text">在受监管行业与遗留系统上，把状态机和工作区分工拆掉换「模型自组织」，一次幻觉或越权部署的损失就抵掉全年省下的 23% Token。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>强模型正在吸收规划、验证、协作——流程性 Harness 可能变反模式，应用数据定期做减法</li>
    <li>Harness 变薄 ≠ 基础设施可有可无；执行环境、独立验证、权限边界需更清晰</li>
    <li>固定软件工厂可能是过渡；未来是通用 Infra + 模型按需搭建临时产线</li>
    <li>工程师角色向需求定义、关键审批与结果责任收缩</li>
    <li>投资重点转向通用工具、组织 Skills、沙箱与治理，而非固化当前弱项流程</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>对照 Anthropic 反模式清单审计现有系统提示与多 Agent 编排，量化成本/准确率</li>
    <li>将「怎么做」类规则改写为「达成什么目标 + 仓库/业务约束」的 Skills</li>
    <li>为生产/资金/数据操作单独定义审批与权限，与流程减负解耦</li>
    <li>软件工厂路线图区分「可删流程」与「长期 Infra」，避免把临时 Harness 当永久架构</li>
    <li>跟踪模型版本升级，每升一档重新评估是否可删除验证仪式与全时 Reviewer</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>软件生产正从「人类设计流程、AI 执行流程」转向「人类提供目标与边界、AI 自组织流程」——软件工厂本身也可能由模型在任务期内动态生成。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');