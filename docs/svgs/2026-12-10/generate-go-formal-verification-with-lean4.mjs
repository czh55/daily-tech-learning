import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-formal-verification-with-lean4.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#1c1917,#292524);padding:48px 60px;color:#e7e5e4}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#fbbf24,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-agent{background:#7c2d12;color:#fed7aa}.tag-lean{background:#78350f;color:#fde68a}.tag-go{background:#1e3a8a;color:#bfdbfe}
.card{background:#292524;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.4);border-left:5px solid #f59e0b}
.card h3{font-size:22px;font-weight:700;color:#fcd34d;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#d6d3d1;margin-bottom:10px}
.map{background:#1c1917;border-radius:20px;padding:36px;margin-bottom:32px;border:1px solid #44403c}
.diagram{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;padding:16px 0}
.node{background:linear-gradient(135deg,#92400e,#b45309);border:2px solid #fbbf24;border-radius:14px;padding:12px 14px;text-align:center;min-width:88px;font-weight:700;font-size:12px;color:#fef3c7}
.node-em{background:linear-gradient(135deg,#1e40af,#3730a3);border-color:#93c5fd;color:#dbeafe}
.arrow-sym{font-size:18px;color:#78716c;align-self:center}
.conclusion{background:linear-gradient(135deg,#d97706,#ea580c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#78350f;padding:10px 12px;text-align:left;font-weight:700;color:#fde68a;border-bottom:2px solid #f59e0b}
td{padding:10px 12px;border-bottom:1px solid #44403c;color:#d6d3d1;vertical-align:top}
.correction{background:#1e3a5f;border:2px solid #38bdf8;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#7dd3fc;margin-bottom:8px}
.rebuttal{background:#312e81;border:2px solid #a78bfa;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#ddd6fe;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#c4b5fd;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#ede9fe}
.subtitle{font-size:17px;color:#a8a29e;margin-bottom:32px;line-height:1.6}
code{background:#1c1917;padding:2px 6px;border-radius:4px;font-size:14px;color:#fcd34d}`;

const body = `
<h1>AI 写的 Go 代码怎么证明正确？Lean 4 与 go2lean</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-agent">Agent 信任</span>
  <span class="tag tag-lean">Lean 4</span>
  <span class="tag tag-go">go2lean</span>
</div>
<p class="subtitle">本文解决的核心问题是：当 PR 产量远超人工 Review 能力时，如何把「纠正 Agent」沉淀为确定性约束，并对少量核心 Go 函数用 Lean 4 机械检查契约——同时认清转换模型与契约表述两道可信度边界。</p>

<div class="map">
  <h3 style="font-size:20px;color:#fcd34d;margin-bottom:12px;text-align:center">信任金字塔：代码库 → 工具验证 → 自然语言规则</h3>
  <div class="diagram">
    <div class="node-em">AGENTS.md<br/>规则</div>
    <span class="arrow-sym">▲</span>
    <div class="node">Lint/类型<br/>测试/Lean</div>
    <span class="arrow-sym">▲</span>
    <div class="node-em">架构与<br/>代码库花园</div>
  </div>
  <p style="text-align:center;font-size:14px;color:#a8a29e;margin-top:12px">Lauren Tan：每次纠正都应问能否变成编译器/分析器可重复执行的检查。</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#bae6fd;font-size:16px">误解：形式化验证 = 把整个微服务都搬进 Lean。现实是挑边界清晰、错误代价高的函数；<code>go2lean</code> 证的是 Lean 模型+契约，不是 Go 二进制本身。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】从 Code Review 到 Evidence Review</h3>
  <p><strong>在讲什么：</strong>Agent 让变更量爆炸（演讲中月级数千 PR），逐行读无法单独扛质量。</p>
  <p><strong>关键理解：</strong>测试只覆盖采样输入；形式化问的是「∀ 满足前置条件的输入，后置是否成立」。</p>
  <p><strong>落地：</strong>对关键算法写 <code>//lean:requires</code> / <code>//lean:ensures</code>，CI 跑 <code>go tool go2lean check</code>。</p>
  <p><strong>边界：</strong>契约若未捕获业务意图，证明通过仍可能「错证」。</p>
</div>

<div class="card">
  <h3>【方法/工具卡】go2lean 工作流</h3>
  <p><strong>步骤：</strong>① Go 1.24+ 与 <code>elan</code>；② <code>go get -tool github.com/kitproj/go2lean/cmd/go2lean@latest</code>；③ <code>go tool go2lean init</code>；④ 写契约；⑤ <code>check</code> / 必要时在 <code>Verify/Proofs</code> 补手写证明。</p>
  <p><strong>选型：</strong>验证 <code>Isqrt</code> 用 @latest；要 <code>decimal(s)</code> 与真实 <code>strings.Split</code> 模型用 @main并修正 Lake <code>rev</code> 哈希。</p>
  <p><strong>避坑：</strong>@main 时 Lake 不认 Go 伪版本；CI 应缓存 <code>~/.elan/toolchains</code> 与 <code>lean/.lake</code>（约 650MB 工具链）。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】Lean 4 在 AI 时代的角色</h3>
  <p><strong>机制：</strong>既是函数式语言又是定理证明器；证明须过内核检查，LLM 不能单凭自然语言宣称「证毕」。</p>
  <p><strong>例子：</strong><code>theorem add_zero (n : Nat) : n + 0 = n := by rfl</code>——「看起来对」与「机器接受」有硬分界。</p>
  <p><strong>与 Agent：</strong>模型可生成证明草稿，可信度来自 Lean 复检，而非模型自信度。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】Port.Unstring 真实 Bug</h3>
  <p><strong>现象：</strong><code>":8080"</code> 等输入旧实现可返回 nil；<code>"70000:80"</code> 溢出错误被遮蔽。</p>
  <p><strong>原因：</strong><code>case 2</code> 里 <code>hostPort, err := ...</code> 遮蔽第一次 <code>ParseUint</code> 的 err。</p>
  <p><strong>解法：</strong>第二次解析前 <code>if err != nil { return err }</code>；契约示例：<code>ensures result == nil ==> len(strings.Split(s, ":")[0]) > 0</code>。</p>
  <p><strong>严重程度：</strong>测试未覆盖则上线；Lean 证明失败暴露分支返回了「错误的 err」。（致命）</p>
</div>

<div class="card">
  <h3>【跨概念对比表】测试 vs 属性测试 vs 形式化</h3>
  <table>
    <tr><th>手段</th><th>保证强度</th><th>成本</th><th>适用</th></tr>
    <tr><td>单元测试</td><td>样例点</td><td>低</td><td>回归、API 行为</td></tr>
    <tr><td>属性测试</td><td>随机大量输入下的性质</td><td>中</td><td>不变量、解析器</td></tr>
    <tr><td>Lean/go2lean</td><td>契约级（依赖模型准确）</td><td>高</td><td>小核心、高代价 Bug</td></tr>
    <tr><td>运行时验证</td><td>实际执行路径</td><td>中</td><td>Agent 调试用例</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】Agent 环境投资优先级</h3>
  <table>
    <tr><th>场景</th><th>先做</th><th>理由</th><th>后做/不做</th></tr>
    <tr><td>重复被 Agent 踩的坑</td><td>Lint/架构禁令</td><td>确定性、可重复</td><td>加长 AGENTS.md</td></tr>
    <tr><td>核心算术/解析</td><td>go2lean 契约</td><td>边界与 err 遮蔽类 Bug</td><td>全仓库形式化</td></tr>
    <tr><td>并发编排</td><td>TLA+ 等</td><td>状态机类问题</td><td>用 Lean 硬怼全链路</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】纠正一次，固化一条检查</h3>
  <p><strong>原则：</strong>Markdown 规则给判断力；编译器/Lint/证明给强制性。</p>
  <p><strong>落地：</strong>Go 用包边界禁跨层导入；React 团队禁滥用 <code>useEffect</code> 于产品代码等先例可迁移到 Go 模块图。</p>
  <p><strong>边界：</strong>形式化仍实验性，与测试、运行验证叠加而非替代。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「纯手工 Code Review 足够」的资深维护者</p>
  <p class="rebuttal-text">月级千 PR 下 Review 只能抽检；Port.Unstring 级 err 遮蔽在「看起来合理」的代码里通过测试——没有契约，人眼与样例测试都会系统性漏掉组合输入。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>软件工程焦点正转向「如何信任代码」；环境投资优先于堆提示词。</li>
    <li>go2lean 用注释契约 + Go→Lean 模型，让少量函数可机械验契约；可信度受转换与契约表述双重约束。</li>
    <li>真实案例证明形式化可抓住测试遗漏的逻辑/错误处理 Bug。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>挑一个纯函数（如 Isqrt）跑通 init + check + CI 缓存 elan。</li>
    <li>把最近一次 Agent Review 意见改成 Lint 或包结构约束。</li>
    <li>对解析/端口/金额类函数评估 //lean 契约是否值得维护成本。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>质量关从「我读过了」升级为「工具链给出了可重复证据」——Lean 是其中最硬的一层，但只覆盖你愿意写契约的那一小撮核心逻辑。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');