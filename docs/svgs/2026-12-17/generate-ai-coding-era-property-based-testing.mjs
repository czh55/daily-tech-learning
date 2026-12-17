import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-coding-era-property-based-testing.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#faf5ff,#ede9fe);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#6b21a8,#9333ea);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-indigo{background:#e0e7ff;color:#3730a3}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #9333ea}
.card h3{font-size:22px;font-weight:700;color:#6b21a8;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#f3e8ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#581c87;border-left:4px solid #a855f7}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border:2px solid #c4b5fd;border-radius:16px;padding:14px 18px;text-align:center;min-width:90px;font-weight:700;font-size:12px;color:#5b21b6}
.node-ai{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-pbt{background:linear-gradient(135deg,#fef3c7,#fde68a);border-color:#fbbf24;color:#92400e}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#6b21a8,#9333ea);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#6b21a8;border-bottom:2px solid #cbd5e1}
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
<h1>AI 写代码的时代，为什么古老的属性测试突然火了？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-purple">PBT</span>
  <span class="tag tag-indigo">AI Agent</span>
  <span class="tag tag-green">可执行规格</span>
  <span class="tag tag-blue">Shrinking</span>
  <span class="tag tag-orange">Rapid / Proptest</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI 同时生成实现与示例型单测会共享认知盲区时，如何用属性测试声明可执行规格、自动探索输入空间，并与 LLM 形成「提假设—找反例—缩最小例—修复」的验证闭环。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6b21a8;margin-bottom:12px;text-align:center">验证分工闭环</h3>
  <div class="diagram">
    <div class="node">人类<br><span style="font-size:11px;font-weight:400">目标与约束</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-ai">LLM<br><span style="font-size:11px;font-weight:400">实现 + 提炼 Property</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-pbt">PBT<br><span style="font-size:11px;font-weight:400">Generator + Shrinking</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">反例<br><span style="font-size:11px;font-weight:400">回归固化</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">单测问「这个输入对不对」；PBT 问「大量输入是否始终满足约束」</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「PBT 是 AI 新发明」。QuickCheck（约 2000 年）及 Hypothesis、Rapid、Proptest 早已存在；变的是 AI 降低了写生成器的成本，并放大了「代码产速 &gt; 验证能力」的裂缝。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】属性、生成器、Shrinking</h3>
  <p><strong>在讲什么问题：</strong>如何不靠穷举样例覆盖未知边界？</p>
  <p><strong>核心机制：</strong>Property 描述普遍规则（如排序后有序且元素 multiset 不变）；Generator 随机/结构化造输入；失败时 Shrinking 把数百元素失败缩成最小反例，便于定位与交给 Agent 修复。</p>
  <p><strong>典型场景：</strong>编解码往返 <code>decode(encode(x)) = x</code>、状态机操作序列不变量、双实现一致性。</p>
  <p><strong>边界：</strong>PBT 不能形式化证明全输入正确；错误属性会导致「测过但业务错」。</p>
  <p class="quote">原文：传统单元测试验证具体输入；属性测试检查大量可能输入是否始终满足约束。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Go Rapid 与 Rust Proptest 上手</h3>
  <p><strong>核心思路：</strong>用库包装随机轮次 + 性质断言 + 自动缩减。</p>
  <p><strong>操作步骤（Go）：</strong>1) <code>go get pgregory.net/rapid@v1.3.0</code> 2) <code>rapid.Check</code> 内用 <code>rapid.SliceOf(rapid.Int())</code> 抽输入 3) 断言 <code>slices.IsSorted</code> 与频次 map 相等 4) CI 提高预算 <code>go test -rapid.checks=10000</code> 5) 复杂系统用 <code>rapid.StateMachineActions</code>。</p>
  <p><strong>操作步骤（Rust）：</strong>依赖 proptest，在 <code>proptest!</code> 宏里用 <code>prop::collection::vec</code> 生成向量并断言有序与计数一致。</p>
  <p><strong>避坑：</strong>刚开始只用 Round-trip、Invariant、Metamorphic（如二次排序不变）三类模式即可，不必一上来造复杂生成器。</p>
  <p class="highlight"><strong>Agent 工作流落地：</strong>完成功能后强制 Agent：提炼性质 → 写生成器 → 跑 PBT → 分析反例 → 修复 → 将最小反例固化为回归测试。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】AI 时代为何 PBT 翻红</h3>
  <table>
    <tr><th>维度</th><th>示例型单元测试</th><th>属性测试 + AI</th><th>结论</th></tr>
    <tr><td>盲区</td><td>与实现同源时易集体漏边界</td><td>随机探索输入空间</td><td>AI 写单测不能替代探索</td></tr>
    <tr><td>规格表达</td><td>离散样例</td><td>Round-trip / 不变量等可执行规格（Kiro Executable Specification）</td><td>LLM 擅长从需求提炼性质</td></tr>
    <tr><td>失败反馈</td><td>大尺寸失败用例难读</td><td>Shrinking 给 Agent 高信噪比报告</td><td>利于自动修复闭环</td></tr>
    <tr><td>业界案例</td><td>—</td><td>Anthropic+Claude 挖 Python 生态近千缺陷；Datadog Ephyra 迭代生成器；Kiro 75 次随机测发现安全隐患</td><td>方向值得关注但成本仍要评估</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】PBT 不是银弹</h3>
  <p class="pitfall"><strong>属性写错：</strong>测试通过但业务错误——AI 推断的性质可能偏离真实约束（Anthropic 实验里大量报告非真 Bug）。</p>
  <p class="pitfall"><strong>通过≠正确：</strong>受生成器分布、轮次预算限制，仍属抽样测试。</p>
  <p class="pitfall"><strong>可达性：</strong>Teleport 强调 Safety 须结合可达性，否则测试可能根本没走到危险路径就「绿」了。</p>
  <p class="highlight"><strong>多层防御：</strong>与覆盖率引导 Fuzzing、模型检查（P 语言 + Rapid 状态机，Teleport 实践）组合，而非互相替代。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】便宜的是代码，昂贵的是「正确」</h3>
  <p><strong>原则：</strong>写代码变便宜后，核心竞争力是能否定义正确性并建立可靠验证机制。</p>
  <p><strong>怎么落地：</strong>在 Agent 模板里把 PBT 设为固定关卡；人类确认性质是否与业务一致。</p>
  <p><strong>原文支撑：</strong>人类定义目标和约束，Agent 实现与提假设，自动化验证持续找反例，人类最终验收。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「示例单测 + Code Review 足够」派</p>
  <p class="rebuttal-text">Agent 一次吐上千行时 Review 与手写样例根本追不上输入空间，没有 Shrinking 反例的 PR 只是在用人类注意力赌模型没共盲。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>AI 放大「实现与测试同源盲区」，属性测试用随机探索补洞</li>
    <li>三大支柱 Property / Generator / Shrinking，与 LLM 分工：AI 提炼规格，框架证伪</li>
    <li>Go Rapid、Rust Proptest 可从小性质起步；复杂系统可接状态机与形式化模型</li>
    <li>属性可能错、测试有限、需可达性——应构建多层验证而非迷信银弹</li>
    <li>2000 年代的 PBT 在 2026 年因成本结构变化迎来第二春</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>为一个核心纯函数添加 Rapid 或 Proptest 的 Round-trip / 有序+元素守恒双属性</li>
    <li>在 Agent 提示词中增加「至少 N 条性质 + 跑 PBT + 固化最小反例」清单</li>
    <li>CI 提高 <code>-rapid.checks</code> 或 proptest 案例数于关键包</li>
    <li>阅读 Datadog Ephyra、Teleport P+Rapid 文章，评估是否引入 Agent 迭代生成器</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>软件工程重心从「谁能写得快」转向「谁能说清楚什么算对，并让机器持续找反例」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');