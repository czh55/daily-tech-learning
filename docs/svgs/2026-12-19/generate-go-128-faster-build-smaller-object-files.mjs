import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-128-faster-build-smaller-object-files.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#eff6ff,#e0f2fe);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#1d4ed8,#0ea5e9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #0ea5e9}
.card h3{font-size:22px;font-weight:700;color:#1d4ed8;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#e0f2fe;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#0c4a6e;border-left:4px solid #0ea5e9}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#dbeafe,#bae6fd);border:2px solid #7dd3fc;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#1e40af}
.node-warn{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:16px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1d4ed8,#0ea5e9);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1d4ed8;border-bottom:2px solid #cbd5e1}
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
<h1>Go 1.28：编译提速 20%，目标文件缩小 20%！</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go 工具链</span>
  <span class="tag tag-green">Early Export</span>
  <span class="tag tag-orange">泛型实例化复用</span>
  <span class="tag tag-purple">AI 并行构建</span>
</div>
<p class="subtitle">本文解决的核心问题是：在不改业务代码的前提下，Go 1.28 如何从调度与泛型编译两端同时减负——Early Export 让下游在 Export Data 就绪后即可开工，泛型修复让同一实例化不再在多包目标文件里重复生成，从而带来约 20% 的典型构建提速与约 20% 的目标文件缩减。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1d4ed8;margin-bottom:12px;text-align:center">两项优化如何叠加缩短「修改→构建→测试」环</h3>
  <div class="diagram">
    <div class="node">上游包<br><span style="font-size:10px;font-weight:400">类型检查</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">Export Data<br><span style="font-size:10px;font-weight:400">Early 释放</span></div>
    <span class="arrow-sym">+</span>
    <div class="node node-warn">泛型实例<br><span style="font-size:10px;font-weight:400">跨包复用</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">更短关键路径<br><span style="font-size:10px;font-weight:400">更小 .a / 缓存</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「目标文件缩小 20%」不等于最终可执行文件必然小 20%——中间产物含导出数据；应同时看 <code>go build -a</code> 耗时与构建缓存占用，尤其是泛型密集、依赖深的仓库。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Early Export 在等什么、不等什么</h3>
  <p><strong>在讲什么问题：</strong>为何下游明明只要类型信息，却得等上游机器码编完？</p>
  <p><strong>核心机制：</strong>Go 按包独立编译，下游通过 Export Data 获知 API、内联与泛型信息；过去 <code>cmd/go</code> 把「Export 就绪」与「整包完成」绑成同一事件，造成链式空等（如 <code>net/http</code> Export 约 168ms 就绪，完整编译约 1310ms）。</p>
  <p><strong>关键理解：</strong>1.28 在类型检查产出 Export Data 后立即通知构建图，下游可与上游后半段并行，缩短依赖图关键路径（Issue #15734，2016 年提出，1.28 落地）。</p>
  <p><strong>落地：</strong>升级到 Go 1.28 RC1+，对大型 monorepo 对比 <code>time go build -a ./...</code> 冷/热缓存多轮均值。</p>
  <p class="quote">原文：Export Data 的生成与完整机器代码生成，不再是下游必须等待的同一个完成事件。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】泛型实例化重复生成与跨包复用</h3>
  <p><strong>在讲什么问题：</strong>为何只 <code>import "sync"</code> 声明 <code>sync.Map</code> 变量，目标文件会膨胀 30+ 倍（#56718）？</p>
  <p><strong>核心机制：</strong>依赖包已在 Export Data 中携带某泛型实例化时，下游不应再编译同实例；1.28 从<strong>源头停止生成</strong>机器码，而非仅靠链接阶段去重。</p>
  <p><strong>边界：</strong>对几乎不用泛型、依赖扁平的小服务，体感可能接近噪声；Kubernetes <code>kubelet</code> 类项目曾见同一实例化重复百余份。</p>
  <p class="highlight"><strong>实测参考：</strong>某大型库冷构建 230s→179s（约 22%），热构建 197s→132s（约 33%）；另有 monorepo 613s→51s 的极端案例，缓存 7.4GB→2.8GB。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Early Export vs 泛型复用 vs 语言新特性</h3>
  <table>
    <tr><th>维度</th><th>Early Export</th><th>泛型实例化复用</th><th>SIMD / 新语法等</th><th>一句话</th></tr>
    <tr><td>受益是否需改代码</td><td>否</td><td>否</td><td>往往要改用法</td><td>本篇两项是零侵入工具链红利</td></tr>
    <tr><td>主要压缩什么</td><td>调度等待、CPU 空转</td><td>重复编译与 .a 体积</td><td>运行时或表达力</td><td>一个管时间线，一个管重复劳动</td></tr>
    <tr><td>最敏感的项目</td><td>深依赖 DAG、多核 CI</td><td>泛型密集、大 monorepo</td><td>数值/系统库团队</td><td>Agent 工厂两类都踩得到</td></tr>
    <tr><td>验证方式</td><td><code>go build -a</code> 耗时</td><td><code>go list -export</code> + 缓存占用</td><td>基准测试</td><td>别只看单一 .a 文件大小</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】何时值得优先升级 Go 1.28 工具链</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐拖延</th><th>为什么</th></tr>
    <tr><td>多 Agent 各自目录反复 build/test</td><td>尽快试 1.28 RC</td><td>构建吞吐直接决定反馈环</td><td>固守 1.27 抱怨 Agent 慢</td><td>优化在工具链侧，与业务无关</td></tr>
    <tr><td>CI 全量 <code>-a</code> 或缓存盘满</td><td>优先</td><td>双重 20% 叠加在冷构建最明显</td><td>只扩容磁盘</td><td>重复实例化是编译浪费，不是压缩问题</td></tr>
    <tr><td>小模块、泛型极少</td><td>正常排期升级</td><td>仍有收益但可能不显著</td><td>为 20% 数字强上紧急变更窗口</td><td>测量可能接近误差带</td></tr>
    <tr><td>生产运行时尚未 GA</td><td>CI/开发机先行</td><td>分离编译链与运行镜像版本</td><td>生产直接追 RC 无回滚</td><td>RC 阶段应验证而非全量押注</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】本地对比验证清单</h3>
  <p><strong>操作步骤：</strong>1）<code>go version</code> 记录 1.27 vs 1.28 RC；2）<code>time go build -a ./...</code> 各跑 3～5 次取均值，区分冷/热缓存；3）<code>go list -export -f '{{.ImportPath}} {{.Export}}' ./...</code> 抽样观察导出路径；4）对比整个 build cache 目录占用；5）选泛型多、依赖深的子模块重复实验。</p>
  <p><strong>选型条件：</strong>团队若已上泛型标准库路径（<code>atomic.Pointer</code>、集合库等），#56718 类问题概率更高。</p>
  <p class="pitfall"><strong>避坑：</strong>单次测量、不同机器背景负载、缓存未清干净会误导结论——应用相同参数与环境，并看趋势而非一次神仙数字。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】工具链竞争进入「服务 Agent 工厂」维度</h3>
  <p><strong>原则：</strong>未来语言竞争力 = 运行时 + 人类 DX + 高频自动化构建的吞吐。</p>
  <p><strong>怎么落地：</strong>软件工厂里把「构建/测试分钟数」纳入 Agent 编排 KPI；Go 1.28 这类无需改代码的优化，应优先喂给并行 Harness。</p>
  <p><strong>适用边界：</strong>20% 是典型值，非合同 SLA；极端案例不可直接外推全员仓库。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「语言特性才是升级理由」派</p>
  <p class="rebuttal-text">若业务仍卡在 1.22 且仓库扁平，追 RC 只为两个百分点的构建数字，运维与兼容性成本往往盖过开发者每天少喝半杯咖啡的收益。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Go 1.28 两项核心工具链优化均无需改业务代码：Early Export 提前并行，泛型修复停止重复实例化编译</li>
    <li>约 20% 构建提速与约 20% 目标文件缩小是多项改进叠加的「典型」表述，大仓库可远超</li>
    <li>验证要覆盖冷/热构建、缓存体积与泛型密集模块，而非只看单个二进制</li>
    <li>多 Agent 并行「改-测-编」场景下，工具链吞吐与模型能力同样重要</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>在代表仓库安装 Go 1.28 RC1，跑 <code>go build -a ./...</code> 对照 1.27</li>
    <li>记录构建缓存占用与 CI 全量作业时长变化</li>
    <li>把结果写进团队升级 Go 的决策 memo（附 Issue #15734、#56718 链接）</li>
    <li>Agent 流水线里固定 Go 版本矩阵，避免混版本缓存污染</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>泛型时代的「编译变慢/变大」不全是语言抽象代价，也可能是调度与复用 bug；修工具链与加语法特性一样值得发版公告。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');