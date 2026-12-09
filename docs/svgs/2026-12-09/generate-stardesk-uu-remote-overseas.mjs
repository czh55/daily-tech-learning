import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'stardesk-uu-remote-overseas.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e3a5f);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#38bdf8,#22d3ee);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-remote{background:#0c4a6e;color:#7dd3fc}.tag-overseas{background:#134e4a;color:#99f6e4}.tag-agent{background:#4c1d95;color:#ddd6fe}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #38bdf8}
.card h3{font-size:22px;font-weight:700;color:#7dd3fc;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#0c4a6e,#0369a1);border:2px solid #38bdf8;border-radius:14px;padding:12px 14px;text-align:center;min-width:90px;font-weight:700;font-size:11px;color:#e0f2fe}
.node-em{background:linear-gradient(135deg,#134e4a,#0f766e);border-color:#2dd4bf;color:#ccfbf1}
.arrow-sym{font-size:16px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#0369a1,#0f766e);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
th{background:#0c4a6e;padding:10px 12px;text-align:left;font-weight:700;color:#bae6fd;border-bottom:2px solid #38bdf8}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#164e63;border:2px solid #22d3ee;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#67e8f9;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.stat{display:inline-block;background:#0f172a;border-radius:8px;padding:6px 10px;font-size:14px;color:#fcd34d;margin:4px 4px 4px 0}`;

const body = `
<h1>UU 远程上会员后：StarDesk 免费版海外连机上手</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-remote">远程桌面</span>
  <span class="tag tag-overseas">跨境 P2P</span>
  <span class="tag tag-agent">盯 Agent / 终端</span>
</div>
<p class="subtitle">本文解决的核心问题是：2026 年 12 月 1 日 UU 远程与 StarDesk 同日推出会员后，人在海外或没有国内手机号时，如何用 StarDesk 免费版把手机连回家里 Mac/Windows，并在手机上直接进终端盯着 Claude Code 等 Agent，同时弄清与 UU 免费版的边界差异。</p>

<div class="map">
  <h3 style="font-size:20px;color:#7dd3fc;margin-bottom:12px;text-align:center">选工具 → 装被控端 → 手机连回 → 终端/桌面</h3>
  <div class="diagram">
    <div class="node">场景判断<br/>国内 vs 海外</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">被控端<br/>权限+自启</div>
    <span class="arrow-sym">→</span>
    <div class="node">同账号<br/>My Devices</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">Terminal /<br/>Desktop</div>
    <span class="arrow-sym">→</span>
    <div class="node">Agent 确认<br/>隐私遮罩</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">StarDesk 常被称作「UU 海外版」，账号不互通、开发商不同，可按场景双装。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#a5f3fc;font-size:16px">误解：StarDesk 就是 UU 远程换皮、账号通用。<strong>GearUP Portal（新加坡）与网易主体不同，须单独用 Google / 邮箱 / Apple 注册；功能形态相似，但海外 P2P 与登录方式是独立产品线。</strong></p>
</div>

<div class="card">
  <h3>【概念拆解卡】12 月 1 日会员化后的免费版边界</h3>
  <p><strong>在讲什么：</strong>UU 上线 VIP/SVIP，StarDesk 结束 Early Access 推出 PRO；基础远控仍免费。</p>
  <p><strong>StarDesk 免费保留：</strong><span class="stat">1080p · 30fps · 最高 8 Mbps</span><span class="stat">远程终端</span><span class="stat">Windows 远程开机 WOL</span><span class="stat">隐私遮罩 Host Privacy Mode</span><span class="stat">断开后自动锁屏</span></p>
  <p><strong>免费没有：</strong>文件传输、关被控端显示器、4K/144 帧/HDR；中转线路免费版<strong>限量</strong>（官方未公布额度）。</p>
  <p><strong>关键理解：</strong>海外连国内，StarDesk 先试 P2P 直连，UU 免费版海外节点仅 SVIP——这是跨境用户装 StarDesk 的主因之一。</p>
  <p><strong>边界：</strong>手机/平板只能当控制端；Linux 被控端尚未推出。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】UU 远程免费版 vs StarDesk 免费版</h3>
  <table>
    <tr><th>维度</th><th>UU 远程免费</th><th>StarDesk 免费</th><th>一句话</th></tr>
    <tr><td>画质</td><td>高清 30 帧</td><td>1080p 30fps · 8Mbps</td><td>日常盯 Agent 够用</td></tr>
    <tr><td>文件传输</td><td>有</td><td>无（要 PRO）</td><td>国内常传文件留 UU</td></tr>
    <tr><td>海外连国内</td><td>海外节点要 SVIP</td><td>P2P 免费，中继限量</td><td>跨境优先 StarDesk</td></tr>
    <tr><td>登录</td><td>手机号</td><td>Google / 邮箱 / Apple</td><td>无国内号选 StarDesk</td></tr>
    <tr><td>远程终端</td><td>有</td><td>有，Quick Actions 一键进</td><td>手机上看 Claude Code 进度</td></tr>
    <tr><td>远程开机</td><td>有</td><td>Windows WOL 免费；Mac 靠不休眠</td><td>Mac mini 先接屏完成权限</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】被控端 Mac 安装与权限（约 1 分钟首连）</h3>
  <p><strong>步骤：</strong>① 官网下 2.0.1 安装包 → ② Google/邮箱/Apple 登录（控制端同账号）→ ③ Mac：隐私与安全性打开「屏幕与系统音频录制」+「辅助功能」（缺前者黑屏、缺后者能看不能点）→ ④ Security 打开「允许同账号设备控制本机」→ ⑤ General：Launch at Login + Prevent Sleep。</p>
  <p><strong>手机端：</strong>非国区 Apple ID 装 iOS App（iOS 15+）；My Devices › Online › Open Desktop；Touch/Cursor 模式在 Panel 切换。</p>
  <p><strong>落地：</strong>出国前用流量在家外试连一次；酒店/公司网卡时换手机流量排除中继瓶颈。</p>
  <p><strong>避坑：</strong>终端组件 10 月换新，遇「Terminal Component Temporarily Unavailable」先双端更新；Mac 重启停在登录界面则 StarDesk 不启动（FileVault/自动登录与安全权衡）。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】用法一：手机 Terminal 接力 Claude Code</h3>
  <p><strong>核心：</strong>设备页 Quick Actions › Terminal，不进完整桌面即可开 shell、多会话、方向键与 Ctrl+C。</p>
  <p><strong>习惯：</strong>手机上更要「先汇报再动手」——修测试、批量改名等指令都加「列清单等我确认再执行」。</p>
  <p><strong>人机环：</strong>发消息/删文件类不可逆操作，让 Agent 弹确认，人在外用手机点继续（iPhone Use 第 46 期同款节奏）。</p>
  <p><strong>边界：</strong>小屏易漏读日志；复杂 GUI 仍用 Open Desktop。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】用法二/三：海外连回与 Windows WOL</h3>
  <p><strong>连接策略：</strong>P2P 失败走加密中继；公司防火墙、酒店 Wi-Fi、运营商 NAT 常挡直连。</p>
  <p><strong>Windows 唤醒：</strong>网卡 WOL + BIOS WOL + 同账号局域网设备发信号；关「快速启动」；Boot Test 验证。</p>
  <p><strong>无头 Mac mini：</strong>先接显示器做完权限，连上验证后再拔屏并重连一次。</p>
  <p><strong>防睡眠三件套：</strong>StarDesk Prevent Sleep + 系统「显示器关闭时防止自动进入睡眠」+ 电源接电策略。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】StarDesk 免费版常见坑</h3>
  <p><strong>国区搜不到 App：</strong>需美/日/台区 Apple ID；安卓官网 APK。（小心）</p>
  <p><strong>以为能传文件：</strong>免费无文件传输，大文件用网盘或聊天软件在远程桌面内自取。（小心）</p>
  <p><strong>出国后才配权限：</strong>家里没人点弹窗则连不上。（致命）</p>
  <p><strong>隐私遮罩当锁屏：</strong>遮罩挡旁观者视线，不能代替锁屏；建议开 Auto-Lock After Session。（小心）</p>
  <p><strong>中继超额：</strong>免费中继 Limited，卡顿先换流量试 P2P。（小心）</p>
</div>

<div class="card">
  <h3>【决策/选型表】该留 UU、该装 StarDesk 还是双装？</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>暂缓</th></tr>
    <tr><td>双端在国内、常手机传文件</td><td>UU 免费</td><td>内置文件传输</td><td>只为「海外版」名头换 StarDesk</td></tr>
    <tr><td>海外连国内家/公司机</td><td>StarDesk 免费</td><td>P2P 无需 VPN 宣传路径</td><td>指望 UU 免费海外节点</td></tr>
    <tr><td>无中国手机号 iOS 登录</td><td>StarDesk</td><td>非手机号 OAuth</td><td>UU iOS 仅国内号注册反馈</td></tr>
    <tr><td>通勤盯 Agent + 国内传文件</td><td>双装</td><td>国内 UU 传文件，外出 Terminal 用 StarDesk</td><td>强行只留一个</td></tr>
    <tr><td>4K 电竞/设计、大文件常传</td><td>两边 PRO/VIP</td><td>高帧率与传输付费对齐</td><td>期待免费全包</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】把远程当成 Agent 的外层审批台</h3>
  <p><strong>原则：</strong>家里 Mac 跑 Agent，手机是「看进度 + 点确认 + 下新指令」的瘦客户端，不等同于把机密屏常开给公网。</p>
  <p><strong>落地：</strong>开隐私遮罩 + 会话结束自动锁屏；终端任务默认 human-in-the-loop；端到端加密下仍少在中继环境做超长敏感操作。</p>
  <p><strong>边界：</strong>Remote Support 给他人修机是另一路径；自动登录关 FileVault 的安全代价要单独评估。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：安全合规负责人 / 「远程即攻击面」派</p>
  <p class="rebuttal-text">同账号一键控机加手机终端，等于把家里开发机和 Agent 写权限扩到任意网络；P2P 再省事也抵不过凭证被盗或误点确认带来的数据泄露，跨境远控本就该走堡垒机而非 Consumer 远控。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>12 月 1 日后两家都是「免费基础远控 + 付费高画质/传输」；StarDesk 免费的核心溢价在跨境 P2P 与非手机号登录，UU 免费的核心在文件传输与国内号生态。</li>
    <li>装被控端关键是 Mac 双权限、同账号控制、防睡眠；手机端记得非国区 ID，首连约 1 分钟但出国前要验收。</li>
    <li>盯 AI 工作流优先 Quick Actions Terminal，配合确认式提示词；桌面模式处理 GUI 任务。</li>
    <li>隐私遮罩与自动锁屏是免费护栏；文件传输与关显示器要 PRO。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>按场景表决定 UU / StarDesk / 双装，单独注册 StarDesk 账号。</li>
    <li>Mac 被控端完成录制+辅助功能+同账号控制+自启，无头 mini 先接显示器验证拔线。</li>
    <li>关 Wi-Fi 用流量试连；终端里跑一条「只读汇报」的 Agent 指令熟悉节奏。</li>
    <li>Panel 开 Privacy Mode 与 Auto-Lock；需要 WOL 的 Windows 做 Boot Test。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>远程软件选型不再是「哪个免费」，而是「你在哪、要不要传文件、要不要在海外指尖伸进家里终端」——StarDesk 免费版是把 Agent 运维延伸到口袋的控制面，而不是 UU 的简单替代品。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');