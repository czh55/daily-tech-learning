import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rust-reference-std-layering-core-alloc-std.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff7ed,#ffedd5);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#c2410c,#ea580c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-rust{background:#fed7aa;color:#9a3412}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #ea580c}
.card h3{font-size:22px;font-weight:700;color:#c2410c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#fff7ed;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#9a3412}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#fff7ed,#fed7aa);border:2px solid #fdba74;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#9a3412}
.node-core{background:linear-gradient(135deg,#f1f5f9,#e2e8f0);border-color:#94a3b8;color:#334155}
.node-alloc{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-std{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#c2410c,#ea580c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#c2410c;border-bottom:2px solid #cbd5e1}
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
<h1>Rust 为什么把标准库拆成 core、alloc、std 三层？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-rust">no_std</span>
  <span class="tag tag-orange">标准库分层</span>
  <span class="tag tag-green">嵌入式</span>
  <span class="tag tag-blue">HashMap / hashbrown</span>
  <span class="tag tag-purple">跨平台抽象</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何用「实现某功能需要什么外部能力」这条判断线理解 core、alloc、std 的单向依赖边界，以及为何日常用的 std::Vec 与 alloc::Vec 是同一类型、默认 HashMap 却必须落在 std。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c2410c;margin-bottom:12px;text-align:center">标准库三层依赖（单向）</h3>
  <div class="diagram">
    <div class="node-core">core<br><span style="font-size:11px;font-weight:400">无堆、无 OS</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-alloc">alloc<br><span style="font-size:11px;font-weight:400">需全局分配器</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-std">std<br><span style="font-size:11px;font-weight:400">OS/运行时服务</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">std 重新导出 core/alloc 类型，是日常开发的统一入口，不是「另实现一套类型」</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「<code>#![no_std]</code> = 不能用 Vec/String」。实际上只要 <code>extern crate alloc</code> 且宿主提供 <code>GlobalAlloc</code>，堆类型仍可在无 OS 库中使用；no_std 说的是不默认链接 std，而非禁止堆。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】用「需要什么」划边界</h3>
  <p><strong>在讲什么问题：</strong>单片机、WASM、Linux 服务端能否共用同一套 Option/Iterator 语义？若只有一个铁板 std 会怎样？</p>
  <p><strong>核心机制：</strong>core 提供与平台无关的语言设施；alloc 在 core 上增加堆分配抽象（不关心分配器从哪来）；std 再叠操作系统与平台运行时（文件、网络、线程、系统时间等）。</p>
  <p><strong>关键理解：</strong>拆分动机是可移植、按需付费、抽象统一——无 OS 不应失去 Result/Iterator，有 OS 的应用也不必为固件场景背走整套 syscall 依赖。</p>
  <p><strong>典型场景：</strong>库作者在 Cargo.toml 用 <code>default-features = false</code> + <code>features = ["alloc"]</code> 同时服务服务器与嵌入式。</p>
  <p><strong>边界说明：</strong>分层不是绝对公式（如不同 WASM target 对 std 支持不同）；Atomic 是否在 core 还取决于 <code>target_has_atomic</code>。</p>
  <div class="quote">「用多少能力，就依赖多少能力。每增加一层，就增加一类对运行环境的要求。」</div>
</div>

<div class="card">
  <h3>【概念拆解卡】Duration 与 Instant 的对照</h3>
  <p><strong>在讲什么问题：</strong>为什么同样是「时间」，一个落在 core、一个在 std？</p>
  <p><strong>核心机制：</strong><code>Duration</code> 是时间长度的数值封装，不读系统时钟；<code>Instant</code> 表示单调时间点，需要平台计时能力。</p>
  <p><strong>关键理解：</strong>归属看默认实现依赖什么环境能力，而非名字是否像「系统概念」。</p>
  <p><strong>典型场景：</strong>嵌入式用 Duration 做超时计算；需要真实单调时钟才引入 std 或平台 crate。</p>
  <p><strong>边界说明：</strong>若在 no_std 库中需要类似 Instant，要靠目标平台或专用 crate，不能假设 std 时间 API 存在。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】验证 std 只是聚合入口</h3>
  <p><strong>标签：</strong>上手实验 · 类型同一性</p>
  <p><strong>核心思路：</strong>用赋值兼容性证明 <code>std::vec::Vec</code> 与 <code>alloc::vec::Vec</code> 是同一类型；用 <code>type_name</code> 作诊断（非稳定 API）。</p>
  <p><strong>操作步骤：</strong>① <code>cargo new std_layers</code>；② 在 main 中同时 <code>use std::...</code> 与 <code>extern crate alloc</code>；③ 打印 type_name 并做 <code>let v2: alloc::vec::Vec&lt;i32&gt; = v1;</code> 无转换赋值；④ <code>cargo run</code> 观察 Option→core、Vec→alloc、HashMap→std 路径。</p>
  <p><strong>选型条件：</strong>业务二进制默认只用 <code>use std::...</code>；写可移植库时才需要显式区分层级。</p>
  <p><strong>避坑：</strong>不要把 type_name 输出当作类型定义位置的稳定证明，赋值测试才是硬证据。</p>
  <div class="highlight"><strong>落地建议：</strong>阅读依赖库的 feature 时，对照「库本身是否 no_std」与「最终二进制是否 std」——二者可以不同。</div>
</div>

<div class="card">
  <h3>【概念拆解卡】HashMap 为何不在 alloc</h3>
  <p><strong>在讲什么问题：</strong>BTreeMap 在 alloc，HashMap 却在 std——同样要堆，为何待遇不同？</p>
  <p><strong>核心机制：</strong>默认 <code>RandomState</code> + SipHash 需要高质量随机种子防 HashDoS；alloc 刻意不强制「安全随机源」或 OS 存在。</p>
  <p><strong>关键理解：</strong>分层看「默认实现的依赖」，不是看「概念上能否用堆实现哈希表」。</p>
  <p><strong>典型场景：</strong>no_std 用 <code>hashbrown</code>（<code>default-features = false</code> + <code>extern crate alloc</code>）；处理不可信输入时慎换无 HashDoS 防护的 BuildHasher。</p>
  <p><strong>边界说明：</strong>社区 hashbrown 版本与 feature 影响默认哈希器；安全需求须读文档再选 hasher。</p>
  <div class="relation"><strong>相关概念：</strong>hashbrown 也是 std HashMap 的底层实现基础，但在 no_std 需自行承担随机性与安全选型。</div>
</div>

<div class="card">
  <h3>【方法/工具卡】no_std + alloc 库实战</h3>
  <p><strong>标签：</strong>库作者 · feature 设计</p>
  <p><strong>核心思路：</strong>库 crate 设 <code>#![no_std]</code> + optional <code>alloc</code> feature；二进制 crate 正常用 std 调用该库。</p>
  <p><strong>操作步骤：</strong>① <code>cargo new nostd_demo</code> 建 lib+bin；② lib 中 <code>#![cfg_attr(not(feature="std"), no_std)]</code> 与 <code>#[cfg(feature="alloc")] extern crate alloc</code>；③ 在 Cargo.toml 定义 <code>default = ["std"]</code>、<code>alloc = []</code>、<code>std = ["alloc"]</code>；④ bin 依赖 lib 跑通 String/Vec 封装逻辑。</p>
  <p><strong>选型条件：</strong>希望同一 crate 同时上云端 WASM、MCU 时优先考虑三层 feature 而非复制代码。</p>
  <p><strong>避坑：</strong>自实现 GlobalAlloc 不是「给 Vec 一块静态数组」就够，须正确处理布局、对齐、分配与释放。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Rust 分层 vs Go「大而全」std</h3>
  <table>
    <tr><th>对比维度</th><th>Rust core/alloc/std</th><th>Go 标准库</th><th>C++ 标准库演进</th><th>一句话结论</th></tr>
    <tr><td>设计哲学</td><td>小核心 + 生态竞争</td><td>开箱即用、广度优先</td><td>逐步模块化、平台分化</td><td>Rust 用 crate 边界换多端移植</td></tr>
    <tr><td>随机数/正则等</td><td>多在 crates.io</td><td>常内置或 x/exp</td><td>偏标准+三方</td><td>Rust 降低核心兼容包袱</td></tr>
    <tr><td>无 OS 目标</td><td>core 仍可用</td><td>不适用</td><td>依赖实现</td><td>嵌入式/WASM 受益明显</td></tr>
    <tr><td>日常开发摩擦</td><td>std 重导出抹平</td><td>单一 import 路径</td><td>头文件/模块复杂</td><td>业务仍可只写 std</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】no_std 三个误区</h3>
  <p><strong>坑名：</strong>no_std 等于不能用堆</p>
  <p><strong>原因：</strong>混淆「不链接 std」与「禁止动态分配」。</p>
  <p><strong>原文说法：</strong>引入 alloc 并由宿主提供分配器即可使用 Vec/String。</p>
  <p><strong>解法：</strong>库开 alloc feature，文档写清分配器由谁提供。</p>
  <p><strong>严重程度：</strong>致命（架构误判）</p>
  <p style="margin-top:14px"><strong>坑名：</strong>加 no_std 就能直接跑单片机</p>
  <p><strong>原因：</strong>还需 target、分配器、panic 策略、启动代码等一整套移植。</p>
  <p><strong>解法：</strong>按嵌入式 book 完成 target 与 runtime 配置，而非只改 crate 属性。</p>
  <p><strong>严重程度：</strong>小心</p>
  <p style="margin-top:14px"><strong>坑名：</strong>no_std 库不能写测试</p>
  <p><strong>原因：</strong>测试可在 host 上开 std feature 跑单元测试。</p>
  <p><strong>解法：</strong><code>#[cfg(test)]</code> 下启用 std 或使用 <code>std</code> feature 的 dev-dependency。</p>
  <p><strong>严重程度：</strong>可忽略（流程问题）</p>
</div>

<div class="card">
  <h3>【决策/选型表】目标环境选哪一层</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>不推荐</th><th>为什么不行</th></tr>
    <tr><td>普通 Linux/macOS 服务</td><td>只用 std 入口</td><td>文件/网络/线程一站式</td><td>手写 syscall</td><td>重复造轮子且不安全</td></tr>
    <tr><td>RTOS / 裸机算法库</td><td>core 或 core+alloc</td><td>无 OS 仍可共享迭代器/错误类型</td><td>强依赖 std::fs</td><td>链接失败或体积暴涨</td></tr>
    <tr><td>WASM 需动态内存</td><td>alloc + 宿主分配器</td><td>与 OS 解耦</td><td>假设 std 全可用</td><td>部分 target 无完整 std</td></tr>
    <tr><td>no_std 要哈希表</td><td>hashbrown + 安全 hasher</td><td>不强制 RandomState/OS 随机源</td><td>照搬 std::HashMap</td><td>需要 std crate</td></tr>
    <tr><td>读开源库 Cargo.toml</td><td>对照 features 表</td><td>分清 alloc/std 开关含义</td><td>只看 crate 名</td><td>误判能否用于嵌入式</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】按能力付费的标准库哲学</h3>
  <p><strong>原则：</strong>先问「这个功能需要堆吗？需要 OS 服务吗？默认实现还依赖什么？」再决定放 core、alloc 还是 std。</p>
  <p><strong>为什么重要：</strong>HashMap 案例说明「类型概念」与「默认实现依赖」可以分道扬镳。</p>
  <p><strong>原文支撑：</strong>作者强调可移植、按需付费、抽象统一三大动机，并对比 Go 大而全与 Rust 克制核心。</p>
  <p><strong>怎么落地：</strong>设计库时先画依赖矩阵；对外暴露 <code>std</code>/<code>alloc</code>/<code>core</code> 三档 feature；文档写明最低环境需求。</p>
  <p><strong>适用边界：</strong>纯业务 CRUD 可一辈子只碰 std；系统库/OS/嵌入式作者必须精通三层。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「标准库就该一家包办」的 Go/Python 实用派</p>
  <p class="rebuttal-text">三层拆分让新手在读文档、配 feature、选 hashbrown 上持续付认知税，业务交付速度未必赚回嵌入式那一点可移植性。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>core / alloc / std 按「需不需要堆、需不需要 OS/平台服务」单向堆叠</li>
    <li>std 大量重导出，日常 std::Vec 与 alloc::Vec 是同一类型</li>
    <li>HashMap 进 std 是因为默认 RandomState 需要安全随机源，不是「哈希表本身离不开 OS」</li>
    <li>no_std 可与 alloc 共存；库与最终二进制对 std 的依赖可以分离</li>
    <li>相对 Go 大而全 std，Rust 选择小核心 + crates.io 生态竞争</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>本地跑通文中的 std_layers 与 nostd_demo，亲手验证类型同一性与 feature</li>
    <li>打开正在用的依赖 crate，读懂 <code>default-features</code> 与 <code>alloc</code>/<code>std</code> 开关</li>
    <li>若在 no_std 需要映射表，评估 hashbrown 版本与 BuildHasher 安全属性</li>
    <li>遇到编译路径出现 <code>core::</code> / <code>alloc::</code> 错误时，用「需要什么能力」判断该升哪一层</li>
    <li>写可复用库前用表格列出：仅 core、要堆、要 OS 三类 API 分别放哪</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>标准库不是一本书厚度的 API 列表，而是一套按运行环境能力切割的依赖契约——看懂三层，才算从「会写 Rust」进入「会设计可移植 Rust」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');