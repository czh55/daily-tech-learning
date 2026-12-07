import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rex-ai-agent-parallel-development-workspace.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-rex{background:#1e3a8a;color:#93c5fd}.tag-agent{background:#312e81;color:#c4b5fd}.tag-go{background:#422006;color:#fcd34d}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#1e3a5f,#1e40af);border:2px solid #38bdf8;border-radius:14px;padding:14px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#e0f2fe}
.node-em{background:linear-gradient(135deg,#312e81,#4c1d95);border-color:#a78bfa;color:#ede9fe}
.arrow-sym{font-size:18px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#0369a1,#4f46e5);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#1e3a8a;padding:10px 12px;text-align:left;font-weight:700;color:#bfdbfe;border-bottom:2px solid #38bdf8}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #38bdf8;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#93c5fd;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.cmd{font-family:monospace;font-size:13px;background:#0f172a;padding:8px 12px;border-radius:8px;color:#a5b4fc;display:block;margin:8px 0}`;

const body = `
<h1>Rex × AI Agent：多 Agent 并行终端工作空间</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-rex">Rex</span>
  <span class="tag tag-agent">多 Agent</span>
  <span class="tag tag-go">Go 工作区</span>
</div>
<p class="subtitle">本文解决的核心问题是：当多个长周期 AI 编程助手同时运行时，如何用 Rex 把 Session、Window、Block 变成可程序化隔离的工作空间，并通过 Skill、Hook 与 OSC 7501 让人类无需反复切屏即可掌握并行任务的状态与授权节点。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">人机协同工作空间</h3>
  <div class="diagram">
    <div class="node">Skill<br/>CLI 指南</div>
    <span class="arrow-sym">+</span>
    <div class="node-em">Session/Block<br/>隔离运行</div>
    <span class="arrow-sym">→</span>
    <div class="node">Hook<br/>$REX_* 上下文</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">OSC 7501<br/>结构化状态</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">终端从「人用的 REPL」升级为人类与 Agent 共享的持久化调度面。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：装了 Rex Skill 就等于 Agent 能随便改全仓库。Rex 只解决<strong>在哪里跑、如何隔离、状态如何可见</strong>；并行修改同一份代码仍会冲突，仍需模块拆分、Git Worktree 与合并策略。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Session / Window / Block 映射</h3>
  <p><strong>在讲什么：</strong>把 Rex 原语映射到多 Agent 工程：Session=项目级持久环境，Window=阶段视图，Block=单个 Agent 或进程。</p>
  <p><strong>关键理解：</strong>Block 在 Server 侧持久，Client 断开任务仍跑——适合几十分钟级的 Agent 任务，而不只是人类盯着的 GUI 窗格。</p>
  <p><strong>落地：</strong><code>rex new go-project --cwd ~/workspace/go-demo --window development</code> 再对各 Agent <code>rex run -s go-project -w development --split … --label agent-core -- claude</code>。</p>
  <p><strong>边界：</strong>不提供业务代码智能；并行不等于并发写同一文件。</p>
  <p><strong>原文：</strong>「每个 Agent 都应该有独立的运行环境、可观察的输出和明确的任务边界。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】rex skill setup 与 Hook</h3>
  <p><strong>步骤：</strong>Cmd+Shift+P → Install Rex for Agents，或 <code>rex skill setup</code>（可加 <code>--agent claude</code>、<code>--dry-run</code>）；用 <code>rex skill status</code> 检查；新会话内启动 Agent。</p>
  <p><strong>Skill</strong> 提供随 Rex 版本更新的 CLI 指南（<code>rex skill show</code>）；<strong>Hook</strong> 注入 Session/Block，避免 Agent 盲目 <code>rex ls</code> 枚举。</p>
  <p><strong>避坑：</strong>Codex 需在 <code>/hooks</code> 批准 Hook；Claude Code 启动目录须已信任，否则 Hook 不执行。</p>
  <p><strong>对比：</strong>Skill=教怎么用 Rex；Hook=告知「你正在哪个工位」。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】三 Agent 并行 Go 项目示范</h3>
  <p><strong>分工：</strong>agent-core 修业务逻辑；agent-test 只补测试且不改生产代码；agent-review 只输出审查清单。</p>
  <p><strong>工程实践：</strong>不同文件/模块、审查只读、最终统一测试；独立任务可用 Git Worktree 分目录。</p>
  <p><strong>上下文：</strong>Agent 继承 <code>$REX_SESSION</code>、<code>$REX_BLOCK</code>、<code>$REX_SERVER</code>；区分「这里/旁边」（Agent 自身 Block）与「当前聚焦 Tab」（用户正在看的区域）。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】OSC 7501 程序状态协议</h3>
  <p><strong>机制：</strong>程序经终端转义主动上报 <code>idle|working|blocked|done|error</code>，<code>blocked</code> 可带 <code>kind=permission|question|auth</code>。</p>
  <p><strong>关键理解：</strong>比桌面通知更结构化——终端知道「在等什么」而不只是「有动静」。</p>
  <p><strong>落地：</strong>在 Block 内用 base64 编码 msg 的 <code>printf '\\033]7501;state=working:app=…:msg=…\\033\\'</code> 模拟；Agent 工具链可内置同类上报。</p>
  <p><strong>边界：</strong>展示样式取决于 Rex Client；协议只定义状态语义。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】多 Agent 并行误区</h3>
  <p><strong>同文件并发改：</strong>覆盖与测试抖动——按模块/Worktree 隔离。（致命）</p>
  <p><strong>忽略 Hook 信任：</strong>Agent 失去 Block 感知，乱开 Session。（小心）</p>
  <p><strong>把并行当编排：</strong>Rex 不替你做代码审查合并——人类仍要定合并策略。（小心）</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时需要 Rex Agent 工作区</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不必上</th></tr>
    <tr><td>单 Agent 短问短答</td><td>普通 IDE 终端</td><td>无长期隔离需求</td><td>多 Session 编排</td></tr>
    <tr><td>2+ 长任务并行</td><td>Rex 多 Block + Skill</td><td>持久化+标签化</td><td>多个独立 iTerm 窗手动盯</td></tr>
    <tr><td>等人批准/登录</td><td>OSC 7501 blocked</td><td>一眼知阻塞类型</td><td>刷日志猜状态</td></tr>
    <tr><td>跨模块并行开发</td><td>Worktree + 多 Block</td><td>降 git 冲突</td><td>同 cwd 三 Agent</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】Rex Agent 工作区 vs 传统 tmux + 通知</h3>
  <table>
    <tr><th>维度</th><th>Rex + OSC 7501</th><th>tmux + 系统通知</th><th>结论</th></tr>
    <tr><td>Agent 可操作布局</td><td>Skill 内置 CLI 语义</td><td>需自定脚本</td><td>Rex 面向 Agent 一等公民</td></tr>
    <tr><td>状态语义</td><td>blocked/done 结构化</td><td>文本/标题碎片化</td><td>授权等待可机读</td></tr>
    <tr><td>上下文注入</td><td>Hook + 环境变量</td><td>一般无</td><td>少枚举、少误操作</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】终端是人类与 Agent 的共同调度面</h3>
  <p><strong>原则：</strong>并行开发的空间隔离与状态可观测，应和代码一样被基础设施化。</p>
  <p><strong>落地：</strong>Skill 一次配置 → 每项目 Session → Block 标签化 Agent → OSC 报告阻塞。</p>
  <p><strong>边界：</strong>任务拆分与代码合并仍属工程管理，Rex 不替代 Git 流程。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：VPS 单终端派 / 「一个 Claude 窗口够用」</p>
  <p class="rebuttal-text">多 Block、多 Hook 和 OSC 只是给少数多 Agent 极客加戏，维护 Rex Server 与学习成本远高于轮流在一个会话里排队提问。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Rex 用 Session/Window/Block 把长周期 Agent 装进可持久、可 CLI 操作的工作空间。</li>
    <li>Skill + Hook 让 Agent 会用 Rex 并知晓自身 Block，减少盲目枚举。</li>
    <li>Go 三 Agent 示范强调任务边界、只读审查与 Worktree 隔离并行风险。</li>
    <li>OSC 7501 把「等待授权」从日志噪声变成结构化状态。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>在本机执行 <code>rex skill setup</code> 并对使用的 Agent 新开 Rex 内会话。</li>
    <li>为一个真实 Go 仓库建 <code>go-project</code> Session，起 core/test/review 三个 Block。</li>
    <li>在 Block 内手测 OSC 7501 的 working → done → blocked(permission)。</li>
    <li>为并行任务试点 Git Worktree，避免同文件双写。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>终端不再只是人敲命令的壳，而是多 Agent 时代需要可编程隔离与可观测状态的共同工程场所。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');