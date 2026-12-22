import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'taigongqimen-website-introduction.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:38px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:14px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:20px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px;color:#1e40af}`;

const body = `
<h1>太公奇门：垂直排盘工具的本地算力与产品化路径</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">独立开发者</span>
  <span class="tag tag-green">纯本地排盘</span>
  <span class="tag tag-orange">双域 SEO + SPA</span>
  <span class="tag tag-purple">轻会员体验码</span>
</div>
<p class="subtitle">本文解决的核心问题是：传统文化排盘工具如何在「术语吓跑普通人」与「白话不够专业」之间拆开需求，用六大模块白话入口、浏览器本地算力保护生辰隐私、主站获客与 pan 工作台分域、以及 PWA/安卓与轻体验码会员，让一人可维护的垂直产品既接搜索流量又留得住两类用户。</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">太公奇门产品与增长结构</h3>
  <div class="diagram">
    <div class="node">taigongqimen.com<br><span style="font-size:11px;font-weight:400">SEO / 专题 / 专栏</span></div>
    <span class="arrow-sym">→</span>
    <div class="node node-green">pan.taigongqimen.com<br><span style="font-size:11px;font-weight:400">排盘 SPA</span></div>
    <span class="arrow-sym">+</span>
    <div class="node node-orange">本地算法<br><span style="font-size:11px;font-weight:400">0 上传生辰</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">PWA / Android<br><span style="font-size:11px;font-weight:400">离线包</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">这不是又一个「AI 聊天壳子套运势」——核心是<strong>确定性本地排盘规则</strong> + 白话/专业双模式，用工程把门槛从「先学完术语」降到「按生活场景点选」。涉及医疗、法律与重大财务仍须专业人士，工具定位是日常观察与交流参考。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】六大模块与白话入口</h3>
  <p><strong>在讲什么问题：</strong>官网把奇门本命、时空问事、户型自检、姓名、择日、选号六件事收进同一工作台，但顶栏翻译成「测运势」「问一卦」「看风水」「测姓名」「挑日子」「测号码」。</p>
  <p><strong>关键理解：</strong>普通人默认白话与行动提示；研习者切专业版看九宫星门神、真太阳时、晚子时切日、闰月与盘内遁干。</p>
  <p><strong>典型场景：</strong>「问一卦」按钱与事业/感情与家庭/日常急事/紧急安全分栏，覆盖 13 类生活问事；「紧急寻人」「健康关切」标全免费、不设会员门槛。</p>
  <p><strong>怎么落地：</strong>从官网点模块直达 pan 工作台；「挑日子」支持搬家结婚等分类、周末上午筛选、对比图导出且默认隐藏生辰便于发家庭群。</p>
  <p class="quote">原文：传统文化和排盘类工具很容易卡在两头不讨好——术语堆满吓跑普通人，泛泛模板又让研习者觉得不够细。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】纯本地计算与隐私信任点</h3>
  <p><strong>核心思路：</strong>节气交节、全国经度真太阳时、六大模块推理均在用户设备本地完成；生辰、姓名、备注默认不上传服务器。</p>
  <p><strong>操作体验：</strong>免登录打开即用；本地命例档案支持 JSON 导出导入，换机自迁移。</p>
  <p><strong>选型条件：</strong>垂直工具目标用户极度敏感生辰数据时，「0 上传」是比炫酷后端更硬的卖点，同时服务器成本极低。</p>
  <p class="highlight"><strong>看风水模块：</strong>用九宫户型格点选大门、主卧、厨房、卫生间方位，附 30 秒手机指南针测朝向指引，不要求先掌握二十四山。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】双域架构与搜索承接</h3>
  <p><strong>核心思路：</strong><code>taigongqimen.com</code> 静态内容与获客——10 个专题落地页、36 篇现代白话指南，围绕搬家挑日子、找东西、合盘、风水、选号等真实搜索词；读完导流对应 pan 模块。</p>
  <p><strong>操作路径：</strong>主站讲清场景边界 → <code>pan.taigongqimen.com</code> 单页应用专注交互与排盘。</p>
  <p><strong>边界：</strong>SEO 站不负责重交互；工作台不承担长文种草，分工降低单人维护复杂度。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】多端交付与站内浏览器坑</h3>
  <p><strong>苹果：</strong>Safari「添加到主屏幕」约 3 秒得离线 PWA。</p>
  <p><strong>安卓：</strong>约 1.9 MB 签名安装包（文载 v3.7，内置热更新）；下载区写明微信、小红书内置浏览器无法安装或加桌面的绕行提示。</p>
  <p><strong>怎么落地：</strong>独立开发者先保证大屏浏览器体验，再配离线包承接高频用户，而不是先做重账户多端同步。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】通用 AI 外壳 vs 垂直本地排盘</h3>
  <table>
    <tr><th>维度</th><th>通用对话式运势壳</th><th>太公奇门路径</th><th>结论</th></tr>
    <tr><td>核心资产</td><td>提示词与模型 API</td><td>沉淀的确定性排盘算法</td><td>垂直规则可防御可复制性</td></tr>
    <tr><td>隐私叙事</td><td>常依赖云端推理</td><td>本地算、可导出 JSON 档案</td><td>生辰类场景信任更高</td></tr>
    <tr><td>用户分层</td><td>单一话术</td><td>白话 / 专业 + 宣纸 / 玄墨主题</td><td>同时服务小白与研习者</td></tr>
    <tr><td>商业化</td><td>订阅或广告为主</td><td>基础免费 + 体验码试进阶</td><td>轻会员降低账户基建</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】独立开发者产品化取舍</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>一人维护传统文化工具</td><td>本地算 + 轻会员 + 专题 SEO</td><td>服务器与客服压力小</td><td>重型账号与云端命盘库</td><td>合规与运维吞噬单人带宽</td></tr>
    <tr><td>拉新</td><td>免费核心排盘 + 对比图分享（隐生辰）</td><td>家庭群自发传播</td><td>注册墙拦第一次使用</td><td>排盘类转化依赖先体验</td></tr>
    <tr><td>变现进阶</td><td>公众号领 3 天体验码，一机一码、到期不自动扣费</td><td>先试全年建议等深度功能</td><td>未体验直接高价订阅</td><td>用户不懂差异不愿付</td></tr>
    <tr><td>能力边界</td><td>标明参考与交流，重大决策找专业人士</td><td>降低误导与舆情风险</td><td>包装成医疗法律建议</td><td>责任与监管不可承受</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】垂直工具常见误区</h3>
  <p><strong>坑：只剩白话鸡汤无专业深度</strong> — 原因：讨好流量 — 解法：保留专业模式与真太阳时等硬核开关 — 严重程度：小心。</p>
  <p><strong>坑：单页既写长文又扛复杂交互</strong> — 原因：架构混在一域 — 解法：主站 SEO + pan SPA 分工 — 严重程度：小心。</p>
  <p><strong>坑：内置浏览器无法下载却不提示</strong> — 原因：忽视微信/小红书场景 — 解法：下载区前置说明 — 严重程度：致命（安卓转化）。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】垂直经验 + AI 编程产品化</h3>
  <p><strong>原则：</strong>把自己真懂的垂直领域翻译成「打开就能用」的工具，往往比追热门通用概念更容易立住。</p>
  <p><strong>怎么落地：</strong>规则算法本地化 → 双模式 UI 降门槛 → 专题内容接搜索 → 多端离线 → 体验码验证付费意愿；整条链路避免重账户体系。</p>
  <p><strong>适用边界：</strong>学员实践案例，会员档位与定价以官网实时说明为准；工具不能替代专业咨询。</p>
  <p class="quote">原文：把一个自己真懂的垂直领域翻译成普通人打开就能用的工具，比追热门概念更容易立住。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「传统文化工具必须云端大数据才专业」</p>
  <p class="rebuttal-text">生辰类需求最怕的是「方便」把隐私交给陌生人服务器——本地确定性算法加可审计的导出备份，反而更接近专业用户对盘式一致性与数据掌控的期待。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>太公奇门用六大白话模块统一入口，白话/专业与主题切换同时服务两类用户</li>
    <li>排盘与真太阳时等核心逻辑本地运行，免登录与 JSON 档案构成信任与成本优势</li>
    <li>主站 SEO（专题 + 专栏）与 pan SPA 分域，兼顾搜索承接与交互体验</li>
    <li>PWA 与安卓小包覆盖离线场景；基础免费 + 公众号体验码的轻会员适合一人维护</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>体验 pan 工作台：从「问一卦」场景栏走一遍白话路径，再切专业版对照</li>
    <li>若要复刻路径：先画清「本地算法清单」与「必须 SEO 的长尾词」再写代码</li>
    <li>做垂直工具时设计「可分享但不露生辰」的导出物（如挑日子对比卡）</li>
    <li>安卓渠道预埋内置浏览器无法下载的文案，避免落地页沉默流失</li>
    <li>产品页明确健康、法律、重大财务须咨询专业人士的使用边界</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>独立开发者不必做大而全平台——把传统门槛叠成确定性本地软件，再用内容与双模式 UI 翻译给普通人，是 AI 编程时代可复制的「垂直立住」配方。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');