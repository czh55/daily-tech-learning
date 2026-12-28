import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'ai-video-editing-final-cut-pro.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#faf5ff,#ede9fe);padding:48px 60px;color:#1e293b}
h1{font-size:36px;font-weight:900;background:linear-gradient(135deg,#6b21a8,#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #a855f7}
.card h3{font-size:22px;font-weight:700;color:#6b21a8;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#faf5ff,#ede9fe);border:2px solid #c4b5fd;border-radius:14px;padding:14px 18px;text-align:center;min-width:90px;font-weight:700;font-size:13px;color:#6b21a8}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#6b21a8,#a855f7);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f5f3ff;padding:12px 16px;text-align:left;font-weight:700;color:#6b21a8;border-bottom:2px solid #ddd6fe}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f5f3ff;padding:2px 6px;border-radius:4px;color:#6b21a8}`;

const body = `
<h1>Agent 写 FCPXML：不点鼠标，把 Final Cut Pro 变成可迭代的剪辑工程</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-purple">fcp-auto-editing</span>
  <span class="tag tag-blue">FCPXML</span>
  <span class="tag tag-green">JSON 中间层</span>
  <span class="tag tag-orange">四步审片流程</span>
</div>
<p class="subtitle">本文解决的核心问题是：如何让能读写文件的 Agent 在 Mac + Final Cut Pro 上自动剪片又不靠 GUI 自动化——用 JSON 剪辑清单 + 转换脚本生成 FCPXML 导入时间线，并按「拆参考、定方案、试片建工程、审片交付」四步分工（代码算帧、模型看图、人定审美），附可复制 Skill 与最小 FCPXML 样板。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6b21a8;margin-bottom:12px;text-align:center">Agent 剪辑数据流</h3>
  <div class="diagram">
    <div class="node">素材 + 参考片<br><span style="font-size:11px;font-weight:400">ffmpeg/ffprobe</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">JSON 剪辑表<br><span style="font-size:11px;font-weight:400">镜头/字幕/轨</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-orange">转 FCPXML<br><span style="font-size:11px;font-weight:400">脚本非手写</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">FCP 导入<br><span style="font-size:11px;font-weight:400">可继续改</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「AI 自动剪辑」不必等于 Agent 满屏找按钮；<strong>写工程文件</strong>比模拟点击更快、更稳，且交付的是可再编辑的时间线而非一次性成片。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】FCPXML 与「人拖时间线」的差异</h3>
  <p><strong>在讲什么问题：</strong>FCP 用 XML 描述素材入点、出点、offset、轨道层级；Agent 擅长读写结构化文本，不擅长长时间 GUI 操作。</p>
  <p><strong>关键理解：</strong>直接手写长 XML 易错，故中间用 JSON 清单 + 小工具转换；精确帧数交给代码，画面语义交给模型看图（联系表），节奏审美交给用户确认。</p>
  <p><strong>怎么落地：</strong>Mac 装 FCP、ffmpeg，Agent 装 <code>fcp-auto-editing/SKILL.md</code>；原始素材只读，产出进独立「剪辑工程」文件夹。</p>
  <p><strong>边界：</strong>本 Skill 面向 FCP；剪映/Premiere 流程可借鉴四步，但工程格式需另写转换器。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】四步流程（原文拆解）</h3>
  <p><strong>1 拆参考、读素材：</strong><code>ffprobe</code> 记时长帧率；参考片用 ffmpeg 找切点 + 每 2 秒一帧联系表；长素材用台词索引定位再抽帧，避免从头扫完（例：六小时素材）。</p>
  <p><strong>2 定方案、挑镜头：</strong>旁白按停顿分句；剪辑表列素材/入出点/成片 offset/选材理由；镜头多时可子 Agent 分段并行再合并；<strong>先给用户看表确认方向</strong>。</p>
  <p><strong>3 试片、建工程：</strong>只剪 1 分钟，换「未参与剪辑」的会话审片；清单→脚本→FCPXML；时间写帧分数（如 <code>90/30s</code>），<code>file://</code> 绝对路径转码中文空格。</p>
  <p><strong>4 审片、交付：</strong>DTD 校验 + 素材存在性；用户「文件&gt;导入&gt;XML」；成片每 0.5s 截帧查黑场/暗场；响度目标约 -14 LUFS、峰值 ≤ -1 dBTP；交成片 + FCPXML + 说明文档。</p>
  <p class="highlight"><strong>落地门槛：</strong>第一次建议 3～5 段自有素材，先剪 30 秒短片跑通 Skill。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】三种角色分工</h3>
  <table>
    <tr><th>维度</th><th>代码/脚本</th><th>多模态模型</th><th>人</th><th>结论</th></tr>
    <tr><td>负责什么</td><td>帧长、切点、offset、音量数字</td><td>联系表里「画面拍了啥」</td><td>节奏、风格、是否继续</td><td>避免模型估帧</td></tr>
    <tr><td>工具</td><td>ffmpeg、转换脚本</td><td>抽帧拼表</td><td>FCP 导入导出</td><td>各用最强项</td></tr>
    <tr><td>失败模式</td><td>路径/帧率不一致</td><td>漏看暗场</td><td>未审表就铺全片</td><td>试片 + 独立审片降风险</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】交付物与工具选型</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>需反复改镜头/字幕</td><td>交付 FCPXML 工程</td><td>单镜头可换，非一次性视频</td><td>只要 AI 直出 MP4</td><td>改不动细节</td></tr>
    <tr><td>混剪/解说/预告</td><td>文内 Skill + 参考片规则</td><td>视频演示三条成片类型</td><td>无参考盲目铺全片</td><td>节奏易漂移</td></tr>
    <tr><td>转场滤镜</td><td>FCP 手动做一次再导出 XML 抄写法</td><td>原文：不要猜特效编号</td><td>让 Agent 猜 effect id</td><td>导入易失败</td></tr>
    <tr><td>版权</td><td>自备素材练手</td><td>电影片段仅演示方法</td><td>未授权公开发电影剪辑</td><td>法律风险</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】FCPXML 与导入</h3>
  <p><strong>坑：offset 留空隙</strong> — 原因：片段 offset 须等于前置时长之和 — 解法：脚本自动累加 — 严重程度：致命。</p>
  <p><strong>坑：导入找不到库</strong> — 原因：须先在左侧选中资源库再导入 — 解法：操作顺序写进交付说明 — 严重程度：小心。</p>
  <p><strong>坑：下载文件夹权限</strong> — 原因：macOS 弹窗 — 解法：用户点允许 — 严重程度：小心。</p>
  <p><strong>坑：同一 XML 错三次</strong> — 原因：路径或 DTD — 解法：Skill 规定停下来问用户 — 严重程度：小心。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】试片与「换人审」</h3>
  <p><strong>原则：</strong>先 1 分钟试片，用未参与剪辑的 Agent/对话审，再铺全片加转场调色。</p>
  <p><strong>为什么重要：</strong>自检容易放过偏暗镜头、压色块的滤镜（文中第四步实例）。</p>
  <p><strong>怎么落地：</strong>启动提示词写明素材路径、片型、时长、横竖屏、参考片；要求 Agent 先提问再交剪辑表。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「不如直接让 AI 生成成品视频，一步到位」</p>
  <p class="rebuttal-text">成片导出后无法按镜头改字幕和节奏；交 FCPXML 是把创意决策留在专业时间线里，Agent 只承担可重复的结构化劳动。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>核心路线是 JSON 清单 → 转换脚本 → FCPXML，而不是 GUI 自动化点按</li>
    <li>四步流程把「读参考/素材」「方案确认」「试片建工程」「程序+视觉审片」拆开，降低长片一次剪崩的风险</li>
    <li>文中附简洁版 <code>fcp-auto-editing</code> Skill、最小 sample.fcpxml 与启动提示词，可先 30 秒自有素材练手</li>
    <li>完整十六片型手册与 xy-finalcut 工具在实操课，本文足以跑通短片</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>新建 <code>fcp-auto-editing/SKILL.md</code>，准备 ffmpeg 与 3～5 段自有素材</li>
    <li>发启动提示词，要求先交剪辑表并只做 1 分钟试片 FCPXML</li>
    <li>在 FCP 选中资源库后导入 XML，导出成片并按 0.5s 联系表终审</li>
    <li>用 ffmpeg 量响度，对照 -14 LUFS 目标微调</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>把剪辑从「拖鼠标艺术」拆成「可版本管理的工程文件 + 人类审美把关」的协作流水线。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');