import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'nextjs-16-5-native-go-support.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#00add8,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-next{background:#1e3a8a;color:#93c5fd}.tag-go{background:#064e3b;color:#6ee7b7}.tag-vercel{background:#4c1d95;color:#ddd6fe}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#134e4a,#115e59);border:2px solid #2dd4bf;border-radius:14px;padding:12px 14px;text-align:center;min-width:72px;font-weight:700;font-size:11px;color:#ccfbf1}
.node-em{background:linear-gradient(135deg,#1e3a5f,#1e40af);border-color:#38bdf8;color:#e0f2fe}
.node-ts{background:linear-gradient(135deg,#713f12,#92400e);border-color:#fbbf24;color:#fef3c7}
.arrow-sym{font-size:14px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#0369a1,#0d9488);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#1e3a8a;padding:10px 12px;text-align:left;font-weight:700;color:#bfdbfe;border-bottom:2px solid #3b82f6}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #3b82f6;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#93c5fd;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>Next.js 16.5 引入 Go：全栈框架开始拥抱原生语言！</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-next">Next.js 16.5</span>
  <span class="tag tag-go">route.go</span>
  <span class="tag tag-vercel">实验性</span>
</div>
<p class="subtitle">本文解决的核心问题是：Next.js 如何在坚守 React/TS 前端栈的同时，用 <code>route.go</code> 与 Go 版 <code>next start</code> 把高吞吐后端收进同一应用、绕开 Node 转发瓶颈，以及实验阶段的环境约束、共享进程陷阱与何时仍应独立部署 Go 服务。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">Go 版 next start（第一阶段）</h3>
  <div class="diagram">
    <div class="node-em">公开端口<br/>Go 服务器</div><span class="arrow-sym">→</span>
    <div class="node">route.go<br/>直调</div>
    <span class="arrow-sym">｜</span>
    <div class="node-ts">RSC / page<br/>转发 Node</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">Go 路由命中时不经 Node 转发；页面与 TS/JS API 仍走 Node。官方测：直调吞吐约为经 Node 转发的 4.3 倍。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：上了 route.go 就等于全栈都变 Go。React、Server Actions、TS/JS 路由仍在 Node；Go 只接管你写进 App Router 的原生路由与（逐步）生产服务器外壳。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】route.go 与 One Language 破局</h3>
  <p><strong>在讲什么：</strong>App Router 文件约定下用 <code>route.go</code> 替代 <code>route.ts</code>，包名 <code>route</code>，HTTP 方法为顶层函数（GET/POST…），标准库 <code>net/http</code> 无新 DSL。</p>
  <p><strong>关键理解：</strong>与独立微服务不同，Go 路由与 TS 路由同仓共存，动态段用 <code>r.PathValue</code>，流式用 <code>http.Flusher</code>，降低「为性能拆服务」的运维税。</p>
  <p><strong>关系：</strong>UI 仍 React；适合 Webhook、流式代理、CPU 密集 API 等 JS 后端常需额外优化的路径。</p>
  <p><strong>落地：</strong><code>experimental.goRoutes: true</code> + 根目录 <code>go.mod</code>；存在 <code>page.tsx</code> 时仍须根 <code>layout.tsx</code>（与 Go 无关）。</p>
  <p><strong>边界：</strong>始终动态执行；不支持 ISR、<code>generateStaticParams</code>、<code>output: 'export'</code>；无 WebSocket Upgrade/HTTP Trailers；CGO 禁用。</p>
  <p><strong>原文：</strong>「没有新的 DSL……就是 Go 标准库中的 ResponseWriter 和 Request。」</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Vercel 为何首发 Go</h3>
  <p><strong>机制：</strong>快编译融入 <code>next dev</code>；<code>net/http</code> 免再造 Web 框架抽象；静态二进制契合 <code>standalone</code>；并发与内存适合高吞吐。</p>
  <p><strong>背景：</strong>AI Agent 降低跨语言维护成本，团队犹豫点从「谁会写」转向「基础设施是否允许多运行时」——Next 试图一次性解决后者。</p>
  <p><strong>边界：</strong>首个原生语言≠唯一；选型仍看生态与团队，而非口号。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】从零跑通 nextjs-go-demo</h3>
  <p><strong>环境：</strong>Next 16.5+、Go 1.24+、Turbopack；PATH 有 <code>go</code> 或设 <code>TURBOPACK_GO</code>。</p>
  <p><strong>步骤：</strong><code>npm install</code> → <code>next dev --turbopack</code> 开发 → <code>next build --turbopack</code> → <code>next start --experimental-new-server</code> 测生产服务器。</p>
  <p><strong>注意：</strong>构建机需装 Go；生产运行时只需已编译二进制（standalone 会复制 Go 可执行文件）。</p>
  <p><strong>避坑：</strong>缺 <code>layout.tsx</code> 访问页面 500；POST 示例用 <code>http.MaxBytesReader</code> 限 1MB 体。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】实验期生产禁忌</h3>
  <p><strong>Webpack 构建：</strong>Go 路由仅 Turbopack——CI 仍用 webpack 会直接失败。</p>
  <p><strong>共享进程：</strong>所有 route.go 编进同一二进制，包级变量/init/全局注册表可能冲突。</p>
  <p><strong>交叉编译：</strong>构建 OS/Arch 须与运行一致，暂不支持跨平台目标。</p>
  <p><strong>基准误读：</strong>CPU -81% 与 4.3× 吞吐是不同场景，不能相乘；I/O 与 DB 主导时收益缩水。</p>
  <p><strong>严重程度：</strong>实验标签下默认生产全量切换为致命级风险。</p>
</div>

<div class="card">
  <h3>【决策/选型表】route.ts vs route.go vs 外置 Go 服务</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>同仓 API + 要跟页面一起部署</td><td>route.go</td><td>少一套服务发现与构建流水线</td><td>再拆 gRPC 边车 unless 团队已成熟</td></tr>
    <tr><td>纯 CRUD、强依赖 TS 生态中间件</td><td>route.ts</td><td>中间件与类型与 RSC 一体</td><td>为「用 Go」硬迁</td></tr>
    <tr><td>超高 QPS、已有 K8s Go 集群</td><td>外置服务或 route.go+直调</td><td>扩缩容与版本独立</td><td>忽视共享进程全局状态</td></tr>
    <tr><td>静态导出站点</td><td>保持 TS/无 Go</td><td>Go 路由不支持 export</td><td>route.go + output export</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】经 Node 转发 vs Go 直调（官方数据）</h3>
  <table>
    <tr><th>维度</th><th>route.ts / 经 Node</th><th>route.go 直调</th><th>结论</th></tr>
    <tr><td>200 次请求累计活跃 CPU</td><td>23.412s</td><td>4.546s</td><td>约 81% 下降（工作负载相关）</td></tr>
    <tr><td>吞吐量</td><td>5,956 req/s</td><td>25,818 req/s</td><td>约 4.3×</td></tr>
    <tr><td>P99 / 每请求 CPU</td><td>基线</td><td>-59% / -37%</td><td>语言切换+去掉转发双因素</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】渐进式多运行时</h3>
  <p><strong>原则：</strong>按路由选运行时，而不是按团队选单一语言——React 留在 Node，算力路径下沉 Go。</p>
  <p><strong>落地：</strong>先用 Go 重写最热 API + <code>--experimental-new-server</code> 压测，再决定是否扩面。</p>
  <p><strong>边界：</strong>长期 roadmap 含 Go 接管路由/静态/ISR/缓存，但当前仅第一阶段；零 Go 业务路由的应用也可能间接受益，尚未保证时间表。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：坚持「Node 全栈」的框架派</p>
  <p class="rebuttal-text">多运行时把部署、调试、可观测和 on-call 复杂度翻倍，4.3 倍吞吐在真实业务里常被数据库吃掉，不如先把 TS 热路径写好。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>16.5 以实验性原生语言打破 One Language 教条，Go 凭编译速度、net/http 与二进制交付成为首发。</li>
    <li>route.go 用熟悉的标准库语义接入 App Router；Go版 next start 让 Go 路由绕过 Node 成为性能关键。</li>
    <li>Turbopack、动态-only、无 CGO、共享进程与构建机=运行机等限制决定现阶段适用面。</li>
    <li>AI 降低多语言代码成本，基础设施一体化才是 Vercel 真正的赌注。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>在分支启用 <code>goRoutes</code>，将一个只读 JSON API 迁到 route.go 并对比 p99。</li>
    <li>用 <code>next start --experimental-new-server</code> 复现官方压测方法，记录你的 I/O 占比。</li>
    <li>审查所有 Go 路由的全局状态与 init，避免共享二进制踩坑。</li>
    <li>跟踪 Go版 next start 对 ISR/缓存接管的 release note，再评估零 Go 路由项目的收益。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>全栈框架的竞争点从「只有一种语言」转向「能否按路由选择最合适运行时且仍是一个 deployable 单元」。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');