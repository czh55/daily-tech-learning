import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-error-handling-try-catch.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff1f2,#ffe4e6);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#be123c,#e11d48);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #e11d48}
.card h3{font-size:22px;font-weight:700;color:#be123c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fff1f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#9f1239;border-left:4px solid #f43f5e}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fff1f2,#ffe4e6);border:2px solid #fda4af;border-radius:14px;padding:12px 14px;text-align:center;min-width:72px;font-weight:700;font-size:12px;color:#be123c}
.node-go{background:linear-gradient(135deg,#ecfdf5,#ccfbf1);border-color:#5eead4;color:#0f766e}
.node-rust{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#be123c,#e11d48);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#be123c;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:13px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#be123c}`;

const body = `
<h1>Blood 错误处理：fails、? 与「非 Java 式」try/catch</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-red">Blood</span>
  <span class="tag tag-blue">显式错误边界</span>
  <span class="tag tag-green">模式匹配 catch</span>
  <span class="tag tag-orange">defer / errdefer</span>
</div>
<p class="subtitle">本文解决的核心问题是：Blood 在 Go/Rust 式显式错误之上为何仍引入 try/catch——Tony Bai 说明其并非回到隐式异常，而是用 <code>fails</code> 声明边界、<code>fail</code>/<code>?</code>/<code>??</code> 传播与默认值，再用 try/catch 做类型化匹配、继续传播与局部恢复，并配合 defer/errdefer 做资源清理。</p>

<div class="map">
  <h3 style="font-size:20px;color:#be123c;margin-bottom:12px;text-align:center">错误从产生到恢复的路径</h3>
  <div class="diagram">
    <div class="node">fails 声明</div>
    <span class="arrow-sym">→</span>
    <div class="node">fail 产生</div>
    <span class="arrow-sym">→</span>
    <div class="node node-rust">? 传播</div>
    <span class="arrow-sym">⇢</span>
    <div class="node">?? 默认</div>
    <div class="node node-go">try/catch 分类</div>
    <div class="node">defer 清理</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">看到 <code>try/catch</code> 不等于回到 Java 隐式异常——Blood 的 catch 建立在<strong>已声明的错误类型</strong>上，用模式匹配处理，未匹配分支可用 <code>_ => ?</code> 继续向外传播。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】fails 子句与显式错误边界</h3>
  <p><strong>在讲什么问题：</strong>Go 的 <code>error</code> 常常看不出具体错误族；Rust 用 <code>Result&lt;T,E&gt;</code> 标明 E。</p>
  <p><strong>关键理解：</strong>Blood 返回值仍是 <code>-&gt; u64</code>，可能错误写在 <code>fails { TooBig }</code>——边界可见、类型受约束、未处理会 <code>unhandled_failure</code> 诊断。</p>
  <p><strong>怎么落地：</strong>设计 API 时把可失败类型列入 fails；错误类型需满足 <code>Discard</code> 等约束。</p>
  <p class="quote">原文：读函数签名，就能知道它可能产生哪些错误。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】fail、? 与 ?? 的分工</h3>
  <p><strong>操作步骤：</strong>① 条件不满足时 <code>fail TooBig { n }</code> ② 向上传递用后缀 <code>?</code> ③ 简单兜底用 <code>checked(200) ?? 0</code>。</p>
  <p><strong>选型条件：</strong>所有错误都应上报→只用 <code>?</code>；不关心原因只要默认值→<code>??</code>；要按错误类型分支→进 try/catch。</p>
  <p class="pitfall"><strong>避坑：</strong>滥用 <code>??</code> 会吞掉错误语义，无法区分「文件不存在」与「权限不足」等不同恢复策略。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】try/catch 的真正角色</h3>
  <p><strong>关键理解：</strong><code>try { checked(x)? }</code> 让内层 <code>?</code> 的失败交给 catch，而非立刻让外层函数 fails；catch 用模式 <code>TooBig { .. } =&gt; 100</code> 做局部恢复。</p>
  <p><strong>对比相邻：</strong>同一段可同时展示 try/catch（分类）与 <code>??</code>（统一默认）——职责不同。</p>
  <p><strong>边界：</strong>不是捕获笼统 Exception，而是匹配 fails 里声明过的具体类型/变体。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】catch 模式：合并、重抛与兜底</h3>
  <p><strong>核心能力：</strong><code>AppError.Missing | AppError.Forbidden =&gt; 0</code> 合并分支；<code>_ =&gt; ?</code> 未匹配则继续传播；<code>e =&gt; fail e</code> 重新抛出；<code>e =&gt; "error: $e"</code> 在单一剩余类型下可 Show 输出。</p>
  <p><strong>落地建议：</strong>优先写具体模式，再写 <code>_</code> 分支，避免宽泛 catch-all 让错误静默消失。</p>
  <p class="highlight"><strong>try 的另一用途：</strong>把可能 fails 的块转换成「正常返回值」——在 try 内用 <code>?</code>，由 catch 把失败映射为值（类似 Result 消歧）。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Go / Rust / Blood 错误风格</h3>
  <table>
    <tr><th>维度</th><th>Go</th><th>Rust</th><th>Blood</th><th>结论</th></tr>
    <tr><td>错误可见性</td><td>常为泛型 error</td><td>Result&lt;T,E&gt;</td><td>fails 子句</td><td>Blood 签名级列举</td></tr>
    <tr><td>传播</td><td>if err != nil</td><td>?</td><td>?</td><td>Blood 与 Rust 接近</td></tr>
    <tr><td>局部恢复</td><td>switch err</td><td>match</td><td>try/catch 模式</td><td>Blood 语法更像 catch</td></tr>
    <tr><td>默认值</td><td>手工分支</td><td>unwrap_or</td><td>??</td><td>?? 最简单</td></tr>
    <tr><td>资源清理</td><td>defer</td><td>Drop</td><td>defer + errdefer</td><td>errdefer 专扫错误路径</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】在 Blood 里选哪种错误语法</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>错误应上报给调用者</td><td><code>?</code></td><td>保持 fails 链完整</td><td><code>?? 0</code></td><td>掩盖失败原因</td></tr>
    <tr><td>任意失败同一默认值</td><td><code>??</code></td><td>少样板代码</td><td>大段 try/catch</td><td>过度设计</td></tr>
    <tr><td>按错误类型不同恢复</td><td>try/catch</td><td>模式匹配清晰</td><td>多层 if</td><td>丢失类型信息</td></tr>
    <tr><td>部分处理、其余上抛</td><td><code>_ =&gt; ?</code></td><td>精确控制边界</td><td>空 catch</td><td>静默吞错</td></tr>
    <tr><td>失败路径额外清理</td><td>errdefer</td><td>与 defer 分工</td><td>defer 里猜 err</td><td>成功路径也执行</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】从 Go/Rust 迁移时的误会</h3>
  <p><strong>坑：把 try/catch 当成 Java finally 万能兜</strong> — Blood 要求类型化匹配 — 严重程度：致命。</p>
  <p><strong>坑：fails 未列出的 fail</strong> — 编译期 unhandled_failure — 严重程度：小心（其实是好事）。</p>
  <p><strong>坑：catch 里 catch-all 返回 0</strong> — 难排查 — 解法：具体模式 + <code>_ =&gt; ?</code> — 严重程度：小心。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Go 派「凡 try/catch 一律异端」</p>
  <p class="rebuttal-text">Blood 的 try 块只缩短「已类型化 failures 的局部恢复」写法，外层仍由 fails 与编译器约束传播链——拒绝的是隐式堆栈异常，不是结构化匹配本身。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood 把声明（fails）、产生（fail）、传播（?）、默认（??）、恢复（try/catch）、清理（defer/errdefer）串成体系</li>
    <li>try/catch 服务「按错误类型分类处理」，不是替代显式错误类型</li>
    <li>catch 支持合并模式、继续传播与 fail e 重抛，避免 Java 式宽泛捕获</li>
    <li>对系统编程语言学习者，Blood 展示了在 Go 显式与 Rust Result 之间的第三条语法路径</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>读 Blood 官方指南中的 checked/try-catch/catch-patterns 示例并本地跑通</li>
    <li>新函数先列 fails 再写 fail/，默认恢复优先想清该用 ?? 还是 try/catch</li>
    <li>需要部分处理、部分上抛时显式写 <code>_ =&gt; ?</code>，不要空 catch</li>
    <li>错误路径资源释放用 errdefer，与成功路径 defer 分开</li>
    <li>与团队约定：禁止未匹配错误的静默兜底值</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>try/catch 在 Blood 里是「类型化控制流糖」，不是回到异常满天飞。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');