import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'dsh-llm-wiki-harness-panel.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0c0a1f,#1a1035);padding:48px 60px;color:#e9e5ff}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#a78bfa,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-dsh{background:#4c1d95;color:#ddd6fe}.tag-wiki{background:#5b21b6;color:#e9d5ff}.tag-plugin{background:#312e81;color:#c4b5fd}
.card{background:#1e1b4b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border-left:5px solid #8b5cf6}
.card h3{font-size:22px;font-weight:700;color:#c4b5fd;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#c7d2fe;margin-bottom:10px}
.map{background:#0f0a24;border-radius:20px;padding:36px;margin-bottom:32px;border:1px solid #4c1d95}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#5b21b6,#6d28d9);border:2px solid #a78bfa;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#ede9fe}
.node-em{background:linear-gradient(135deg,#1e3a8f,#4338ca);border-color:#818cf8;color:#e0e7ff}
.arrow-sym{font-size:18px;color:#6b7280;align-self:center}
.conclusion{background:linear-gradient(135deg,#7c3aed,#4f46e5);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#4c1d95;padding:10px 12px;text-align:left;font-weight:700;color:#e9d5ff;border-bottom:2px solid #a78bfa}
td{padding:10px 12px;border-bottom:1px solid #3730a3;color:#c7d2fe;vertical-align:top}
.correction{background:#172554;border:2px solid #60a5fa;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#93c5fd;margin-bottom:8px}
.rebuttal{background:#450a0a;border:2px solid #f87171;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#fecaca;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#fca5a5;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#fee2e2}
.subtitle{font-size:17px;color:#a5b4fc;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>DSH 创造模式：dsh-llm-wiki-panel 插件实战</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-dsh">DeepSeek Harness</span>
  <span class="tag tag-wiki">LLM Wiki</span>
  <span class="tag tag-plugin">创造模式</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何用创造模式把「看 topics、注文件、定时编译」等 LLM Wiki 操作从冗长对话抽成侧栏 UI 面板，并分清 Host 确定性操作与 Agent 编译分工，再安全发布到 npm。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c4b5fd;margin-bottom:12px;text-align:center">需求 → 创造模式 → Host UI + Agent 编译</h3>
  <div class="diagram">
    <div class="node">产品形态<br/>插槽位置</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">创造模式<br/>~31min 生成</div>
    <span class="arrow-sym">→</span>
    <div class="node">四页签<br/>面板</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">注入+编译<br/>新会话</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#a5b4fc;margin-top:12px">成本主要在 compile（示例 ~17.1M tokens / 108 步），不在检索。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bae6fd;font-size:16px">误解：插件 = 改 DSH 源码。实际是 Node 包：Host 半做文件与 API，浏览器半做 UI；需要大模型的「编译」仍交回 Agent，面板只管确定性注入与调度。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】创造模式第一条提示词怎么写</h3>
  <p><strong>在讲什么：</strong>像产品经理描述形态与功能，而非指定框架。</p>
  <p><strong>操作：</strong>① 钉死插槽（自动化任务下方侧栏）；② 用使用者语言（保留/归档/选文件/选时间）；③ 请 Agent 补功能清单；④ 开完全权限避免反复打断。</p>
  <p><strong>Agent 补充价值：</strong>主题体检+一键修索引、注入后编译、定时任务可见、最近 wiki 日志等。</p>
  <p><strong>避坑：</strong>权限不足会导致插件写一半停住。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】面板四分区能力</h3>
  <table>
    <tr><th>分区</th><th>能力</th><th>落地要点</th></tr>
    <tr><td>主题</td><td>列表/新建/归档/删除/编译</td><td>显示来源数、待编译数、两步确认删</td></tr>
    <tr><td>文件注入</td><td>浏览器选文件或绝对路径</td><td>写 raw+frontmatter，可选立即编译</td></tr>
    <tr><td>定时编译</td><td>每天/每周+Host 任务</td><td>带 [llm-wiki] 标记，自动化任务可删</td></tr>
    <tr><td>检查与整理</td><td>漂移/死链/未编译检测</td><td>只重建派生索引，不动 raw 正文</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】联调与 UI 迭代</h3>
  <p><strong>桌面兼容 Bug：</strong>首版点开报错，需把报错扔回 DSH 自修。（小心）</p>
  <p><strong>竖向堆叠：</strong>四块同页难用 → 改为固定头+页签+内容区滚动。（致命可用性）</p>
  <p><strong>注入后编译：</strong>自动填新会话指令但仍需手按发送——小作业：client 直发或一次性定时任务触发。（可改进）</p>
</div>

<div class="card">
  <h3>【方法/工具卡】真实链路：MiniMax-M4 PDF</h3>
  <p><strong>步骤：</strong>选主题 model-reports → 类型 papers → 勾选立即编译 → 注入生成 _assets 与索引 → 新会话执行 wiki 技能（多篇新建/更新+lint）。</p>
  <p><strong>验证：</strong>提问「M4 架构特点」18s 内结构化回答，引用已编译 topic。</p>
  <p><strong>对比：</strong>比纯自然语言操控 LLM Wiki 路径清晰、状态可见。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】npm 发布检查清单</h3>
  <p><strong>步骤：</strong>逐文件隐私扫描（无本机路径/token）→ npm 注册与 Access Token（勾选 Bypass 2FA + Read and write publish）→ 让 DSH 发布 → 用户插件栏填 <code>dsh-llm-wiki-panel</code>。</p>
  <p><strong>避坑：</strong>新包先出现 0.0.0-stage stub，数分钟后真版本才挂上，勿急着重发。</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时用面板 vs 标准模式对话</h3>
  <table>
    <tr><th>场景</th><th>用面板</th><th>用对话</th></tr>
    <tr><td>批量 topic 管理/删归档</td><td>✓ 可视化+确认</td><td>易误操作</td></tr>
    <tr><td>单次 ad-hoc 问答</td><td>可选</td><td>✓ 快</td></tr>
    <tr><td>定时编译治理</td><td>✓ 与自动化任务联动</td><td>难追踪</td></tr>
    <tr><td>探索性编译策略</td><td>辅助</td><td>✓ 灵活</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】创造模式 = 把需求讲清楚</h3>
  <p><strong>原则：</strong>产品形态与插槽先行，功能用使用者语言，再让 Agent 补设计与实现。</p>
  <p><strong>边界：</strong>插件稳定 Host、脆弱编译仍依赖 Agent token 预算。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「纯 CLI/技能就够」的极简主义者</p>
  <p class="rebuttal-text">一次大报告编译上百步、千万 token——没有面板上的索引体检与注入状态，纯对话更容易在孤儿索引和未编译来源上反复踩坑，隐蔽成本高于维护一个插件包。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>创造模式把 LLM Wiki 常用操作固化成 dsh-llm-wiki-panel 四页签面板。</li>
    <li>架构上分 Host 确定性文件操作与 Agent 编译；真实 PDF 链路验证注入→编译→问答闭环。</li>
    <li>发布 npm 需隐私扫描、Token 权限与 stage 占位耐心。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>安装插件并开完全权限，用一份 PDF 跑通注入+编译。</li>
    <li>用结构体检修复一次派生索引漂移。</li>
    <li>尝试小作业：注入后编译免手按发送。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>DSH 应用开发的第一技能是「像 PM 一样描述插槽与功能」，而不是先选框架——Agent 会填实现，你要钉住形态与权限。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');