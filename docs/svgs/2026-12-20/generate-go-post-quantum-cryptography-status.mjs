import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-post-quantum-cryptography-status.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#ecfdf5,#d1fae5);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#047857,#0d9488);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-green{background:#d1fae5;color:#065f46}
.tag-teal{background:#ccfbf1;color:#115e59}
.tag-blue{background:#dbeafe;color:#1e40af}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #10b981}
.card h3{font-size:22px;font-weight:700;color:#047857;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#ecfdf5;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#065f46;border-left:4px solid #10b981}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#d1fae5,#a7f3d0);border:2px solid #6ee7b7;border-radius:14px;padding:10px 12px;text-align:center;min-width:80px;font-weight:700;font-size:11px;color:#065f46}
.arrow-sym{font-size:16px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#047857,#0d9488);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f0fdf4;padding:12px 16px;text-align:left;font-weight:700;color:#047857;border-bottom:2px solid #bbf7d0}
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
<h1>Go 后量子密码：工程迁移进度盘点</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-green">TLS 混合 KEM</span>
  <span class="tag tag-teal">ML-DSA</span>
  <span class="tag tag-blue">sum.golang.org 双签</span>
</div>
<p class="subtitle">本文解决的核心问题是：Go 开发者如何看清 PQC 已从 crypto 算法库扩展到 TLS、SSH、模块校验和与 FIPS——在 1.24～1.28 各版本默认策略下，哪些能力已默认开启、性能代价多大、以及 go.mod / CurvePreferences / SSH 算法列表里有哪些会亲手关掉升级。</p>

<div class="map">
  <h3 style="font-size:20px;color:#047857;margin-bottom:12px;text-align:center">PQC 在 Go 生态的四条战线</h3>
  <div class="diagram">
    <div class="node">TLS<br>机密性</div>
    <span class="arrow-sym">+</span>
    <div class="node">X.509/TLS<br>ML-DSA 身份</div>
    <span class="arrow-sym">+</span>
    <div class="node">SSH<br>混合交换</div>
    <span class="arrow-sym">+</span>
    <div class="node">供应链<br>Checksum DB</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">「上了后量子算法包」≠「业务已抗量子」——若 TLS 配置写死旧曲线、或 go 版本声明过低，默认混合 KEM 与双签验证可能根本走不到你的二进制。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】机密性 vs 身份认证两条迁移线</h3>
  <p><strong>在讲什么问题：</strong>密钥交换解决「窃听」，证书签名解决「假冒服务端」——进度不同步会留下短板。</p>
  <p><strong>核心机制：</strong>1.24 起 TLS 默认优先 X25519MLKEM768 等<strong>混合</strong>组；1.27 引入 <code>crypto/mldsa</code> 并进 x509/TLS 1.3 签名能力。</p>
  <p><strong>落地：</strong>升级工具链后先用标准库默认 TLS，勿急于手写仅经典曲线列表。</p>
  <p class="quote">原文：Go 的后量子支持已经不再局限于 crypto 包中的某个算法，而是逐渐扩展到应用通信、身份认证、软件供应链和合规体系。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】Go 版本与 PQC 里程碑</h3>
  <table>
    <tr><th>版本</th><th>进展</th><th>开发者体感</th></tr>
    <tr><td>Go 1.24</td><td>TLS 默认混合 PQ 密钥交换</td><td>不改代码即可尝试 PQ 前向保密</td></tr>
    <tr><td>Go 1.26</td><td>更多混合组 + crypto/hpke</td><td>互通性矩阵变复杂</td></tr>
    <tr><td>Go 1.27</td><td>ML-DSA / mldsa 整合</td><td>私有 CA 可规划 PQ 证书</td></tr>
    <tr><td>1.26.12 / 1.27.5 / 1.28</td><td>TLS 策略、Checksum 双签、FIPS</td><td>供应链与合规同步升级</td></tr>
  </table>
</div>

<div class="card">
  <h3>【概念拆解卡】256-bit ECC 默认策略调整</h3>
  <p><strong>在讲什么问题：</strong>为何官方博文强调 256 位 ECC——在 PQ 迁移窗口期，纯经典短曲线可能不再是最优默认。</p>
  <p><strong>关键理解：</strong>Go 1.28 延续并收紧默认曲线偏好，让支持混合 KEM 的对端优先建立抗量子前向保密连接。</p>
  <p class="pitfall"><strong>避坑：</strong>复制旧示例里的 <code>CurvePreferences</code> 会<strong>静默关闭</strong>新默认——升级后全文搜索该字段。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】开发者检查清单</h3>
  <p><strong>操作步骤：</strong>1）升级到 Go 1.27.5 或 1.28；2）检查 <code>go.mod</code> 的 <code>go</code> 行是否阻止新行为；3）审计 TLS/SSH 自定义算法列表；4）在代表性客户端上测量握手 CPU（官方提示增幅约 26%～147%）；5）验证与旧中间件、硬件负载均衡的互通。</p>
  <p><strong>GODEBUG：</strong>可用环境变量主动收紧 TLS 策略做对比实验（见官方博客细节）。</p>
  <p class="highlight">sum.golang.org 启用 Ed25519 + ML-DSA-44 双重签名——下载模块时信任链也进入 PQ 时代。</p>
</div>

<div class="card">
  <h3>【决策/选型表】何时优先推进 PQ 升级</h3>
  <table>
    <tr><th>场景</th><th>建议</th><th>可暂缓</th><th>依据</th></tr>
    <tr><td>公网 TLS 长寿命服务</td><td>尽快跟 1.28 默认</td><td>固守 1.22 + 手写曲线</td><td>「收割现在、解密以后」风险</td></tr>
    <tr><td>内网大量旧客户端</td><td>灰度 + 互通矩阵</td><td>一夜全量强开</td><td>混合 KEM 需对端支持</td></tr>
    <tr><td>边缘设备 CPU 极弱</td><td>测量再决策</td><td>忽视性能报告</td><td>握手算力代价可观</td></tr>
    <tr><td>FIPS 环境</td><td>跟新认证模块</td><td>自研绕过模块</td><td>合规路径已纳入 PQ</td></tr>
  </table>
</div>

<div class="card">
  <h3>【避坑清单卡】迁移中的典型误区</h3>
  <p><strong>坑 1：</strong>以为只升运行时就够——<code>go</code> 指令与构建标签仍锁旧标准库行为。</p>
  <p><strong>坑 2：</strong>SSH 仍用 <code>x/crypto/ssh</code> 旧算法表——需跟随后量子主机密钥组合（如 ssh-mldsa44-ed25519）。</p>
  <p><strong>坑 3：</strong>把「混合」当「纯 PQ」——现阶段是双保险，不是抛弃经典一夜切换。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「量子计算机还早，现在动 PQ 是过度工程」</p>
  <p class="rebuttal-text">NSA 2026 年已敦促机构迁移；Go 把混合 TLS 做成默认正是为了在互通期内无痛切换。等到必须纯 PQ 时再改，往往要面对全网证书与客户端的同时爆炸——现在升级是摊薄风险，不是杞人忧天。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>Go PQC 已进入「基础设施默认化」阶段，不止算法库</li>
    <li>TLS 混合 KEM 与 ML-DSA 分别覆盖机密性与身份两条线</li>
    <li>模块校验和双签把供应链信任一并纳入迁移</li>
    <li>性能与互通是必须测量的，不是可选</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>阅读 Go 官方博文《Go, 256-bit ECC, and Post-Quantum Cryptography》</li>
    <li>升级到 1.27.5/1.28 并在 staging 抓握手指标</li>
    <li>全局搜索 <code>CurvePreferences</code> 与 SSH 算法白名单</li>
    <li>为私有 CA 制定 ML-DSA 证书路线图</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>密码迁移的交付物是「默认安全的标准库行为 + 干净的配置」，而不是某个包的实验 API。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');