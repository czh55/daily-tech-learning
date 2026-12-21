import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'deterministic-simulation-testing-in-go.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#1e40af}`;

const body = `
<h1>别再靠运气测并发：Go 确定性模拟测试实战</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">DST</span>
  <span class="tag tag-green">go-dst-kit</span>
  <span class="tag tag-orange">Seed 重放</span>
  <span class="tag tag-purple">synctest 对比</span>
</div>
<p class="subtitle">本文解决的核心问题是：并发 Bug 一旦发现却难以复现时，如何把调度、时钟、网络与故障都收进可控模拟器，用 Seed 精确重放失败轨迹，并在 AI 大量写并发代码的时代建立可自动探索的不变量测试闭环。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">DST 三支柱与工具链</h3>
  <div class="diagram">
    <div class="node">Simulation<br><span style="font-size:11px;font-weight:400">全真环境</span></div>
    <span class="arrow-sym">+</span>
    <div class="node node-green">Deterministic<br><span style="font-size:11px;font-weight:400">Seed 轨迹</span></div>
    <span class="arrow-sym">+</span>
    <div class="node node-orange">Testing<br><span style="font-size:11px;font-weight:400">不变量</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">go-dst-kit / tear</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">DST 不是穷举所有交错，也不是把 <code>go test -race</code> 换成新名字——它靠不同 Seed 与引导式探索主动撞状态空间，<strong>失败的可复现性</strong>才是核心价值。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】确定性模拟测试（DST）在解决什么</h3>
  <p><strong>在讲什么问题：</strong>生产上偶发的 goroutine 交错、网络延迟、fsync 前崩溃，传统单测往往测不到，测到了也复现不了。</p>
  <p><strong>关键理解：</strong>把外部不确定性（调度、时间、网络、磁盘、进程）变成模拟器里的可控变量，同一 Seed 产生同一执行过程。</p>
  <p><strong>怎么落地：</strong>为系统定义不变量（版本号唯一、无双 Leader、写入不丢等），在每个调度步或结束后断言。</p>
  <p><strong>边界：</strong>只有走 World 抽象路径的操作才被模拟；依赖库私自开 goroutine、用真实 I/O 会逃出沙盒，需适配层。</p>
  <p class="quote">原文：把程序运行时依赖的时间、调度、网络、磁盘和故障等外部因素放进一个可控的模拟环境，让测试能够主动探索不同的执行路径，并精确重放任何一次失败。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】go-dst-kit 与 dst.World</h3>
  <p><strong>核心思路：</strong>业务仍写普通 Go（goroutine/channel/mutex），但等待与非确定性操作改走 <code>*dst.World</code>；生产用 realworld，测试用 dsttest。</p>
  <p><strong>操作步骤：</strong>① <code>go get github.com/prince776/go-dst-kit</code>（Go 1.25+）② 业务代码注入 World，<code>w.Go</code> / <code>w.Sleep</code> / <code>dst.Mutex</code> ③ 写 DST 测试驱动多客户端并发 ④ 失败时 <code>go test -dst.seed=12345 -dst.v</code> 重放。</p>
  <p><strong>选型条件：</strong>Go 并发服务、存储或分布式组件，且你愿意把 I/O 边界收口到 World。</p>
  <p class="highlight"><strong>接力棒调度器：</strong>模拟环境同一时刻仅一个 goroutine 持权，遇 Sleep/Lock 交还调度器；全员阻塞时虚拟时钟跳到下一触发点，几十分钟场景可压到毫秒级。</p>
  <p class="pitfall"><strong>避坑：</strong>漏改一处原生 <code>time.Sleep</code> 或 <code>sync.Mutex</code> 即可让测试与生产语义分叉；迁移时要逐文件扫「逃离 World」的调用。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】synctest vs DST（go-dst-kit）</h3>
  <table>
    <tr><th>维度</th><th>testing/synctest</th><th>DST / go-dst-kit</th><th>结论</th></tr>
    <tr><td>定位</td><td>测试气泡内虚拟时间与同步</td><td>全系统调度 + 故障模拟</td><td>synctest 更轻，DST 更深</td></tr>
    <tr><td>API 心智</td><td>synctest.Test / Wait、bubble 内持久阻塞才推进时间</td><td>World + Seed + 不变量探测</td><td>测超时逻辑前者够用</td></tr>
    <tr><td>探索能力</td><td>多为开发者编排场景</td><td>多 Seed 探索交错与分区</td><td>分布式一致性更偏 DST</td></tr>
    <tr><td>迁移成本</td><td>包在 bubble 外代码影响小</td><td>需系统化 World 化</td><td>新服务可从一开始注入 World</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】何时用哪条测试路径</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>单服务超时/重试逻辑</td><td>synctest</td><td>标准库、气泡内时间可控</td><td>一上来全量 DST</td><td>迁移与心智成本过高</td></tr>
    <tr><td>多 goroutine 数据竞争</td><td>go-dst-kit + Seed</td><td>稳定复现交错</td><td>仅靠循环跑 race</td><td>仍可能漏罕见序</td></tr>
    <tr><td>多语言状态机/协议</td><td>tear（MBT + Shrinking）</td><td>动作序列 + 极简复现</td><td>硬写集成测试</td><td>序列爆炸难维护</td></tr>
    <tr><td>遗留大量直接 I/O</td><td>先适配层再 DST</td><td>否则模拟器管不住</td><td>直接上生产 DST</td><td>假绿测掩盖真实行为</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】DST 落地常见坑</h3>
  <p><strong>坑：第三方库后台 goroutine</strong> — 原因：不经 World 调度 — 解法：mock 或隔离在 realworld 单测 — 严重程度：致命。</p>
  <p><strong>坑：以为 DST 等于全路径覆盖</strong> — 原因：探索预算有限 — 解法：组合不变量 + 引导式探索 + CI 多 Seed — 严重程度：小心。</p>
  <p><strong>坑：与生产代码双份实现</strong> — 原因：测试专用 Actor 模型 — 解法：坚持同一份业务代码双 World 运行（go-dst-kit 设计目标） — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】AI 时代的并发质量关</h3>
  <p><strong>原则：</strong>机器写并发代码的速度远超人类 review 交错空间，测试必须能「探索 + 重放 + 缩例」闭环。</p>
  <p><strong>怎么落地：</strong>为核心存储/队列/协调服务写 3～5 条不变量，CI  nightly 跑随机 Seed；失败把 Seed 贴进 issue。</p>
  <p><strong>适用边界：</strong>纯计算无共享状态的业务逻辑，DST 收益有限，synctest + 单测即可。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「有 race detector 和压测就够」</p>
  <p class="rebuttal-text">race 只对已跑到的交错报错，压测复现靠运气；没有 Seed 重放与不变量探索，AI 一夜间新增的分布式路径仍会带着「只出现过一次」的幽灵 bug 上线。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>DST = 可控模拟 + 确定性 Seed + 不变量测试，专治「难以复现」的并发与分布式故障</li>
    <li>go-dst-kit 用 World 让生产/测试共享同一份 Go 代码，Baton 调度与跳时钟换取探索速度</li>
    <li>tear 走 MBT/Shrinking 路径，与 go-dst-kit 互补而非简单移植</li>
    <li>synctest 管气泡内时间同步；DST 管调度交错与故障注入，层次不同</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>按文中 dst-demo 跑通 KV Store 示例，故意注入版本冲突看 DST 是否抓住</li>
    <li>挑一个核心服务列出 3 条系统不变量，评估哪些调用需 World 化</li>
    <li>现有超时单测对照能否改写为 synctest bubble</li>
    <li>失败测试把 <code>-dst.seed</code> 或 tear replay token 写入 CI 日志规范</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>测并发的主战场从「多跑几遍赌运气」变成「控制外部世界并用 Seed 把失败钉死在案」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');