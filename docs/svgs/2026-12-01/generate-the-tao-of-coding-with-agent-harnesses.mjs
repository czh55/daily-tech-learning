import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'the-tao-of-coding-with-agent-harnesses.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e1b4b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#a78bfa,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-harness{background:#312e81;color:#c4b5fd}.tag-virtue{background:#4c1d95;color:#e9d5ff}.tag-spec{background:#064e3b;color:#6ee7b7}.tag-factory{background:#7c2d12;color:#fdba74}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #818cf8}
.card h3{font-size:22px;font-weight:700;color:#c7d2fe;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.card .highlight{background:#312e81;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#e9d5ff;border-left:4px solid #a78bfa}
.card .pitfall{background:#450a0a;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#fecaca;border-left:4px solid #f87171}
.card .quote{background:#0f172a;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#94a3b8;border:1px dashed #475569;font-style:italic}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #4338ca}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#312e81,#3730a3);border:2px solid #818cf8;border-radius:14px;padding:12px 14px;text-align:center;min-width:72px;font-weight:700;font-size:11px;color:#e9d5ff}
.node-teal{background:linear-gradient(135deg,#134e4a,#115e59);border-color:#2dd4bf;color:#ccfbf1}
.node-sky{background:linear-gradient(135deg,#1e3a5f,#1e40af);border-color:#38bdf8;color:#e0f2fe}
.arrow-sym{font-size:14px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#4c1d95,#1e40af);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#312e81;padding:10px 12px;text-align:left;font-weight:700;color:#e9d5ff;border-bottom:2px solid #6366f1}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #6366f1;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#a5b4fc;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #a78bfa;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>智能体时代的《编程之道》：Harness 公案与实践清单</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-harness">Vivek Chopra</span>
  <span class="tag tag-virtue">三美德 · 假孪生</span>
  <span class="tag tag-spec">规格 → 波次 → 验证</span>
  <span class="tag tag-factory">黑暗工厂 L5</span>
</div>
<p class="subtitle">本文解决的核心问题是：当大部分代码由编码智能体书写、程序员工作迁居到 harness 之上时，如何用上下文治理、规格先行、任务波次、确定性验证、仓库记忆、多智能体隔离、ADR 与分级爬坡，避免照抄公案却不懂缘由地直奔「黑暗工厂」。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c7d2fe;margin-bottom:12px;text-align:center">十一卷递进：从静寂上下文到灯火全灭</h3>
  <div class="diagram">
    <div class="node">静寂空<br>上下文 · 权限</div><span class="arrow-sym">→</span>
    <div class="node-teal">三美德<br>真 / 假孪生</div><span class="arrow-sym">→</span>
    <div class="node-sky">规格 · 任务波次</div><span class="arrow-sym">→</span>
    <div class="node">会话 · 验证</div><span class="arrow-sym">→</span>
    <div class="node-teal">仓库记忆<br>多智能体 · ADR</div><span class="arrow-sym">→</span>
    <div class="node" style="border-color:#fdba74;color:#fed7aa">黑暗工厂</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">规格清晰 → 计划清晰 → 任务微小 → 检查锋利 → 合并安静</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：harness 只是装个 Claude Code 插件。实际上 harness = 运行时 + 规格、任务清单、检查与记录；初学者照抄别人的 AGENTS.md 与黑暗工厂流程，就像 1987 年公案里盲目模仿大师的非结构化程序。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Harness 与上下文窗口</h3>
  <p><strong>在讲什么：</strong>模型写代码，harness 决定模型看见什么、能改什么、何时必须停下；程序员的新工位在 harness 内，不在 IDE 单行补全里。</p>
  <p><strong>核心机制：</strong>上下文窗口是智能体的时空；旧任务耗 token，失败尝试会把后续推理带偏。</p>
  <p><strong>关键理解：</strong>智能体服从它读到的一切——要么限制可读输入，要么限制可执行动作，不可同时放任（致命三要素：私有数据 + 不可信输入 + 外发通道）。</p>
  <p><strong>落地：</strong>挡出窗口外无关上下文；优先 <code>gh</code> 等模型已熟 CLI；开工前设 allowlist/沙箱；失败先读 transcript 再怪模型。</p>
  <p><strong>边界：</strong>无人值守只在沙箱；第十次审批提示后人会盲点同意。</p>
  <div class="quote">原文：「规格清晰，则计划清晰。计划清晰，则任务微小。任务微小，则检查锋利。」</div>
</div>

<div class="card">
  <h3>【跨概念对比表】Larry Wall 三美德：真孪生 vs 假孪生</h3>
  <table>
    <tr><th>美德</th><th>真孪生（指导 harness）</th><th>假孪生（切忌）</th><th>一句话</th></tr>
    <tr><td>懒惰</td><td>规则写一次：AGENTS.md、skill、hook</td><td>跳过评审与检查；为今日变绿挥霍结构</td><td>真懒省的是下周重复劳动</td></tr>
    <tr><td>急躁</td><td>给自检闭环（测试/构建/截图）；并行第二 worktree</td><td>一条提示词生成整应用，半途耗尽上下文</td><td>真急催的是机器自证，不是人盯梢</td></tr>
    <tr><td>傲慢</td><td>为上线结果署名，能解释改动与证据</td><td>智能体说 Done 就信</td><td>代码谁敲的不重要，责任在人</td></tr>
    <tr><td>（智能体独有）</td><td>勤勉须设上限，像给 token 设上限</td><td>放任精灵无「不吃种子粮」规矩</td><td>Wall 原三美德仍归人，勤勉归 agent</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】先规格后代码与宪法</h3>
  <p><strong>核心思路：</strong>无验收检查的规格仍是愿望；规格之上「宪法」装载不变规则（测试策略、风格、禁区）。</p>
  <p><strong>操作：</strong>① 智能体先采访你再写 SPEC.md → ② 新会话带干净上下文开工 → ③ 改规格则停构建、更新规格、再开新会话 → ④ 大需求走 constitution→specify→plan→tasks。</p>
  <p><strong>选型：</strong>一行可修的小 bug 不必写规格；spike 可扔，产出是规格初稿。</p>
  <div class="pitfall"><strong>避坑：</strong>五个智能体并行而无收敛规格 → 两天写规格；一百个则规格永不收敛。实现中途改规格 = 太晚。</div>
  <p><strong>原文：</strong>「当智能体已经开始写代码时，再改规格就太迟了。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】任务编号、依赖与波次（Waves）</h3>
  <p><strong>核心思路：</strong>计划须可勾选；每任务小到单会话可完成，并以检查收尾。</p>
  <p><strong>操作：</strong>T001 起编号；<code>[P]</code> 仅当与其他任务零共享（文件/迁移/schema）；<code>(depends on T00N)</code> 写清依赖；harness 自动聚波次，前波完成再并行后波。</p>
  <p><strong>关键理解：</strong>给每个任务都打 [P] 会导致双写迁移或在不存在表上盖楼——并行标记不等于任意并行。</p>
  <p><strong>落地：</strong>写代码前通读规格+计划+任务，找需求与任务缺口；任务清单落盘为文件。</p>
</div>

<div class="card">
  <h3>【决策/选型表】验证之门：何时信什么检查</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>日常 TDD</td><td>先红后绿 + linter/构建非过即败</td><td>智能体见「像完成」就停</td><td>无测试只靠人眼</td></tr>
    <tr><td>无人值守/工厂</td><td>Stop hook、保留测试（构建者不可见）</td><td>自写考卷永远及格</td><td>单靠 /goal 薄裁判</td></tr>
    <tr><td>UI 功能</td><td>真实浏览器 / Playwright 证据</td><td>curl 200 ≠ 按钮能动</td><td>仅单元测试</td></tr>
    <tr><td>功能清单</td><td>JSON + passes 字段</td><td>模型少改 JSON 于 Markdown</td><td>开放式 Markdown 勾选</td></tr>
    <tr><td>安全/支付/迁移</td><td>保留人工复审</td><td>功能绿仍可能越权/坏加密</td><td>测试全绿即合</td></tr>
  </table>
  <div class="highlight"><strong>落地：</strong>要求命令输出或截图作证据；保护测试文件（hook 封锁或当代码审）；Notion 教训——内网集成绿、外网用户全挂。</div>
</div>

<div class="card">
  <h3>【心法/原则卡】仓库即记忆与简短 AGENTS.md</h3>
  <p><strong>原则：</strong>智能体会遗忘，仓库会记住——任务清单 + 进度日志 + git 历史 = 跨会话记忆。</p>
  <p><strong>为什么重要：</strong>千行 AGENTS.md 致部分规则被无视；地图在手中，手册塞满房间则没地方干活。</p>
  <p><strong>怎么落地：</strong>TASKS.md 每会话领一项；时间戳工作日志；AGENTS.md 作指路地图链向设计文档；铁律进 hook，冷知识进 skill 按需加载；勤提交且说明充分。</p>
  <p><strong>边界：</strong>重复错误才固化为规则，否则手册膨胀。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】多智能体、ADR 与爬梯进工厂</h3>
  <p><strong>多智能体：</strong>独立 worktree；评审者不读构建者推理（否则第二构建者）；评审对照需求非「找茬」；增 agent 看交付成果非数量；40 PR 只细审五个 = 签核三十五个。</p>
  <p><strong>ADR：</strong><code>docs/decisions/NNNN-title.md</code> 永不复用编号；古怪代码当 Chesterton 栅栏，理由入库；MADR 确认节变测试则决策自护；推翻决策写新 ADR 勿改旧档。</p>
  <p><strong>黑暗工厂：</strong>Dan Shapiro L0–L5 是梯子非菜单；L5 灯灭但人仍为结果负责。升级前备保留场景、独立裁判、快速回滚。模型不自学错，大师改 harness（Hashimoto harness engineering）。</p>
  <div class="pitfall"><strong>致命：</strong>二级直跳五级一周产垃圾；工厂放大任一薄弱环（规格/保留检查/ADR）至十倍。</div>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：极致自动化派——「规格 + 全绿测试即可关人工灯，工程师只写意图。」</p>
  <p class="rebuttal-text">保留裁判是工厂最薄弱一环，token 账单也未必自负盈亏；没有人读的代码在支付与公开 API 上仍是赌博，仓促黑灯只是把技术债从 diff 挪到客户满意度模型里。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Harness 是新工位：治理上下文与权限，胜于责怪模型。</li>
    <li>三美德真假孪生区分「写一次规则」与「跳过检查」「整应用一提示」「Done 就信」。</li>
    <li>规格含验收检查与宪法；任务用依赖导波次，禁止滥用 [P]。</li>
    <li>验证倚确定性门 + 保留测试；仓库三件套承载记忆。</li>
    <li>多智能体靠 worktree 与契约评审；ADR 给每会话新工程师「为什么」。</li>
    <li>黑暗工厂是 L5 终点，须逐级爬梯并备好保留场景与回滚。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>精简 AGENTS.md 为地图，铁律移入 hook，构建命令入仓。</li>
    <li>下一功能先写 SPEC.md + 失败测试，再开干净会话实现。</li>
    <li>任务清单加 T00N、depends、[P] 与 Waves 示例块。</li>
    <li>为无人值守加保留 e2e 与测试文件保护 hook。</li>
    <li>为最近一次「古怪代码」补一篇 Nygard/MADR 决策记录。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>从「纠正智能体」转为「纠正 harness」——初学者修答案，大师修地图、波次与门；黑暗工厂不是插件开关，而是前十卷练习叠满后的第十一卷。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg);
console.log(`Wrote ${OUT} (${height}px)`);