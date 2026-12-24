import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'blood-vs-rust-compilation-speed-build-artifacts.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#9a3412,#ea580c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #ea580c}
.card h3{font-size:22px;font-weight:700;color:#9a3412;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fff7ed,#ffedd5);border:2px solid #fdba74;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#9a3412}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#9a3412,#ea580c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#9a3412;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#9a3412}`;

const body = `
<h1>Blood vs Rust：编译与产物实测成绩单</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Rust 1.97.1</span>
  <span class="tag tag-orange">Blood v0.0.19</span>
  <span class="tag tag-green">增量检查</span>
  <span class="tag tag-purple">AI 反馈环</span>
</div>
<p class="subtitle">本文解决的核心问题是：在同等计算逻辑、隔离缓存的 Ubuntu 裸机小基准下，Blood 是否真如宣传那样同时战胜 Rust「编译慢」与「target 膨胀」——还是用数据澄清它赢在增量反馈与二进制体积、输在冷启动与完整构建。</p>

<div class="map">
  <h3 style="font-size:20px;color:#9a3412;margin-bottom:12px;text-align:center">实测对比的两条工程叙事</h3>
  <div class="diagram">
    <div class="node node-blue">Rust<br><span style="font-size:11px;font-weight:400">冷启动 / 完整构建快</span></div>
    <span class="arrow-sym">↔</span>
    <div class="node">Blood<br><span style="font-size:11px;font-weight:400">热缓存 / 增量检查快</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">共同议题<br><span style="font-size:11px;font-weight:400">Agent 时代反馈环</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px"><code>blood build</code> 默认对标 Rust 的 <code>cargo build --release</code>；Debug 需 <code>blood build --dev</code>。Blood 官方「改一行 ~0.2s」是<strong>增量检查</strong>，不是完整编译。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Rust 两大痛点与 Blood 的对策方向</h3>
  <p><strong>在讲什么问题：</strong>读者关心 Blood 开源后是否替 Rust 减负——编译等待与 <code>target/</code> 体积。</p>
  <p><strong>关键理解：</strong>Rust 慢来自 Cargo/rustc/LLVM 多阶段与泛型单态化等；<code>target</code> 里 .rlib、incremental、fingerprint 都是有目的的构建资产。</p>
  <p><strong>Blood 思路：</strong>以定义为单位的增量检查（<code>check/test/lint/build</code>），识别受影响定义，选择性重跑测试。</p>
  <p><strong>边界：</strong>单文件 10 万条数据、5 次中位数、全新目录——<strong>不能</strong>外推大型多 crate 工程。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】可复现实验做法</h3>
  <p><strong>环境：</strong>Ubuntu 26.04，4 vCPU / 8GiB，Rust 1.97.1，Blood 0.0.19。</p>
  <p><strong>隔离：</strong>Rust 独立 <code>target/</code>；Blood 独立 <code>--db</code> 与 <code>XDG_CACHE_HOME</code>。</p>
  <p><strong>步骤：</strong>① <code>cargo clean</code> 后 release/check/test ② <code>blood check/test/run</code> 与同规模 checksum ③ 改叶子函数体测增量 check 与完整 debug/release ④ <code>du</code> 统计缓存并扣除 Blood <code>std-store</code> 硬链接共享部分。</p>
  <p><strong>对比相邻：</strong>Rust 亦有增量编译与 fingerprint；比较的是粒度、缓存策略与全量构建成本，不是「有无增量」。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】关键耗时与产物（文中中位数）</h3>
  <table>
    <tr><th>指标</th><th>Rust 1.97.1</th><th>Blood 0.0.19</th><th>一句话</th></tr>
    <tr><td>首次 check</td><td>0.087 s</td><td>0.215 s</td><td>Rust 约 2.5× 更快</td></tr>
    <tr><td>重复 check</td><td>0.019 s</td><td>0.004 s</td><td>Blood 约 4.75× 更快</td></tr>
    <tr><td>改函数体增量 check</td><td>0.043 s</td><td>0.024 s</td><td>Blood 快约 44%</td></tr>
    <tr><td>改函数体完整 debug 构建</td><td>0.092 s</td><td>0.168 s</td><td>Rust 仍更快</td></tr>
    <tr><td>独占缓存（首次后）</td><td>~5.3 MiB</td><td>~12.6 MiB（扣共享后）</td><td>Blood 约 2.4× 更大</td></tr>
    <tr><td>Release 二进制</td><td>435 KiB</td><td>121 KiB</td><td>Blood 约 1/3.6</td></tr>
    <tr><td>Debug 二进制</td><td>4.21 MiB</td><td>329 KiB</td><td>调试信息组织差异需牢记</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】工作负载该更信谁</h3>
  <table>
    <tr><th>场景</th><th>更值得关注</th><th>理由</th><th>慎选 Blood 若</th><th>为什么</th></tr>
    <tr><td>CI 全量 release / 冷克隆构建</td><td>Rust 现状</td><td>首次与完整构建 Rust 全胜</td><td>指望 Blood 立刻加速 CI</td><td>数据不支持</td></tr>
    <tr><td>人与 Agent 高频改局部逻辑</td><td>Blood 增量 check</td><td>24 ms vs 43 ms 级差异可积</td><td>每次都必须全量 link</td><td>完整构建 Blood 仍慢</td></tr>
    <tr><td>磁盘极紧张 dev 机</td><td>Rust 缓存 footprint</td><td>初始独占缓存更小</td><td>以为 Blood 更省盘</td><td>du 口径下反而更大</td></tr>
    <tr><td>嵌入式/分发体积敏感</td><td>Blood 二进制样本</td><td>同逻辑 release 明显更小</td><td>忽视默认链接与运行时差异</td><td>需更多真实依赖验证</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】读 benchmark 时别踩的坑</h3>
  <p><strong>坑：用 du 直接比 Blood 缓存</strong> — 含 std-store 硬链接 — 解法：扣除共享部分再比 — 严重程度：小心。</p>
  <p><strong>坑：把增量 check 快当成 CI 全量快</strong> — 完整 debug/release 仍 Rust 领先 — 严重程度：致命（错误选型）。</p>
  <p><strong>坑：拿 Debug 体积 1/13 宣称全面优于</strong> — 调试信息策略不同 — 解法：分开看 release 与真实项目 — 严重程度：小心。</p>
  <p><strong>坑：忽略 blood test 首次 ~1s 波动</strong> — 测试成本仍高 — 严重程度：可忽略于小实验、致命于大套件。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】竞争维度是反馈环长度</h3>
  <p><strong>原则：</strong>AI 拉高代码生成速度后，瓶颈转向检查、测试与修复循环；语言/工具链应优化「改动→可知对错」的时延。</p>
  <p><strong>落地：</strong>团队度量不只 TTFullBuild，也记 TTIncrementalCheck 与测试子集时间。</p>
  <p><strong>边界：</strong>Blood 仍 Early Pre-alpha；本次结论绑定 v0.0.19 与单机实验。</p>
  <p class="quote">原文：未来系统编程语言的竞争，可能不只是比谁能更快地把代码编译成机器码，还要比谁能让代码生成、检查、测试和修复形成更短的反馈循环。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Blood 乐观派 / 「Rust 编译另类已够」开发者</p>
  <p class="rebuttal-text">一张十行 checksum 微基准证明不了百万行 monorepo 里的链接与泛型爆炸；冷启动与 CI 全量构建仍 Rust 碾压时，换语言只为省几十毫秒 check 是工程师自嗨。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Blood <strong>尚未</strong>整体解决 Rust 编译慢与 target 膨胀；它在热缓存重复操作与增量 check 上领先</li>
    <li>完整 debug/release 构建与首次 test 成本仍偏向 Rust</li>
    <li>初始独占缓存与中间文件数量 Blood 更大；单次改动新增缓存 Blood 更少（+0.26 MiB vs +0.8 MiB）</li>
    <li>同配置下最终二进制 Blood 显著更小，但需更多真实依赖场景验证</li>
    <li>最值得跟踪的是「定义级增量 + 选择性测试」能否缩短 Agent 协作闭环</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>按文内方法在本地复跑 rust-demo 与 blood_demo，确认 median 与环境一致</li>
    <li>在团队仪表盘增加「增量 check」耗时，与全量 CI 分开看</li>
    <li>评估 Blood 前先看工作负载是「局部迭代」还是「冷启动/发布为主」</li>
    <li>读 Blood 缓存与 std-store 硬链接文档，避免磁盘规划误判</li>
    <li>继续跟踪 Blood 版本；勿在 Pre-alpha 上押注生产编译链替换</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>「新系统语言是否更快」应拆成「全量编译」与「人机/人机+Agent 迭代反馈」两道考题，Blood 目前只在后者露出优势。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');