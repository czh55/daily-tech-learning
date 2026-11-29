import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rex-cli-terminal-automation.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#34d399,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-cli{background:#064e3b;color:#6ee7b7}.tag-auto{background:#1e3a8a;color:#93c5fd}.tag-go{background:#7c2d12;color:#fdba74}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#134e4a,#115e59);border:2px solid #2dd4bf;border-radius:14px;padding:12px 14px;text-align:center;min-width:72px;font-weight:700;font-size:11px;color:#ccfbf1}
.node-em{background:linear-gradient(135deg,#1e3a5f,#1e40af);border-color:#38bdf8;color:#e0f2fe}
.arrow-sym{font-size:14px;color:#64748b}
.conclusion{background:linear-gradient(135deg,#047857,#2563eb);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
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
<h1>Rex 实战：用 CLI 掌控终端，让开发工作流自动化</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-cli">Rex CLI</span>
  <span class="tag tag-auto">send / capture</span>
  <span class="tag tag-go">Go 开发工作台</span>
</div>
<p class="subtitle">本文解决的核心问题是：在已会用 GUI 管理 Session/Window/Block 之后，如何用 Rex CLI 把终端从人肉点选变成可被 Shell 与 Agent 编排的资源——靠上下文感知、分屏原语与输入输出闭环，一键拉起多 Block 协作的开发环境。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">终端自动化闭环</h3>
  <div class="diagram">
    <div class="node">布局调度<br/>run / split</div><span class="arrow-sym">→</span>
    <div class="node-em">rex send</div><span class="arrow-sym">→</span>
    <div class="node">send-key</div><span class="arrow-sym">→</span>
    <div class="node-em">rex capture</div><span class="arrow-sym">→</span>
    <div class="node">脚本 / Agent 判读</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">可靠路径：一次性任务优先 <code>rex run --wait</code> 拿退出码，而非 send 后立即 capture。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：Rex CLI 只是 GUI 快捷键的替身。实际上官方定位 rex 为 administration + automation foundation，目标是让终端像基础设施一样被程序管理。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】上下文感知与 REX_* 环境变量</h3>
  <p><strong>在讲什么：</strong>Rex 在自有终端注入 REX_SERVER、REX_SESSION、REX_BLOCK、REX_BIN_DIR，CLI 在 Block 内可省略大量 -s/-b 目标参数。</p>
  <p><strong>关键理解：</strong>上下文感知降低脚本参数噪音，但跨 Session/跨机器操作时仍需显式 -s/-w/-b。</p>
  <p><strong>关系：</strong>与 tmux 依赖显式 target 不同，Rex 默认「我在哪就操作哪」。</p>
  <p><strong>落地：</strong>在 Block 内先 <code>rex block inspect</code> 确认环境，再写省略目标的 split/send。</p>
  <p><strong>边界：</strong>macOS 自带 Terminal 未必有 rex PATH，需从 REX_BIN_DIR 手动 export。</p>
  <p><strong>原文：</strong>「它们让 Rex CLI 能够知道当前 Shell 所处的位置。」</p>
</div>

<div class="card">
  <h3>【跨概念对比表】rex run vs rex split</h3>
  <table>
    <tr><th>维度</th><th>rex run</th><th>rex split</th><th>结论</th></tr>
    <tr><td>默认布局</td><td>新 Window 中 Block</td><td>当前 Window 分屏</td><td>独立任务 vs 扩展现有布局</td></tr>
    <tr><td>典型场景</td><td>tail -f、独立 htop</td><td>并排 test + develop</td><td>工作台多用 split/run 组合</td></tr>
    <tr><td>分屏参数</td><td>加 --split=right/below</td><td>默认同窗分屏</td><td>run + split 可等价部分场景</td></tr>
    <tr><td>锚点</td><td>可指定 -w develop</td><td>以当前焦点 Block 为锚</td><td>split 需用 -b 覆盖非焦点目标</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】send、send-key、capture 与 --wait</h3>
  <p><strong>核心思路：</strong>send 发文本，send-key 发 enter/ctrl+c 等事件，capture 读屏+约 64MiB 滚动历史。</p>
  <p><strong>操作：</strong>send 命令 → send-key enter →（等待）→ capture --trim；或 <code>rex run --wait -- go test ./...</code>。</p>
  <p><strong>选型：</strong>交互式、需读屏判日志用 send+capture；一次性命令用 run --wait 更可靠。</p>
  <p><strong>避坑：</strong>发送不等于执行完成；勿 send 后立刻 capture 就当任务结束。</p>
  <p><strong>原文：</strong>「发送命令不等于命令执行完成。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】实战 start-dev.sh 三分屏 Go 工作台</h3>
  <p><strong>步骤：</strong>rex new go-demo --window develop → run --split=right --label test --keep-open -- go test → run --split=below --label server -- go run .</p>
  <p><strong>参数要义：</strong>-s/-w 定位；--cwd 对齐项目；--keep-open 保留测试输出；--label 便于 send/capture 瞄准。</p>
  <p><strong>落地：</strong>chmod +x 后一条命令复现 develop/test/server 布局。</p>
  <p><strong>避坑：</strong>Session 已存在会重名冲突，生产脚本应检查 existence 或清理逻辑。</p>
</div>

<div class="card">
  <h3>【决策/选型表】Label vs ID vs JSON</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>人手操作</td><td>Label（test/server）</td><td>好记</td><td>—</td></tr>
    <tr><td>长期自动化脚本</td><td>创建时保存完整 ID</td><td>Label 可改、可歧义</td><td>只写 Label</td></tr>
    <tr><td>管道处理</td><td>rex ls --json + jq</td><td>稳定字段</td><td>解析纯文本表格</td></tr>
    <tr><td>歧义目标</td><td>补全 ID 或修正 Label</td><td>Rex 返回错误 3 不瞎选</td><td>强行模糊匹配</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】CLI 自动化常见坑</h3>
  <p><strong>PATH 被覆盖：</strong>~/.zshrc 整表重置 PATH 会冲掉 Rex 注入目录。<strong>解：</strong>echo PATH 确认 REX_BIN_DIR 仍在前缀。</p>
  <p><strong>外部终端无 rex：</strong>仅在 Rex Block 内默认可用。<strong>解：</strong>手动 export REX_BIN_DIR。</p>
  <p><strong>Beta 命令漂移：</strong>2026-11 文档与 rex help 可能不一致。<strong>解：</strong>升级后回归脚本。</p>
  <p><strong>重复 start-dev：</strong>已有 go-demo 会冲突。<strong>解：</strong>inspect 后分支创建或销毁。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】终端是可编排资源</h3>
  <p><strong>原则：</strong>少点鼠标，多把 Session/Block 生命周期写进版本化脚本。</p>
  <p><strong>为什么重要：</strong>AI Agent 下一步需要自创 Block、跑测试、读输出再改代码。</p>
  <p><strong>怎么落地：</strong>先 Shell 脚本封装布局，再叠加 send/capture 或 rex do Lua。</p>
  <p><strong>边界：</strong>rex do / 事件驱动属进阶篇，本篇止于 Shell 原语。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：极简主义开发者——「iTerm 分屏 + Makefile 就够，何必学 Rex CLI？」</p>
  <p class="rebuttal-text">关窗即杀进程、无法程序化注入与捕获滚动历史时，Agent 与 CI 根本无法把多终端协作当成 API，Rex 卖的是可重复编排而非多开几个 Tab。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Rex CLI 管理 Session/Window/Block，并靠 REX_* 实现上下文感知。</li>
    <li>run 偏新窗任务，split 偏同窗分屏；参数组合可搭 Go 三分屏工作台。</li>
    <li>send + send-key + capture 构成 I/O 闭环；--wait 更适合判任务成败。</li>
    <li>脚本应用稳定 ID 与 --json；Label 适合交互，歧义时 CLI 主动失败。</li>
    <li>rex do/Lua 与远程 Linux 是后续；本篇已打通 Shell 级自动化。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>在 Rex Block 内验证 which rex 与四个 REX_* 变量。</li>
    <li>对现有项目写 start-dev.sh，固定 develop/test/server 三个 Label。</li>
    <li>用 rex run --wait 跑测试，对比 send+capture 的时序坑。</li>
    <li>将 rex ls --json 接入 jq，打印 Session ID 备脚本引用。</li>
    <li>为 Agent 实验预留：capture server Block 输出作为观察信号。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>终端复用器从「不忘关掉的编译窗口」升级为「可被程序创建、投喂、读取的运行时资源」——CLI 是 Agent 操控终端的第一接口。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg);
console.log(`Wrote ${OUT} (${height}px)`);