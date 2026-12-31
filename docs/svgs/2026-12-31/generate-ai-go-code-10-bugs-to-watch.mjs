import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-go-code-10-bugs-to-watch.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#eff6ff,#f0f9ff);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#1d4ed8,#0369a1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-red{background:#fee2e2;color:#991b1b}
.tag-green{background:#d1fae5;color:#065f46}
.tag-slate{background:#e2e8f0;color:#334155}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1d4ed8;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#eff6ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#1e40af;border-left:4px solid #3b82f6}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#dbeafe,#bfdbfe);border:2px solid #60a5fa;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#1e40af}
.node-mid{background:linear-gradient(135deg,#fef3c7,#fde68a);border-color:#fbbf24;color:#92400e}
.node-high{background:linear-gradient(135deg,#fecaca,#fca5a5);border-color:#f87171;color:#991b1b}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1d4ed8,#0369a1);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#1d4ed8;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#1e40af}`;

const body = `
<h1>AI 写 Go 代码：PVS-Studio 十大真 Bug 与验证前移</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">PVS-Studio</span>
  <span class="tag tag-red">隐蔽逻辑错误</span>
  <span class="tag tag-green">静态分析</span>
  <span class="tag tag-slate">AI 代码生产</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 AI Agent 让 Go 代码产出变快时，编译通过与局部合理为何仍挡不住变量遮蔽、错误处理遗漏和资源 defer 写错——作者基于 PVS-Studio 2026 年十大真实开源案例，论证代码生产与代码验证正成为两件必须独立加固的事。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1d4ed8;margin-bottom:12px;text-align:center">正确性三层与 AI 时代分工</h3>
  <div class="diagram">
    <div class="node">语法正确<br><span style="font-size:11px;font-weight:400">编译通过</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-mid">局部合理<br><span style="font-size:11px;font-weight:400">单函数可读</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-high">整体正确<br><span style="font-size:11px;font-weight:400">生命周期·业务语义</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">代码由 AI 生成<strong>不降低</strong>质量门槛——生成越快，越要靠静态分析、测试与审查覆盖「编译过后仍错」的层面。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】五类共性错误</h3>
  <p><strong>关键理解：</strong>10 个案例可归并为：复制粘贴不完整、作用域/语义误解、边界与控制流、跨语言运算符习惯、错误处理与 defer 资源管理。</p>
  <p><strong>典型场景：</strong>成熟开源项目、CLI 分支、迭代器与配置结构体赋值。</p>
  <p><strong>边界：</strong>样本来自静态分析发现项，不代表 Go 生态 Bug 全分布；亦非证明 AI 比人更易错。</p>
  <p class="highlight">编译通过 ≠ 理解执行语义；AI 能减少部分低级模式，但上下文相关错误仍需验证链。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】代表性 Bug 速览</h3>
  <table>
    <tr><th>案例</th><th>表象</th><th>根因</th><th>一句话</th></tr>
    <tr><td>Gitea fmt.Errorf</td><td>日志缺 err</td><td>%[n] 后继续取参规则</td><td>格式化索引易错位</td></tr>
    <tr><td>FerretDB</td><td>解码失败未报</td><td>二次检查 ok 非 err</td><td>复制粘贴型错误处理</td></tr>
    <tr><td>PhotoPrism</td><td>循环不执行</td><td>k&gt;end 且 k 初值为 end</td><td>差一个边界即死路径</td></tr>
    <tr><td>Glance CLI</td><td>子命令无效</td><td>重复 else if len==2</td><td>分支互斥条件写错</td></tr>
    <tr><td>Lancet</td><td>容量暴涨失败</td><td>2^16 为 XOR 得 18</td><td>跨语言符号语义</td></tr>
    <tr><td>LakeFS defer</td><td>泄漏+双关</td><td>itr 却 defer it.Close</td><td>defer 变量名一字之差</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】Go + AI 高发坑</h3>
  <p><strong>闭包变量遮蔽</strong> — 内外同名 manifest 导致比较恒真 — 解法：匿名参数改名 — 严重程度：致命。</p>
  <p><strong>slice[len(slice)]</strong> — 合法索引仅 0..n-1 — 解法：append — 严重程度：致命。</p>
  <p><strong>defer 绑定对象</strong> — 第二个迭代器未 Close — 解法：defer itr.Close() — 严重程度：致命。</p>
  <p><strong>赋值写错字段</strong> — Height 分支改 Width — 解法：代码审查+静态规则 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】验证链前移四件套</h3>
  <p><strong>核心思路：</strong>生产效率与正确性解耦，把验证嵌入主分支准入。</p>
  <p><strong>操作步骤：</strong>① go vet / PVS-Studio 等静态分析 ② 单元+边界+集成测试 ③ 人审或独立 Agent 审业务语义与资源路径 ④ CI 每次变更必跑。</p>
  <p><strong>选型条件：</strong>AI 大批量改码时优先自动化；上下文判断留给审查。</p>
  <p class="pitfall"><strong>避坑：</strong>因「AI 写的」跳过审查——生成速度越高，隐藏逻辑错误越难肉眼扫完。</p>
</div>

<div class="card">
  <h3>【决策/选型表】AI 能/难自动发现的错误</h3>
  <table>
    <tr><th>类型</th><th>AI/工具Likelihood</th><th>建议手段</th><th>为何</th></tr>
    <tr><td>明显越界、重复条件、可疑 XOR</td><td>高</td><td>静态分析规则</td><td>模式固定</td></tr>
    <tr><td>defer 对象是否匹配</td><td>中低</td><td>审查+配对测试</td><td>需生命周期上下文</td></tr>
    <tr><td>配置字段语义</td><td>低</td><td>领域测试+CR</td><td>业务含义驱动</td></tr>
    <tr><td>错误分支遗漏</td><td>低</td><td>变异测试/覆盖</td><td>路径组合爆炸</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】谁对 defer 负责？</h3>
  <p><strong>原则：</strong>未来程序员价值越来越在于「确保代码真正正确」，而非行数产出。</p>
  <p><strong>怎么落地：</strong>PR 模板强制资源配对检查；CI 阻断未通过 vet/分析阈值的变更。</p>
  <p><strong>反面案例：</strong>LakeFS 双迭代器 defer 写错——一字符导致泄漏与重复关闭风险。</p>
  <p class="quote">AI 可以帮你写出一个 defer，但谁来确保它关闭的是正确的资源？</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「全交给 AI Review + 测试就够了，静态分析是旧时代冗余」</p>
  <p class="rebuttal-text">这十个 bug 多数能编译且像「正常代码」——没有针对性规则与边界用例，生成速度只会把同类隐蔽错误规模化进主干，而不是被聊天式审查 magically 清零。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>PVS-Studio 首份 Go 年度盘点展示真实项目中的隐蔽逻辑/资源类错误</li>
    <li>错误聚类于粘贴、遮蔽、边界、语义误用与 err/defer 管理</li>
    <li>AI 提高生产速度，不自动提高整体正确性三层中的后两层</li>
    <li>静态分析、测试、审查、CI 应成为与 Agent 并行的质量主干</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>在 Go 仓库 CI 中固定 go vet 并评估 PVS-Studio 或同类分析器</li>
    <li>为 AI 生成 PR 增加「资源配对/defer 对象」人工检查项</li>
    <li>补充边界测试：循环起止、slice append、fmt 索引与运算符</li>
    <li>团队内共享本文五类共性作为 Code Review 速查</li>
    <li>阅读 PVS-Studio 原文 Top 10 与 Go 分析博文深化规则意识</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>从「写出代码」转向「证明代码在对的层面是对的」。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');