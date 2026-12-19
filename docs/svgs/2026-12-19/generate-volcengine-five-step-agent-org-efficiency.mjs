import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'volcengine-five-step-agent-org-efficiency.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff7ed,#ffedd5);padding:48px 60px;color:#1e293b}
h1{font-size:30px;font-weight:900;background:linear-gradient(135deg,#c2410c,#ea580c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #ea580c}
.card h3{font-size:22px;font-weight:700;color:#c2410c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#ffedd5;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#7c2d12;border-left:4px solid #ea580c}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:6px;flex-wrap:wrap;padding:16px 0}
.step{flex:1;min-width:100px;max-width:140px;background:linear-gradient(180deg,#ffedd5,#fed7aa);border:2px solid #fdba74;border-radius:12px;padding:10px 8px;text-align:center;font-weight:700;font-size:11px;color:#9a3412}
.step span{display:block;font-size:9px;font-weight:500;margin-top:4px;color:#78350f}
.conclusion{background:linear-gradient(135deg,#c2410c,#ea580c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#c2410c;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}`;

const body = `
<h1>从一个 AI 助理到一套组织能力：火山引擎五步路径</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-orange">组织提效</span>
  <span class="tag tag-blue">豆包工作 × 飞书</span>
  <span class="tag tag-green">veKnow / AgentKit</span>
  <span class="tag tag-purple">FDE 驻场</span>
</div>
<p class="subtitle">本文解决的核心问题是：员工个人用 Agent 提速 20%～30% 为何不等于企业同步提效——因为上下文孤岛与流程瓶颈吞掉了红利；火山引擎 FORCE 大会给出的五步递进路径，把工具接入、AI 同事进流程、知识沉淀、托管基建与 FDE 改交接方式串成从「个人手感」到「组织复利」的路线图。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c2410c;margin-bottom:12px;text-align:center">五步路径（顺序不可跳）</h3>
  <div class="diagram">
    <div class="step">1 协助工作<span>豆包+飞书打通上下文</span></div>
    <div class="step">2 融入团队<span>AI 同事进工作流</span></div>
    <div class="step">3 沉淀资产<span>veKnow 知识规则</span></div>
    <div class="step">4 AI 基建<span>AgentKit 托管治理</span></div>
    <div class="step">5 嵌入实践<span>FDE 改交接</span></div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「买了豆包/上大模型」≠ 组织提效——埃森哲调研：70% 企业 AI 仍停在个人生产力，仅 37% 获跨职能多 Agent 协同收益；员工提效 30% 组织可能只涨 10%。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】个人提效与组织提效的结构性落差</h3>
  <p><strong>在讲什么问题：</strong>为何单人 Agent 用得飞起，协作却等人、返工、环境跑不通？</p>
  <p><strong>核心机制：</strong>个人加速是线性叠加；组织提效要流程、企业上下文、协作机制同步重构。谭待用流水线类比：电钻快了，若仍「人动车不动」，效率出不来。</p>
  <p><strong>卡点：</strong>员工助手孤岛、企业上下文未通；人快了流程没变，流程成新瓶颈。</p>
  <p class="quote">原文：员工提效 20%，不等于企业跟着提效 20%。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】五步各自交付什么</h3>
  <p><strong>第一步：</strong>豆包工作 + 飞书——纪要/文档/知识库/OA + 连接器对接 ERP/MES/CRM，结果可落盘，非纯问答。</p>
  <p><strong>第二步：</strong>AI 同事原生在飞书，感知讨论、主动补位；投标案例：9 产线 5 渠道，销售 AI 分派收集、售前 AI 复核，两周准备缩到两天并发现转交无人响应风险。</p>
  <p><strong>第三步：</strong>veKnow 把文档/协作/专家经验沉为知识、规则、方法，跨任务复用；川航 99 场景、15 万相似问治理，客服接通约 2.5 倍、自助约 4 倍。</p>
  <p><strong>第四步：</strong>Managed Agents / AgentKit 托管、沙箱、评测、观测；官方称 AgentKit 部署量增 4 倍、Token 耗 20 倍。</p>
  <p><strong>第五步：</strong>FDE 驻场划清「模型理解 vs 代码确定性规则」，改需求-开发-测试交接；货拉拉配对率 +14%、外呼 ROI 6 倍；国金证券改的是交接而非单人打字速度。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】个人 Agent vs 组织 Agent 能力</h3>
  <table>
    <tr><th>维度</th><th>个人助理</th><th>组织五步后</th><th>一句话</th></tr>
    <tr><td>上下文</td><td>本机提示词与习惯</td><td>飞书 + 业务系统企业上下文</td><td>孤岛是组织提效头号敌人</td></tr>
    <tr><td>协作</td><td>强者独快，弱者拖后腿</td><td>AI 同事并进同一流程</td><td>价值从省时间到防风险、缩周期</td></tr>
    <tr><td>复利</td><td>经验在个人脑中</td><td>veKnow + 规则可调用</td><td>不再重复交同一笔学费</td></tr>
    <tr><td>运行环境</td><td>各自配环境</td><td>沙箱/托管统一</td><td>解决 pull 代码跑不通</td></tr>
    <tr><td>变革深度</td><td>工具层</td><td>FDE 改流程交接</td><td>第五步产品替不了</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】团队试点怎么切入</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>不推荐</th><th>为什么</th></tr>
    <tr><td>刚买 Copilot/豆包想「落地」</td><td>先第一步+明确分工</td><td>无上下文则仍是更快打字员</td><td>宣布全面 AI 转型</td><td>易停在第一步</td></tr>
    <tr><td>投标/客服/投研信息分散</td><td>第二步 AI 同事试点</td><td>流程型场景 ROI 可见</td><td>先做泛聊天机器人</td><td>难度量组织收益</td></tr>
    <tr><td>专家经验只在小圈子</td><td>第三步知识治理</td><td>季度级沉淀，最慢但复利最大</td><td>跳过直接上 AgentKit</td><td>Harness 无知识上限低</td></tr>
    <tr><td>多系统高代码 Agent</td><td>第四步基建+评测观测</td><td>中信建投等需可验证可追溯</td><td>仅桌面脚本</td><td>规模化必炸</td></tr>
    <tr><td>流程边界模糊</td><td>第五步 FDE</td><td>先划模型/规则分工再谈效果</td><td>指望通用产品万能公式</td><td>谭待：Agent 时代无万能公式</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】组织 AI 落地典型误区</h3>
  <p class="pitfall"><strong>坑：</strong>第一步铺开就宣称 AI 落地完成。<strong>原因：</strong>知识仍在个人脑中，第三步未动。<strong>解法：</strong>把判断、规则写下来喂回知识库。<strong>严重程度：</strong>小心（浪费预算）</p>
  <p class="pitfall"><strong>坑：</strong>AI 越权做最终承诺。<strong>原因：</strong>分工不清。<strong>解法：</strong>AI 整理推进，人做专业判断与关键确认（投标案例）。<strong>严重程度：</strong>致命（合规/信誉）</p>
  <p class="pitfall"><strong>坑：</strong>只用「省了多少时间」衡量。<strong>原因：</strong>一次性红利不沉淀则回落。<strong>解法：</strong>看流程是否可计算、复用、规模化。<strong>严重程度：</strong>小心</p>
</div>

<div class="card">
  <h3>【心法/原则卡】货拉拉四层模型与火山五步的同构</h3>
  <p><strong>原则：</strong>模型定起点，Harness 定下限，Dual Loop 定方向，业务知识定上限——个人与企业 Agent 模型无代差，差别在 Harness 与知识能否被组织复用。</p>
  <p><strong>怎么落地（小团队三板斧）：</strong>挑「信息分散、流程不通、经验不复用」单点场景；定分工（AI 整理、人裁决）；持续攒沉淀进知识库。</p>
  <p><strong>边界：</strong>前五步产品可供给，第五步定制智能必须企业与赋能方共磨——最后一公里不在产品手册里。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「轻工具、重自研」的互联网务实派</p>
  <p class="rebuttal-text">五步深度绑定飞书与火山栈，换一家就要重做上下文与基建；多数公司用开源 Harness + 现有 IM 也能拿到八成个人提效，为组织 10% 增量锁全栈不划算。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>组织提效难在流程与上下文，不在 Agent 不够强；个人 20% ≠ 企业 20%</li>
    <li>火山五步递进：通生态 → AI 进流程 → 沉知识 → 托管治理 → FDE 改交接</li>
    <li>最容易第一步，最慢第三步，最难第五步；顺序急不得也跳不过</li>
    <li>衡量尺子应从省时间转向可复用的规则、知识与流水线式协作</li>
    <li>2026 竞争重心正从「谁的模型更强」移向「谁的组织更像流水线」</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>选一个具体痛点场景（投标/客服/交付交接），画当前信息断点</li>
    <li>写清「AI 整理 / 人裁决」分工并小范围试行一周</li>
    <li>把本周判断与规则录入团队知识库（哪怕先飞书文档结构化）</li>
    <li>评估是否需要统一沙箱/评测，避免同事 pull 代码环境不一致</li>
    <li>若流程边界糊，先做一次 FDE 式架构梳理再扩 Agent 数量</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>让今天的工作成为明天可复用的能力——组织 AI 不是再买工具，而是把经验留下、把流程改一遍。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');