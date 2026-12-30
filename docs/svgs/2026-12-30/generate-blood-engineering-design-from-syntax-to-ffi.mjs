import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-engineering-design-from-syntax-to-ffi.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff1f2,#ffe4e6);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#be123c,#9f1239);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #e11d48}
.card h3{font-size:22px;font-weight:700;color:#9f1239;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fff1f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#9f1239;border-left:4px solid #e11d48}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fff1f2,#ffe4e6);border:2px solid #fda4af;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#9f1239}
.node-mid{background:linear-gradient(135deg,#fef3c7,#fde68a);border-color:#fbbf24;color:#92400e}
.node-high{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border-color:#a78bfa;color:#5b21b6}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#be123c,#9f1239);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#9f1239;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#9f1239}`;

const body = `
<h1>Blood 工程化：从 let/mut 到 Package、Unsafe 与 FFI</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-red">Package 边界</span>
  <span class="tag tag-blue">Namespace 路径</span>
  <span class="tag tag-green">能力授权</span>
  <span class="tag tag-orange">跨平台 Target</span>
</div>
<p class="subtitle">本文解决的核心问题是：Blood 除语法外是否具备真实软件项目的工程骨架——Tony Bai 依据 dev 分支文档，从只有 <code>let</code>、调用点 <code>mut</code>/<code>move</code>，到无 import 的 Package/Namespace、Git 式依赖、<code>std.Unsafe</code> 权限与 <code>extern service</code> FFI，说明其 pre-alpha 工程模型及成熟度边界。</p>

<div class="map">
  <h3 style="font-size:20px;color:#9f1239;margin-bottom:12px;text-align:center">Blood 工程能力块关系</h3>
  <div class="diagram">
    <div class="node">可变性<br><span style="font-size:11px;font-weight:400">let + mut 调用链</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">组织<br><span style="font-size:11px;font-weight:400">Package/Workspace</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-high">边界<br><span style="font-size:11px;font-weight:400">Unsafe/FFI/目标平台</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">Blood <strong>没有</strong>「取消可变性」——可变性体现在参数声明与<strong>调用处</strong>的 <code>mut</code>，而非 Rust 式的 <code>let mut</code> 变量修饰。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】let 与 mut 的所有权表达</h3>
  <p><strong>在讲什么问题：</strong>为何只见 <code>let</code>，没有 <code>let mut</code>。</p>
  <p><strong>关键理解：</strong>修改函数参数需在参数写 <code>mut</code>，调用方也要写 <code>mut</code>，把可变性暴露给调用链；<code>move</code> 显式转移所有权。</p>
  <p><strong>怎么落地：</strong>设计 API 时把「谁允许被改」写进签名与调用点，而非藏在函数体内。</p>
  <p><strong>边界：</strong>ownership checker 仍早期，官方承认安全代码也可能触发内存错误。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】无 import 的项目组织</h3>
  <p><strong>核心思路：</strong>每 <code>.blood</code> 文件属 Package，用 <code>namespace shop.cart</code>；跨文件用完整点路径如 <code>shop.cart.Line</code>。</p>
  <p><strong>操作步骤：</strong>① <code>package.blood</code> 声明 name/version/entry/deps ② <code>workspace.blood</code> 聚合多 Package ③ <code>blood pkg add/lock</code> 管理依赖 ④ 常用类型经 <code>@prelude</code>（Vec/Option/Result 等）。</p>
  <p><strong>Package vs Namespace：</strong>Package = 依赖、权限、FFI 边界；Namespace = 包内命名与可见性（<code>pub</code>/<code>priv</code>）。</p>
  <p class="pitfall"><strong>避坑：</strong>不要把 Namespace 当成 Rust「一文件一 mod」——可跨文件，文件夹映射是约定而非语法自动模块。</p>
</div>

<div class="card">
  <h3>【决策/选型表】第三方依赖从哪来</h3>
  <table>
    <tr><th>来源</th><th>用法</th><th>适合</th><th>现状限制</th></tr>
    <tr><td>官方 .Blood</td><td><code>blood pkg add csv</code></td><td>编译器配套标准库扩展</td><td>pkg/ 目录维护</td></tr>
    <tr><td>Git</td><td><code>github:owner/lib@v1</code> + <code>--path</code></td><td>第三方库</td><td>无集中发现</td></tr>
    <tr><td>本地 Path</td><td><code>blood pkg add ../lib</code></td><td>单仓多 Package</td><td>需自行 lock</td></tr>
  </table>
  <p class="highlight"><strong>原文结论：</strong>There is no central registry——有 Cargo 式 lock/权限，尚无 crates.io 级注册与分发。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Rust mod/use vs Blood namespace</h3>
  <table>
    <tr><th>维度</th><th>Rust</th><th>Blood</th><th>结论</th></tr>
    <tr><td>引用</td><td><code>use</code> 缩短路径</td><td>始终点路径</td><td>Blood 更显式冗长</td></tr>
    <tr><td>编译边界</td><td>Crate</td><td>Package</td><td>Package 兼管能力与 FFI</td></tr>
    <tr><td>模块声明</td><td><code>mod foo</code></td><td><code>namespace app.foo</code></td><td>不等价</td></tr>
  </table>
</div>

<div class="card">
  <h3>【概念拆解卡】Unsafe 作为需授权的能力</h3>
  <p><strong>关键理解：</strong>原始指针等需 <code>std.Unsafe</code>，通过 <code>provide { ... }</code> 块获得；非随处 <code>unsafe</code> 关键字。</p>
  <p><strong>权限边界：</strong>std/编译器可信；本地 Package 声明 ffi 可用部分底层；<strong>下载的第三方不能仅凭 allow_ffi 拿 std.Unsafe</strong>。</p>
  <p><strong>边界说明：</strong>设计意图是限制不安全操作在明确授权内，但 checker 未成熟，不能当已验证内存安全保证。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】FFI 与 C ABI</h3>
  <p><strong>操作路径：</strong>① <code>package.blood</code> 的 <code>ffi.symbols</code> 声明 C 符号 ② <code>pub extern service C { fn abs(x:i32)->i32 = "abs" }</code> ③ <code>provide { C }</code> 内调用 ④ <code>blood test</code>。</p>
  <p><strong>扩展：</strong><code>@repr(C)</code> 结构体/枚举、<code>@export</code> 供 C 回调（禁泛型/fails）、清单配置 C 源/链接库及 macOS/linux/windows 分平台 <code>Ffi.*</code>。</p>
  <p class="pitfall"><strong>避坑：</strong>FFI 是信任边界，非沙箱——允许 ffi 即允许进程权限内原生代码。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】跨平台与交付</h3>
  <p><strong>坑：以为 listed target = 任意宿主可编</strong> — wasm 需 Clang/wasm-ld，iOS 需 macOS+Xcode，Android 需 NDK — 严重程度：致命。</p>
  <p><strong>坑：Windows 当生产默认可用</strong> — 文档标实验性 — 严重程度：小心。</p>
  <p><strong>坑：1.0 前依赖稳定 ABI</strong> — 官方不保证向后兼容 — 严重程度：小心。</p>
  <p><strong>落地命令示例：</strong><code>blood build app.main --target linux-arm64 -o app-linux-arm64</code>；wasm 用 <code>wasm32-wasip1</code>。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】评价新语言的正确姿势</h3>
  <p><strong>原则：</strong>看项目变大、依赖变多、要原生库与多平台时，是否有一套自洽权限与边界模型。</p>
  <p><strong>Blood 信号：</strong>Package 捆绑能力/FFI 授权，把风险前置编译期——但生态、checker、registry 仍 early。</p>
  <p><strong>适用边界：</strong>pre-alpha 适合跟踪学习与局部试验，不宜无缓冲押注生产核心路径。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「没有 crates.io、checker 不成熟，谈工程化是营销」</p>
  <p class="rebuttal-text">central registry 与成熟 checker 是生态结果而非工程设计的唯一标尺——Blood 已明确 Package 权限、无 import 边界、Unsafe/FFI 分层，问题变成「这套规则能否随工具链收敛」，而非「能否写 Hello World」。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood 用调用点 mut/move 表达可变性，用 Package+Namespace+点路径替代 import/use</li>
    <li>依赖走官方包、Git tag 或本地路径，尚无中央 registry，但有 lock 与权限检查</li>
    <li>Unsafe 与 FFI 以能力与 provide 授权，第三方 FFI 不能随意获得 std.Unsafe</li>
    <li>多 Target 已布局，但工具链与 Windows 等仍分成熟度阶段；整体 pre-alpha</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>读 dev 版 Developer Guide，用 workspace 示例跑通 pkg add + lock + test</li>
    <li>写一个含 <code>mut</code> 参数与 <code>move</code> 调用的最小 API，体会调用链可读性</li>
    <li>试验 <code>extern service</code> 调 C 函数前，在清单限定 symbols 并隔离 Package</li>
    <li>选型前核对目标平台的 NDK/SDK/wasm 工具链，勿假设 CI 矩阵等于本机可编</li>
    <li>跟踪 ownership checker 进展，生产使用前重新评估 1.0 兼容承诺</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>从「Blood 语法像谁」转为「Package 权限 + FFI/Unsafe 边界能否承载你的交付形态」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');