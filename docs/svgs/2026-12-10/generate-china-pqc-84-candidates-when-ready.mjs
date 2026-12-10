import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'china-pqc-84-candidates-when-ready.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#0f172a,#1e293b);padding:48px 60px;color:#e2e8f0}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#34d399,#2dd4bf);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-ngcc{background:#14532d;color:#bbf7d0}.tag-sm{background:#134e4a;color:#99f6e4}.tag-mix{background:#312e81;color:#c4b5fd}
.card{background:#1e293b;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.35);border-left:5px solid #34d399}
.card h3{font-size:22px;font-weight:700;color:#6ee7b7;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#cbd5e1;margin-bottom:10px}
.map{background:#0f172a;border-radius:20px;padding:36px;margin-bottom:32px;border:1px solid #334155}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#064e3b,#047857);border:2px solid #34d399;border-radius:14px;padding:12px 14px;text-align:center;min-width:90px;font-weight:700;font-size:12px;color:#d1fae5}
.node-em{background:linear-gradient(135deg,#1e3a5f,#2563eb);border-color:#60a5fa;color:#dbeafe}
.arrow-sym{font-size:18px;color:#64748b;align-self:center}
.conclusion{background:linear-gradient(135deg,#059669,#0d9488);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#065f46;padding:10px 12px;text-align:left;font-weight:700;color:#a7f3d0;border-bottom:2px solid #34d399}
td{padding:10px 12px;border-bottom:1px solid #334155;color:#cbd5e1;vertical-align:top}
.correction{background:#0c4a6e;border:2px solid #38bdf8;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#7dd3fc;margin-bottom:8px}
.rebuttal{background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#c7d2fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#a5b4fc;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#94a3b8;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>84 个候选算法：中国后量子密码走到哪一步？</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-ngcc">NGCC 征集</span>
  <span class="tag tag-sm">国密迁移</span>
  <span class="tag tag-mix">混合 TLS</span>
</div>
<p class="subtitle">本文解决的核心问题是：在国密 SM2/SM9 面临 Shor 威胁的背景下，NGCC 首轮 84 个公钥候选意味着什么、与 NIST 路线如何分工，以及开发者从现在到 2028 年前后该如何做密码资产与敏捷架构准备。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6ee7b7;margin-bottom:12px;text-align:center">评估 → 国标 → 工具链与业务迁移</h3>
  <div class="diagram">
    <div class="node">NGCC<br/>119 项首轮</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">2027.6<br/>首轮评估</div>
    <span class="arrow-sym">→</span>
    <div class="node">首批国标<br/>预测 27 末–28 初</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">密码库/TLS<br/>HSM 生态</div>
    <span class="arrow-sym">→</span>
    <div class="node">产业<br/>大规模替换</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#94a3b8;margin-top:12px">候选名单 ≠ 已定型国标；工程上可先走混合迁移（如 curveSM2MLKEM768）。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bae6fd;font-size:16px">误解：SM3/SM4 与 SM2 一样「必须立刻整套换成国产 PQC」。Shor 主要打击公钥；SM3/SM4 属 Grover 搜索余量问题，需分目标评估，不能简单改成「SM3-512 / SM4-256」就算升级完成。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】国密四类算法的量子威胁分层</h3>
  <p><strong>在讲什么：</strong>迁移优先级应看算法类别，而非「国字头衔」。</p>
  <p><strong>关键理解：</strong>SM2、SM9 的离散对数基础可被 Shor 在足够强容错量子机上攻破；SM3 碰撞/原像、SM4 密钥搜索受 Grover 影响，复杂度论证与公钥不同。</p>
  <p><strong>落地：</strong>盘点时把 TLS、证书、代码签名、固件、KMS 里所有<strong>公钥</strong>用法单列清单，先改握手与签名链。</p>
  <p><strong>边界：</strong>对称/杂凑升级参数需对照具体安全目标，不能一刀切加倍长度。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Shor vs Grover 对迁移的含义</h3>
  <table>
    <tr><th>攻击</th><th>主要目标</th><th>对国密含义</th><th>工程动作</th></tr>
    <tr><td>Shor</td><td>大整数分解、椭圆曲线 DLP</td><td>SM2/SM9/RSA/ECC 必须规划替换</td><td>KEM/签名 PQC、混合握手</td></tr>
    <tr><td>Grover</td><td>对称密钥/杂凑搜索</td><td>降低有效安全余量</td><td>单独评估密钥长度与哈希输出</td></tr>
    <tr><td>—</td><td>「换皮」ML-KEM</td><td>NGCC 明确不接受无核心修改的国际已定标变种</td><td>关注自主创新路线，勿以为改名即可入选</td></tr>
  </table>
</div>

<div class="card">
  <h3>【概念拆解卡】NGCC 首轮 84 个公钥候选</h3>
  <p><strong>机制：</strong>2025.2 启动全球征集；2026.9 公布公钥首轮：签名 34、KEM 41、密钥交换 9，合计 84（全品类 119 含杂凑 35）。</p>
  <p><strong>路线：</strong>格/NTRU、编码、多变量、哈希签名、MPC-in-the-head、超奇异同源等并行，非单一 Module-LWE 押注。</p>
  <p><strong>原文依据：</strong>公开评议已出现针对 Origami 的伪造攻击、MechCrypto 智能体批量评估——入名单后仍需社区长期敲打。</p>
  <p><strong>边界：</strong>名称如 Aigis、SQIsign、QIMEN-PIKE 尚非最终推荐算法。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】curveSM2MLKEM768 混合迁移</h3>
  <p><strong>思路：</strong>TLS 1.3 握手中 SM2 ECDH 与 ML-KEM-768 共享秘密组合后进 KDF——传统与 PQC 双轨密钥建立。</p>
  <p><strong>步骤：</strong>① 协商组含 IANA 4590；② 两端实现组合 KDF；③ 在密码敏捷层配置算法套；④ 做互操作与性能测试。</p>
  <p><strong>避坑：</strong>ML-KEM 是 NIST 算法，非国产 PQC；draft-yang 已过期归档，有 IANA 号 ≠ IETF RFC。任意拼接两算法不自动安全。</p>
</div>

<div class="card">
  <h3>【决策/选型表】国内 vs 国际互操作场景</h3>
  <table>
    <tr><th>场景</th><th>推荐</th><th>理由</th><th>暂缓</th></tr>
    <tr><td>涉密/纯国密合规</td><td>跟踪 NGCC + 敏捷接口</td><td>国标未定，勿押单一候选</td><td>生产硬编码某候选名</td></tr>
    <tr><td>跨境/Web 互操作</td><td>NIST ML-KEM/ML-DSA + 混合</td><td>生态与浏览器路线成熟</td><td>等待国产定标再动</td></tr>
    <tr><td>金融/关键基础设施</td><td>双轨 + 混合 + 资产盘点</td><td>替换周期长</td><td>只改 TLS 忽略签名与 HSM</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】读 PQC 时间线</h3>
  <p><strong>三阶段混淆：</strong>2027.6 评估结束、27 末–28 初行业预测国标、产业落地更晚——不能等同「明年就能用最终国密 PQC」。（致命）</p>
  <p><strong>NSA/NIST 混谈：</strong>标准化主体与国家安全系统推荐不同，讨论「谁选锁」时要分清机构。（小心）</p>
  <p><strong>更大密钥无代价：</strong>握手、IoT 内存与报文体积会涨——Crumple Zone 思想是留余量，不是忽视工程成本。（小心）</p>
</div>

<div class="card">
  <h3>【心法/原则卡】换锁机制比换哪一把锁更重要</h3>
  <p><strong>原则：</strong>密码敏捷性——算法可协商、可配置、可模块替换。</p>
  <p><strong>落地：</strong>统一密码 API；记录 SM2/SM9/RSA/ECC 触点；国际业务先适配 NIST PQC，国内跟 NGCC 公示。</p>
  <p><strong>边界：</strong>自主标准仍要接受公开密码分析，不能跳过全球研究成果。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「直接全盘采用 NIST 已定标即可」的效率派</p>
  <p class="rebuttal-text">NGCC 拒绝简单移植已定标算法，84 路并行意味着更长遴选周期——在国标空窗期硬等国产最终方案而冻结混合迁移，反而让 SM2 长尾暴露于量子演进与 AI 辅助密码分析双线风险。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>紧迫替换对象是公钥（SM2/SM9），对称与杂凑需分目标评估。</li>
    <li>84 个候选展示多路线自主创新；2027.6 首轮评估是近期官方锚点，国标与产业落地更晚。</li>
    <li>工程可先行：密码资产盘点、敏捷架构、SM2+ML-KEM 类混合与国际双轨。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>列出所有 TLS、证书、签名、KMS 中的公钥算法实例。</li>
    <li>引入可配置密码提供层，禁止业务代码写死曲线或哈希名。</li>
    <li>互操作业务评估 ML-KEM 混合；国密场景跟踪 ICCS/NGCC 公告。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>后量子建设的核心是「低成本换下一把锁」的基础设施，而不是赌中某一个候选算法名。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');