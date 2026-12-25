import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'the-gpl-46-modern-go-changes.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#0f766e,#14b8a6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #0d9488}
.card h3{font-size:22px;font-weight:700;color:#0f766e;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#ecfdf5;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#065f46;border-left:4px solid #14b8a6}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ecfdf5,#ccfbf1);border:2px solid #5eead4;border-radius:14px;padding:12px 16px;text-align:center;min-width:90px;font-weight:700;font-size:12px;color:#0f766e}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:10px 12px;text-align:left;font-weight:700;color:#0f766e;border-bottom:2px solid #cbd5e1}
td{padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:13px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#0f766e}
ul{margin:8px 0 8px 20px;color:#475569;line-height:1.8;font-size:15px}`;

const body = `
<h1>the-gpl：46 项变化补全现代 Go</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go 1.5→1.27</span>
  <span class="tag tag-green">开源教材</span>
  <span class="tag tag-orange">Example 测试</span>
  <span class="tag tag-purple">AI Tutor</span>
</div>
<p class="subtitle">本文解决的核心问题是：《The Go Programming Language》停在 Go 1.5，十余年语言演进造成「经典章节与当下写法」断层——the-gpl 如何按原书 13 章结构整理 46 项 Before/Now 变化，并用可执行 Example 与 AI 助教把静态教材变成可持续更新的现代 Go 入口。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0f766e;margin-bottom:12px;text-align:center">学习路径：原书章节 ↔ 现代变化</h3>
  <div class="diagram">
    <div class="node node-blue">GPL 原书<br>章节知识</div>
    <span class="arrow-sym">↔</span>
    <div class="node">Modern Go<br>46 条变化</div>
    <span class="arrow-sym">→</span>
    <div class="node">Example 测试<br>CI 可运行</div>
    <span class="arrow-sym">+</span>
    <div class="node">AI Tutor<br>在线问答</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">原书关于循环变量闭包的经典警告在 <strong>go.mod ≥ Go 1.22</strong> 后语义已变——不是原书「错了」，而是模块 Go 版本声明决定你适用哪套规则。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】the-gpl 项目定位</h3>
  <p><strong>在讲什么问题：</strong>2015 年版「Go 语言圣经」无法覆盖泛型、迭代器、模块、结构化日志、JSON v2、并发原语演进等。</p>
  <p><strong>关键理解：</strong>46 项变化按 GPL 13 章归类（非单纯版本年表），每项回答 Before / Now / Go Version；42 项带 Example 测试，CI 与部署前跑 Go 1.27.5，页面输出为真实运行结果。</p>
  <p><strong>落地：</strong>克隆 the-gpl 仓库，从正在读的原书章节跳转 Modern Go 对应条目，本地 <code>go test</code> 验证示例。</p>
  <p><strong>边界：</strong>补充资源不是官方第二版教材，不能替代全面阅读 Release Notes 与提案文档。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】按章节速查的代表性变化（实操向）</h3>
  <p><strong>第 1 章入门：</strong><code>for i := range n</code>（1.22）；<code>math/rand/v2</code> 与自动播种（1.20/1.22，安全场景仍用 <code>crypto/rand</code>）；<code>io/ioutil</code> 迁移到 <code>io</code>/<code>os</code>（1.16）。</p>
  <p><strong>第 2–4 章结构/类型：</strong><code>new(3)</code> 表达式（1.26）；类型别名 <code>type A = B</code>（1.9+）；<code>math/bits</code>；泛型与类型参数（1.18+）；<code>slices</code>/<code>maps</code> 包与 clear/copy 语义更新。</p>
  <p><strong>第 5–7 章函数/方法/接口：</strong>泛型函数与方法；<code>any</code> 取代 <code>interface{}</code>；errors.Is/As；cmp.Ordered；接口嵌入与约束演进。</p>
  <p><strong>第 8–9 章并发：</strong>loop var 语义（1.22）；<code>sync.Map</code> 改进；<code>atomic</code> 类型值化；<code>context</code> _afterFunc；可能的 <code>sync.WaitGroup.Go</code> 等工具链友好 API。</p>
  <p><strong>第 10–13 章工具/测试/反射/底层：</strong>Go modules；<code>go work</code>；fuzzing；<code>testing/synctest</code>（1.25+）；<code>log/slog</code>；<code>net/http</code> 路由增强；<code>encoding/json/v2</code> 方向；unsafe 规则收紧等。</p>
  <p class="highlight"><strong>操作步骤：</strong>① 确认项目 <code>go</code> 版本行 ② 打开 the-gpl 同章条目 ③ 对照 Before 清理旧习惯 ④ 运行 Example 输出 ⑤ 把差异记入团队 style guide。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】读 46 项变化时的常见误区</h3>
  <p><strong>坑：</strong>不升级 <code>go</code> 指令却使用 1.22+ 循环语义 — <strong>解法：</strong>模块版本行与 CI 工具链对齐 — 严重程度：致命。</p>
  <p><strong>坑：</strong>用 <code>math/rand</code> 做安全随机 — <strong>解法：</strong>密钥/Token 坚持 <code>crypto/rand</code> — 严重程度：致命。</p>
  <p><strong>坑：</strong>新代码继续 <code>ioutil.*</code> — <strong>解法：</strong>按 1.16 迁移表改 <code>os.ReadFile</code> 等 — 严重程度：小心。</p>
  <p><strong>坑：</strong>把 AI Tutor 当权威 — <strong>解法：</strong>以 Example 测试与官方文档为准 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【决策/选型表】遇到旧习惯时怎么选现代写法</h3>
  <table>
    <tr><th>场景</th><th>推荐（Now）</th><th>核心理由</th><th>避免（Before）</th><th>为什么不行</th></tr>
    <tr><td>循环 n 次</td><td><code>for i := range n</code></td><td>更简洁，1.22+</td><td>三段式 for</td><td>冗长且易错</td></tr>
    <tr><td>读整个文件</td><td><code>os.ReadFile</code></td><td>官方迁移目标</td><td><code>ioutil.ReadFile</code></td><td>已弃用</td></tr>
    <tr><td>闭包捕获循环变量</td><td>直接捕获（1.22+ 模块）</td><td>每轮新变量</td><td>手写 <code>v := v</code></td><td>旧模块仍需</td></tr>
    <tr><td>可选 JSON 字段指针</td><td><code>new(3)</code> 等（1.26）</td><td>少样板</td><td>临时变量再取址</td><td>啰嗦</td></tr>
    <tr><td>泛型集合操作</td><td><code>slices</code>/<code>maps</code></td><td>标准库一等支持</td><td>手写 for+append</td><td>易错且难复用</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】原书 GPL vs the-gpl Modern Go</h3>
  <table>
    <tr><th>维度</th><th>2015 GPL 纸质/电子版</th><th>the-gpl 补充</th><th>一句话</th></tr>
    <tr><td>组织方式</td><td>线性教材 13 章</td><td>同章映射 46 条变化</td><td>读到哪补到哪</td></tr>
    <tr><td>可验证性</td><td>读者自行敲代码</td><td>Example 测试进 CI</td><td>输出可信</td></tr>
    <tr><td>版本覆盖</td><td>Go 1.5</td><td>1.7–1.27（文内提 1.28 RC）</td><td>仍需跟进新版本</td></tr>
    <tr><td>交互</td><td>无</td><td>AI Tutor + 在线运行经典程序</td><td>教材服务化</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】AI 时代经典教材如何进化</h3>
  <p><strong>原则：</strong>静态纸质 + 开源增量页 + 自动化测试 + 助教，比指望官方第二版更快跟上语言节奏。</p>
  <p><strong>落地：</strong>团队维护「章节 ↔ 变化 ID」清单；升级 Go 次版本时跑一遍 the-gpl 示例 diff。</p>
  <p><strong>边界：</strong>46 项是 curated 子集，不是 Go 全部变更；边缘提案与实验特性需另查 release note。</p>
  <p class="quote">原文：它没有按照 Go 版本简单罗列 Release Notes，而是沿用原书的章节结构——读者在读某个知识点时可直接找到后来的变化。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「只信官方文档」的 Release Note 原教旨主义者</p>
  <p class="rebuttal-text">四十六条精选加 AI 助教容易把学习者锁在二手总结里，错过提案背后的取舍与破坏性细节，真升级生产还得啃完整 release note。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Go 语言圣经的知识骨架仍有效，但大量 Before 写法已被模块版本与标准库演进替代</li>
    <li>the-gpl 用章节对齐的 46 项 + Example 测试，把「十年差异」变成可点击、可运行、可 CI 的材料</li>
    <li>泛型、slices/maps、循环变量、slog、HTTP 路由、json v2、synctest 等改变了日常编码默认选项</li>
    <li>AI Tutor 与在线运行是服务层创新，验证真相仍以测试输出与 go.dev 为准</li>
    <li>项目本身亦是 Go 工程实践样本，可读其仓库结构学习教材即代码库</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>打开 the-gpl Modern Go 页，定位你正在重读的 GPL 章节</li>
    <li>检查主力仓库 <code>go</code> 版本行，列出仍依赖旧语义的代码（ioutil、循环变量、rand.Seed）</li>
    <li>本地跑 2–3 个 Example 测试，对照页面输出</li>
    <li>在升级 Go 小版本前，用 46 项清单做 code review 主题周</li>
    <li>尝试 AI Tutor 提问时附上具体章节号，并回源官方文档核对</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>学 Go 不应再假设「圣经 + 官方文档碎片」够用——需要像 the-gpl 这样按章节缝合演进史，并把教材交付成可测试的开源服务。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');