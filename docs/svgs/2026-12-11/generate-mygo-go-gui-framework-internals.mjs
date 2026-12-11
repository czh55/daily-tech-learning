import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'mygo-go-gui-framework-internals.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:36px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-purple{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border-color:#a78bfa;color:#6b21a8}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>MyGo 1.0 内核拆解：Signals 细粒度更新、purego 渲染与双模桌面栈</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go 桌面开发</span>
  <span class="tag tag-green">MyGo 1.0 Beta</span>
  <span class="tag tag-orange">Signals / 响应式 UI</span>
  <span class="tag tag-purple">跨平台渲染</span>
</div>
<p class="subtitle">本文解决的核心问题是：现代 Go 桌面框架如何把像素/GPU、窗口系统、UI 对象组织与状态更新串成一条可开发的路径，以及 MyGo 1.0 用 Signals 换掉逐帧重建后，在哪些场景能显著减负、在哪些边界仍不能只靠基准数字下结论。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">MyGo 1.0 技术栈分层关系图</h3>
  <div class="diagram">
    <div class="node">应用逻辑<br>Go 业务代码</div>
    <span class="arrow-sym">→</span>
    <div class="node-green">UI 引擎<br>View 一次 + Signals<br>ui.Show/For/Dynamic</div>
    <span class="arrow-sym">→</span>
    <div class="node-orange">Widget / 布局<br>语义与渲染分离</div>
    <span class="arrow-sym">→</span>
    <div class="node-purple">图形后端<br>Metal / D3D11 / Vulkan<br>purego 无 cgo</div>
    <span class="arrow-sym">→</span>
    <div class="node">OS 窗口<br>GTK / WebKit / 输入</div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">横向并列：Native UI（Go API 直绘）与 WebView（类型化 Go↔TS Bind/Channel）</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「MyGo 不用 cgo = 部署零原生依赖」。实际上 Linux 仍需 GTK 4.14、WebKitGTK 6.0 与图形栈；purego 减轻的是 Go 工程里通过 cgo 绑定 C 库的构建与集成成本，并非摆脱操作系统组件。另：官方 514× 等数字来自特定基准，不能外推到所有生产应用。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】GUI 框架在应用与 OS 之间做什么</h3>
  <p><strong>在讲什么问题：</strong>点击按钮后数字变化，背后不是「画一个矩形」那么简单，而是窗口管理、布局、渲染、输入路由、状态回写一整条链路。</p>
  <p><strong>核心机制：</strong>OS 创建窗口 → 框架组织控件并算布局 → 渲染层把界面变成图形指令 → GPU/后端绘制 → 输入经 OS 与框架传到控件 → 逻辑改状态 → 界面增量或全量刷新。</p>
  <p><strong>关键理解：</strong>框架价值是在「应用逻辑」与「操作系统图形能力」之间提供抽象，同时吞下字体、缩放、无障碍等横切复杂度。</p>
  <p><strong>典型场景：</strong>跨平台桌面工具、内部运维面板、需要系统托盘/对话框/通知的 Go 应用。</p>
  <p><strong>边界说明：</strong>框架不替代游戏引擎级别的自定义渲染管线；超重度 3D 或极致自定义绘制仍需更底层 API 或专用引擎。</p>
  <div class="quote">「GUI 框架的核心工作，就是在应用逻辑与操作系统图形能力之间建立一层抽象。」</div>
  <div class="relation"><strong>相关概念：</strong>Framebuffer（像素代价）与 Widget（语义+交互）是理解 MyGo 渲染路径的前置；Immediate vs Retained 决定状态变化时「重建多少 UI」。</div>
</div>

<div class="card">
  <h3>【概念拆解卡】Immediate Mode 与 Retained Mode</h3>
  <p><strong>在讲什么问题：</strong>状态变了，界面是「每帧重新跑一遍描述代码」还是「维护对象树只改脏节点」？</p>
  <p><strong>核心机制：</strong>Immediate 每帧执行 Draw/View 逻辑，状态与代码同频，简单但界面大时重复工作多；Retained 保留 Window→Button→Label 树，改 Label 文本只触发布局/绘制相关子树。</p>
  <p><strong>关键理解：</strong>按钮不止是矩形，还有 hover/pressed、焦点、无障碍与事件；因此 Widget（语义）与 Renderer（呈现）通常分离。</p>
  <p><strong>典型场景：</strong>原型与小工具偏 Immediate 思维；复杂桌面应用更依赖 Retained + 细粒度更新。</p>
  <p><strong>边界说明：</strong>MyGo 0.11 偏 Immediate（每帧重建整树）；1.0 在 Retained 思路上叠加 Signals，View 只跑一次，不是回到纯 Immediate。</p>
  <div class="quote">MyGo 1.0 核心思路：「View 只运行一次，状态保存在 Signals 中，只有依赖发生变化的 UI 属性才需要更新。」</div>
</div>

<div class="card">
  <h3>【概念拆解卡】Signals 与细粒度响应式更新</h3>
  <p><strong>在讲什么问题：</strong>计数器 +1 时，为何要重建 1000 个未变的 Label？</p>
  <p><strong>核心机制：</strong><code>ui.NewSignal</code> 持有状态；控件读取 Signal 时登记依赖；<code>Update</code> 改值后只通知依赖该 Signal 的属性，再跑必要布局与渲染。模型对齐 SolidJS 2（Signals、Memos、批量合并）。</p>
  <p><strong>关键理解：</strong>粗粒度路径是「状态变 → 重跑 View → 重建 UI 树」；细粒度是「Signal 通知 → 更新相关属性 → 局部布局/渲染」。静止窗口无动画时，框架应避免无意义持续重建。</p>
  <p><strong>典型场景：</strong>大段 Markdown 静止展示、千行列表局部刷新、Dashboard 多组件仅少数数据在变。</p>
  <p><strong>边界说明：</strong>滚动编辑器、富文本输入等仍会持续工作，官方基准里提升倍数较小（约 2×～12×）；不能把「静止 514×」当成所有交互场景的保证。</p>
  <div class="highlight"><strong>落地：</strong>用 <code>ui.Textf("%d", count)</code> 绑定 Signal；点击里 <code>count.Update(func(v int) int { return v + 1 })</code>；列表/条件用 <code>ui.For</code>、<code>ui.Show</code>、<code>ui.Dynamic</code>，避免在 View 外层手动整树刷新。</div>
  <table>
    <tr><th>官方场景（Beta 发布说明）</th><th>相对旧引擎提升</th><th>解读</th></tr>
    <tr><td>50KB Markdown 静止</td><td>514 倍</td><td>无状态变化时几乎不干活</td></tr>
    <tr><td>1000 个未变 Label</td><td>117 倍</td><td>细粒度跳过无效重建</td></tr>
    <tr><td>1000 行数据变化</td><td>33 倍</td><td>局部更新仍占优</td></tr>
    <tr><td>10 万行列表滚动</td><td>9.3 倍</td><td>持续交互，收益收窄</td></tr>
    <tr><td>单个 Label 更新</td><td>3.6 倍</td><td>最小变更亦有开销边界</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】MyGo 0.11 Immediate 重建 vs MyGo 1.0 Signals</h3>
  <table>
    <tr><th>对比维度</th><th>0.11 每帧重建</th><th>1.0 Signals</th><th>一句话结论</th></tr>
    <tr><td>View 执行次数</td><td>每帧/每次刷新</td><td>通常一次</td><td>构建成本从热路径挪到依赖追踪</td></tr>
    <tr><td>静止窗口 CPU</td><td>可能持续构建</td><td>倾向 idle</td><td>文档/监控类应用受益最大</td></tr>
    <tr><td> mental 模型</td><td>类似即时模式 GUI</td><td>SolidJS 式细粒度</td><td>Go 开发者需熟悉 Signal 依赖思维</td></tr>
    <tr><td>列表/条件 UI</td><td>全树重跑</td><td>Show/For/Dynamic</td><td>用框架 API 表达动态结构</td></tr>
    <tr><td>风险</td><td>界面越大越慢</td><td>误用仍可导致过度更新</td><td>性能需按真实场景 profiling</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】跨平台渲染与 purego</h3>
  <p><strong>标签：</strong>原生 UI · Linux/Windows/macOS</p>
  <p><strong>核心思路：</strong>统一 UI 引擎之上，按平台接 Metal（macOS）、Direct3D 11（Windows）、Vulkan（Linux）；Linux 另涉 GTK、WebKitGTK、X11/Wayland、DMA-BUF 或 buffer 复制 fallback，无 GPU 时走 GTK Cairo。</p>
  <p><strong>操作步骤：</strong>① 确认目标平台图形栈（尤其 Linux 发行版 GTK/WebKit 版本）；② 原生 UI 用 <code>bunx mygo-cli@next init -template native</code> + <code>go tool mygo dev</code>；③ Shader 可用 Go 语法编写并由运行时编译 SPIR-V；④ 需要无障碍时利用 Linux AT-SPI（如 Orca）。</p>
  <p><strong>选型条件：</strong>希望全栈 Go、减少 cgo 交叉编译痛苦、需要 Metal/D3D/Vulkan 直绘的原生观感。</p>
  <p><strong>避坑：</strong>把「无 cgo」误解为「无系统库」会在 CI/容器里打包失败；Wayland 与驱动差异会导致走 fallback 路径，性能与路径需实机验证。</p>
  <div class="relation"><strong>对比相邻方案：</strong>传统 Go+GTK 绑定常重度 cgo；Electron/Tauri 偏 WebView 整页渲染——MyGo 原生路径在 Go 单语言 + 细粒度 UI 更新之间取折中。</div>
</div>

<div class="card">
  <h3>【决策/选型表】Native UI vs WebView</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>不推荐</th><th>为什么不行</th></tr>
    <tr><td>团队以 Go 为主、工具型桌面应用</td><td>Native UI</td><td>单语言、无需 Bun 前端工程、Signals 直驱控件</td><td>强依赖 React 生态的 WebView</td><td>引入多余前端构建链</td></tr>
    <tr><td>已有复杂 Web UI、设计体系统一</td><td>WebView + Vite/TS</td><td>复用 WKWebView/WebView2/WebKitGTK</td><td>硬用原生重写整套组件</td><td>重复造轮子、迭代慢</td></tr>
    <tr><td>Go 方法要被前端类型安全调用</td><td>WebView + Bind</td><td><code>mygo.Bind</code> + <code>mygo generate</code> 生成 TS 客户端</td><td>手写 REST/JSON-RPC</td><td>类型漂移、本地 IPC 过重</td></tr>
    <tr><td>日志/进度流式推送</td><td>WebView + Channel</td><td>Go <code>mygo.Channel</code> + 前端 <code>for await</code>，ctx 取消可停命令</td><td>轮询 HTTP</td><td>延迟与资源浪费</td></tr>
    <tr><td>纯离线原生、极简依赖</td><td>Native UI</td><td>不启 Vite/Bun 链路</td><td>WebView 模式</td><td>默认需要 Bun 做前端工具链</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】WebView 类型化 Bind 与 Channel 实战路径</h3>
  <p><strong>操作步骤（Greeter）：</strong>① Go 定义 <code>type Greeter struct{}</code> 与方法 <code>Greet(name string) string</code>；② <code>mygo.Bind(Greeter{})</code>；③ <code>mygo.config.ts</code> 配置 devUrl、buildCommand、bindings 输出 <code>src/mygo.ts</code>；④ 前端 <code>await Greeter.greet("Ada")</code>。</p>
  <p><strong>操作步骤（Channel 尾随命令）：</strong>① 方法签名含 <code>ctx context.Context</code> 与 <code>*mygo.Channel[string]</code>（ctx 由框架注入，不出现在 TS）；② 循环 <code>lines.Send(line)</code>；③ 前端 <code>new Channel&lt;string&gt;()</code> + <code>for await (const line of lines)</code>；④ 离开循环或关窗时 context 取消，子进程可终止。</p>
  <p><strong>操作步骤（开发运行）：</strong><code>bun install</code> → <code>bun run dev</code>（内部 <code>mygo dev</code>：Go 变更重生 bindings 并重启；前端走 Vite HMR）。环境：Go 1.27+，Web 模式需 Bun。</p>
  <div class="highlight"><strong>落地：</strong>改 Go API 后跑 <code>bun run generate</code> 或依赖 dev 自动再生 <code>src/mygo.ts</code>，禁止手改生成文件。</div>
</div>

<div class="card">
  <h3>【方法/工具卡】异步 UI、样式、无窗口测试与分发</h3>
  <p><strong>异步：</strong><code>ui.NewAsync</code> 在后台取数，输入变化或 View 销毁时取消；配合 <code>ui.Loading</code> / <code>ui.Errored</code> 组织加载与错误态，避免阻塞 UI 线程。</p>
  <p><strong>样式与动画：</strong><code>style</code> 包与 <code>s.Of</code> 组合 hover/pressed/disabled；<code>ui.Animate</code> 做属性时间插值，无需自管每帧 tick。</p>
  <p><strong>测试：</strong><code>ui.NewTester(view, w, h)</code> 下 <code>Click</code>、<code>HasText</code>、Signal <code>Peek</code>，可进 CI，无需显示服务器上的真实窗口。</p>
  <p><strong>分发：</strong>框架覆盖 DMG/App Bundle、Windows 安装包、Linux deb/rpm、签名公证与增量更新——避免为打包另起一套独立技术栈。</p>
  <div class="quote">除 UI 引擎与 IPC 外，MyGo 还提供多窗口、菜单、托盘、对话框、通知、插件（SQLite/Fetch/WebSocket/Terminal 等）与文档自动保存等「完整桌面应用基础设施」。</div>
</div>

<div class="card">
  <h3>【避坑清单卡】Beta 阶段与性能认知</h3>
  <p><strong>坑：</strong>把官方 benchmark 倍数当作自家应用 SLA。<strong>原因：</strong>测试环境与本机 GPU、列表规模、动画无关。<strong>原文：</strong>数据来自指定环境，不能直接推论所有应用同倍数。<strong>解法：</strong>用代表性界面做 profile；静止场景与滚动场景分开测。<strong>严重度：</strong>小心。</p>
  <p><strong>坑：</strong>生产环境直接全量上 1.0 Beta。<strong>原因：</strong>文章明确仍 Beta，需验证目标平台依赖与无障碍。<strong>解法：</strong>先在目标 Linux 发行版验证 GTK/WebKit/Vulkan 路径；关键流程写 Tester 回归。<strong>严重度：</strong>致命（对核心业务）。</p>
  <p><strong>坑：</strong>WebView 模式忘记 Bun/前端构建。<strong>原因：</strong>Native 通常不需要 Bun，Web 模板需要。<strong>解法：</strong>按 <code>mygo.config.ts</code> 脚本链安装依赖。<strong>严重度：</strong>小心。</p>
  <p><strong>坑：</strong>Channel 流未处理页面卸载。<strong>原因：</strong>依赖注入的 ctx 才会在离开 <code>for await</code> 时取消命令。<strong>解法：</strong>确保前端结束消费或导航时释放循环。<strong>严重度：</strong>小心（僵尸子进程）。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】静止窗口不该一直工作</h3>
  <p><strong>原则：</strong>没有状态变化、没有动画时，UI 引擎应尽量 idle，而不是每帧重建。</p>
  <p><strong>为什么重要：</strong>粗粒度重建在「大量静态文本/列表」场景会白白占用 CPU 与分配（官方 1000 Label 首次渲染内存从 5.5MB 降至 0.96MB 佐证构建路径变轻）。</p>
  <p><strong>怎么落地：</strong>状态进 Signal；展示用绑定 API；动态结构用 For/Show；耗时逻辑进 NewAsync。</p>
  <p><strong>适用边界：</strong>高频滚动、游戏式每帧动画仍需持续渲染与布局，收益曲线会变平。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Electron 成熟派 / 「桌面就是用 Web 套壳」工程师</p>
  <p class="rebuttal-text">Beta 期的 Go GUI 再加 Linux 图形栈碎片，团队为 Signals 和 purego 省下的构建时间，很可能在一次 GTK/WebKit 版本事故里加倍还回去，不如继续用 Electron 换可预期的生态与招聘池。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>GUI 复杂度横跨像素/GPU、对象树、事件与状态更新，MyGo 试图用统一框架覆盖从开发到分发。</li>
    <li>1.0 最大架构转折是 Signals 细粒度更新，取代 0.11 每帧重建；静止与大静态界面受益最明显。</li>
    <li>渲染走平台原生后端（Metal/D3D11/Vulkan），用 purego 降低 cgo 集成成本，但 Linux 仍依赖 GTK/WebKit 等系统组件。</li>
    <li>Native UI 与 WebView 并列：Go 全栈 vs 类型化 Bind/Channel + Web 生态，按团队与界面复杂度选型。</li>
    <li>框架还提供异步加载、样式动画、无窗口 Tester 与打包更新——定位是「桌面应用基础设施」，不只是控件库。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>用 <code>bunx mygo-cli@next init -template native</code> 起一个 Counter，亲手感受 Signal 更新与 0.x 心理模型差异。</li>
    <li>若团队有前端存量，克隆 greeter/channel 示例，跑通 <code>mygo generate</code> 与 Channel 流式输出。</li>
    <li>为目标 Linux 环境列出 GTK/WebKit/Vulkan 版本，确认 DMA-BUF 或 fallback 路径。</li>
    <li>给关键 View 写 <code>ui.NewTester</code> 测试，纳入 CI。</li>
    <li>用自家最重界面复测性能，勿仅引用官方 514× 数字做架构决策。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>Go 桌面不再等于「只能 WebView 或重度 cgo GTK 绑定」：可以把响应式 UI 引擎、原生 GPU 路径与类型化前后端通信收进同一套 Go centric 工具链——但 1.0 仍是 Beta，上线前必须把平台依赖与场景性能当成一等公民验证。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');