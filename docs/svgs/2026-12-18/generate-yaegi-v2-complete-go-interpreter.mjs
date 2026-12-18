import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'yaegi-v2-complete-go-interpreter.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#ecfdf5,#f0fdfa);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#0f766e,#14b8a6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #14b8a6}
.card h3{font-size:22px;font-weight:700;color:#0f766e;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#ccfbf1;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#134e4a;border-left:4px solid #14b8a6}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ccfbf1,#99f6e4);border:2px solid #5eead4;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#0f766e}
.node-v1{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-vm{background:linear-gradient(135deg,#e0e7ff,#c7d2fe);border-color:#a5b4fc;color:#4338ca}
.arrow-sym{font-size:16px;color:#94a3b8}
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
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}`;

const body = `
<h1>号称最完整的 Go 解释器：Yaegi v2 如何逼近原生 Go？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-green">Go 解释器</span>
  <span class="tag tag-blue">SSA / 字节码 VM</span>
  <span class="tag tag-orange">Traefik 插件</span>
  <span class="tag tag-purple">反射适配</span>
  <span class="tag tag-red">安全边界</span>
</div>
<p class="subtitle">本文解决的核心问题是：在宿主进程内动态执行用户 Go 代码时，如何让语义接近 <code>go build</code>，又不必自研一整套 Go 前端；Yaegi v2 通过复用官方解析、类型检查与 SSA，再落到寄存器字节码 VM，把 v1 的「两套 Go 世界」问题 largely 拆掉。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0f766e;margin-bottom:12px;text-align:center">v2 执行流水线：官方工具链理解，Yaegi 专注执行</h3>
  <div class="diagram">
    <div class="node">go/parser<br><span style="font-size:10px;font-weight:400">AST</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">go/types<br><span style="font-size:10px;font-weight:400">类型检查</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">go/ssa<br><span style="font-size:10px;font-weight:400">泛型已实例化</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">字节码<br><span style="font-size:10px;font-weight:400">约 110 条指令</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-vm">VM<br><span style="font-size:10px;font-weight:400">原生 goroutine/channel</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">与 v1 自研解析器并行：语言演进由 Go 团队维护，解释器主要更新嵌入的标准库类型数据与 VM/反射桥接</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「Go 1.27 测试套件 1044/1066 通过」不等于规范 100% 或任意第三方库即插即用。未通过项多与 cgo、runtime 内部相关；库支持仍要按官方列表与自测验证。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Yaegi v2 在解决什么架构债</h3>
  <p><strong>在讲什么问题：</strong>为什么 Traefik 要花大力气重写解释器，而不是在 v1 上打补丁？</p>
  <p><strong>核心机制：</strong>v1 自建 Go 前端，每出一版语言特性（泛型、range-over-func、循环变量语义等）都要在解析、类型检查、执行三处对齐；解释器内建类型与 runtime 原生类型不一致，导致 <code>encoding/json</code> 等反射路径静默出错（如自定义 <code>MarshalJSON</code> 被当成空对象）。</p>
  <p><strong>关键理解：</strong>v2 把「理解 Go」交给与编译器相同的基础设施，把「跑起来」收敛为 SSA→寄存器字节码→VM，并让 goroutine/channel 仍走原生 runtime。</p>
  <p><strong>落地：</strong>插件先用 <code>go test</code>/<code>go build</code> 开发，再丢进 Yaegi v2 回归；重点测反射与泛型路径。</p>
  <p class="quote">原文：让 Go 官方工具链负责理解 Go，让 Yaegi 自己负责执行 Go。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】编译执行 vs Yaegi v1 vs Yaegi v2</h3>
  <table>
    <tr><th>维度</th><th>go build</th><th>Yaegi v1</th><th>Yaegi v2</th><th>一句话</th></tr>
    <tr><td>语言前端</td><td>官方工具链</td><td>自研解析/类型</td><td>官方 parser/types + SSA</td><td>v2 语义漂移成本显著降低</td></tr>
    <tr><td>Go 1.27 套件通过数</td><td>1055</td><td>641</td><td>1044（共 1066）</td><td>架构重写换来数量级接近原生</td></tr>
    <tr><td>JSON 插件延迟（µs）</td><td>9.6</td><td>19.7 且结果错误</td><td>27.8 但结果正确</td><td>快而无意义不如慢而正确</td></tr>
    <tr><td>首次加载插件</td><td>N/A（已编译进二进制）</td><td>约 15 ms</td><td>约 110 ms（类型信息解码）</td><td>适合预加载、长期复用插件</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】动态跑 Go 代码怎么选</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>平台固定、可发版编译 .so</td><td><code>plugin</code> 包</td><td>原生性能，类型一致</td><td>Yaegi</td><td>解释开销与加载成本无必要</td></tr>
    <tr><td>一次性脚本、可起子进程</td><td><code>os/exec</code> + <code>go run</code></td><td>隔离好、工具链完整</td><td>进程内解释器</td><td>启动与依赖管理更重，但安全边界更清晰</td></tr>
    <tr><td>Traefik/进程内热更新 Go 插件</td><td>Yaegi v2</td><td>与生态对齐、库兼容大幅提升</td><td>仍默认 v1</td><td>v1 反射与第三方库天花板明显</td></tr>
    <tr><td>不可信用户代码</td><td>容器/WASM/独立进程</td><td>OS 级隔离</td><td>仅 Yaegi 配额</td><td>官方明确：v2 有防护，不是沙箱</td></tr>
    <tr><td>AI Agent 在 Go 宿主里执行生成代码</td><td>Yaegi v2 + 严格预算</td><td>同语言扩展、可嵌宿主</td><td>无限制解释执行</td><td>仍需 goroutine/内存/执行预算与信任策略</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】本地验证与 Traefik 启用</h3>
  <p><strong>核心思路：</strong>用 CLI 走一遍「泛型 + maps/slices 迭代器 + 自定义 JSON」的最小复现，再对照 <code>go run</code> 输出。</p>
  <p><strong>操作步骤：</strong>1）<code>go install github.com/traefik/yaegi/v2/cmd/yaegi@latest</code>（注意 v2 模块路径）；2）编写含 <code>Filter[T]</code>、<code>maps.Keys</code>、<code>Status.MarshalJSON</code> 的 <code>main.go</code>；3）<code>yaegi main.go</code> 与 <code>go run main.go</code> 比对；4）Traefik v3.8 全局 <code>experimental.defaultRuntimeVersion: v2</code> 或插件 <code>.traefik.yml</code> 里 <code>runtimeVersion: v2</code>。</p>
  <p><strong>选型条件：</strong>需要 Hot-reload Go 中间件/规则且团队已用 Go 写插件时优先 v2；Wasm 插件路径不受该开关影响。</p>
  <p class="highlight"><strong>边界：</strong>标准库类型嵌入二进制，运行时不必再装完整工具链，但首次加载要解码类型表——高频路径请预加载。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】性能、安全与工程陷阱</h3>
  <p class="pitfall"><strong>坑：</strong>把「1044 项测试」当成所有业务库已认证。<strong>原因：</strong>第三方组合无穷，cgo/unsafe 仍易踩雷。<strong>解法：</strong>对目标库做与 <code>go run</code> 逐输出对比；查官方 24 个反射适配库清单。</p>
  <p class="pitfall"><strong>坑：</strong>每次请求新建解释器。<strong>原因：</strong>v2 首次加载约 110 ms。<strong>解法：</strong>进程级预加载、复用已加载插件（后续约 6～24 ms）。</p>
  <p class="pitfall"><strong>坑：</strong>认为执行预算 + 内存配额 = 安全沙箱。<strong>原因：</strong>插件与 Traefik 同地址空间。<strong>解法：</strong>不可信代码上容器/WASM；仅对可信第三方插件用 Yaegi 防护。</p>
  <p class="pitfall"><strong>严重程度：</strong>JSON 结果错误在 v1 属致命级隐蔽 bug；v2 用正确性换了一些延迟，属应接受的权衡。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】解释器开发站在工具链肩膀上</h3>
  <p><strong>原则：</strong>不要重复发明语言，把创新点放在字节码、VM 与原生类型的桥接。</p>
  <p><strong>为什么重要：</strong>Go 演进速度下，自研前端永远追不上；两套类型系统会让生态库「看起来能 import，运行却语义不对」。</p>
  <p><strong>怎么落地：</strong>语言正确性以 Go 测试套件与 <code>go/types</code> 诊断为权威；团队研发也可「人定架构 + AI 写实现 + 工具链验正确性」（Traefik 自述的 Yaegi v2 研发方式）。</p>
  <p><strong>适用边界：</strong>需要 cgo、深度 hook runtime 或极致延迟的路径仍应编译进二进制或使用进程外执行。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「只编译、不要解释器」的线上稳定性派</p>
  <p class="rebuttal-text">多一道 VM 就多一类尾延迟与加载故障点；插件若可版本化发布，直接编译进主二进制或 Wasm 隔离比同进程解释执行更可控。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Yaegi v2 的核心价值是复用 Go 官方前端 + SSA，把解释器维护从「追语言规范」变为「执行与互操作」</li>
    <li>测试套件与 gRPC/K8s client 等插件案例表明：反射与大型库可用性从「能用」跃迁到「可当工程代码跑」</li>
    <li>性能：相对 v1 显著加速部分插件，但解释执行仍慢于编译；JSON 案例强调正确性优先于虚高的速度</li>
    <li>运维：首次加载变慢，架构上应预加载；安全配置有预算与 goroutine 上限，但不是沙箱</li>
    <li>场景：Traefik 插件、Go 应用动态扩展、AI Agent 内嵌 Go 执行是三大方向，均需额外信任与隔离设计</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>本地 <code>go install</code> v2 版 <code>yaegi</code>，用文中 demo 对比 <code>yaegi</code> 与 <code>go run</code> 输出</li>
    <li>若在 Traefik v3.8，按需在静态配置或 <code>.traefik.yml</code> 切 <code>runtimeVersion: v2</code> 并回归插件</li>
    <li>对依赖反射的插件增加与原生编译输出的 diff 测试</li>
    <li>设计插件生命周期：启动时预加载，避免冷启动落在请求路径上</li>
    <li>不可信代码路径规划 OS 级隔离，不把配额防护误当安全边界</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>Go 解释器竞争点不再是「支持多少语法」，而是能否与官方工具链共用同一套「理解」，并在 VM 层 trustworthy 地接上整个 Go 生态。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');