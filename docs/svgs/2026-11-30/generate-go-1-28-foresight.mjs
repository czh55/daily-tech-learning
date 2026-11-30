import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-1-28-foresight.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:36px;font-weight:900;background:linear-gradient(135deg,#00ADD8,#2563eb);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-go{background:#cffafe;color:#0e7490}.tag-stdlib{background:#dbeafe;color:#1e40af}.tag-runtime{background:#d1fae5;color:#065f46}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #00ADD8}
.card h3{font-size:22px;font-weight:700;color:#0369a1;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#ecfeff,#cffafe);border:2px solid #22d3ee;border-radius:14px;padding:14px 16px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#0e7490}
.node-em{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#3b82f6;color:#1e40af}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#0369a1,#2563eb);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:10px 12px;text-align:left;font-weight:700;color:#0369a1;border-bottom:2px solid #cbd5e1}
td{padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#fdf2f8;border:2px solid #db2777;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#9d174d;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#be185d;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#831843}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>Go 1.28 新特性前瞻：语言、工具链与工程底座</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-go">Go 1.28</span>
  <span class="tag tag-stdlib">标准库</span>
  <span class="tag tag-runtime">可观测性</span>
</div>
<p class="subtitle">本文解决的核心问题是：在 2026-11-25 功能冻结后、2027-02 正式发布前，Gopher 应从语言、工具链、运行时与标准库四条线提前布局哪些可验证的升级与排雷动作。</p>

<div class="map">
  <h3 style="font-size:20px;color:#0369a1;margin-bottom:12px;text-align:center">Go 1.28 能力版图</h3>
  <div class="diagram">
    <div class="node">语言<br/>复合字面量 / int→string</div><span class="arrow-sym">→</span>
    <div class="node-em">工具链<br/>vet / GOAMD64</div><span class="arrow-sym">→</span>
    <div class="node-em">运行时<br/>memory profile</div><span class="arrow-sym">→</span>
    <div class="node">标准库<br/>Counter / HTTP2 / TLS</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:12px">Release Notes 仍为草稿；本文依据功能冻结节点，正式版前细节可能微调。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">误解：Go 1.28 是「大语法革命」。实际上它更像开发体验、工程效率与生产可观测性的集中打磨，多数收益来自标准库与工具链而非新范式。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】复合字面量类型推断放宽</h3>
  <p><strong>在讲什么：</strong>赋值上下文中可省略复合字面量的类型名，甚至能推断 <code>*Point</code> 指针目标。</p>
  <p><strong>关键理解：</strong>编译器从左侧类型推断右侧字面量，减少 Protobuf 等生成代码中的重复类型名。</p>
  <p><strong>关系：</strong>延续「宁可多写也要明确」的基调，只在类型已定的上下文减负。</p>
  <p><strong>落地：</strong>gotip 上验证 <code>var ptr *Point = {1, 2}</code>；复杂嵌套仍建议显式类型保可读性。</p>
  <p><strong>边界：</strong>类型无法从上下文唯一推断时仍须写全类型。</p>
  <p><strong>原文：</strong>「只要编译器能够从赋值上下文推断出复合字面量的类型，就可以省略类型名称。」</p>
</div>

<div class="card">
  <h3>【避坑清单卡】int 转 string 的语言级限制</h3>
  <p><strong>坑名：</strong><code>string(97)</code> 曾被当成数字十进制字符串，实际是 Unicode 码点字符。</p>
  <p><strong>原因：</strong>历史语法允许任意整数转 string；Go 1.28 仅允许 byte/rune 或无类型 rune 常量。</p>
  <p><strong>解法：</strong>升级前全局搜 <code>string(n)</code>，改用 <code>strconv.Itoa</code> 等；vet 警告已升格为编译错误。</p>
  <p><strong>严重程度：</strong>致命——直接影响源码兼容性。</p>
  <p><strong>原文：</strong>「这是一项需要关注的源码兼容性变化。」</p>
</div>

<div class="card">
  <h3>【方法/工具卡】go vet：scannererr 与 sqlrowserr</h3>
  <p><strong>核心思路：</strong>把遗漏的 <code>Scanner.Err()</code> 与 <code>rows.Err()</code> 纳入日常静态检查。</p>
  <p><strong>操作：</strong><code>gotip vet ./...</code> 对比稳定版 vet 输出；在 CI 中固定 Go 1.28 工具链后启用。</p>
  <p><strong>选型：</strong>凡用 bufio.Scanner 或 database/sql 迭代，默认按新 analyzer 要求补 Err 检查。</p>
  <p><strong>避坑：</strong><code>Scan()</code> 返回 false 可能是 I/O 错误而非 EOF，不能只 break 循环。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】GOAMD64=local 与本机指令集</h3>
  <p><strong>操作：</strong><code>GOAMD64=local go build -o app .</code> 自动选本机支持的 v1–v4 级别。</p>
  <p><strong>选型：</strong>固定型号服务器、内部二进制分发适合 local；要跨老 CPU 跑发行物继续用显式 v2/v3。</p>
  <p><strong>边界：</strong>二进制可移植性下降，勿对公开发布制品默认 local。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】memory profile 与 RSS 鸿沟</h3>
  <p><strong>在讲什么：</strong>容器 RSS 远大于 heap inuse 时，新 <code>pprof.Lookup("memory")</code> 拆分 Go/Non-Go、栈与元数据。</p>
  <p><strong>落地：</strong>写 <code>runtime/pprof</code> 采样或开 <code>/debug/pprof/memory</code>；K8s 排障时与 cgroup 指标对照。</p>
  <p><strong>避坑：</strong>RSS 细分依赖 OS，各平台粒度不一；可用 <code>GODEBUG=memoryprofile=0</code> 关闭。</p>
  <p><strong>原文：</strong>「Go Runtime 终于开始提供更加完整的内存解释能力。」</p>
</div>

<div class="card">
  <h3>【跨概念对比表】sync.Counter vs atomic.Int64</h3>
  <table>
    <tr><th>维度</th><th>sync.Counter</th><th>atomic.Int64</th><th>结论</th></tr>
    <tr><td>写多读少</td><td>分片减竞争</td><td>单点原子竞争</td><td>高并发计数优先 Counter</td></tr>
    <tr><td>读频繁</td><td>Value 需汇总分片</td><td>Load 便宜</td><td>读多写少仍 Benchmark atomic</td></tr>
    <tr><td>典型场景</td><td>请求总数、异步统计</td><td>低频标志、单线程热点</td><td>按负载实测，非无脑替换</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】regexp 迭代器与流式匹配</h3>
  <p><strong>核心思路：</strong><code>AllString</code> 等 API 用 1.23 迭代器逐个消费，避免大文本一次性 <code>FindAllString</code> 切片。</p>
  <p><strong>落地：</strong><code>for match := range re.AllString(text)</code> 处理日志流、大文件扫描。</p>
  <p><strong>边界：</strong>小字符串、需随机访问全部匹配时，切片 API 仍够用。</p>
</div>

<div class="card">
  <h3>【决策/选型表】HTTP/2 Transport 连接池统一后</h3>
  <table>
    <tr><th>场景</th><th>建议</th><th>理由</th><th>勿做</th></tr>
    <tr><td>API Gateway / 反向代理</td><td>重评 MaxIdleConnsPerHost、MaxConnsPerHost</td><td>限额现对 HTTP/1+2 总量统一</td><td>沿用旧版仅测 HTTP/1 的调参</td></tr>
    <tr><td>大量空闲 HTTP/2 长连</td><td>观察升级后内存</td><td>空闲 Serve 协程可退出再拉起</td><td>忽视连接空闲成本</td></tr>
    <tr><td>同 Host 突发并发</td><td>利用合并 Dial</td><td>减少重复建连</td><td>—</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】Go 1.28 四条演进趋势</h3>
  <p><strong>原则：</strong>降摩擦（字面量、MustParse）、沉淀工程实践（Counter、go/analysis 入 std）、补底层（SIMD、memory）、强化生产（TLS UPKI 吊销缓存）。</p>
  <p><strong>落地：</strong>RC 阶段用 gotip 跑关键路径 Benchmark 与 vet；合规场景盯 FIPS 140-3 模块版本。</p>
  <p><strong>边界：</strong>go/analysis 包路径变、API 与 x/tools 一致——迁移主要是 import 路径，不是语义重写。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「LTS 钉子户」——没到 2027-02 正式版前折腾 gotip 只会制造不可复现构建。</p>
  <p class="rebuttal-text">功能冻结后兼容面已锁定，早用 gotip 做 vet 与 string(int) 扫雷，比春节后集体升级时才发现编译不过更便宜。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>语言侧：复合字面量减负 + int→string 破坏性收紧，升级必先扫历史代码。</li>
    <li>工具链：vet 覆盖 Scanner/SQL rows 漏检；GOAMD64=local 服务绑机部署。</li>
    <li>运行时：memory profile 解释 RSS 与 heap 差；平台能力各异可 GODEBUG 关闭。</li>
    <li>标准库：Counter、regexp 迭代、HTTP/2 连接池、TLS UPKI 吊销检查面向高并发与合规。</li>
    <li>整体：非单点语法炫技，而是工程底座与可观测性连续演进。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>安装 gotip，对主仓执行 vet 并修复 scannererr/sqlrowserr 命中项。</li>
    <li>rg <code>string\\(.*int</code> 或静态规则排查非法 int→string 转换。</li>
    <li>在 staging 打开 memory profile，对照容器 RSS 画基线。</li>
    <li>HTTP 客户端服务复核 Transport 连接上限与 HTTP/2 行为。</li>
    <li>关注 2026-12 RC1 与 tip Release Notes，冻结前假设写入 ADR。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>Go 大版本价值越来越集中在「把生产里重复踩的坑写进工具链和标准库」，语法糖只是其一；1.28 最值得提前准备的是兼容排雷与内存/TLS 可观测性，而非追逐单一新关键字。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log(`Wrote ${OUT} (${height}px)`);