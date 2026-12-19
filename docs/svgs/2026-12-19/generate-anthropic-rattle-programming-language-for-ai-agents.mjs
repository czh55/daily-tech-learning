import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'anthropic-rattle-programming-language-for-ai-agents.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#faf5ff,#f3e8ff);padding:48px 60px;color:#1e293b}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#6d28d9,#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #a855f7}
.card h3{font-size:22px;font-weight:700;color:#6d28d9;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#f3e8ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#581c87;border-left:4px solid #a855f7}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border:2px solid #c4b5fd;border-radius:14px;padding:12px 12px;text-align:center;min-width:76px;font-weight:700;font-size:11px;color:#5b21b6}
.arrow-sym{font-size:16px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#6d28d9,#a855f7);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#6d28d9;border-bottom:2px solid #cbd5e1}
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
<h1>Anthropic 造了一门给 AI 写的编程语言，人类还需要学吗？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-purple">Rattle / AnTT</span>
  <span class="tag tag-blue">依赖类型与证明</span>
  <span class="tag tag-green">Agent-first 设计</span>
  <span class="tag tag-orange">Research Preview</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI Agent 成为代码主生产者时，编程语言评价标准是否从「人类好学好用」转向「机器易生成、易证明、易自愈」；Anthropic 实验项目 Rattle + 证明助手 AnTT 把契约、验证链与 Agent Skills 绑在一起，预示人类角色从写语法走向定目标与审可信边界。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6d28d9;margin-bottom:12px;text-align:center">Rattle 栈：实现、证明、直至机器码语义</h3>
  <div class="diagram">
    <div class="node">Rattle 源码<br><span style="font-size:10px;font-weight:400">requires/ensures</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">MIR 语义<br><span style="font-size:10px;font-weight:400">义务提升</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">AnTT<br><span style="font-size:10px;font-weight:400">Agent 可预测求解</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">x86 后端<br><span style="font-size:10px;font-weight:400">+ x86-model</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「证明通过」≠ 绝对安全：规范可能错、前端到 MIR 仍在 TCB、AnTT 自身亦有可信缺口；Rattle 明确标注未审计、不维护、勿用于生产与不可信代码验证。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Rattle 三件套各自解决什么</h3>
  <p><strong>在讲什么问题：</strong>AI 几分钟能吐数千行代码，速度与正确性如何解耦？</p>
  <p><strong>核心机制：</strong>Rattle 做 Rust-like 系统实现；AnTT 做依赖类型证明与契约；x86-model 支撑到 Linux 进程级语义。目标除内存安全外，还要功能正确性并尽量延伸到优化后机器码。</p>
  <p><strong>关键理解：</strong>LLM 不只写实现，还要产可机器检查的证明；设计取舍倾向 Agent 可预测的错误反馈（多注解）而非人类舒适的隐式推导。</p>
  <p class="quote">原文：AnTT is designed for large-scale verification projects consisting primarily of agent-authored code.</p>
</div>

<div class="card">
  <h3>【方法/工具卡】契约示例与 Agent Skills 接入</h3>
  <p><strong>操作思路：</strong>函数用 <code>requires</code>/<code>ensures</code> 把前置/后置变成证明义务；即使 <code>unsafe</code> 指针访问，也要证明索引合法并描述返回值与向量元素关系。</p>
  <p><strong>落地：</strong>仓库自带 <code>skills/</code>，Getting Started 建议把 Skills 喂给 AI 模型写 Rattle；研究者可读 README/AnTT 文档，跟踪 GitHub anthropics/rattle，勿部署生产。</p>
  <p class="pitfall"><strong>避坑：</strong>无包管理器、主要 x86-64 Linux、标准库/契约不完整、FFI 与资源耗尽/侧信道等仍未全覆盖——现阶段是思想实验场，不是 Rust 平替。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】人类中心语言 vs Agent-oriented 实验</h3>
  <table>
    <tr><th>维度</th><th>Go/Rust/Python 主流</th><th>Rattle 方向</th><th>一句话</th></tr>
    <tr><td>设计对象</td><td>人类阅读、调试、招聘池</td><td>Agent 生成、证明、迭代</td><td>评价标尺正在迁移</td></tr>
    <tr><td>错误反馈</td><td>IDE 友好、隐式推导</td><td>可预测、便于 Agent 重试</td><td>牺牲部分人类书写甜头</td></tr>
    <tr><td>正确性手段</td><td>测试 + review + 静态分析</td><td>契约 + 形式证明链</td><td>成本从人力转向证明基建</td></tr>
    <tr><td>学习成本</td><td>工程师学语法</td><td>人类学「问题/约束/可信度」</td><td>不必死记语法细节</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】现在该怎么对待 Rattle</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>生产内核/支付路径</td><td>继续 Go/Rust 等成熟栈</td><td>官方否定生产与恶意代码验证</td><td>押注 Rattle 首发</td><td>Research preview + 无审计</td></tr>
    <tr><td>研究 AI+形式化验证</td><td>跟踪设计思想</td><td>头部实验室公开 Agent-first 语言实验</td><td>投入大量背语法</td><td>语法可能为 Agent 变体服务</td></tr>
    <tr><td>日常业务由 Agent 写 Go/Rust</td><td>现有语言 + Harness</td><td>生态与人才池仍在人类语言</td><td>等新语言再规模化</td><td>资产与生态不会一夜切换</td></tr>
    <tr><td>安全/合规审查岗</td><td>学证明链与 TCB 概念</td><td>未来审查「证明+规范」而非逐行</td><td>只看 diff 行数</td><td>生成速度使行数审查失效</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】对 Rattle 与 Agent 语言的误判</h3>
  <p class="pitfall"><strong>坑：</strong>把 Rattle 当下一代主力语言马上上生产。<strong>原因：</strong>平台、生态、维护状态均未就绪。<strong>解法：</strong>当研究信号，关注证明延伸到机器码的方法论。<strong>严重程度：</strong>致命</p>
  <p class="pitfall"><strong>坑：</strong>认为人类可读性会归零。<strong>原因：</strong>审查与对齐仍需人类语言与结构化文本。<strong>解法：</strong>角色转为选择者/边界设计者。<strong>严重程度：</strong>小心</p>
  <p class="pitfall"><strong>坑：</strong>忽视规范错误导致「证伪的安全」。<strong>原因：</strong>证明依赖规约与模型假设。<strong>解法：</strong>规范评审与 TCB 清单同等重要。<strong>严重程度：</strong>致命</p>
</div>

<div class="card">
  <h3>【心法/原则卡】人类还要不要学这门语言？</h3>
  <p><strong>原则：</strong>值得研究设计思想，现阶段不必为生产去学语法细节。</p>
  <p><strong>怎么落地：</strong>Go/Rust 工程师重点看四条：AI 代码如何接形式验证、Agent 友好类型/证明系统、证明如何延伸到编译器与机器码、Skills 如何降低新语言接入成本。</p>
  <p><strong>开放问题：</strong>若每家 AI 公司各推若干 Agent DSL，人类无法逐一学习——Agent 读规范+Skills 即可，人类负责问「解决什么问题、是否可信、适用何场景」。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：传统语言工程师 / 「Rust 已够」派</p>
  <p class="rebuttal-text">多一门 Agent 专用语言只会碎片化生态与招聘，人类审查与运维仍落在 Go/Rust 代码上，与其发明 Rattle，不如把证明助手嵌进现有编译器务实得多。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Rattle 信号重于语法：Agent 可能是语言第一设计对象，评价标准增加可生成性、可证明性、自愈成本</li>
    <li>技术栈 Rattle + AnTT + x86-model 试图让 AI 同时交付代码与可检查证明，并延伸到机器码（仍有 TCB 缺口）</li>
    <li>官方定位研究预览，工程限制多——关注思想，勿生产部署</li>
    <li>人类角色从语法使用者转向目标定义、可信边界与结果审查者</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>浏览 anthropics/rattle README 与 AnTT 设计说明，画出证明链与 TCB 清单</li>
    <li>团队讨论：Agent 生成代码的验收标准是否要从测试扩展到证明/契约</li>
    <li>继续用成熟语言跑业务，把 Rattle 当研讨会材料而非选型候选</li>
    <li>关注 HN/社区对「是否应抛弃人类语法糖」的分歧，形成己方原则</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>下一门「主流新语言」若出现，可能首先为 Agent 而非人类设计；人类竞争力在于定义问题与验证可信，而非背诵每门 DSL。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');