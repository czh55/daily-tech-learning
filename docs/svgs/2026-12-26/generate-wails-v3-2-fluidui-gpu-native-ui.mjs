import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'wails-v3-2-fluidui-gpu-native-ui.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f0f9ff,#e0e7ff);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#1e3a8a,#2563eb);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #2563eb}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#eff6ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#1e40af;border-left:4px solid #3b82f6}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e3a8a,#2563eb);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#f1f5f9;border:2px solid #64748b;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#334155;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#475569;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#1e293b}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#1e40af}`;

const body = `
<h1>一直坚持 Go + Web 的 Wails，突然开始拥抱 GPU 原生 UI</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Wails v3.2</span>
  <span class="tag tag-green">FluidUI</span>
  <span class="tag tag-orange">GPU 自绘</span>
  <span class="tag tag-purple">Constructor</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 AI 降低复杂 UI 实现成本之后，Wails 为何在保留 WebView 路线的同时新增 FluidUI——用 Go 描述界面、Property 管状态、GPU 绘制像素，并配套 Constructor 与 MCP，让 Go 团队是否仍必须维护「Go 后端 + 前端框架」两套栈。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">Wails 双路线并存</h3>
  <div class="diagram">
    <div class="node">传统 Wails<br>WebView + Web 栈</div>
    <span class="arrow-sym">‖</span>
    <div class="node node-green">FluidUI（实验）<br>Go + GPU 自绘</div>
    <span class="arrow-sym">→</span>
    <div class="node node-orange">Constructor<br>设计 / 调试 / 打包</div>
    <span class="arrow-sym">→</span>
    <div class="node">wails3 mcp<br>Agent 参与 UI</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:8px">FluidUI 窗口仍是 Wails 窗口，菜单/托盘/服务等能力可继续用</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「GPU 原生」≠ 调用系统原生控件，而是 <strong>GPU 自绘</strong>；Also <strong>不等价于必然比 WebView 更快</strong>，优势主要在视觉控制与单语言栈，且 iOS/Android 正式支持与 FluidUI 实验性是两件事。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】FluidUI 与 GPU 自绘</h3>
  <p><strong>在讲什么问题：</strong>Go 桌面团队常被迫维护两套技术栈与两套状态，WebView 又让 UI 表现绑在 DOM/CSS 上。</p>
  <p><strong>关键理解：</strong>FluidUI 用 Go 组合 Widget 树，由 GPU 画像素；不是 HTML/CSS/JS，也不是系统原生 Button，而是框架自管绘制。</p>
  <p><strong>关系：</strong>编程风格像 Flutter/SwiftUI，但状态核心是 <code>Property</code> + <code>Binding</code>，非整树重建刷新。</p>
  <p><strong>落地：</strong><code>wails3 init -n hello -t fluid-starter</code> → <code>wails3 dev</code>；画廊：<code>-t fluid-components</code>。</p>
  <p><strong>边界：</strong>API、JSON View 格式、自定义 Widget/Renderer 均未稳定，见 Known Limits。</p>
  <p class="quote">原文：当 AI 能更高效构建不依赖 Web 的快速美观 UI 时，Wails 创始人认为技术路线成本评估在变。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Property、Action 与异步 UI</h3>
  <p><strong>操作步骤：</strong>① <code>NewProperty</code> 创建可观察值 → ② <code>BindText</code> 等绑定控件 → ③ <code>OnClick</code> / <code>Do</code> / <code>Job</code> 在 Go 中改状态或跑耗时任务。</p>
  <p><strong>选型条件：</strong>希望业务逻辑、UI 状态、事件全在 Go、不想维护 Vue/React 桥时优先试 FluidUI。</p>
  <p><strong>避坑：</strong><code>Do</code> 把重活移出 UI 线程；长任务用 <code>Job</code> 做进度与取消，避免阻塞绘制。</p>
  <p class="highlight"><strong>对比：</strong>传统 Wails 靠前后端事件同步；FluidUI 改 <code>greeting.Set(...)</code> 即更新绑定组件，无 JavaScript。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】Constructor 四段工作流</h3>
  <p><strong>Design：</strong>拖拽组件，属性/动画在 Inspector 调，界面存为 JSON View 与 Go 并存。</p>
  <p><strong>Code：</strong>集成 gopls 的 Go 编辑。</p>
  <p><strong>Test：</strong>Timeline 看 Action/Property/控件影响，可断点。</p>
  <p><strong>Deploy：</strong>构建、签名，覆盖桌面与移动。</p>
  <p class="pitfall"><strong>避坑：</strong>Constructor 目前只编辑 JSON View，<strong>不能直接改 Go 代码构建的 UI</strong>——双轨开发时要自己划清边界。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】FluidUI 实验期上车</h3>
  <p><strong>坑：</strong>把实验 API 当长期契约 — <strong>原因：</strong>版本间可能破坏性变更 — <strong>解法：</strong>锁 wails3 版本、读 what-to-expect — 严重程度：致命。</p>
  <p><strong>坑：</strong>macOS/Linux 构建忽略 cgo/Xcode CLT — <strong>原因：</strong>官方构建路径依赖本机工具链 — <strong>解法：</strong>按平台文档预装 — 严重程度：小心。</p>
  <p><strong>坑：</strong>为跟风口把成熟 Vue/React Wails 项目整体迁移 — <strong>原因：</strong>Web 生态与团队技能仍占优 — <strong>解法：</strong>新工具/内部后台再试点 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【决策/选型表】传统 Wails vs FluidUI</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>已有 React/Vue 资产与设计师流程</td><td>传统 Wails</td><td>Web 生态成熟、无需重写 UI</td><td>强迁 FluidUI</td><td>迁移与 Constructor 局限叠加成本高</td></tr>
    <tr><td>Go 独栈、个人/内部小工具</td><td>FluidUI 试点</td><td>单语言状态与事件</td><td>当作默认生产栈</td><td>API/组件仍实验</td></tr>
    <tr><td>强视觉/Shader/非矩形窗口</td><td>FluidUI + Kage</td><td>自绘像素、官方 Forma/旗帜示例</td><td>纯 CSS</td><td>WebView 受 DOM 约束</td></tr>
    <tr><td>桌面+移动共享 UI</td><td>评估 FluidUI（五平台）</td><td>一套 Go UI 多目标</td><td>混淆「移动 GA」与「FluidUI 实验」</td><td>风险认知错误</td></tr>
    <tr><td>Agent 参与搭界面</td><td>Constructor + wails3 mcp</td><td>官方已演示迁移 setup 到 FluidUI</td><td>指望 Agent 解决 a11y/长期维护</td><td>AI 不减平台债</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】传统 Wails × FluidUI × 典型 Go GUI</h3>
  <table>
    <tr><th>维度</th><th>传统 Wails</th><th>FluidUI</th><th>Fyne/Gio 等</th><th>一句话</th></tr>
    <tr><td>UI 表达</td><td>HTML/CSS/JS</td><td>Go Widget 树</td><td>Go 自绘/控件</td><td>Wails 新增 GPU 自绘支路，非取代 Web</td></tr>
    <tr><td>渲染</td><td>WebView</td><td>GPU 自绘</td><td>各自后端</td><td>性能看场景，非 FluidUI 独家</td></tr>
    <tr><td>设计工具</td><td>Web 设计器</td><td>Constructor（JSON View）</td><td>参差</td><td>Wails 补可视化链是卖点之一</td></tr>
    <tr><td>成熟度</td><td>生产常用</td><td>实验</td><td>因项目而异</td><td>现阶段生产默认仍偏 Web 路线</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】多路线是为「选栈」而非否定过去</h3>
  <p><strong>原则：</strong>FluidUI 是 Wails 的一部分，不是替代品；团队按场景选 Web 或 Go UI，避免教条式全栈统一。</p>
  <p><strong>落地：</strong>新项目用决策表；老项目继续 Web；实验分支验证 Property/Constructor/MCP 工作流。</p>
  <p><strong>边界：</strong>无障碍、长期组件维护、跨平台细节 AI 不能代劳，评估时单独列风险。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：前端工程师 / 「Web 生态即生产力」派</p>
  <p class="rebuttal-text">百亿级 Web 组件、设计系统与招聘池面前，实验性百组件 GPU 自绘再炫，也难抵消你团队刚失去的 CSS 与成熟调试链。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>v3.2.0 用 FluidUI + Constructor + MCP 扩展路线，不放弃 WebView Wails</li>
    <li>FluidUI 价值在 Go 全栈 UI、GPU 视觉控制与五平台潜力，非「一定更快」</li>
    <li>Property/Binding 消除前后端双状态是 Go 开发者主收益</li>
    <li>AI 降低自绘 UI 成本是官方动因之一，但维护与 a11y 仍要靠人</li>
    <li>生产默认仍谨慎；个人工具、内部后台、实验最合适</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>安装 <code>wails3@v3.2.0</code>，跑通 fluid-starter Hello World</li>
    <li>阅读 FluidUI Known Limits，列项目是否踩中 cgo/平台限制</li>
    <li>用决策表给当前 Wails 项目打标签：继续 Web 或开小流量 FluidUI  spike</li>
    <li>试用 Constructor Timeline 理解 Property/Action 调试方式</li>
    <li>若用 Agent，配置 <code>wails3 mcp</code> 做小范围组件迁移验证</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>Go 桌面开发「必须绑定 Web」不再是唯一答案——但答案是否等于 FluidUI 量产，取决于实验期结束后的稳定性与你的团队栈。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');