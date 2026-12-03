import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-era-language-shakeup-typescript-rust-java-go-2026.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#7c3aed,#2563eb);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-ts{background:#dbeafe;color:#1e40af}.tag-rust{background:#ffedd5;color:#9a3412}.tag-go{background:#d1fae5;color:#065f46}.tag-ai{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-em{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e40af,#7c3aed);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:10px 12px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
.pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}`;

const body = `
<h1>AI 写代码时代，编程语言大洗牌</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-ts">TypeScript</span>
  <span class="tag tag-rust">Rust</span>
  <span class="tag tag-go">Go</span>
  <span class="tag tag-ai">GitHub 占比趋势</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 AI 参与大量写码的背景下，如何用 GitHub Top100 语言在 Star、PR、Issue、Push、活跃仓库五个维度的占比变化读懂 TypeScript 通吃、Rust 跃升、Java 下滑与 Go「干活涨、点赞跌」的格局，以及语言选型正在从「人写得爽」转向「AI 写得对、机器验得了」这一逻辑。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">AI 时代语言竞争逻辑链</h3>
  <div class="diagram">
    <div class="node">人写代码<br/>体验优先</div><span class="arrow-sym">→</span>
    <div class="node-em">AI 批量生成</div><span class="arrow-sym">→</span>
    <div class="node-em">静态类型<br/>+ 可验证</div><span class="arrow-sym">→</span>
    <div class="node">编译/测试<br/>闭环</div><span class="arrow-sym">→</span>
    <div class="node">GitHub 行为<br/>数据折射偏好</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:12px">数据来源：guenhter.github.io/githubstats，对比 2025-11 与 2026-11；下文「为什么」属作者推断。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">误解：榜单排名等于「这门语言马上过时」。表中全是 Top100 内的<strong>占比</strong>与百分点变化，不是绝对仓库数；Java 在掉份额不等于无人写 Java。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】五维 GitHub 占比在量什么</h3>
  <p><strong>在讲什么：</strong>Star、PR、Issue、Push、活跃仓库各刻画不同行为：关注、协作、讨论、提交、持续维护。</p>
  <p><strong>关键理解：</strong>同一语言可在 Push/Issue 涨而 Star 跌——「干活的人多、追星的人少」。</p>
  <p><strong>关系：</strong>TypeScript 五维第一；Python 第二但 Star 让位；Rust 全线从第 9–12 冲进前四。</p>
  <p><strong>落地：</strong>选语言看团队主战场维度（基础设施看 Push/活跃仓库，开源影响力看 Star）。</p>
  <p><strong>边界：</strong>不能外推到招聘市场或薪资；HTML/Lean 异动需单独解读。</p>
  <p><strong>原文：</strong>「所有数值是占比，pp 为百分点变化，不是绝对量。」</p>
</div>

<div class="card">
  <h3>【跨概念对比表】TypeScript / Rust / Go / Java（节选）</h3>
  <table>
    <tr><th>维度</th><th>TypeScript</th><th>Rust</th><th>Go</th><th>Java</th></tr>
    <tr><td>Issue 占比</td><td>27.38%（第1）</td><td>13.93%（第3）</td><td>6.44%（第5）</td><td>大幅下滑至第9</td></tr>
    <tr><td>Star 趋势</td><td>+7.53 pp 登顶</td><td>+10.09 pp 第3</td><td>-1.31 pp 第5</td><td>多维度下跌</td></tr>
    <tr><td>相对 Go</td><td>前后端通吃牌</td><td>五维排名已全线反超 Go</td><td>五维仍全进前六</td><td>Enterprise 存量≠ GitHub 热度</td></tr>
    <tr><td>一句话</td><td>带类型 JS 吞噬无类型</td><td>黑马验证+安全叙事</td><td>务实基建仍强</td><td>榜单最大输家之一</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】AI 时代的选型逻辑</h3>
  <p><strong>原则：</strong>竞争焦点从「人写得爽不爽」转向「AI 写得对不对、机器验不验得了」。</p>
  <p><strong>Go 优势（推断）：</strong>语法简单、gofmt 统一、编译快、标准库自足、云原生基本盘。</p>
  <p><strong>Go 隐忧：</strong>表达力弱于 Rust；Star 被分流；编译期保证较少，更依赖 vet/race 等工具。</p>
  <p><strong>落地：</strong>CI 固化 <code>go vet ./...</code> 与 <code>go test -race ./...</code>，把「可验证」变成默认门禁。</p>
  <p><strong>边界：</strong>形式化语言 Lean 冲高反映验证热潮，不等于业务栈应换 Lean。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】读榜与换栈</h3>
  <p><strong>榜单当预言：</strong>一年前 Go 全面领先 Rust，一年即全线逆转——黑马随时出现，勿押单一语言赌未来。</p>
  <p><strong>Star alone：</strong>Go Push/PR/Issue 涨、Star 跌，用追星指标否定主力语言会误判。</p>
  <p><strong>HTML 剪刀差：</strong>Push/活跃仓库涨、PR/Issue/Star 跌，推测 AI 生成单页涌入——不宜直接类推到你的仓库策略。</p>
  <p><strong>解法：</strong>以项目约束（延迟、安全、团队池、现有代码）决策，榜单只作环境雷达。</p>
</div>

<div class="card">
  <h3>【决策/选型表】Go 开发者怎么配搭档</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th></tr>
    <tr><td>网关 / Agent 服务 / 并发网络</td><td>继续 Go</td><td>五维前六、四项占比上升</td><td>因 Rust 热搜全面重写</td></tr>
    <tr><td>性能热点 / 强安全边界</td><td>Go + Rust 组合</td><td>作者建议互补非敌对</td><td>二选一宗教战争</td></tr>
    <tr><td>前后端统一类型</td><td>补 TypeScript</td><td>数据最稳的「通吃牌」</td><td>忽视前端类型栈</td></tr>
    <tr><td>验证 AI 产出</td><td>任意主语言 + CI 门禁</td><td>协作能力 &gt; 押注语言</td><td>无测试换「更安全」语言</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】立刻可查的数据源</h3>
  <p><strong>操作：</strong>打开 guenhter.github.io/githubstats 对比指定月份的五维占比与排名变化。</p>
  <p><strong>阅读顺序：</strong>先看 Push/活跃仓库（真实干活），再看 Star（话题度），交叉看 Issue/PR（协作密度）。</p>
  <p><strong>选型条件：</strong>团队已 deep in Go 云原生且能跑 vet/race，不必因 Rust 占比翻倍而焦虑性迁移。</p>
  <p><strong>避坑：</strong>文中 Java/C#/JS 的跌幅是份额博弈，不是语言死亡公告。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「GitHub 即世界」的开源原教旨主义者</p>
  <p class="rebuttal-text">Top100 开源行为扭曲了银行、政务、Android 等巨量闭源 Java 与 C# 基本盘，用占比故事指导职业路径会把人带离真实就业市场。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>TypeScript 五维第一，带类型栈正在吞噬 JavaScript 的无类型份额。</li>
    <li>Rust 一年从二线冲进多维度前三，并已全线反超 Go 的排名（占比常约两倍）。</li>
    <li>Go 仍全进前六且 Push/PR/Issue/活跃仓库涨，Star 是唯一下滑项。</li>
    <li>AI 写码抬升「可验证性」权重；会用 AI 并验证其输出比换语言更关键。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>打开 githubstats 截一张团队关心的维度月对比作内部参考。</li>
    <li>在现有 Go 仓加 vet、race 到 CI（若尚未有）。</li>
    <li>评估是否补 TypeScript 覆盖前后端类型链。</li>
    <li>新性能模块用 Rust PoC，而非整体 fork 重写。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>语言江湖洗牌的速度可以一年改写 Rank 表，但「用工具放大自己」远比押注单一路线 durable。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');