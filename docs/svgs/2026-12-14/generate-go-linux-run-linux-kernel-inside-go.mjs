import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-linux-run-linux-kernel-inside-go.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f0fdf4,#ecfdf5);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#047857,#10b981);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-teal{background:#ccfbf1;color:#0f766e}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #10b981}
.card h3{font-size:22px;font-weight:700;color:#047857;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border:2px solid #6ee7b7;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#047857}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-purple{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border-color:#a78bfa;color:#6b21a8}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#047857,#10b981);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#047857;border-bottom:2px solid #cbd5e1}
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
<h1>23ms 启动 Linux：Go 进程里跑起了一个内核</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-teal">go-linux</span>
  <span class="tag tag-green">unkernel</span>
  <span class="tag tag-blue">wasm2go</span>
  <span class="tag tag-orange">OCI / Testcontainers</span>
  <span class="tag tag-purple">轻量沙箱</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何在无 Docker Daemon、无 root、无 KVM 的前提下，用一条 Go 调用在进程内启动真实 Linux 内核并运行 ARM64/OCI 工作负载，以及这条 unkernel→Wasm→Go 链路的优势边界和适用场景。</p>

<div class="map">
  <h3 style="font-size:20px;color:#047857;margin-bottom:12px;text-align:center">go-linux 技术链路</h3>
  <div class="diagram">
    <div class="node">Linux 内核<br><span style="font-size:11px;font-weight:400">C → arch/wasm</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-blue">unkernel<br><span style="font-size:11px;font-weight:400">Wasm 模块</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-purple">wasm2go AOT<br><span style="font-size:11px;font-weight:400">生成 Go 源码</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-orange">go-linux<br><span style="font-size:11px;font-weight:400">linux.New()</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">Guest ARM64<br><span style="font-size:11px;font-weight:400">kwemu 模拟</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">内核走 Go 原生执行，用户态程序走 CPU 模拟——整机模拟器连内核也要模拟硬件</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「23ms 启动 = 可以替代 Docker 跑所有生产负载」。作者明确区分：<strong>启动与快照</strong>是优势，<strong>Guest 计算</strong>因指令模拟可能远慢于原生；定位是快速创建/销毁隔离环境，不是通用高性能运行时。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】go-linux 到底是什么</h3>
  <p><strong>在讲什么问题：</strong>测试或工具链常依赖 Docker Engine，CI 与本地环境不一致时很痛苦；能否把 Linux 当成 Go 库嵌进进程？</p>
  <p><strong>核心机制：</strong>真实 Linux 内核经 unkernel 编成 Wasm，再经 wasm2go 落成可链接的 Go 包；调用 <code>linux.New(linux.Config{})</code> 即在当前进程内得到独立进程表、文件系统与网络栈的 Linux 环境。</p>
  <p><strong>关键理解：</strong>不是系统调用兼容层或玩具 Shell，也不是传统 VM；内核仍是原内核，迁移路径是 C→Wasm→Go 而非用 Go 重写内核。</p>
  <p><strong>典型场景：</strong>Testcontainers 无守护进程、嵌入 OCI 镜像的单文件 CLI、Agent 按任务拉起隔离 Linux。</p>
  <p><strong>边界说明：</strong>计算密集型 ARM64 负载不适合；实验性项目，生产需自行评估稳定性与安全模型。</p>
  <div class="quote">「Linux 不再一定是一个需要单独部署和管理的外部基础设施，它可以成为 Go 应用内部的一个执行组件。」</div>
</div>

<div class="card">
  <h3>【概念拆解卡】unkernel 与 kwemu 的分工</h3>
  <p><strong>在讲什么问题：</strong>用户空间是 ARM64 机器码，无法在 Wasm VM 里直接跑，如何保证「真内核 + 真用户程序」？</p>
  <p><strong>核心机制：</strong>修改版 Linux 以 <code>arch/wasm</code> 编成 Wasm 模块；kwemu 在内核侧模拟 64 位 ARM，syscall 交回 Wasm 内核处理，MMU 仍由 Linux 管理。</p>
  <p><strong>关键理解：</strong>只模拟用户态 CPU，内核 Wasm 原生跑——这是相对整机模拟器更快的原因。</p>
  <p><strong>典型场景：</strong>浏览器里跑 Linux（unkernel 起源）、go-linux 把同一条内核链搬进 Go 二进制。</p>
  <p><strong>边界说明：</strong>Guest 架构与模拟开销绑定；不等于在宿主原生架构上零损耗执行。</p>
  <div class="relation"><strong>相关概念：</strong>与 wazero 等 Wasm Runtime 不同，go-linux 在构建期 AOT，运行时不再加载 Wasm 字节码。</div>
</div>

<div class="card">
  <h3>【方法/工具卡】从零体验到 OCI 与 embed</h3>
  <p><strong>标签：</strong>上手实验 · Docker API 兼容</p>
  <p><strong>核心思路：</strong>按 README 安装 go-linux → 最小 <code>linux.New</code> → 拉 OCI 镜像跑容器 → 可选 <code>//go:embed</code> 把镜像打进二进制。</p>
  <p><strong>操作步骤：</strong>① 满足 Go 版本与平台要求（macOS/Linux，无 cgo）；② 创建 VM 并在 Guest 内执行命令；③ 用项目提供的 Docker 兼容 API 对接 testcontainers-go；④ 需要便携分发时将镜像 embed 后单文件交付。</p>
  <p><strong>选型条件：</strong>需要毫秒级冷启动、快照恢复（约 2～3ms，PostgreSQL 恢复后约 46ms 可接单）的测试或沙箱，而非长时间满载计算。</p>
  <p><strong>避坑：</strong>README 基准来自 Apple M5 等特定环境，勿直接外推到所有 CPU；镜像与导出体积动辄数十 GB 级时要注意磁盘分区。</p>
  <div class="highlight"><strong>落地建议：</strong>在现有 Go 集成测试里用 go-linux 替代「必须装 Docker Desktop」的前置条件，先跑一个 Postgres/Redis OCI 用例验证链路。</div>
</div>

<div class="card">
  <h3>【跨概念对比表】go-linux vs Docker/KVM vs TinyEMU-Go</h3>
  <table>
    <tr><th>对比维度</th><th>go-linux</th><th>Docker + Engine</th><th>整机模拟 (TinyEMU-Go)</th><th>一句话结论</th></tr>
    <tr><td>依赖</td><td>Go 二进制，无守护进程</td><td>containerd/运行时守护进程</td><td>纯 Go 模拟器</td><td>嵌入进程 vs 外部基建 vs 全栈模拟</td></tr>
    <tr><td>启动量级</td><td>~23ms 基础 / ~50ms OCI</td><td>通常更高（守护进程摊销）</td><td>更重</td><td>快在环境创建，非算力</td></tr>
    <tr><td>内核真实性</td><td>真 Linux（Wasm→Go）</td><td>宿主共享/命名空间隔离</td><td>模拟硬件上的内核</td><td>go-linux 内核不模拟硬件跑</td></tr>
    <tr><td>计算性能</td><td>Guest 指令模拟，CPU 密集弱</td><td>接近原生（同架构）</td><td>全路径模拟，更慢</td><td>短任务隔离优先</td></tr>
    <tr><td>方向</td><td>OS 进 Go 进程</td><td>运维标准化</td><td>Go 写模拟器</td><td>与 gokm（Go 进内核）形成对照轴</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】评估 go-linux 时别踩的坑</h3>
  <p><strong>坑名：</strong>用启动时间推广到吞吐 benchmark</p>
  <p><strong>原因：</strong>Guest 默认模拟 ARM64，计算密集会明显慢于宿主原生。</p>
  <p><strong>原文说法：</strong>性能优势在启动与快照，不代表通用计算性能优势。</p>
  <p><strong>解法：</strong>压测区分「环境创建」与「业务 CPU」两段；重计算仍用原生或 KVM。</p>
  <p><strong>严重程度：</strong>致命（架构选型误判）</p>
  <p style="margin-top:14px"><strong>坑名：</strong>以为 wasm2go = 用 Go 重写 Linux</p>
  <p><strong>原因：</strong>中间表示迁移，可维护性与上游内核同步仍是难题。</p>
  <p><strong>解法：</strong>按实验项目跟踪上游 unkernel/wasm2go 版本，勿当 LTS 基础设施承诺。</p>
  <p><strong>严重程度：</strong>小心</p>
</div>

<div class="card">
  <h3>【决策/选型表】什么任务适合用 go-linux</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>不推荐</th><th>为什么不行</th></tr>
    <tr><td>CI 无 Docker 的集成测试</td><td>go-linux + OCI 依赖服务</td><td>无 root/无守护进程，与 testcontainers 思路契合</td><td>强行装 DinD</td><td>运维与安全成本高</td></tr>
    <tr><td>AI Agent 单次任务沙箱</td><td>按任务 linux.New + 销毁</td><td>毫秒级创建/快照恢复</td><td>长驻共享容器</td><td>隔离与泄漏风险</td></tr>
    <tr><td>单文件交付带运行环境</td><td>embed 容器镜像</td><td>二进制自包含</td><td>多镜像在线拉取</td><td>离线场景失败</td></tr>
    <tr><td>高性能批处理</td><td>宿主原生或 KVM</td><td>避免 Guest 模拟税</td><td>go-linux 跑满 CPU</td><td>指令模拟瓶颈</td></tr>
    <tr><td>探索 Go/OS 边界</td><td>对照 TinyEMU-Go、gokm</td><td>三种方向覆盖用户态/模拟器/内核模块</td><td>只盯一个 demo</td><td>误判技术成熟度</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】Linux 作为「可编程能力」而非「外部服务器」</h3>
  <p><strong>原则：</strong>当 Linux 能以库的形式随 Go 进程生灭，测试依赖、不可信代码执行、自包含工具分发都从「运维问题」变成「API 设计问题」。</p>
  <p><strong>为什么重要：</strong>Agent 与云开发机普及后，频繁创建短时隔离环境比长期守护容器更常见。</p>
  <p><strong>原文支撑：</strong>作者展望测试基础设施、Agent 沙箱、单文件应用三条落地线，并提醒性能边界。</p>
  <p><strong>怎么落地：</strong>选一条现有 testcontainers 用例做 PoC；记录冷启动、快照恢复与一次完整测试耗时；与 Docker 路径对比维护成本。</p>
  <p><strong>适用边界：</strong>实验生态，团队需接受跟进 Goshima 系项目（go-json/go-yaml/wasm2go）的变更节奏。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：生产容器/KVM 运维派</p>
  <p class="rebuttal-text">为省一个 Docker 守护进程把内核 Wasm-AOT 进业务二进制，体积、安全审计面和内核同步成本都会暴涨，成熟度远不如 containerd+KVM，只适合 demo 而非线上主流路径。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>go-linux 通过 unkernel→wasm2go 把真 Linux 内核嵌进 Go 进程，Guest ARM64 由 kwemu 模拟</li>
    <li>无需 Docker Daemon、root、KVM、cgo；可跑 OCI、兼容 Docker API、支持 embed 单文件分发</li>
    <li>亮点是约 23ms/50ms 级启动与 2～3ms 快照，而非 Guest 计算吞吐</li>
    <li>与 TinyEMU-Go、gokm 并列，分别从模拟器与内核模块方向探索 Go/OS 边界</li>
    <li>适合测试沙箱、Agent 隔离、便携工具；CPU 密集与生产默认仍应谨慎</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>克隆 go-linux 仓库，在本地跑通 README 最小 <code>linux.New</code> 示例</li>
    <li>选一个 testcontainers-go 用例，评估在无 Docker 机器上的可行性</li>
    <li>对目标 OCI 镜像测一次冷启动与一次快照恢复耗时，写入团队基线</li>
    <li>对 CPU 密集脚本同时跑「宿主原生 vs go-linux Guest」对比，避免误判性能</li>
    <li>关注 wasm2go/unkernel 发行说明，再决定能否进入 CI 默认路径</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>Linux 不必永远是机房里的另一台机器——在 Go 里它可以像 JSON 库一样被实例化，但「能启动」不等于「该扛所有负载」，要把快启动隔离与算力场景分开选型。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');