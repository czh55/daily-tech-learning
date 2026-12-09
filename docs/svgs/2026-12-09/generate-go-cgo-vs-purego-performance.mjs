import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-cgo-vs-purego-performance.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#1a1a2e,#16213e);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#34d399,#2dd4bf);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-cgo{background:#14532d;color:#bbf7d0}.tag-pure{background:#134e4a;color:#99f6e4}.tag-build{background:#312e81;color:#c4b5fd}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #34d399}
.card h3{font-size:22px;font-weight:700;color:#6ee7b7;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#14532d,#15803d);border:2px solid #4ade80;border-radius:14px;padding:14px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#dcfce7}
.node-em{background:linear-gradient(135deg,#134e4a,#0f766e);border-color:#2dd4bf;color:#ccfbf1}
.arrow-sym{font-size:18px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#059669,#0d9488);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#14532d;padding:10px 12px;text-align:left;font-weight:700;color:#bbf7d0;border-bottom:2px solid #4ade80}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#052e16;border:2px solid #34d399;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#6ee7b7;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.stat{display:inline-block;background:#0f172a;border-radius:8px;padding:6px 10px;font-size:14px;color:#fcd34d;margin:4px 4px 4px 0}`;

const body = `
<h1>Go 调 C：cgo 还是 purego？微基准之外的真相</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-cgo">cgo 直连</span>
  <span class="tag tag-pure">purego 寄存器</span>
  <span class="tag tag-build">构建与交叉编译</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 Go 调用同一原生库时，单次 FFI 调用的纳秒差距、批量化与内存峰值如何改变结论——以及「不用 cgo」是否等于「没有 cgo 成本」。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6ee7b7;margin-bottom:12px;text-align:center">Go → FFI 边界 → 原生库</h3>
  <div class="diagram">
    <div class="node">Go 用户码</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">cgo 包装<br/>33.9ns</div>
    <span class="arrow-sym">｜</span>
    <div class="node-em">purego Register<br/>328ns</div>
    <span class="arrow-sym">→</span>
    <div class="node">runtime<br/>.cgocall</div>
    <span class="arrow-sym">→</span>
    <div class="node">.so / .dylib</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">热路径差约一个数量级；批量 4096 元素可把差距压到约 15%。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#a7f3d0;font-size:16px">误解：「禁用 cgo」就绕过 CGO 开销。<strong>purego 仍经 runtime.cgocall</strong> 进入原生；差别主要在桥接实现与分配，而非魔法零成本。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】单次调用的微基准数字</h3>
  <p><strong>在讲什么：</strong>对比同一 C 函数，经典 cgo 与 purego 的寄存器调用路径（Register ABI）。</p>
  <p><strong>关键理解：</strong><span class="stat">cgo ~33.9ns · 0 allocs/op</span> vs <span class="stat">purego Register ~328ns · 32B/op</span>——约 <strong>9.7×</strong> 慢；<span class="stat">SyscallN ~94ns</span> 约 <strong>2.8×</strong> 于 cgo。</p>
  <p><strong>内存：</strong>RSS 峰值 purego 约为 cgo 的 <span class="stat">1.87×</span>——短生命周期小对象与桥接缓冲累积。</p>
  <p><strong>边界：</strong>纳秒级仅当原生函数极轻；一旦库内毫秒级计算，FFI 差可忽略。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】三种 FFI 路径（单次轻量调用）</h3>
  <table>
    <tr><th>路径</th><th>延迟量级</th><th>分配</th><th>相对 cgo</th><th>典型用途</th></tr>
    <tr><td>cgo 生成包装</td><td>~33.9ns</td><td>0</td><td>1×</td><td>生产默认可维护</td></tr>
    <tr><td>purego Register</td><td>~328ns</td><td>32B/op</td><td>~9.7×</td><td>无 cgo 工具链时的绑定</td></tr>
    <tr><td>purego SyscallN</td><td>~94ns</td><td>较低</td><td>~2.8×</td><td>简单签名、少泛型</td></tr>
  </table>
</div>

<div class="card">
  <h3>【概念拆解卡】批量 4096：摊薄边界成本</h3>
  <p><strong>机制：</strong>当一次跨越 FFI 传递大块数据（如 4096 元素数组/缓冲），固定桥接成本被摊薄，purego 与 cgo 总时间差可收窄到约 <strong>15%</strong>。</p>
  <p><strong>关键理解：</strong>游戏/媒体/数值库若已是「少次、大块」API，选 purego 的性能惩罚可能可接受。</p>
  <p><strong>对比相邻：</strong>「每次几个整数」的细粒度包装会放大 9.7× 差距——应先改 API 粒度再选技术。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】purego 仍走 cgocall 的含义</h3>
  <p><strong>步骤：</strong>① 用 dlopen/dlsym 或静态符号解析拿到函数指针；② purego 组装寄存器/栈参数；③ 经 <code>runtime.cgocall</code> 切入原生。</p>
  <p><strong>为何重要：</strong>调度、信号、栈切换等仍受 Go runtime 与 OS 规则约束——不是内联汇编直跳。</p>
  <p><strong>避坑：</strong>在 hot loop 里按元素调用——无论 cgo 还是 purego 都会先输。</p>
  <p><strong>落地：</strong>用 bench 同时量 ns/op、allocs/op 与 RSS；用 pprof 看是否卡在桥接而非库内。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】purego 赢在非运行时维度</h3>
  <p><strong>构建：</strong><code>CGO_ENABLED=0</code> 可产出纯静态友好二进制；无需本机 C 交叉工具链即可交叉编译 Go 侧。</p>
  <p><strong>二进制与交付：</strong>省去 cgo 链接变异；容器/CI 镜像更薄；某些平台禁止或难装 gcc。</p>
  <p><strong>边界：</strong>目标 .so 仍需在运行平台存在且 ABI 匹配；purego 不 magically 静态链接闭源库。</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时 cgo / 何时 purego</h3>
  <table>
    <tr><th>场景</th><th>倾向</th><th>理由</th><th>暂缓</th></tr>
    <tr><td>每秒百万次 FFI、轻量 C 函数</td><td>cgo</td><td>33.9ns 与零分配</td><td>purego Register</td></tr>
    <tr><td>CI 交叉编译、禁用 cgo</td><td>purego + 大块 API</td><td>构建链简单</td><td>细粒度逐元素调</td></tr>
    <tr><td>库调用已是批处理</td><td>二者接近（~15%）</td><td>摊薄桥接</td><td>仅看单次 microbench</td></tr>
    <tr><td>内存敏感长期进程</td><td>cgo</td><td>RSS 峰值约低 1.87×</td><td>高频 purego 小 alloc</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】FFI 选型陷阱</h3>
  <p><strong>迷信 CGO_ENABLED=0 性能：</strong>runtime.cgocall 仍在；热路径可能更慢。（致命）</p>
  <p><strong>忽略 allocs/op：</strong>32B/op 在循环里触发 GC 抖动。（小心）</p>
  <p><strong>单次 bench 定架构：</strong>4096 批量场景差 15% 时结论反转。（小心）</p>
  <p><strong>以为 purego 不要 .so：</strong>动态库依赖依旧；只是编译 Go 时不链 C 编译器。（致命）</p>
</div>

<div class="card">
  <h3>【心法/原则卡】先 API 粒度，后桥接技术</h3>
  <p><strong>原则：</strong>减少跨越边界的次数；让 C/Rust 库提供批处理与零拷贝视图，比换 purego/cgo 更常有效。</p>
  <p><strong>落地：</strong> profiling 分清「桥接」与「库内」；构建约束与 QPS 约束分开投票，再综合选型。</p>
  <p><strong>边界：</strong>unsafe 指针生命周期与 ABI 不匹配在两条路径上同样致命。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「永远 CGO_ENABLED=0」/ 极简静态二进制原教旨</p>
  <p class="rebuttal-text">在需要极致 QPS 的细粒度绑定场景，purego 的 9.7× 与额外分配会直接吃掉毛利率；且手写符号绑定与 ABI 漂移的维护成本，常高于装一套 cgo 交叉编译环境——若团队主要发 linux/amd64 单架构，cgo 未必是魔鬼。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>单次轻量 FFI：cgo 明显更快（~33.9ns vs ~328ns）、更省 alloc，RSS 峰值约仅为 purego 的 54%。</li>
    <li>批量 4096 可把时间差压到约 15%；但 purego 仍经 runtime.cgocall，不是「无 CGO 税」。</li>
    <li>purego 的主场在构建、交叉编译与二进制交付——性能选型应分「热路径形态」与「发布约束」两条线。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>用真实调用粒度（单次 vs 4096 批）各跑一轮 bench + RSS，再定桥接方案。</li>
    <li>若必须 purego，合并调用、选用 SyscallN（较 Register 约 2.8× 于 cgo 而非 9.7×）并消除 per-call 堆分配。</li>
    <li>若必须 cgo，保留 CGO 工具链文档化；用 <code>CGO_ENABLED=0</code> 构建仅当证明热路径不在细粒度 FFI。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>cgo vs purego 不是道德选择，而是「边界调用次数 × 构建自由度 × 内存峰值」的乘积优化——先改 API，再选桥。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');