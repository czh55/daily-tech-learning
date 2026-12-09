import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'iphone-use-ai-worker.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#14532d,#1e1b4b);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#4ade80,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-ios{background:#065f46;color:#6ee7b7}.tag-mcp{background:#4c1d95;color:#ddd6fe}.tag-auto{background:#7c2d12;color:#fdba74}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #4ade80}
.card h3{font-size:22px;font-weight:700;color:#86efac;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#14532d,#166534);border:2px solid #4ade80;border-radius:14px;padding:12px 14px;text-align:center;min-width:90px;font-weight:700;font-size:11px;color:#dcfce7}
.node-em{background:linear-gradient(135deg,#4c1d95,#6d28d9);border-color:#a78bfa;color:#ede9fe}
.arrow-sym{font-size:16px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#166534,#6d28d9);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
th{background:#14532d;padding:10px 12px;text-align:left;font-weight:700;color:#bbf7d0;border-bottom:2px solid #4ade80}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#422006;border:2px solid #fbbf24;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#fcd34d;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #a78bfa;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#ddd6fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#c4b5fd;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}
.code{background:#0f172a;border-radius:8px;padding:10px 14px;font-size:13px;color:#a5b4fc;margin:8px 0;font-family:ui-monospace,monospace}`;

const body = `
<h1>iPhone Use：把 iPhone 变成 24 小时 AI 员工</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-ios">iOS 17+ 真机操控</span>
  <span class="tag tag-mcp">MCP · install.sh</span>
  <span class="tag tag-auto">录制回放 · 待命</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何用开源项目 github.com/leeguooooo/iphone-use 让 Mac 上的 Codex/Claude Code 等 Agent 直接点真机 iPhone，完成小红书爆款调研、B 站抖音选题、公众号草稿、闲鱼比价等任务，并用拦截名单与规则文件守住付款发布边界，再配合 StarDesk 在外派活。</p>

<div class="map">
  <h3 style="font-size:20px;color:#86efac;margin-bottom:12px;text-align:center">环境就绪 → 装 MCP → 定规则 → 实测 → 待命/远控</h3>
  <div class="diagram">
    <div class="node">Mac 15+<br/>Xcode</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">install.sh<br/>doctor/try</div>
    <span class="arrow-sym">→</span>
    <div class="node">拦截+规则<br/>bundle id</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">App 自动化<br/>备忘录输出</div>
    <span class="arrow-sym">→</span>
    <div class="node">录制回放<br/>StarDesk</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">Agent 在 Mac 上决策，iPhone Use 是手脚；出门用 StarDesk 连回 Mac 终端续任务。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#fde68a;font-size:16px">误解：装完就能让 Agent 随便下单付款。<strong>默认应停在决策前：银行/支付宝等进 blocklist（按 bundle id），规则文件禁止下单、付款、发布未经确认的草稿——查询整理自动化，资金与对外动作留人。</strong></p>
</div>

<div class="card">
  <h3>【概念拆解卡】iPhone Use 是什么、凭什么能点真机</h3>
  <p><strong>在讲什么：</strong>个人开发者开源工具，通过 Mac 向 iPhone 安装测试程序，经 MCP 暴露 phone_* 工具，Agent 可读屏、点击、切换 App。</p>
  <p><strong>前置：</strong>Mac macOS 15+、完整 Xcode、Apple ID Personal Team；iPhone iOS 17+；数据线信任 + 开发者模式。</p>
  <p><strong>关键理解：</strong>同一 Wi-Fi 下 Mac 驱动手机；不是模拟器，而是真实小红书/闲鱼等已登录 App。</p>
  <p><strong>边界：</strong>Windows 不支持；无 MCP 的 Agent 需手动把 MCP 写进配置。</p>
  <p><strong>原文：</strong>「Agent 你可以理解成能自己动手干活的 AI。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】安装九步与 install.sh / doctor</h3>
  <p><strong>流程：</strong>信任电脑 → 开开发者模式 → Agent 内粘贴安装提示词 → 跑官方脚本 → doctor 修环境问题 → setup/装测试 App → 信任开发者 → try 验证 → 重启对话 <code>/mcp</code> 见 <code>iphone-use</code>。</p>
  <p class="code">curl -fsSL https://raw.githubusercontent.com/leeguooooo/iphone-use/main/install.sh | sh</p>
  <p><strong>人只做：</strong>Xcode 登 Apple ID、手机 Trust、开发者模式、钥匙串「始终允许」；提示词要求 Agent 永不索要密码/验证码。</p>
  <p><strong>选型：</strong>不确定环境先发 0a 提示词让 Agent 查系统、Xcode、磁盘。</p>
  <p><strong>避坑：</strong>装完工具未加载时开新对话；非 Codex/CC 要额外让 Agent 登记 MCP。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】两条规则：blocklist 与 AGENTS.md/CLAUDE.md</h3>
  <p><strong>拦截名单：</strong>银行、支付宝、微信、证券、钱包、验证器等按 <strong>bundle id</strong> 加入（写 App 名不生效），重启守护进程并试开确认被拦。</p>
  <p><strong>规则文件四条：</strong>① 停在决策前——可查比价整理，不下单付款发消息，发布仅草稿待「发」；② 遇验证码/滑块/面容 ID 立即停；③ 同 App 勿狂刷（示例一小时 ≤6 次）；④ 登录密码人自己来。</p>
  <p><strong>落地：</strong>提示词 2a/2b 依次发送，写入 Agent 每次开工必读文件。</p>
  <p><strong>边界：</strong>名单挡不住物理拿着手机操作；规则靠 Agent 遵守，需抽检。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】五类实测任务能力与耗时特征</h3>
  <table>
    <tr><th>实测</th><th>平台/动作</th><th>产出</th><th>要点</th></tr>
    <tr><td>一 · 爆款</td><td>小红书搜赛道词</td><td>前五标题+点赞+爆款拆解→备忘录</td><td>跳过广告、只看不互动，约 1 分钟级</td></tr>
    <tr><td>二 · 选题</td><td>B 站播放量 + 抖音点赞双平台</td><td>评论区高频问 + 平台气质判断</td><td>跨 App 切换难度更高</td></tr>
    <tr><td>三 · 草稿</td><td>公众号助手</td><td>标题摘要封面原创→草稿停住</td><td>规则「发」字才发表</td></tr>
    <tr><td>四 · 二手</td><td>闲鱼个人卖家比价</td><td>行情区间+换屏/电池标注+推荐机</td><td>长任务可达数分钟，禁下单聊一聊</td></tr>
    <tr><td>五 · 回放</td><td>慢慢买等固定流程</td><td>录制成流程名，新对话按名回放</td><td>回放几乎不耗模型，仅读数用模型</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】提示词结构与日常小事</h3>
  <p><strong>句式：</strong>要什么 → 查完放哪（备忘录）→ 什么不能做（不点赞/不下单）。</p>
  <p><strong>日常：</strong>日历提醒+计时器、App Store 待更新清单进备忘录——验证非创作类自动化。</p>
  <p><strong>第一次跑新 App：</strong>人盯一遍，步骤不对直接对话纠正。</p>
  <p><strong>录制回放：</strong>先跑通再 <code>存成流程</code>；回放对话只按流程走，降价阈值等条件写在回放提示词里。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】24 小时待命 + StarDesk 外链路</h3>
  <p><strong>待命：</strong>提示词 5 设 <code>IPHONE_USE_TASK_END_RELEASE=0</code>、<code>IPHONE_USE_IDLE_RELEASE_SECS=0</code>，Mac 不睡眠；手机侧自动锁定「永不」、关系统自动更新、常充电连 Wi-Fi。</p>
  <p><strong>StarDesk 节：</strong>Agent 在家 Mac 跑，人在外用 StarDesk 连 Mac——看进度、点确认；一键终端发新指令，Mac 再驱 iPhone。</p>
  <p><strong>链路：</strong>手机 → StarDesk → 家里 Mac 终端 → iPhone Use → iPhone。</p>
  <p><strong>边界：</strong>待命牺牲便携与安全；遮罩/锁屏策略见 StarDesk 文。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】真机 Agent 自动化风险</h3>
  <p><strong>按 App 名封支付：</strong>blocklist 必须用 bundle id。（致命）</p>
  <p><strong>让 Agent 碰验证码：</strong>规则要求立即停，人手机上完成。（致命）</p>
  <p><strong>高频爬同一 App：</strong>触发「操作太频繁」封号风险。（小心）</p>
  <p><strong>发布未审草稿：</strong>公众号等必须停在选择发表前。（致命）</p>
  <p><strong>idle 释放测试 App：</strong>人不在家手机锁了任务断。（小心）</p>
</div>

<div class="card">
  <h3>【决策/选型表】什么任务适合 iPhone Use</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>社媒选题/爆款拆解</td><td>iPhone Use + 备忘录</td><td>原生 App 数据比网页 scraping 稳</td><td>让 Agent 自动点赞引流</td></tr>
    <tr><td>公众号/多步发布</td><td>草稿自动化 + 人审发表</td><td>重复填表 Agent 快</td><td>全自动首发</td></tr>
    <tr><td>二手/比价长跑</td><td>规则禁下单 + 人决</td><td>六分钟级排查省力</td><td>Agent 自主聊天砍价</td></tr>
    <tr><td>每日重复查价</td><td>录制回放</td><td>省模型费</td><td>每次大 prompt 重跑</td></tr>
    <tr><td>外出派活</td><td>StarDesk + 家里 Mac</td><td>终端续跑 iPhone 任务</td><td>指望纯云端无 Mac</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】手机是员工，人是财务与品牌负责人</h3>
  <p><strong>原则：</strong>自动化拿走「翻、记、填表」；下单、付款、对外发布、登录验证码永远在人这一侧。</p>
  <p><strong>落地：</strong>先 0a 查环境 → 九步安装 → 2a/2b 规则 → 3a 小红书试跑 → 再扩展 B 站/公众号/闲鱼 → 长跑改录制 → 待命与 StarDesk 接上外出场景。</p>
  <p><strong>边界：</strong>平台 ToS、账号风控与本地法律自行评估；开源工具不保证各 App UI 永不变。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：平台风控与「真机 RPA」审慎派</p>
  <p class="rebuttal-text">让 Agent 批量读小红书闲鱼，就算不点赞也踩爬虫与自动化红线，UI 一变脚本就瞎点——真机 MCP 是把账号赌在个人项目维护上，不如官方 API 或人工半自动化稳。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>iPhone Use 用 install.sh + doctor/try 把 Mac Agent 接到真机，MCP 名 <code>iphone-use</code> 是验收信号。</li>
    <li>安全开工靠 bundle id  blocklist + 规则文件「停在决策前」，支付与发布不能交给 Agent 直觉。</li>
    <li>小红书/B 站抖音/公众号草稿/闲鱼比价/流程录制构成由浅入深的测评路径，指令要写清产出与禁止项。</li>
    <li>24 小时待命改 idle 释放 + Mac/手机电源策略；外出用 StarDesk 终端补齐「人不在 Mac 旁」的缺口。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>发 0a 查 Mac/Xcode，按提示词 1 九步装完并 <code>/mcp</code> 确认。</li>
    <li>依次执行 2a 拦截名单、2b 规则文件，试开支付宝类 App 验证。</li>
    <li>用 3a 在自己赛道跑通第一条备忘录输出。</li>
    <li>重复任务录流程；长期开机则提示词 5 + 手机永不锁定与充电。</li>
    <li>通勤场景预装 StarDesk，终端里给家里 Agent 派 iPhone 任务。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>iPhone 不必是你亲手刷的屏幕——它可以是 Agent 的 peripherals；但「能点击」不等于「该授权」，人机分工要从装完第一天写进规则，而不是出事后再补。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');