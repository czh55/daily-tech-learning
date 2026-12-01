import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rex-remote-linux-development-macos-ssh.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#34d399,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-ssh{background:#064e3b;color:#6ee7b7}.tag-systemd{background:#1e3a8a;color:#93c5fd}.tag-remote{background:#7c2d12;color:#fdba74}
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
<h1>Rex 实战：macOS 连接远程 Linux，让开发环境永不掉线</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-ssh">SSH 远程</span>
  <span class="tag tag-systemd">linger 持久化</span>
  <span class="tag tag-remote">Go 远程工作台</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何把 Rex Server 迁到远程 Linux，让 Mac 只做控制台而编译、Session、Block 全在 Linux 上运行；并在断开 Mac 客户端后，依靠 systemd 用户级 Socket 激活与 linger 保持后台任务与开发现场不丢失，同时用 SSH 而非裸露 HTTP 守住安全边界。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">Mac 控制台 → Linux 工作现场</h3>
  <div class="diagram">
    <div class="node-em">Mac Rex<br/>Client</div><span class="arrow-sym">→</span>
    <div class="node">SSH +<br/>ssh://</div><span class="arrow-sym">→</span>
    <div class="node-em">Linux Rex<br/>Server</div><span class="arrow-sym">→</span>
    <div class="node">Session /<br/>Block</div><span class="arrow-sym">→</span>
    <div class="node">linger<br/>驻留</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">程序在 Linux 执行；关 Mac 客户端 ≠ 杀远程任务；关客户端与 <code>server stop</code> 完全不是一回事。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bfdbfe;font-size:16px">误解：远程装好 Rex Server 就会一直在线。实际上用户登出后个人 Server 的 Unix Socket 可能消失，Session 会被终止——必须执行 <code>rex server install</code> 并启用 <code>loginctl enable-linger</code> 才算真正持久化。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】远程 Rex：谁在执行、谁管 Session</h3>
  <p><strong>在讲什么：</strong>Server 在 Linux，Client 在 Mac；<code>go test</code> 用的是远程编译器，Session/Block 由远程 Server 管理，Mac 不复制终端进程。</p>
  <p><strong>关键理解：</strong>SSH 负责连接与身份，Rex 不必另开端口即可复用现有 sshd；<code>-S ssh://user@host</code> 或已登记 Host 指向远程 Server。</p>
  <p><strong>关系：</strong>与本地「Client+Server 同机」相比，<code>--cwd</code> 等路径全是 Linux 绝对路径，不是 Mac 目录。</p>
  <p><strong>落地：</strong>Mac 上 <code>rex -S linux-dev ls</code> 或 GUI「Add Remote Host」填 <code>ssh://alice@build.example.com</code>（非标准端口加 <code>:2222</code>）。</p>
  <p><strong>边界：</strong>Linux 需 x86-64/ARM64、glibc、systemd；Alpine 无 systemd 时首连拉起 Server，重启机器前不会自动驻留。</p>
  <p><strong>原文：</strong>「macOS 客户端只是连接远程 Server，并不会在本地复制一份终端进程。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】从 Mac 一键部署：rex server install ssh://</h3>
  <p><strong>核心思路：</strong>在已装 Rex CLI 的 Mac 终端执行远程安装，经 SSH 完成环境检查、安装 <code>~/.local/bin</code>、个人 Server、开机与 linger，并登记 Host。</p>
  <p><strong>操作：</strong><code>rex server install --label linux-dev ssh://alice@build.example.com</code>；非交互加 <code>--yes</code>；整机共享包研究 <code>--package</code>（需 sudo）。</p>
  <p><strong>选型：</strong>初次体验优先此方式，体现「用 CLI 部署远程终端基础设施」；亦可在 Linux 本机手动安装后单独 <code>rex server install</code>。</p>
  <p><strong>避坑：</strong>Mac 先配 <code>ssh-keygen -t ed25519</code> 与 <code>ssh-copy-id</code>；远程安装流程通常已含 linger，勿重复折腾又漏检 <code>Linger=yes</code>。</p>
  <p><strong>原文：</strong>「Rex 会通过 SSH 连接远程 Linux，并完成以下工作：检查环境、安装、配置个人 Server、linger、登记 Host。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】systemd 用户 Socket 与 linger 持久化</h3>
  <p><strong>在讲什么：</strong><code>rex server install</code> 写入 <code>~/.config/systemd/user/rex.service</code> 与 <code>rex.socket</code>，启用 socket 激活；<code>loginctl enable-linger</code> 让用户级 systemd 在登出后继续运行。</p>
  <p><strong>关键理解：</strong>首条 rex 命令连接触发 Server 启动；linger 是远程「关 SSH 仍保活」的必要条件，不是可选优化。</p>
  <p><strong>落地：</strong>验证 <code>loginctl show-user alice -p Linger</code> 应为 <code>Linger=yes</code>；日志 <code>ssh host journalctl --user -u rex -f</code>。</p>
  <p><strong>边界：</strong>仅适用于 systemd 系发行版；机器重启、主动 <code>server stop</code> 仍会清空 Session。</p>
  <p><strong>原文：</strong>「即使你退出 SSH，Rex Server 仍然可以继续工作。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】远程 Go 三分屏工作台（develop / test / server）</h3>
  <p><strong>步骤：</strong>Linux 上 <code>go mod init</code> 与 main.go → Mac Rex 中 <code>rex -S linux-dev new go-demo --cwd /home/alice/workspace/go-demo --window develop</code> → <code>run --split=right --label test --keep-open -- go test ./...</code> → 再 run server Block 监听 :8080。</p>
  <p><strong>避坑：</strong>Go 仅在 <code>~/.bashrc</code> 时 Block 可能 <code>command not found</code>；把 GOROOT/PATH 放进 <code>~/.profile</code> 或 <code>run --interactive</code>。</p>
  <p><strong>验收：</strong>Mac <code>curl http://build.example.com:8080</code> 得 <code>Hello from remote Rex!</code>；可加 heartbeat Block 验证输出节奏。</p>
  <p><strong>持久化实验：</strong>退出 Mac Rex 或断网后重连，Session/Window/Block、HTTP 与 heartbeat 应仍在（前提 Linux 与 Server 未停）。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】关客户端 vs 断 SSH vs server stop</h3>
  <table>
    <tr><th>操作</th><th>远程 Session</th><th>远程进程</th><th>典型误用</th></tr>
    <tr><td>关闭 Mac Rex 客户端</td><td>保留</td><td>继续运行</td><td>当成「已结束任务」</td></tr>
    <tr><td>退出 SSH 登录 shell</td><td>linger 下保留</td><td>继续运行</td><td>未 enable-linger 则 Session 被终止</td></tr>
    <tr><td>rex server stop</td><td>全部结束</td><td>全部被杀</td><td>当普通断开连接用</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】SSH vs 匿名 HTTP 远程访问</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>核心理由</th><th>不推荐</th></tr>
    <tr><td>个人远程 Server</td><td>ssh:// + 现有密钥</td><td>复用 Agent/config；无额外 TCP Rex 端口；身份可识别</td><td>公网 <code>--allow-anonymous</code></td></tr>
    <tr><td>内网试验 HTTP</td><td>严格 ACL + 非匿名方案</td><td>授权体系仍在规划中</td><td>7297 裸露公网</td></tr>
    <tr><td>零信任组网</td><td>Tailscale / Serve 等</td><td>官方给出的替代路径</td><td>跳过网络层控制</td></tr>
  </table>
  <p><strong>原文：</strong>匿名 HTTP 访问者可能获得相当于该 Linux 用户的终端操作能力。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】远程 Rex 常见坑</h3>
  <p><strong>Beta 版本错位：</strong>GUI 已升级但 <code>Versions/Current</code> 非符号链接时 CLI 报 <code>unsupported server endpoint scheme "ssh"</code>。<strong>解：</strong>停 Server，将 Current 链到正确版本目录。</p>
  <p><strong>Host 不同步：</strong><code>rex hosts</code> 与 GUI Remote Host 列表不自动同步。<strong>解：</strong>两侧分别添加或统一用 CLI 管理。</p>
  <p><strong>远程 PATH：</strong>非交互 Block 不读仅写在 bashrc 的变量。<strong>解：</strong><code>~/.profile</code> 或 <code>--interactive</code>。</p>
  <p><strong>误杀现场：</strong><code>rex -S linux-dev server stop</code> 会结束所有 Session 内程序。<strong>解：</strong>日常只关客户端，不停 Server。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】Mac 是控制台，Linux 是工作现场</h3>
  <p><strong>原则：</strong>算力与长期运行态放在 Linux；Mac 负责连接、编排与验收（curl、端口转发 UI）。</p>
  <p><strong>为什么重要：</strong>笔记本合盖、断网不应等于开发环境毁灭；持久 Session 才是远程终端复用的价值。</p>
  <p><strong>怎么落地：</strong>SSH 密钥 → 远程 install + linger → 登记 Host → 用 <code>-S</code> 建 Session，而非长期裸 SSH 敲命令。</p>
  <p><strong>边界：</strong>安全默认走 SSH；HTTP 匿名与 server stop 属于高危操作，需明确后果。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：传统运维派——「SSH 进机器配好 tmux，一样关电脑任务还在，何必上 Rex？」</p>
  <p class="rebuttal-text">tmux 不给 Mac 上一套可镜像的 Window/Block 模型与 CLI 远程登记 Host，也无法用同一套 rex run/split/capture 在 GUI 与 Agent 里编排远程现场——Rex 卖的是可恢复的终端工作台，不是多开一个 detach 会话。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>远程架构下程序与 Session 在 Linux 执行；Mac Client 经 SSH（ssh://）连接，无需单独暴露 Rex TCP 端口。</li>
    <li><code>rex server install</code>（含远程 ssh:// 安装）+ linger 是「登出仍保活」的必要配置，安装后应用 <code>loginctl show-user -p Linger</code> 验收。</li>
    <li>用 <code>rex -S linux-dev</code> 在远程建 go-demo 三分屏；<code>--cwd</code> 必须是 Linux 路径，环境变量优先写在 <code>~/.profile</code>。</li>
    <li>关 Mac 客户端后重连应恢复原 Session；<code>server stop</code> 才会杀死全部远程任务。</li>
    <li>个人场景坚持 SSH；勿将 <code>--allow-anonymous</code> HTTP 暴露公网。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>在 Mac 配置 ed25519 密钥并验证 <code>ssh user@host</code> 免密登录。</li>
    <li>执行 <code>rex server install --label linux-dev ssh://user@host --yes</code>（或 Linux 本机 install）并确认 Linger=yes。</li>
    <li>用 <code>rex -S linux-dev ls</code> 与 <code>server status</code> 验证连通。</li>
    <li>在远程目录搭建 go-demo，复现 develop/test/server + heartbeat，做一次「关 Mac 再连」实验。</li>
    <li>排查 Beta 下 Current 符号链接，确保 CLI 支持 ssh:// scheme。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>远程开发从「SSH 里开 tmux 怕断线」升级为「Linux 上常驻 Rex Server + Mac 随时镜像控制台」——持久化靠 systemd linger，安全靠 SSH 身份，而非把终端控制面裸露在匿名 HTTP 上。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg);
console.log(`Wrote ${OUT} (${height}px)`);