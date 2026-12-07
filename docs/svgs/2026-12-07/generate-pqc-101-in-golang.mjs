import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'pqc-101-in-golang.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#b45309,#dc2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-pqc{background:#ffedd5;color:#9a3412}.tag-ai{background:#ede9fe;color:#6b21a8}.tag-go{background:#dbeafe;color:#1e40af}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #ea580c}
.card h3{font-size:22px;font-weight:700;color:#c2410c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border:1px solid #fed7aa}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#fff7ed,#ffedd5);border:2px solid #fdba74;border-radius:14px;padding:14px 16px;text-align:center;min-width:100px;font-weight:700;font-size:12px;color:#9a3412}
.node-em{background:linear-gradient(135deg,#fce7f3,#fbcfe8);border-color:#f472b6;color:#9d174d}
.arrow-sym{font-size:18px;color:#94a3b8;align-self:center}
.conclusion{background:linear-gradient(135deg,#c2410c,#be123c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#fff7ed;padding:10px 12px;text-align:left;font-weight:700;color:#c2410c;border-bottom:2px solid #fdba74}
td{padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>AI 已敲响警钟：后量子密码迁移与 Go 工程议程</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-pqc">PQC / NIST</span>
  <span class="tag tag-ai">AI + 量子双变量</span>
  <span class="tag tag-go">Go 密码敏捷性</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 NSA 与八家科技公司同步呼吁加速 PQC 迁移、且 AI 正在改变密码分析节奏的背景下，Go 开发者为何不能把 TLS 升级当成「等量子机成熟再说」，而必须现在规划 HNDL 风险与整条软件供应链的密码敏捷性。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c2410c;margin-bottom:12px;text-align:center">双方向挤压现代密码体系</h3>
  <div class="diagram">
    <div class="node">量子计算<br/>公钥难度假设</div>
    <span class="arrow-sym">+</span>
    <div class="node-em">前沿 AI<br/>辅助分析与弱点探索</div>
    <span class="arrow-sym">→</span>
    <div class="node">迁移窗口<br/>缩短</div>
    <span class="arrow-sym">→</span>
    <div class="node-em">NIST PQC<br/>ML-KEM / ML-DSA</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:12px">算法攻破、实现漏洞、供应链依赖是三种不同威胁模型，但共同要求可切换能力。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">误解：政府与巨头发声等于 RSA 已失效。联合声明亦强调<strong>当前 AI 进展尚未构成即时、广泛的密码威胁</strong>；真正紧迫的是迁移准备时间与 HNDL，而非 panic 轮换。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】HNDL（Harvest Now, Decrypt Later）</h3>
  <p><strong>在讲什么：</strong>攻击者今日截获密文存档，待未来算力或分析能力提升再解密。</p>
  <p><strong>关键理解：</strong>数据保密期可长达数十年，<strong>开始迁移的时间点本身就是安全属性</strong>。</p>
  <p><strong>落地：</strong>盘点需长期保密的资产与当前算法，优先规划密钥与协议升级节奏，而非只盯「量子机新闻」。</p>
  <p><strong>边界：</strong>HNDL 针对保密性需求高的数据；短时会话密钥风险模型不同。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】2026 年 12 月行业信号链</h3>
  <p><strong>NSA（12/2）：</strong>要求加速 PQC，提示盘点密码依赖、固件签名与硬件信任根，建立密码敏捷性。</p>
  <p><strong>八巨头联合声明：</strong>支持 NIST 标准，推动互联网基础设施迁移——已是云平台与 OS 级议题。</p>
  <p><strong>Go 视角：</strong><code>crypto/tls</code>、<code>crypto/x509</code>、第三方签名库、云证书管理都会卷入同一条供应链。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】AI 辅助分析 vs 量子理论攻击 vs 实现漏洞</h3>
  <table>
    <tr><th>维度</th><th>AI 辅助密码研究</th><th>量子对公钥算法</th><th>实现/配置漏洞</th></tr>
    <tr><td>威胁性质</td><td>加速探索与验证假设</td><td>改变数学难题成本</td><td>代码与部署错误</td></tr>
    <tr><td>时间感</td><td>已影响研究节奏</td><td>中长期</td><td>随时</td></tr>
    <tr><td>工程回应</td><td>敏捷迭代、监控公告</td><td>PQC 算法部署</td><td>审计、测试、配置硬化</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】NIST 首批 PQC 标准（2024.8）</h3>
  <p><strong>FIPS 203 ML-KEM：</strong>密钥封装。<strong>FIPS 204 ML-DSA</strong> 与 <strong>FIPS 205 SLH-DSA</strong>：数字签名。</p>
  <p><strong>步骤：</strong>标准发布 → 语言运行时/库支持 → TLS 与证书生态 → 业务系统切换与混合过渡。</p>
  <p><strong>避坑：</strong>「标准已出」≠ 你的 Go 服务、云 LB、第三方 SaaS 已默认启用 PQC。</p>
</div>

<div class="card">
  <h3>【心法/原则卡】密码敏捷性（Cryptographic Agility）</h3>
  <p><strong>原则：</strong>算法不应成为业务里不可替换的硬编码依赖。</p>
  <p><strong>落地清单：</strong>盘点算法与密钥；支持按策略切换；过渡期内新旧共存；协议与证书可持续演进；保持回滚能力。</p>
  <p><strong>边界：</strong>敏捷性建设服务于 PQC，也是成熟系统通用安全架构能力。</p>
  <p><strong>原文：</strong>「我们不需要等到密码被攻破的那一天，才开始考虑替换它。」</p>
</div>

<div class="card">
  <h3>【决策/选型表】Go 团队迁移优先级</h3>
  <table>
    <tr><th>场景</th><th>优先动作</th><th>理由</th><th>可延后</th></tr>
    <tr><td>长期敏感数据信道</td><td>评估 PQC / 混合 TLS 路线</td><td>HNDL 窗口</td><td>仅内网短期 token</td></tr>
    <tr><td>固件/设备签名</td><td>尽早纳入 ML-DSA 规划</td><td>NSA 点名难升级环节</td><td>纯会话 cookie</td></tr>
    <tr><td>第三方密码库</td><td>依赖清单与升级 SLA</td><td>供应链级迁移</td><td>注释里的「将来再说」</td></tr>
    <tr><td>学习储备</td><td>跟专栏 01–06 动手 ML-KEM/TLS</td><td>先理解再切换</td><td>在未盘点前盲目改 prod</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】PQC 认知与工程陷阱</h3>
  <p><strong>恐慌轮换：</strong>忽视「尚未广泛失守」的官方表述，导致无计划停机。（小心）</p>
  <p><strong>只改 TLS 配置：</strong>忽略固件、证书、第三方 API 签名链。（致命）</p>
  <p><strong>等量子机新闻：</strong>忽视 HNDL 与迁移周期长度。（致命）</p>
  <p><strong>混用威胁模型：</strong>把 AI 论文进展当成 TLS 明天就要关 RSA。（小心）</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：务实运维 / 「TLS 1.3 足够撑十年」派</p>
  <p class="rebuttal-text">在 NIST 标准刚落地、生态未齐时全员搞 PQC 只会制造兼容性灾难，不如把精力花在明文泄露和配置错误这些当下真凶上。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>AI 与量子从两条线同时压缩「可以慢慢迁移」的舒适区，但当前更应规划而非恐慌。</li>
    <li>HNDL 使「何时开始升级」与算法强度同等重要。</li>
    <li>PQC 是软件供应链工程：运行时、库、云、设备一体迁移。</li>
    <li>Go 开发者应建立密码敏捷性，并跟随专栏从认知走向 ML-KEM/TLS 实操。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>列出本系统 RSA/ECC/TLS 依赖与长期保密数据范围。</li>
    <li>标记固件签名、硬件信任根等难升级组件。</li>
    <li>跟踪 Go 标准库与所用云厂商的 PQC 路线图。</li>
    <li>订阅专栏后续讲次，预留混合密钥交换试验环境。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>后量子迁移不是遥远物理实验室议题，而是 2026 年已由政府与产业联合拉响日程的基础设施改造项目。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');