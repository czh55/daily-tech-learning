import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-1-28-early-export-build-benchmark.svg');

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
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ecfdf5,#ccfbf1);border:2px solid #5eead4;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#0f766e}
.node-blue{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1e40af}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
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
<h1>Go 1.28 early export：真实 Hugo 基准下的 20% 到底落在哪类构建？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go 1.28 RC1</span>
  <span class="tag tag-green">early export</span>
  <span class="tag tag-orange">Hugo v0.173.1</span>
  <span class="tag tag-purple">构建场景分流</span>
</div>
<p class="subtitle">本文解决的核心问题是：官方宣称 Go 1.28 构建通常提速约 20%，在 Tony Bai 用 Hugo 对照 Go 1.27.3 与 1.28rc1 的冷/热/增量构建实测里，early export 缩短关键路径的收益主要落在冷构建（中位 89.70s→71.00s，约 20.9%），而热构建与「只改注释」的增量构建几乎无感，且目标文件缩小 20% 不等于可执行文件缩小 20%。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0f766e;margin-bottom:12px;text-align:center">early export 与三类构建场景</h3>
  <div class="diagram">
    <div class="node">类型检查完成<br><span style="font-size:11px;font-weight:400">提前 export data</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-blue">下游包提前编译<br><span style="font-size:11px;font-weight:400">并行关键路径</span></div>
    <span class="arrow-sym">⇢</span>
    <div class="node node-orange">冷构建<br><span style="font-size:11px;font-weight:400">显著 ~21%</span></div>
    <div class="node">热构建</div>
    <div class="node">小增量</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">20% 指的是<strong>缩短整个构建任务关键路径</strong>的平均收益，不是每个包编译都快 20%，更不是热缓存命中后每次 <code>go build</code> 都能快五分之一。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】early export 与 Issue #15734</h3>
  <p><strong>在讲什么问题：</strong>传统模式下 B 依赖 A 时，即使 A 的类型信息已就绪，仍可能要等 A 的机器码生成完毕才能开编 B。</p>
  <p><strong>关键理解：</strong>Go 1.28 在类型检查完成后立即写出 export data 并通知构建系统，让上游后端与下游前端有机会并行——优化的是调度与依赖链等待，而非单包魔法加速。</p>
  <p><strong>怎么落地：</strong>依赖链长、上游后端耗时重的项目（如 Hugo）冷构建更易感知；已高度并行或瓶颈在别处的项目收益可能不明显。</p>
  <p><strong>边界：</strong>缓存全命中时编译器基本不启动，early export 无施展空间。</p>
  <p class="quote">原文：它的核心并不是让单个包的编译速度直接提升 20%，而是缩短整个构建任务的关键路径。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】可复现实验环境（Hugo 对照）</h3>
  <p><strong>操作步骤：</strong>① 固定 <code>git checkout v0.173.1</code>，先 <code>go mod download</code> ② 两版本独立 <code>GOCACHE</code>（如 <code>/tmp/gocache-go1273</code>）③ <code>CGO_ENABLED=0</code>、相同 <code>GOMAXPROCS</code> ④ 冷构建前 <code>rm -rf $GOCACHE</code> ⑤ <code>/usr/bin/time -v go build -buildvcs=false</code> 各跑 5 次取中位数。</p>
  <p><strong>选型条件：</strong>测日常开发体感用「热构建 + 真实小改动增量」；测 CI/发版收益用「清空 GOCACHE 的冷构建」。</p>
  <p class="pitfall"><strong>避坑：</strong>默认不把 <code>go build -a</code> 当主测试——会强制重编标准库，偏离正常开发；清空 GOCACHE 的 <code>go build</code> 已足够代表冷构建。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】冷 / 热 / 增量构建测的是什么</h3>
  <table>
    <tr><th>维度</th><th>冷构建</th><th>热构建</th><th>增量构建（本文补丁）</th><th>结论</th></tr>
    <tr><td>缓存状态</td><td>GOCACHE 空</td><td>全命中</td><td>局部 1 包重编</td><td>只有冷构建走满编译链</td></tr>
    <tr><td>Hugo 中位耗时</td><td>89.70s → 71.00s</td><td>0.295s vs 0.290s</td><td>0.53s vs 0.54s</td><td>~21% vs 噪声</td></tr>
    <tr><td>early export</td><td>有长关键路径</td><td>几乎不编译</td><td>无下游重编</td><td>场景决定体感</td></tr>
    <tr><td>谁应关注</td><td>CI 首构、发版</td><td>日常本地 loop</td><td>单文件小改</td><td>升级预期要对齐场景</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】是否值得为 20% 升级 Go 1.28</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐预期</th><th>为什么</th></tr>
    <tr><td>CI 首次/无缓存构建</td><td>升级并自测冷构建</td><td>Hugo 实测 ~20.9%，User time ↓21.8%</td><td>假设本地热构同样快 20%</td><td>热构差 0.005s</td></tr>
    <tr><td>本地频繁 go build</td><td>可升级，别指望体感</td><td>缓存命中 ~0.3s 两版本持平</td><td>用 Hello World 判断</td><td>无法代表依赖图</td></tr>
    <tr><td>关心产物体积</td><td>看 GOCACHE 与二进制分别测</td><td>缓存 833→612 MiB（~26.5%）</td><td>以为 exe 也小 20%</td><td>实测 exe 仅 -1.47%</td></tr>
    <tr><td>生产环境</td><td>等 GA + 回归</td><td>本文为 1.28rc1</td><td>直接上 RC 无验证</td><td>预发布可能变</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】读 Release Notes 与社区反馈</h3>
  <p><strong>坑：「我升级了怎么没快」</strong> — 原因：日常测的是热/小增量 — 解法：用空 GOCACHE 冷构建对照 — 严重程度：小心。</p>
  <p><strong>坑：目标文件 -20% 线性推到二进制</strong> — 原因：链接后还有 runtime/符号等 — 解法：用 <code>stat</code> 比字节 — 严重程度：可忽略。</p>
  <p><strong>坑：GOMODCACHE 与 GOCACHE 混清</strong> — 原因：下载时间计入编译 — 解法：只清 GOCACHE，保留 mod 缓存 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】用自家项目验收编译器优化</h3>
  <p><strong>原则：</strong>发布说明里的百分比是群体平均，你的依赖图、核数与构建习惯才是合同。</p>
  <p><strong>怎么落地：</strong>复制文中独立 GOCACHE + time -v 流程，在自己的主仓跑冷/热各一轮，把中位数写进升级 checklist。</p>
  <p><strong>适用边界：</strong>极端小包或瓶颈在代码生成/外部工具时，early export 占比更低。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「编译器优化都是公关数字，体感永远一样」</p>
  <p class="rebuttal-text">在同样 Hugo 源码与空缓存下，1.28rc1 冷构建五条数据 68～72s 与 1.27.3 的 87～103s 区间完全不重叠，User time 与峰值内存同步下降，否认的是测试场景而非数据本身。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Hugo 冷构建中位提速约 20.9%，与官方 ~20% 一致；热构建与注释级增量构建差异在测量噪声内</li>
    <li>early export 通过提前 export data 并行上下游编译，收益集中在「需要完整走编译链」的场景</li>
    <li>可执行文件仅缩小 1.47%，GOCACHE 约缩小 26.5%——中间产物与最终链接产物不可混谈</li>
    <li>1.28rc1 结论需在正式版与自家项目上复核后再上生产</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>为 CI 配置「无缓存 job」与本地脚本，用独立 GOCACHE 记录冷构建基线</li>
    <li>升级后别只用热 build 验收；至少做一次 <code>rm -rf $(go env GOCACHE)</code> 对照</li>
    <li>磁盘紧张时顺带观察 GOCACHE 体积是否随目标文件缩小而下降</li>
    <li>等待 Go 1.28 GA 后对主仓做回归测试再推广到全团队</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>把「Go 快 20%」从口号改写成「我的冷构建/CI 首构快多少」的可测问题。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');