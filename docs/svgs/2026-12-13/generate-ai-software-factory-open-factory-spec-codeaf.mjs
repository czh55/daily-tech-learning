import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-software-factory-open-factory-spec-codeaf.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#4338ca,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.tag-indigo{background:#e0e7ff;color:#3730a3}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #6366f1}
.card h3{font-size:22px;font-weight:700;color:#4338ca;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eef2ff,#e0e7ff);border:2px solid #a5b4fc;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#4338ca}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-purple{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border-color:#a78bfa;color:#6b21a8}
.node-red{background:linear-gradient(135deg,#fef2f2,#fee2e2);border-color:#fca5a5;color:#991b1b}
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
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}`;

const body = `
<h1>AI 软件工厂长什么样？拆解 Open Factory Spec 和一座 Go 工厂</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-indigo">Open Factory Spec</span>
  <span class="tag tag-blue">Software Factory</span>
  <span class="tag tag-green">CodeAF</span>
  <span class="tag tag-orange">多 Agent 编排</span>
  <span class="tag tag-purple">治理与评测</span>
</div>
<p class="subtitle">本文解决的核心问题是：当团队从单个 Coding Agent 演进到并行调度几十个 Agent 时，瓶颈如何从「写代码」转向任务调度、工作区隔离、安全治理与结果评测，以及如何用 OFS 声明式规范与 CodeAF 工程实现把软件工厂当成可版本化的生产系统来管理。</p>

<div class="map">
  <h3 style="font-size:20px;color:#4338ca;margin-bottom:12px;text-align:center">从 Agent 对话到软件工厂的生产线</h3>
  <div class="diagram">
    <div class="node">任务入口<br><span style="font-size:11px;font-weight:400">Issue/Webhook</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-purple">协调层<br><span style="font-size:11px;font-weight:400">Foreman/规划</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-green">专业 Worker<br><span style="font-size:11px;font-weight:400">编码/审查/安全</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-orange">Runner 隔离<br><span style="font-size:11px;font-weight:400">仓库副本/分支</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-red">Governance+评测<br><span style="font-size:11px;font-weight:400">Gate/Scorer</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">核心竞争力不只在于模型，而在于把生成能力组织成可靠、可重复、可度量的交付过程</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「有了更强的 Coding Agent 就等于有了软件工厂」。单 Agent 优化的是代码生产环节；工厂还要接管<strong>任务分发、多项目并行、执行隔离、权限边界与客观评测</strong>。CodeAF 也不是 OFS 官方实现，两者是理念映射而非配置文件一一兼容。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】AI 软件工厂解决什么瓶颈</h3>
  <p><strong>在讲什么问题：</strong>维护多个 Go 项目时，你可能开三个终端、启动三个 Agent、来回切换并亲自验证——Agent 写了代码，但调度、隔离、决策仍在你身上。</p>
  <p><strong>核心机制：</strong>工厂把开发从「人与 Agent 对话」改为可持续生产线：任务入口、协调者、Worker、执行环境、治理机制、评价系统分工协作。</p>
  <p><strong>关键理解：</strong>模型负责思考生成，工厂负责组织成可重复、可度量、可改进的软件交付；瓶颈从模型智商转向系统工程。</p>
  <p><strong>典型场景：</strong>数十个 Agent 并行处理 Issue、依赖升级、布局修复等多项目任务时。</p>
  <p><strong>边界说明：</strong>单人、单仓库、低并发场景下，完整工厂可能过重；Early Preview 实现（如 CodeAF）尚未稳定定型。</p>
  <div class="quote">「我们需要的，可能不再是一个更聪明的 Agent，而是一座真正意义上的 AI 软件工厂。」</div>
  <div class="relation"><strong>相关概念：</strong>与 Harness Engineering、Agent 编排平台相邻；工厂是把这些能力固化为 Git 可管理的资产。</div>
</div>

<div class="card">
  <h3>【概念拆解卡】Open Factory Spec（OFS）与 Factory as Code</h3>
  <p><strong>在讲什么问题：</strong>Warp 2026 年 12 月开源 OFS，用声明式、版本化配置描述整座工厂的架构与行为，MIT 许可，独立于具体 Runtime。</p>
  <p><strong>核心机制：</strong>类比 IaC：Agent 配置、工作流、自动化触发、资源权限、运行环境、成功标准不应散落在终端和 Prompt 里，而应提交到 Git。</p>
  <p><strong>关键理解：</strong>工厂定义与运行时分离——OFS 说「应该是什么样」，具体调度与隔离由 Warp Factories 或其他实现解释。</p>
  <p><strong>典型场景：</strong>团队要通过 PR 审查、回滚、Benchmark 对比来迭代 Agent 指令与流程时。</p>
  <p><strong>边界说明：</strong>OFS 是规范，不是开箱即用的 Agent Runtime；目录与字段以官方文档版本为准。</p>
  <div class="highlight"><strong>落地建议：</strong>从 <code>factory.yaml</code> 入口梳理仓库范围与 workerDefaults，再按 workers/、automations/、runners/、scorers/、benchmarks/ 分目录建仓，与业务代码同仓版本管理。</div>
</div>

<div class="card">
  <h3>【方法/工具卡】OFS 八大构件速查</h3>
  <p><strong>标签：</strong>规范阅读 · 工厂蓝图</p>
  <p><strong>核心思路：</strong>以 <code>factory.yaml</code> 为总配置，其余目录声明岗位、流程、触发、环境与评测。</p>
  <p><strong>操作步骤：</strong>① Factory：仓库范围与默认模型；② Workers（含 Foreman 协调）：<code>worker.md</code> Frontmatter + Markdown 指令；③ Blueprints：Stage / Transition / Gate 显式工作图；④ Automations：<code>automation.md</code> 定义触发；⑤ Runners：OS/镜像/资源与 Worker 解耦；⑥ Governance：权限 + 与 Git 分支保护双重防线；⑦ Scorers + Benchmarks：固定任务集与 Git SHA 锁定对比。</p>
  <p><strong>选型条件：</strong>需要可观察、可修改、可治理的交付流程时优先 Blueprint 而非超长 Prompt。</p>
  <p><strong>避坑：</strong>Blueprint 里的 Gate 不等于仓库合并权限——流程定「何时要人」，Git 平台定「谁能合」。</p>
  <div class="quote">改进闭环：执行任务 → 收集结果 → 评价质量 → 对比配置 → 调整工厂 → 再次验证。</div>
</div>

<div class="card">
  <h3>【方法/工具卡】CodeAF：Go 单二进制工厂实践</h3>
  <p><strong>标签：</strong>Agent-Field · Apache 2.0 · Early Preview</p>
  <p><strong>核心思路：</strong>统一界面管理多项目多任务；每任务独立仓库副本与分支并行；专业化 Subharness + 多模型 Crew + Headless。</p>
  <p><strong>操作步骤：</strong>① 对话中拆分多任务并隔离工作区；② 调用 <code>/senior-dev</code> 改代码建测、<code>/sec</code> 只读安全审计、<code>/review owner/repo#123</code> PR 审查；③ Model Pool 为 Worker / Planner / Checker 席位选配模型；④ Cron/Reminders 或 <code>codeaf do "…" --timeout 30m --json</code> 无界面执行。</p>
  <p><strong>选型条件：</strong>希望低部署门槛（单二进制）、并行多任务、且接受项目快速迭代风险时试点。</p>
  <p><strong>避坑：</strong><code>sec</code>/<code>review</code> 不会擅自改码；验证未通过不会假装 Done；DeepSWE 54.9% 等数字绑定特定模型与版本，勿泛化。</p>
  <div class="relation"><strong>对比相邻方法：</strong>传统单会话 Agent「一头做到尾」；CodeAF 强调任务化、隔离与验证后再交付到用户分支。</div>
</div>

<div class="card">
  <h3>【跨概念对比表】OFS 概念与 CodeAF 能力映射</h3>
  <table>
    <tr><th>对比维度</th><th>OFS（规范）</th><th>CodeAF（实现）</th><th>一句话结论</th></tr>
    <tr><td>抽象层次</td><td>声明式工厂构件</td><td>可运行 Harness + UI/CLI</td><td>定义 vs 执行，非格式兼容</td></tr>
    <tr><td>岗位专业化</td><td>Worker 角色定义</td><td>senior-dev / sec / review</td><td>都反对「万能 Agent」</td></tr>
    <tr><td>工作流</td><td>Blueprint Stage/Gate</td><td>任务理解、拆分、验证</td><td>OFS 像流程图，CodeAF 像调度器</td></tr>
    <tr><td>并行基础</td><td>Runner 独立描述</td><td>仓库副本 + 分支</td><td>隔离是并行前提</td></tr>
    <tr><td>评测</td><td>Scorer + Benchmark</td><td>任务检查、DeepSWE 等</td><td>用固定任务证明改进，不靠体感</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】建工厂时最容易低估的风险</h3>
  <p><strong>坑名：</strong>把流程 Gate 当成唯一安全闸</p>
  <p><strong>原因：</strong>Agent 仍可能越权操作若 Git/MCP/Secrets 未硬约束。</p>
  <p><strong>原文说法：</strong>即使 Blueprint 要求人工批准，合并权限仍应由分支保护与访问控制约束。</p>
  <p><strong>解法：</strong>Governance 配置最小权限；敏感 Worker 禁止生产部署与外链。</p>
  <p><strong>严重程度：</strong>致命</p>
  <p style="margin-top:14px"><strong>坑名：</strong>多 Agent 共享同一工作目录</p>
  <p><strong>原因：</strong>并行改同一 Git 树会产生文件与测试冲突。</p>
  <p><strong>解法：</strong>任务级仓库副本/分支（CodeAF 做法）或 Runner 级隔离（OFS 思路）。</p>
  <p><strong>严重程度：</strong>致命</p>
  <p style="margin-top:14px"><strong>坑名：</strong>无 Benchmark 的主观「工厂变强了」</p>
  <p><strong>原因：</strong>改 Prompt/模型后缺乏固定任务集对比。</p>
  <p><strong>解法：</strong>锁定 Git SHA 的 Benchmark + Scorer 闭环迭代。</p>
  <p><strong>严重程度：</strong>小心</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时上规范、何时上具体工厂</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>慎重选择</th><th>为什么不行</th></tr>
    <tr><td>多团队共建、要供应商无关描述</td><td>采用 OFS 建模 + 自选 Runtime</td><td>规范 MIT、与基础设施解耦</td><td>死绑单一商业平台配置</td><td>难以 PR 审查工厂本身</td></tr>
    <tr><td>快速试点 Go 栈多任务并行</td><td>评估 CodeAF 单二进制</td><td>隔离、Subharness、Headless 齐全</td><td>当作生产级已定型平台</td><td>标注 Early Preview</td></tr>
    <tr><td>成本敏感的长流水线</td><td>Crew 分席位选模型</td><td>Planner 用大模型、执行用小模型</td><td>全程最强模型</td><td>多模型调用需证明质量收益</td></tr>
    <tr><td>合规/金融/生产变更</td><td>Gate + 人工待办 + Git 保护</td><td>人类只在判断点出现</td><td>全自动合并主分支</td><td>Agent 错误不可回收</td></tr>
    <tr><td>证明迭代有效</td><td>Benchmark + 成本仪表</td><td>CodeAF 公开每任务成本例：39.9¢</td><td>只看演示视频</td><td>无法持续改进工厂配置</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】工程师角色：从写码到设计生产系统</h3>
  <p><strong>原则：</strong>未来竞争不只看谁有更强的 Coding Agent，还看谁能把 Agent 组织成可靠工厂——工厂本身也是需设计、测试、度量与改进的软件系统。</p>
  <p><strong>为什么重要：</strong>Agent 越强，人类越应把时间放在问题定义、流程设计、质量标准、权限风险与产出度量上，而非逐步盯终端。</p>
  <p><strong>原文支撑：</strong>Software Factory as Code 允许用 PR 改工厂、用 Benchmark 比版本、用回滚保稳定——与 IaC 演进同构。</p>
  <p><strong>怎么落地：</strong>① 为团队建 factory 仓或 CodeAF 配置仓；② 定义 senior-dev/sec/review 权限边界；③ 选一套固定 Issue 集做月度回归；④ 在关键 Stage 保留 Gate。</p>
  <p><strong>适用边界：</strong>作者亦提出思考题：大模型 RSI 成熟后，「工厂」是否只是能力不足的过渡形态——短期内仍是工程化并行的务实路径。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「终局万能 Agent」派 / 反对流程官僚化者</p>
  <p class="rebuttal-text">工厂、Blueprint 与多层 Worker 只是把今天模型能力不足下的手工编排漂成 YAML，等单一 Agent 能端到端负责全栈交付时，这套流程层会成为拖慢迭代的制度成本。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>多 Agent 并行时瓶颈在调度、隔离、治理与评测，而非单点代码生成</li>
    <li>OFS 用 Factory/Worker/Blueprint/Automation/Runner/Governance/Evaluation 把软件工厂 Factory as Code 化，规范与 Runtime 分离</li>
    <li>Blueprint 的 Stage·Transition·Gate 把隐式 Prompt 流程升级为可观察工作图；Gate 须与 Git 权限双轨</li>
    <li>CodeAF 以 Go 单二进制、任务级仓库隔离、Subharness 分工、Crew 多模型席位与 Headless 落地工厂思想（非 OFS 官方实现）</li>
    <li>Scorer/Benchmark 闭环决定工厂能否持续进化；人类角色转向工厂设计与质量负责人</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>阅读 Warp OFS 仓库与博客，按 <code>factory.yaml</code> 草拟本团队工厂目录骨架</li>
    <li>本地试用 CodeAF，用两个并行任务验证独立分支隔离是否满足你的仓库策略</li>
    <li>为编码/审查/安全定义三套 Worker 或 Subharness 权限（写 vs 只读）</li>
    <li>选定 10～20 个真实 Issue 作内部 Benchmark，改配置前后对比解决率与成本</li>
    <li>在合并主分支路径上强制分支保护，不把审批只写在 Prompt 里</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>AI 软件开发正从「人使用 Agent 写代码」走向「人设计并管理由 Agent 驱动的软件生产系统」——Agent 是产线上的岗位，工厂才是需要工程化演进的核心资产。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');