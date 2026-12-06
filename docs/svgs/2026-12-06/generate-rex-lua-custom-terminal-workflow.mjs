import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rex-lua-custom-terminal-workflow.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0c1222,#1a2332);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#34d399,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-rex{background:#064e3b;color:#6ee7b7}.tag-lua{background:#1e3a8a;color:#93c5fd}.tag-go{background:#422006;color:#fcd34d}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #34d399}
.card h3{font-size:22px;font-weight:700;color:#6ee7b7;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#134e4a,#115e59);border:2px solid #2dd4bf;border-radius:14px;padding:14px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#ccfbf1}
.node-em{background:linear-gradient(135deg,#1e3a5f,#1e40af);border-color:#38bdf8;color:#e0f2fe}
.arrow-sym{font-size:18px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#047857,#0369a1);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#064e3b;padding:10px 12px;text-align:left;font-weight:700;color:#a7f3d0;border-bottom:2px solid #34d399}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#172554;border:2px solid #38bdf8;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#93c5fd;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.layout-box{border:2px dashed #475569;border-radius:12px;padding:16px;font-family:monospace;font-size:13px;color:#94a3b8;line-height:1.5}`;

const body = `
<h1>Rex 定制指南：用 Lua 打造自己的终端工作流</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-rex">Rex</span>
  <span class="tag tag-lua">Lua 定制</span>
  <span class="tag tag-go">Go 三屏工作台</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何把每天重复的 Session/Window/Block 搭建，通过配置层、Custom Actions 与 Lua Events 三层能力沉淀成可 <code>rex do</code> 一键复用的个人工程资产，并在 Go 开发场景下做到 DEVELOP/TEST/SERVER 布局、无鼠标调窗与 <code>cd</code> 后标签自动对齐目录。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6ee7b7;margin-bottom:12px;text-align:center">Rex 定制三层架构</h3>
  <div class="diagram">
    <div class="node">配置层<br/>init.lua<br/>快捷键</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">自动化层<br/>rex.action<br/>布局 API</div>
    <span class="arrow-sym">→</span>
    <div class="node">事件层<br/>rex.on<br/>pwd_changed</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">注册在顶层，真正创建窗口/执行命令的逻辑写在 Action 回调里，避免配置文件加载时误触副作用。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：改 <code>init.lua</code> 就等于远程机也生效。配置由<strong>跑 Rex Server 的那台机器</strong>读取，<code>rex config reload</code> 也必须在 Server 本机执行，不能指望 SSH 客户端替你重载 Server 配置。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Lua 配置与模块化</h3>
  <p><strong>在讲什么：</strong>默认 <code>~/.config/rex/init.lua</code>（或 <code>XDG_CONFIG_HOME/rex/init.lua</code>），用 <code>rex.bind</code> 注册快捷键，用 <code>require</code> 拆成 actions / keys / modes。</p>
  <p><strong>关键理解：</strong>文件自上而下执行只为「注册」；<code>rex.session.new_window</code> 等副作用应放在 <code>rex.action.run</code> 回调中。</p>
  <p><strong>落地：</strong><code>mkdir -p ~/.config/rex</code> → 编写配置 → <code>rex config check</code> → <code>rex config reload</code>。</p>
  <p><strong>边界：</strong>无定制需求时可不建配置；Mac 本地 Server 与独立 Linux Server 的配置文件位置不同，勿混用。</p>
  <p><strong>原文：</strong>「真正调用 Rex API 创建窗口、执行命令的逻辑，应放在 Action 的回调函数中。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】go_dev 一键 Go 工作台</h3>
  <p><strong>布局：</strong>左侧大块 DEVELOP（编码/Git），右上 TEST（<code>go test</code>），右下 SERVER（跑服务看日志）。</p>
  <div class="layout-box">horizontal( DEVELOP , vertical( TEST , SERVER ) )</div>
  <p><strong>步骤：</strong>在 <code>actions.lua</code> 定义 <code>rex.action{ name=\"go_dev\", run=... }</code>，用 <code>rex.layout.block / horizontal / vertical</code> 嵌套 → <code>require(\"actions\")</code> → <code>rex config reload</code> → <code>rex do go_dev</code>。</p>
  <p><strong>进阶：</strong>初始仅空白 Shell；可在各 Block 内手动 <code>cd</code> 与 <code>go test ./...</code>，也可在 Action 里进一步自动发命令（文章示意手动进入各块）。</p>
  <p><strong>避坑：</strong><code>shell</code> flavor 需与平台匹配（示例 <code>com.superlogical.terminal.shell</code>）；出错时用 <code>error(err,0)</code> 向上抛出。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】resize 独占模式（Key Modes）</h3>
  <p><strong>思路：</strong>借鉴 Vim/tmux：<code>Cmd+R</code> 进入 <code>resize</code> 模式，方向键调 Pane，<code>Enter</code> 退出，恢复普通输入。</p>
  <p><strong>操作：</strong><code>rex.mode(\"resize\", { exclusive = true })</code> → 绑定 <code>resize/left|right|up|down</code> 到 <code>pane.resize</code>；Shift+方向键 <code>amount=15</code> 大步调整 → <code>resize/enter</code> → <code>client.mode.exit</code>。</p>
  <p><strong>关键理解：</strong><code>exclusive=true</code> 时未绑定按键不会漏进终端，避免调窗时误输入命令。</p>
  <p><strong>边界：</strong>仅 Client 侧模式切换；与 Server 配置 reload 无关。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】terminal.pwd_changed 自动改标签</h3>
  <p><strong>机制：</strong>独立守护脚本（如 <code>watch-pwd.lua</code>）里 <code>rex.on(\"terminal.pwd_changed\", fn)</code>，从 <code>ev.pwd</code> 取末级目录名，<code>rex.session.set_block_label</code> 更新 Block 标签。</p>
  <p><strong>落地：</strong>多 Block 并行 <code>cd</code> 时，标签跟目录走，减少「这是哪个项目的终端？」的认知负担。</p>
  <p><strong>边界：</strong>依赖事件守护进程常驻；仅改标签不改 Shell 环境本身。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】定制常见误区</h3>
  <p><strong>远程重载幻觉：</strong>在 SSH 里改本地 Mac 的 init 不会让 Linux Server 生效——配置跟 Server 机器走。</p>
  <p><strong>顶层副作用：</strong>在 init 顶层直接 <code>new_window</code> 会在每次 reload 时暴雷；放进 Action。</p>
  <p><strong>非 exclusive 模式：</strong>调窗时按键泄漏进 vim/ssh，体验灾难级。</p>
  <p><strong>严重程度：</strong>Server/配置机器搞错为致命；其余为小心级。</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时用哪一层能力</h3>
  <table>
    <tr><th>重复场景</th><th>推荐</th><th>理由</th><th>不必上的方案</th></tr>
    <tr><td>改一个拆窗快捷键</td><td>配置层 bind</td><td>改动最小</td><td>为单键写 Action</td></tr>
    <tr><td>每天同一三屏布局</td><td>go_dev 类 Action</td><td>可 CLI/调色板复用</td><td>纯手工 split</td></tr>
    <tr><td>临时调 Pane 比例</td><td>exclusive resize 模式</td><td>无鼠标、无按键泄漏</td><td>系统级拖拽</td></tr>
    <tr><td>cd 后认不出 Block</td><td>Lua Events</td><td>上下文自愈</td><td>固定标题永不改</td></tr>
    <tr><td>dotfiles 多机同步</td><td>actions/keys/modes 拆分</td><td>版本化清晰</td><td>单文件千行 init</td></tr>
  </table>
</div>

<div class="card">
  <h3>【跨概念对比表】Rex Lua vs 传统 tmux 配置</h3>
  <table>
    <tr><th>维度</th><th>Rex Lua</th><th>tmux 脚本</th><th>结论</th></tr>
    <tr><td>布局表达</td><td>嵌套 layout 对象</td><td>split-window 命令串</td><td>Rex 更易组合复杂 Go 三屏</td></tr>
    <tr><td>可发现性</td><td>Command Palette + rex do</td><td>记前缀键</td><td>Action 对新手友好</td></tr>
    <tr><td>运行时感知</td><td>terminal.pwd_changed 等</td><td>需外部 hook</td><td>事件层是差异化点</td></tr>
    <tr><td>调窗模式</td><td>exclusive mode 内置</td><td>prefix + 绑定</td><td>语义接近，Rex 与 Block 模型一体</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】终端即可版本化工作流</h3>
  <p><strong>原则：</strong>重复第三次的手工搭建，就该变成 <code>rex do</code> 动作并进入 dotfiles。</p>
  <p><strong>为什么：</strong>文章定位 AI Agent 时代终端是调度面；Lua 工作台是未来 Agent 调度的基础设施。</p>
  <p><strong>落地：</strong>配置层定偏好 → Action 封装布局 → Events 补上下文 → 模块 require 便于同步。</p>
  <p><strong>边界：</strong>定制解决不了 Shell/工具链本身缺失；Block 内命令仍需你自己会跑。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：极简主义者 / 「默认 tmux 够用」派</p>
  <p class="rebuttal-text">为调三个窗写 Lua、守守护进程和维护 Server 侧配置，维护成本已经超过每天手动 split 三十秒，工程化是 overkill。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Rex 把终端从被动 REPL 升级为配置 + Action + Event 三层可编程环境。</li>
    <li><code>go_dev</code> 示范用 layout API 把 Go 编码/测试/服务观察固化为一次调用。</li>
    <li><code>exclusive resize</code> 与 <code>pwd_changed</code> 分别解决调窗泄漏与多 Block 迷路。</li>
    <li>模块化 Lua + dotfiles 同步，为跨机与后续 Agent 调度打基础。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>在本机 Rex Server 上 <code>rex config check</code>，确认配置文件路径正确。</li>
    <li>实现并绑定 <code>go_dev</code>（或你的语言栈等价三屏），每天用 <code>rex do</code> 开工。</li>
    <li>加 <code>resize</code> 模式，一周内禁用鼠标拖 Pane。</li>
    <li>启用 <code>watch-pwd.lua</code>，观察多 Block 标签是否跟 cd 同步。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>终端准备时间不是「不可避免的仪式感」，而是可以像代码一样评审、版本化、一键复用的工程资产。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');