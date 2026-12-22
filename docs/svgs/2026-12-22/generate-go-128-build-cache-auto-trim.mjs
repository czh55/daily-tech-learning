import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-128-build-cache-auto-trim.svg');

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
<h1>Go 1.28 GOCACHE 自动清理：分代、抽样与磁盘兜底</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go 1.28</span>
  <span class="tag tag-green">Issue #29561</span>
  <span class="tag tag-orange">trimbuildcache</span>
  <span class="tag tag-purple">CI / 容器友好</span>
</div>
<p class="subtitle">本文解决的核心问题是：GOCACHE 在容器、CI Runner 与小磁盘环境里单向膨胀乃至拖垮构建时，Go 1.28 如何用 size.txt 抽样估体、Young/Tenured 分代、类 GOGC 的增长触发（首次约 5GiB）、Linux statfs 低空间清理与跳过 archive 写入、以及长命令心跳防误删，让缓存成为可自我调节的资源而非被动堆积目录。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">Go 1.28 构建缓存管理链路</h3>
  <div class="diagram">
    <div class="node">size.txt<br><span style="font-size:11px;font-weight:400">抽样估体</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">Young / Tenured<br><span style="font-size:11px;font-weight:400">分代淘汰</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-orange">体积增长触发<br><span style="font-size:11px;font-weight:400">基准 × 系数</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">Linux statfs<br><span style="font-size:11px;font-weight:400">512MB/5%</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">cache.log</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">Go 原先按访问时间清理条目，但<strong>不能按住增长速度</strong>——大项目或 CI _burst 仍可能在淘汰发生前把盘写满；5 GiB 是<strong>首次体积触发点</strong>，不是 GOCACHE 硬上限。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Issue #29561 与 GOCACHE 角色</h3>
  <p><strong>在讲什么问题：</strong>自 Go 1.10 起构建缓存加速复用编译/链接中间结果，但目录只增不减时 <code>~/.cache/go-build</code> 可达数十 GB，在 9GB home 或 40GB 根分区上直接导致 <code>file system is full</code>。</p>
  <p><strong>关键理解：</strong>2019 年提出的磁盘感知清理长期搁置，2026 年 11 月重新进入 Go 1.28 里程碑；目标不是炫技语法，而是工具链主动管理自身资源消耗。</p>
  <p><strong>怎么落地：</strong>日常用 <code>go env GOCACHE</code> 确认路径；极端情况 <code>go clean -cache</code> 仍是核选项但会全量失效。</p>
  <p><strong>边界：</strong>自动清理改善默认体验，不能替代对共享 Runner 镜像与磁盘配额的运维规划。</p>
  <p class="quote">原文：真正改善开发者体验的，往往是让那些原本需要开发者自己操心的琐碎事情，可以交给工具链自动处理。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】size.txt 抽样估算缓存体积</h3>
  <p><strong>核心思路：</strong>避免每次 <code>go build</code> 全目录遍历；用 <code>size.txt</code> 维护估算总体积。</p>
  <p><strong>操作机制：</strong>每次构建随机阈值 0～64 MiB；仅当本次新增缓存超过阈值才更新估算并按抽样比例校正。小增量多次构建可合并统计；单次新增 1 GiB 则构建结束即更新。</p>
  <p><strong>选型条件：</strong>需要持续追踪体积又不想为管理付出显著 CPU 的开销时，此路径是默认答案。</p>
  <p class="highlight"><strong>工程取舍：</strong>缓存管理本身不能成为新的性能负担——与 Go 工具链一贯哲学一致。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Young / Tenured 分代管理</h3>
  <p><strong>核心机制：</strong>借分代 GC 思想——年轻代是尚未证明长期复用价值的一次性产物；成熟代是后续仍被复用的高价值条目。用 mtime 标记逻辑代际，无需独立数据库。</p>
  <p><strong>时间规则（落地备忘）：</strong>新建至少 30 分钟保护；60 分钟内访问过的文件不清理；年轻代超 90 分钟仍无复用可淘汰；成熟代长期未用约 5 天过期。</p>
  <p><strong>边界：</strong>低磁盘紧急清理时，成熟代超过 90 分钟保护龄也可删——这是兜底而非常态。</p>
  <p class="quote">原文：缓存不是越多越好，真正有价值的是那些未来仍然可能被复用的缓存。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】GOGC 式体积触发与 Linux 磁盘防护</h3>
  <p><strong>增长触发：</strong>相对「上次清理后的基准体积 × 增长系数」达到目标即清理；<strong>首次基于体积的触发约 5 GiB</strong>，之后随工作集自适应，小项目不被大项目上现身价。</p>
  <p><strong>Linux statfs：</strong>可用空间低于 <code>min(512 MiB, 文件系统容量 × 5%)</code> 时额外深度清理（10GB 盘约 500MB 即触发；100GB 盘阈值为 512MB）。</p>
  <p><strong>少写缓存：</strong>磁盘紧张时跳过将 package archive 写入 GOCACHE（仍编译，非全盘停写）；实验场景下相关写入量约可减少 98%；单次 go 命令内复用检测结果。</p>
  <p><strong>长命令并发安全：</strong>耗时数小时的 <code>go test</code> 记录所访问缓存，后台 goroutine 约 <strong>20 分钟</strong> 心跳刷新访问标记，防其他进程清理误删在用条目。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】旧机制 vs Go 1.28 自动裁剪</h3>
  <table>
    <tr><th>维度</th><th>仅按访问时间淘汰</th><th>Go 1.28 trimbuildcache</th><th>结论</th></tr>
    <tr><td>触发依据</td><td>条目多久未用</td><td>时间 + 体积增长 + 磁盘压力</td><td>可拦住爆发式增长</td></tr>
    <tr><td>价值判断</td><td>一视同仁</td><td>Young 快汰、Tenured 长留</td><td>磁盘留给高复用集</td></tr>
    <tr><td>容量策略</td><td>无总体积目标</td><td>比例触发，非固定上限</td><td>适配大小项目</td></tr>
    <tr><td>磁盘将满</td><td>可能继续写满</td><td>深清理 + 跳过 archive 缓存写入</td><td>优先保构建能跑完</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】不同环境下的缓存策略</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>本地大磁盘开发机</td><td>默认等 1.28 自动管理，偶查 <code>du -sh $(go env GOCACHE)</code></td><td>保留高价值成熟代加速</td><td>频繁 <code>go clean -cache</code></td><td>人为抹掉复用收益</td></tr>
    <tr><td>CI Runner / 小容器</td><td>启用 trimbuildcache，盯 cache.log 与磁盘告警</td><td>爆发构建最易打满盘</td><td>假设旧 LRU 够快</td><td>清理前盘可能已满</td></tr>
    <tr><td>提前验证行为</td><td><code>GOEXPERIMENT=trimbuildcache</code> 或 <code>go env -w GOEXPERIMENT=trimbuildcache</code></td><td>开发分支默认常开</td><td>把实验细节当最终 GA 合同</td><td>发布前细节仍可能变</td></tr>
    <tr><td>需关闭实验裁剪</td><td><code>GOEXPERIMENT=notrimbuildcache</code></td><td>对比或排障</td><td>长期关停在生产小盘</td><td>重回 #29561 痛点</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】GOCACHE 自动清理相关</h3>
  <p><strong>坑：以为 5 GiB 是硬顶</strong> — 原因：误解首次触发 — 解法：后续仍按基准与增长率清理 — 严重程度：可忽略。</p>
  <p><strong>坑：多进程长测与被并发 trim</strong> — 原因：mtime 未及时刷新 — 解法：依赖 1.28 长命令心跳；避免极旧工具链混跑 — 严重程度：小心。</p>
  <p><strong>坑：磁盘紧张时仍期待缓存命中率不变</strong> — 原因：跳过 archive 写入 — 解法：接受短期 miss，换构建不失败 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】观察清理：GOEXPERIMENT 与 cache.log</h3>
  <p><strong>操作步骤：</strong>① 开发分支设 <code>GOEXPERIMENT=trimbuildcache</code>（可用 <code>notrimbuildcache</code> 关闭）② 构建后在 GOCACHE 查看 <code>cache.log</code> ③ 读触发原因、删文件数、耗时，例如 <code>trim: 24h trigger: 4.232 GiB - 0.823 GiB in 0.52s, removed 9382 of 14037 files</code>。</p>
  <p><strong>选型条件：</strong>CI 运维排查「谁删了缓存、为何突然变慢」时优先查日志而非猜 <code>go clean</code>。</p>
  <p class="pitfall"><strong>避坑：</strong>Go 1.28 开发期实现细节可能变，生产承诺以正式发布说明为准。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「定时 cron 跑 go clean -cache 就行」运维派</p>
  <p class="rebuttal-text">定时全清会把刚证明高价值的成熟代与正在长测进程持有的条目一锅端，构建峰值反而更抖；分代、增长触发和在用文件心跳解决的是「清得聪明」而不是「清得狠」。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Go 1.28 将 #29561 落地为体积感知 + 分代 + 磁盘压力的立体清理，补上了「只按时间过期」控不住增速的缺口</li>
    <li>size.txt 用 0～64 MiB 随机阈值抽样，管理开销接近零</li>
    <li>Young 90 分钟 / Tenured 五日等规则把有限空间留给高复用缓存；首次体积触发约 5 GiB 后按 GOGC 思路滚动</li>
    <li>Linux 在 min(512MB,5%) 下深清理并可选跳过 archive 缓存写入；长 go 命令 20 分钟心跳防误删</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>在 CI 镜像中试开 <code>GOEXPERIMENT=trimbuildcache</code>，记录 cache.log 基线</li>
    <li>为 Runner 配置磁盘告警，对齐 statfs 触发阈值心里有数</li>
    <li>排查慢构建时先区分「被 trim」与「依赖变更」，勿盲目 clean -cache</li>
    <li>升级计划纳入 Go 1.28，小磁盘与容器环境优先</li>
    <li>关注 golang/go 相关 commit 发布说明，核对与 gotip 行为差异</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>GOCACHE 从「开发者记得偶尔清一清」变成工具链内建的、能感知磁盘压力的自调节子系统。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');