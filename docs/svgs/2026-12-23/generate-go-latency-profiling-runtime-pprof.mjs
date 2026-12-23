import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-latency-profiling-runtime-pprof.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#0f766e,#14b8a6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #14b8a6}
.card h3{font-size:22px;font-weight:700;color:#0f766e;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ecfdf5,#ccfbf1);border:2px solid #5eead4;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#0f766e}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#0f766e;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#0f766e}`;

const body = `
<h1>Go CPU Profile 的 Latency 采样：并行度校正后的挂钟贡献</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go #83669</span>
  <span class="tag tag-green">pprof</span>
  <span class="tag tag-orange">Dmitry Vyukov</span>
  <span class="tag tag-purple">延迟优化</span>
</div>
<p class="subtitle">本文解决的核心问题是：多核 Go 服务里，传统 CPU Profile 按 CPU 时间占比会把已充分并行的热点放大、把仍串行的短路径几乎抹平；Proposal #83669 如何通过采样间隔隐含并行度、在既有 CPU Profile 中增加 <code>latency</code> 样本类型，让你在同一文件里回答「谁真正拖慢墙上时钟」而不另起一套剖析流程。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0f766e;margin-bottom:12px;text-align:center">Go 性能观察工具分工</h3>
  <div class="diagram">
    <div class="node">CPU Profile<br><span style="font-size:11px;font-weight:400">cpu 样本</span></div>
    <span class="arrow-sym">+</span>
    <div class="node node-orange">latency 样本<br><span style="font-size:11px;font-weight:400">并行度校正</span></div>
    <span class="arrow-sym">‖</span>
    <div class="node node-blue">Block / Mutex</div>
    <span class="arrow-sym">‖</span>
    <div class="node">Execution Trace</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">新增的 <code>latency</code> 衡量的是<strong>CPU 活跃执行时间</strong>经并行度分摊后的贡献，<strong>不包含</strong>等数据库、网络、磁盘或锁阻塞的 Off-CPU 时间——那些仍要靠 Trace 与 Block/Mutex Profile。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】CPU Time vs Wall-clock Time</h3>
  <p><strong>在讲什么问题：</strong>优化目标为「请求更快完成」时，只看 CPU 占比可能优化错函数。</p>
  <p><strong>关键理解：</strong>128 核机器上 2 秒串行 + 1 秒满并行共 3 秒挂钟、130 CPU 秒；CPU Profile 串行阶段约 1.5%，Latency 视角约 66.7%。</p>
  <p><strong>关系：</strong>CPU Profile 服务吞吐与资源利用；Latency Profile 服务单次完成时间与用户体感。</p>
  <p><strong>落地：</strong>压测时同时问「CPU 烧在哪」和「挂钟卡在哪」。</p>
  <p><strong>边界：</strong>单线程程序两者近似重合，legacy 单体脚本收益有限。</p>
  <p class="quote">原文：如果我们的目标是减少程序完成时间，那么真正值得关注的，显然是第一阶段。但传统 CPU Profile 却几乎把它隐藏了起来。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】TensorFlow 案例：CPU 90% 不是该下手处</h3>
  <p><strong>原则：</strong>已高度优化的热点（矩阵乘）在 Latency Profile 里可能仍显眼，但边际收益低；Latency 会把几乎看不见的 Python 循环错误放大到约 70%。</p>
  <p><strong>怎么落地：</strong>先 Latency 找「挂钟大户」，再决定值得改算法还是改调用结构；Dmitry 修循环外提一次约 30% 延迟，并行化 Max Pooling 再约 30%，合计最高约 3 倍。</p>
  <p><strong>反面：</strong>跟着 CPU Profile 死磕已向量化的 matmul 可能浪费季度。</p>
  <p class="quote">原文：传统 CPU Profile 不仅可能遗漏真正的延迟瓶颈，甚至可能让开发者把精力集中在已经高度优化、实际上并不值得继续投入的代码上。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Proposal #83669 怎么用</h3>
  <p><strong>核心思路：</strong>在现有 CPU Profile 增加第三种 Sample Type <code>latency</code>（纳秒），不新增公开 API 与 CLI 开关。</p>
  <p><strong>操作步骤：</strong>① 照旧 <code>runtime/pprof.StartCPUProfile</code> / <code>go test -cpuprofile</code> / <code>net/http/pprof</code> ② 默认 <code>go tool pprof</code> 仍显示 cpu ③ 看延迟视图：<code>go tool pprof -sample_index=latency cpu.prof</code> 或在 Web UI 选 latency。</p>
  <p><strong>实现要点：</strong>100Hz 采样下，N 个可运行线程使样本间隔约 <code>T/N</code>；用相邻样本实际间隔估算每样本 latency 权重，并对空闲、丢样、Windows 轮询线程做 clamp/分摊。</p>
  <p class="pitfall"><strong>避坑：</strong>提案尚未合并，行为与开销以最终 release note 为准；别把实验性 profile 当 SLA 证据链唯一来源。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】为何不用「活跃 P 数」当并行度</h3>
  <p><strong>原因一：</strong>15 个 cgo 线程 + 1 个 Go 线程时活跃 P 可能为 1，但机器 16 路在跑——间隔法能把非 Go 线程采样算进去。</p>
  <p><strong>原因二：</strong>P「活跃」不等于占 CPU（ syscall、缺页、抢占、自旋）。</p>
  <p><strong>原因三：</strong>容器限 CPU 时 16 个 P 可能只分到 4 核，按 P 计数会高估并行、低估每样本挂钟权重。</p>
  <p><strong>边界：</strong>采样间隔法依赖信号到达规律，极端调度噪声下仍需与 Trace 交叉验证。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】样本类型与工具</h3>
  <table>
    <tr><th>维度</th><th>cpu</th><th>latency（提议）</th><th>Trace / Block</th><th>结论</th></tr>
    <tr><td>度量对象</td><td>CPU 执行时间</td><td>并行度校正后的 CPU 活跃贡献</td><td>调度、阻塞、I/O 时间线</td><td>latency 补 CPU 盲区</td></tr>
    <tr><td>优化目标</td><td>吞吐、能效、利用率</td><td>完成时间、构建时长</td><td>等待与临界区</td><td>目标不同工具不同</td></tr>
    <tr><td>Off-CPU</td><td>不覆盖</td><td>仍不覆盖</td><td>覆盖</td><td>必须组合使用</td></tr>
    <tr><td>学习成本</td><td>已普及</td><td>同一文件多索引</td><td>Trace 学习曲线陡</td><td>83669 降低门槛</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】性能调查先开哪种视图</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>API P99 变慢但 CPU 不高</td><td>Trace + Block/Mutex，再看 latency 样本</td><td>可能在等 I/O 或锁</td><td>只盯 cpu 样本</td><td>Off-CPU 不在 latency 里</td></tr>
    <tr><td>批处理墙钟长、CPU 也满</td><td>cpu 与 latency 对照</td><td>区分并行段 vs 串行段</td><td>只看火焰图最高帧</td><td>并行段天然占 CPU 比</td></tr>
    <tr><td>成本优化、降核数</td><td>cpu 样本为主</td><td>关注算力消耗</td><td>用 latency 当账单</td><td>指标语义不同</td></tr>
    <tr><td>regression 对比</td><td>同版本 pprof 双索引对比</td><td>同一采集文件</td><td>混用不同工具导出格式</td><td>可比性差</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】Latency Profile 误解</h3>
  <p><strong>坑：把 latency 当端到端 RTT</strong> — 原因：名称联想 — 解法：Off-CPU 用 Trace — 严重程度：致命。</p>
  <p><strong>坑：latency 低占比函数绝对不优化</strong> — 原因：仍可能是串行关键路径 — 解法：结合关键路径分析 — 严重程度：小心。</p>
  <p><strong>坑：认为 CPU Profile「错了」</strong> — 原因：指标目标不同 — 解法：按优化目标选视图 — 严重程度：可忽略。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：资深 SRE / 「火焰图够用了」派</p>
  <p class="rebuttal-text">云上多数延迟在下游与排队，proposal 里的 latency 仍锁在 On-CPU 采样壳里，对治理 P99 不过是多一个容易误读的百分比列，真正的金矿还是 trace 与 RED 指标而非再造 Quartz 1990 年的旧概念。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>多核时代 CPU 时间与挂钟时间叙事分裂，Dmitry 借 Linux perf 与 TensorFlow 实践把 Normalized Processor Time 思路推进到 Go pprof</li>
    <li>#83669 在不动 API 的前提下加 <code>latency</code> 样本，用采样间隔反推并行度，并处理空闲、丢样与 Windows 特例</li>
    <li>放弃纯 GMP 活跃 P 是为包容 cgo、真实 CPU 占用与 cgroup 限核</li>
    <li>Latency 与 Trace/Block/Mutex 互补，共同回答「程序究竟慢在哪」</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>跟进 golang/go#83669 与 CL 869881，在 tip 可用时试跑双索引 profile</li>
    <li>对当前最慢 Go 服务做一次「cpu vs latency」对照实验（即便先用 perf 演讲中的方法论）</li>
    <li>团队 wiki 补充：优化延迟时先查串行段与 Off-CPU，再动算法</li>
    <li>保留现有 Trace 工作流，不把 latency 样本单一化</li>
    <li>读 Quartz (1990) 与 LWN latency profiling 文章，建立历史上下文</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>性能优化要多问一句——「哪个函数真正拖慢了整个程序？」而不止于「谁消耗了最多 CPU」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');