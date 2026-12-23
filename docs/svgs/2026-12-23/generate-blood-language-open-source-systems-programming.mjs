import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-language-open-source-systems-programming.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#7f1d1d,#dc2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #dc2626}
.card h3{font-size:22px;font-weight:700;color:#991b1b;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fef2f2,#fee2e2);border:2px solid #fca5a5;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#991b1b}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#7f1d1d,#dc2626);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#991b1b;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#991b1b}`;

const body = `
<h1>Blood 开源：系统编程里的工程化验证路线</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">系统编程</span>
  <span class="tag tag-green">类型化效应</span>
  <span class="tag tag-orange">Pre-alpha</span>
  <span class="tag tag-purple">AI Agent 时代</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 Rust 已占据无 GC 内存安全高地、Rattle 推向端到端形式化证明的背景下，Blood 如何通过词法所有权、<code>needs/fails</code> 效应签名、内建属性测试与模型检查、以及亚秒级增量检查，把「可验证」嵌进日常工程反馈环，而非只在论文与证明器里存在。</p>

<div class="map">
  <h3 style="font-size:20px;color:#991b1b;margin-bottom:12px;text-align:center">Blood 设计语言能力栈</h3>
  <div class="diagram">
    <div class="node">编译期所有权<br><span style="font-size:11px;font-weight:400">无显式生命周期</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">Typed Effects<br><span style="font-size:11px;font-weight:400">needs / fails</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-orange">验证工具链<br><span style="font-size:11px;font-weight:400">属性测试 / 模型检查</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">增量编译<br><span style="font-size:11px;font-weight:400">改一行 ~0.2s</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">原生 / WASM</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">Blood 的模型检查<strong>不等于</strong> Rattle 那种从源码到机器码的证明链；它是在有限状态模型上探索可达状态，与单元测试「只测你写的用例」是不同层级的保证。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Blood 是什么、解决什么体验问题</h3>
  <p><strong>在讲什么问题：</strong>系统编程既要原生性能与内存安全，又要在 AI 大规模写码时让依赖、测试与验证可被机器重复执行，而不是散落在注释和外部框架里。</p>
  <p><strong>关键理解：</strong>官方定位 <em>A stupidly fast language for building anything</em>，目标覆盖原生与 WebAssembly；2026 年仓库 <code>github.com/anomalyco/blood</code> 完整开源，此前仅有演示与预编译工具。</p>
  <p><strong>关系：</strong>与 Rust 共享「无 GC + 编译期安全」命题；与 Rattle 共享「Agent 时代需要可验证语言」命题，但 Blood 更偏工程内建而非证明器优先。</p>
  <p><strong>落地：</strong><code>curl … install.sh</code> → <code>export PATH="$HOME/.blood/bin:$PATH"</code> → <code>blood new hello</code> → <code>blood test</code> / <code>blood run</code>。</p>
  <p><strong>边界：</strong>Early Pre-alpha，1.0 前不承诺兼容；密码学/TLS 未经审计，<strong>禁止生产使用</strong>。</p>
  <p class="quote">原文：目前更适合将 Blood 视为一个值得研究和实验的新语言项目，而不是直接投入生产环境。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】类型化效应与编译期可替换依赖</h3>
  <p><strong>核心机制：</strong>函数签名除参数与返回值外，用 <code>needs { … }</code> 声明所需系统能力，用 <code>fails { … }</code> 声明可能错误；编译器检查而非文档约定。</p>
  <p><strong>典型场景：</strong>写磁盘+读时钟的 <code>save_note</code>；测试块里 <code>provide { MemFs, Clock.Fixed }</code> 注入假环境，避免真盘与真实时间。</p>
  <p><strong>怎么落地：</strong>把「IO / 时钟 / 网络」从隐式全局副作用改成签名上的显式契约，再为每个契约写 provide 替身做隔离测试。</p>
  <p><strong>边界：</strong>效应系统不能替代你对业务不变式的定义；模型检查仍需要你写出状态与动作的类型。</p>
  <p class="highlight"><strong>设计取舍：</strong>把依赖注入从应用层设计模式抬到语言层，让 Agent 生成代码时依赖边界更难被「悄悄改掉」。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】上手、测试与模型检查示例</h3>
  <p><strong>操作步骤：</strong>① 分页函数 <code>page_count</code> 用 <code>test</code> + <code>assert</code> 内联测 ② 官方属性测试可对随机输入收缩最小反例 ③ 空气锁示例：<code>verify.spec</code> + <code>try_explore</code>，断言两扇门永不同时打开。</p>
  <p><strong>选型条件：</strong>需要探索「所有可达状态」而非几个手工用例时，优先模型检查；快速回归用内联 test。</p>
  <p><strong>对比相邻：</strong>Rust 单元/属性测试在生态 crate 里；Blood 把 test 与 verify 放进同一 <code>blood test</code> 工作流。</p>
  <p class="pitfall"><strong>避坑：</strong>不要以为 <code>report.verdict is .Proved</code> 就等于整个分布式系统安全——模型是你写的抽象，遗漏状态仍可能漏 bug。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Blood vs Rust vs Rattle</h3>
  <table>
    <tr><th>维度</th><th>Blood</th><th>Rust</th><th>Rattle</th><th>一句话</th></tr>
    <tr><td>内存安全</td><td>词法所有权，无显式生命周期参数</td><td>借用 + 生命周期标注</td><td>类型系统 + 形式化证明</td><td>Blood 减人类标注负担</td></tr>
    <tr><td>依赖表达</td><td><code>needs/fails</code> 在签名</td><td>Trait / 生态 DI</td><td><code>requires/ensures</code> 合约</td><td>Blood 偏可测替身</td></tr>
    <tr><td>验证深度</td><td>属性测试、有限模型检查</td><td>生态工具</td><td>到机器码的语义保持</td><td>工程验证 vs 证明链</td></tr>
    <tr><td>成熟度</td><td>Pre-alpha</td><td>生产级</td><td>研究/早期</td><td>现在只能实验跟踪</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】何时关注 Blood、何时继续用 Rust</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>线上支付 / 安全关键服务</td><td>继续 Rust / 成熟栈</td><td>Blood 所有权器有已知缺口且未审计</td><td>Pre-alpha Blood</td><td>官方明确警告 TLS 等</td></tr>
    <tr><td>研究 Agent 友好语法与内建验证</td><td>clone 仓库跑示例与属性测试</td><td>增量检查与效应签名值得对标</td><td>指望替代现有 CI 全量语言</td><td>生态与语法仍大变</td></tr>
    <tr><td>WASM 体积敏感</td><td>关注官方六负载基准（gzip 小约 25–27%）</td><td>特定场景有数据</td><td>把基准当普遍结论</td><td>原文强调仅特定测试</td></tr>
    <tr><td>需要端到端证明</td><td>跟踪 Rattle</td><td>目标在 MIR→机器码</td><td>用 Blood 模型检查顶替</td><td>保证层级不同</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】Pre-alpha 与 AI 时代语言 hype</h3>
  <p><strong>坑：见新语言就上生产</strong> — 原因：演示亮眼 — 解法：只在内网实验分支试用 — 严重程度：致命。</p>
  <p><strong>坑：把形式化验证当需求正确</strong> — 原因：验证的是你给的不变式 — 解法：人机协同定义「要证什么」 — 严重程度：致命。</p>
  <p><strong>坑：以为无生命周期等于无所有权成本</strong> — 原因：编译器代劳不等于无约束 — 解法：仍要理解移动/借用失败信息 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】AI 时代系统语言该优化谁的可读性</h3>
  <p><strong>原则：</strong>语言既要人可读，也要「机器可检查」——统一语法、显式效应、内建测试与验证比堆注释更符合 Agent 生产代码。</p>
  <p><strong>落地：</strong>在选型委员会里同时问「人好维护吗」和「静态/半自动能证到什么程度」。</p>
  <p><strong>边界：</strong>社区仍在争论「超级语言 + 多后端」是否现实；Blood/Rattle 都只是探索分支，不是终局答案。</p>
  <p class="quote">原文：AI 时代的系统编程语言，可能不只是让程序员写出更快的代码，还需要让机器更容易生成、理解、检查和验证正确的代码。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Rust 生态捍卫者 / 「再一门内存安全语言没必要」派</p>
  <p class="rebuttal-text">Rust 的招聘池、crate 生态与十年 battle-tested 工具链不是 Pre-alpha 新语言用「少写生命周期」就能换走的；Blood 若不能在 3–5 年内给出无可争议的生产案例，只会成为第四五个「Rust killer」幻灯片。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood 开源把无 GC 安全、类型化效应、内建属性测试/模型检查、增量编译与 @derive 元编程捆成一条工程化路线</li>
    <li>相对 Rust：弱化显式生命周期、强化签名级依赖与测试替身；相对 Rattle：停在有限模型与日常反馈，不追求机器码证明</li>
    <li>结构化并发（如 <code>race</code>）、原生 UI 与 WASM 表明野心是「全栈系统语言」，但成熟度远远不够</li>
    <li>HN 讨论折射共识：Agent 写码时代，语言的机器可验证性权重上升，但需求定义仍属人类</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>本地安装 Blood，跑通 <code>hello</code> 与分页 <code>blood test</code></li>
    <li>读空气锁模型检查示例，对照自己业务能否写出有限状态规约</li>
    <li>把 Blood/Rattle/Rust 三列对比表放进团队「Agent 语言」研讨材料</li>
    <li>在依赖 Blood 的任何实验服务前再次确认：不用官方未审计的 TLS/密码学模块</li>
    <li>订阅仓库 release 与语法变更，别在未锁定版本上写大量代码</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>系统语言竞争的下一个维度可能不是「谁更快」，而是「谁能让 AI 产出的代码更快被编译器证伪或证实」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');