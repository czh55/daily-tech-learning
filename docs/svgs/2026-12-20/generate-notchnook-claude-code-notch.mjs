import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'notchnook-claude-code-notch.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#334155,#6366f1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-gray{background:#e2e8f0;color:#334155}
.tag-indigo{background:#e0e7ff;color:#3730a3}
.tag-pink{background:#fce7f3;color:#9d174d}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #6366f1}
.card h3{font-size:22px;font-weight:700;color:#4338ca;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#eef2ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#312e81;border-left:4px solid #6366f1}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#e0e7ff,#c7d2fe);border:2px solid #a5b4fc;border-radius:14px;padding:12px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#312e81}
.conclusion{background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#4338ca;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}`;

const body = `
<h1>NotchNook Pro：刘海里的 AI 审批与日常小工作台</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-gray">macOS 14.6+</span>
  <span class="tag tag-indigo">Claude Code / Codex</span>
  <span class="tag tag-pink">Human-in-the-loop UX</span>
</div>
<p class="subtitle">本文解决的核心问题是：命令行 AI 编程助手在等待你点「允许」时，如何不打断当前浏览器或文档工作流——NotchNook Pro 把音乐、日历、文件中转与 Claude Code/Codex 的批准请求收进 Mac 刘海（或无刘海机的顶部拉手），悬停展开、离开收起，把审批延迟从「切终端找窗口」降到「抬头点一下」。</p>

<div class="map">
  <h3 style="font-size:20px;color:#4338ca;margin-bottom:12px;text-align:center">五条能力如何共用同一块「屏幕边缘」</h3>
  <div class="diagram">
    <div class="node">媒体 / 番茄钟</div>
    <div class="node">会议 Join</div>
    <div class="node">Tray 中转</div>
    <div class="node">Allow / Deny</div>
    <div class="node">额度圆环</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">这不是新的 AI 模型，而是<strong>macOS 壳层效率工具</strong>——价值在减少上下文切换，而不是替代 Claude Code 本身。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】为什么「批准 UX」会成为 AI 编程瓶颈</h3>
  <p><strong>在讲什么问题：</strong>Agent 为安全会暂停执行命令；人若切走做别的事，任务就长时间挂起。</p>
  <p><strong>核心机制：</strong>NotchNook 订阅终端里 Claude Code/Codex 的待批准事件，在刘海卡片渲染 Allow/Deny；收拢状态也会弹出细条提示。</p>
  <p><strong>落地：</strong>长任务丢给 Agent 后保持当前前台应用；批准前<strong>仍要读命令正文</strong>再点允许。</p>
  <p class="pitfall"><strong>避坑：</strong>盲目连点 Allow 等于关掉 Harness 护栏——与 ARTEX 的 Human-in-the-loop 同理。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】安装与试用路径</h3>
  <p><strong>步骤：</strong>1）官网中文下载页获取安装包→拖入「应用程序」；2）48 小时全功能试用（文中称无需绑卡）；3）确认 Apple 芯片 + macOS 14.6+；4）无刘海 Mac/外接屏用顶部拉手展开；5）右键刘海自定义组件顺序。</p>
  <p><strong>授权：</strong>一份许可最多 2 台 Mac，7 天内可退款（以官网为准）。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】刘海审批 vs 终端内批准</h3>
  <table>
    <tr><th>维度</th><th>终端内确认</th><th>NotchNook 刘海</th></tr>
    <tr><td>切换成本</td><td>需找回 Terminal 标签</td><td>常驻屏幕边缘</td></tr>
    <tr><td>多任务并行</td><td>易漏掉挂起请求</td><td>列表展示多 Agent 等待</td></tr>
    <tr><td>安全责任</td><td>仍在用户</td><td>仍在用户（不自动放行）</td></tr>
    <tr><td>依赖</td><td>仅 CLI</td><td>额外付费壳 + macOS 版本</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】适合谁安装</h3>
  <table>
    <tr><th>人群</th><th>推荐</th><th>可不装</th><th>理由</th></tr>
    <tr><td>初学 Claude Code/Codex</td><td>试 48h</td><td>—</td><td>降低批准摩擦</td></tr>
    <tr><td>重度开会 + 媒体</td><td>试</td><td>—</td><td>日历 Join + 播控一体</td></tr>
    <tr><td>仅 Linux/Windows 开发</td><td>—</td><td>跳过</td><td>平台限定</td></tr>
    <tr><td>极简终端党</td><td>—</td><td>可跳过</td><td>不介意切窗即可</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】把「顺手」放在注意力打断最少处</h3>
  <p><strong>原则：</strong>Agent 越多，越要把高频人机同步点搬到 peripheral vision（屏幕边缘、通知层）。</p>
  <p><strong>边界：</strong>Tray/AirDrop/剪贴板便利会提高误拖敏感文件概率——企业机需额外 DLP 策略。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「多装一个菜单栏/刘海工具只会更乱」</p>
  <p class="rebuttal-text">若你本就用多个菜单栏项，再加组件确实增加视觉噪声；NotchNook 的收益集中在「已重度用 CLI Agent + 常双开浏览器」的人，否则 48 小时试用不足以摊平学习成本。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>NotchNook Pro 核心是 Mac 边缘 UI，把 AI 批准与其它微任务聚合</li>
    <li>对 Claude Code/Codex 用户，缩短的是上下文切换而非模型推理时间</li>
    <li>安全习惯不变：批准前读命令，拒绝可疑操作</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>在主力 Mac 下载试用并接好 Claude Code/Codex</li>
    <li>自定义只保留「AI 批准 + 额度」组件做极简模式</li>
    <li>团队内共享「Allow 前必读」检查口诀</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>AI 编程提效的一半在模型，一半在「人还在不在环上、环是否顺手」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');