import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'go-proposal-3117-map-element-field-assignment.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card h3{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-purple{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border-color:#a78bfa;color:#6b21a8}
.node-red{background:linear-gradient(135deg,#fef2f2,#fee2e2);border-color:#fca5a5;color:#991b1b}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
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
code{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#f1f5f9;padding:2px 6px;border-radius:4px}`;

const body = `
<h1>map 里改个字段，Go 争了 14 年</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-blue">Go 语言规范</span>
  <span class="tag tag-green">Proposal #3117</span>
  <span class="tag tag-orange">map 不可寻址</span>
  <span class="tag tag-purple">settable operand</span>
  <span class="tag tag-red">Active 评审</span>
</div>
<p class="subtitle">本文解决的核心问题是：一个关于 map 字段赋值的语法问题，为什么值得 Go 团队花这么长时间讨论，它背后又牵涉到哪些语言设计问题？</p>

<div class="map">
  <h3 style="font-size:20px;color:#1e40af;margin-bottom:12px;text-align:center">#3117 议题的依赖与递进关系</h3>
  <div class="diagram">
    <div class="node">程序员诉求<br><span style="font-size:11px;font-weight:400">users[k].Age = 25</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-orange">实现约束<br><span style="font-size:11px;font-weight:400">哈希表扩容 · 元素不可寻址</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-green">语义建模<br><span style="font-size:11px;font-weight:400">读-改-写 · settable</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-purple">边界争议<br><span style="font-size:11px;font-weight:400">panic · 求值顺序 · 并发</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-red">流程状态<br><span style="font-size:11px;font-weight:400">Active ≠ Accepted</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">2012 年 Griesemer 提出 → 2026 年 7 月重启讨论 → 12 月进入 Active 列（discussion ongoing）</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「Go 禁止改 map 里的数据」。实际上 Go 允许 <code>users["tony"] = user</code> 整值写回、允许 <code>map[string]*User</code> 通过指针改字段、也允许 <code>map[string][]int</code> 改 slice 底层元素；禁止的是对<strong>作为 map 元素本身的值类型 struct</strong>做字段级直接赋值或对其取址，因为那会暴露不稳定的元素地址。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】map 元素为何 not addressable</h3>
  <p><strong>在讲什么问题：</strong><code>users["tony"].Age = 25</code> 在 <code>map[string]User</code> 上会编译失败：<code>cannot assign to struct field users["tony"].Age in map</code>。</p>
  <p><strong>核心机制：</strong>Go 的 map 是动态哈希表，插入、删除、扩容会重组存储；若允许 <code>&amp;users["tony"].Age</code>，外部长期持有字段地址会与内部迁移冲突，语义与实现成本都急剧上升。</p>
  <p><strong>关键理解：</strong>赋值左侧须为可寻址对象，或作为整体的 map 索引表达式 <code>m[k] = v</code>；<code>m[k].f</code> 修改的是元素内部字段，不属于现有两类合法目标。</p>
  <p><strong>典型场景：</strong>缓存 <code>map[string]Config</code>、聚合 <code>map[int]Counter</code> 等值类型 struct 作为 value 的业务代码。</p>
  <p><strong>边界说明：</strong>限制针对「map 元素本体」；改指针目标、slice 元素、或整值替换不受影响。</p>
  <div class="quote">「Go 选择了一条更简单的路：map 元素不可寻址。」——原文对实现取舍的概括</div>
  <div class="relation"><strong>相关概念：</strong>与 spec 中 Assignment statements 的 addressable / map index 规则直接挂钩；#3117 试图在不开放取址的前提下放宽字段赋值。</div>
</div>

<div class="card">
  <h3>【概念拆解卡】#3117：语法糖背后的 read-modify-write</h3>
  <p><strong>在讲什么问题：</strong>2012-02-23 Robert Griesemer 提交 #3117，希望允许 <code>m["foo"].x = 4</code>，语义上等价于隐藏的取-改-写，而非让 map 元素突然变得可寻址。</p>
  <p><strong>核心机制：</strong>语言可规定 <code>m["foo"].x = 4</code> 与 <code>tmp := m["foo"]; tmp.x = 4; m["foo"] = tmp</code> 同义；编译器实现不必逐字生成这三步，但规范必须定义副作用与求值顺序。</p>
  <p><strong>关键理解：</strong>Ian Lance Taylor 指出 <code>m[0] = s</code>（整值写）与 <code>m[0].f = 1</code>（字段写）表象相似、语义不同；放开字段赋值会连带逼问 <code>m[0].M()</code>、<code>m[0]++</code>、<code>m[0][:]</code> 是否也应合法。</p>
  <p><strong>典型场景：</strong>消掉样板三步写回，让 map 中的值类型 struct 更新更接近 C/Java 习惯。</p>
  <p><strong>边界说明：</strong>若只开字段赋值而不统一处理 ++、方法、切片，规则会零碎；若全部放开，规范与编译器负担倍增。</p>
  <div class="quote">「不是让某段代码通过编译，而是让新增规则在整个语言体系中保持一致。」</div>
</div>

<div class="card">
  <h3>【概念拆解卡】settable operand（可设置操作数）</h3>
  <p><strong>在讲什么问题：</strong>2026 年 Neil Donnelly 提议用统一抽象替代 addressable 与 map index 两套规则碎片。</p>
  <p><strong>核心机制：</strong>操作数为 settable 当且仅当：① 本身可寻址；② 索引 <code>x[k]</code> 且 <code>x</code> 为 map 或 settable；③ 选择器 <code>x.f</code> 且 <code>x</code> 为 settable。于是 <code>m["foo"].f = 1</code> 中 <code>m["foo"]</code> 与 <code>.f</code> 可递推为 settable。</p>
  <p><strong>关键理解：</strong>该概念还可复用于 <code>++</code> / <code>--</code>，有望一次建模多种赋值形态，但也会把更多边界（嵌套索引、panic 中途）纳入同一套规范。</p>
  <p><strong>典型场景：</strong>规范作者与编译器实现者对齐「左侧到底什么能赋」的统一判据。</p>
  <p><strong>边界说明：</strong>settable 不等于 addressable；仍要解决 Randall77 提出的「副作用在 panic 前是否已写入 map」类问题。</p>
  <div class="highlight"><strong>落地建议（跟踪提案）：</strong>在 GitHub 订阅 <a href="https://github.com/golang/go/issues/3117">#3117</a> 与 proposal review minutes（<a href="https://github.com/golang/go/issues/33502">#33502</a>），关注 spec 草案与 analyzer 统计真实代码用例的结论，勿假设 Active 即会进下一版 Go。</div>
</div>

<div class="card">
  <h3>【跨概念对比表】三种「改 map 里数据」的写法</h3>
  <table>
    <tr><th>对比维度</th><th>map[string]User（值 struct）</th><th>map[string]*User（指针 value）</th><th>map[string][]int（slice value）</th></tr>
    <tr><td>字段/元素赋值</td><td><code>.Age = 25</code> 编译拒绝</td><td><code>.Age = 25</code> 合法（改堆对象）</td><td><code>[0]=100</code> 合法（改底层数组）</td></tr>
    <tr><td>是否改变 map 元素值</td><td>字段写会（若提案通过）</td><td>否（元素仍是指针值）</td><td>否（元素仍是 slice header）</td></tr>
    <tr><td>与不可寻址规则</td><td>直击 #3117 靶心</td><td>绕过：寻址的是指针目标</td><td>绕过：寻址的是 slice 元素</td></tr>
    <tr><td>工程取舍</td><td>无额外堆分配，API 别扭</td><td>多指针分配，写法自然</td><td>需注意 slice 共享底层数组别名</td></tr>
    <tr><td>一句话结论</td><td>提案受益面</td><td>今日已有惯用解</td><td>说明限制并非「不能改数据」</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】提案落地前：取-改-写三步（现行唯一正确写法）</h3>
  <p><strong>标签：</strong>值类型 map value · 生产代码今日可用</p>
  <p><strong>核心思路：</strong>把 map 元素当作不可原地修改的值，显式读出副本、改字段、写回键位。</p>
  <p><strong>操作步骤：</strong>① 定义 <code>users := map[string]User{...}</code>；② <code>user := users["tony"]</code>；③ <code>user.Age = 25</code>；④ <code>users["tony"] = user</code>。</p>
  <p><strong>选型条件：</strong>需要改 struct 字段且希望 value 语义、避免指针 nil 与共享别名时用此模式；高频更新且愿承担堆分配可改为 <code>map[string]*User</code>。</p>
  <p><strong>避坑：</strong>并发读写同一 map 仍须 mutex / sync.Map；字段赋值语法即便未来通过也不消除 data race。</p>
  <div class="pitfall"><strong>反模式：</strong>在循环里对大型 struct 反复整值写回而未评估拷贝成本——必要时用指针 value 或拆出独立存储。</div>
  <div class="quote">Griesemer 2026 年重启讨论时强调：不能因为新语法就让程序员误以为并发 map 写入变得安全。</div>
</div>

<div class="card">
  <h3>【避坑清单卡】panic、求值顺序与并发</h3>
  <p><strong>坑名：</strong><code>m[k][1] = 3</code> 越界 panic 后 map 里是否留下 key k</p>
  <p><strong>原因：</strong>若实现为 <code>tmp := m[k]; tmp[1]=3; m[k]=tmp</code>，panic 发生在写回前则 k 可能不出现；若求值/写回策略不同，可能在 panic 前已改变 map。</p>
  <p><strong>原文说法：</strong>Randall77 指出规范必须明确表达式求值顺序、哪些副作用允许发生、panic 时 map 是否已变、多 goroutine 如何界定 data race。</p>
  <p><strong>解法：</strong>在提案未定论前，对嵌套索引的 map 更新保持保守写法；评审阶段关注 spec 对 panic 与副作用的硬性条文。</p>
  <p><strong>严重程度：</strong>致命（影响可观测状态与测试预期）</p>
  <p style="margin-top:14px"><strong>坑名：</strong>把 Active 当成 Accepted</p>
  <p><strong>原因：</strong>2026-12-09 会议记录仍是 discussion ongoing，委员会还要求 analyzer 统计收益与完整 spec。</p>
  <p><strong>解法：</strong>业务代码不要依赖未发布语法；用 issue 跟踪而非 fork 编译器。</p>
  <p><strong>严重程度：</strong>小心</p>
</div>

<div class="card">
  <h3>【决策/选型表】今天该怎么写 map 里的 struct</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>不推荐</th><th>为什么不行</th></tr>
    <tr><td>值语义、中小 struct、读多写少</td><td>取-改-写三步</td><td>当前编译器保证、无指针 nil</td><td>预写 <code>.Field =</code></td><td>今天直接编译失败</td></tr>
    <tr><td>高频字段更新、大 struct</td><td><code>map[K]*T</code></td><td>字段赋值已合法，少拷贝</td><td>每次整值写回大 struct</td><td>拷贝成本与遗漏写回风险</td></tr>
    <tr><td>等待 #3117 落地</td><td>关注 issue + 保持三步写法</td><td>Active ≠ Accepted，行为未定</td><td>按「肯定会通过」设计 API</td><td>可能长期维持现状或 spec 附加限制</td></tr>
    <tr><td>嵌套 slice/数组索引 + map</td><td>显式临时变量分步</td><td>panic 时状态清晰可控</td><td>一行链式赋值赌求值顺序</td><td>规范一旦收紧会产生隐蔽行为差</td></tr>
    <tr><td>多 goroutine 更新同一 map</td><td>互斥或并发 map 包装</td><td>语言从未承诺无锁并发写 map</td><td>指望新语法解决 race</td><td>并发安全与可寻址性是正交问题</td></tr>
  </table>
</div>

<div class="card">
  <h3>【心法/原则卡】Go 为小改动付出的规范账单</h3>
  <p><strong>原则：</strong>少写两行代码的价值，必须跑得赢整张语言规则网的一致性审查。</p>
  <p><strong>为什么重要：</strong>#3117 不引入新类型或新库，却牵动赋值、++、方法、切片、panic、并发——反面是规则碎裂或隐式语义 surprise。</p>
  <p><strong>原文支撑：</strong>委员会 2026-12 结论：方向似乎合理，但要量化能改善多少真实代码、并给出完整 spec；此前经历了 14 年搁置与边界争论。</p>
  <p><strong>怎么落地：</strong>① 用三步写回作为团队编码规范直至 release note 明确；② 代码评审区分「指针绕过」与「值类型痛点」；③ 对嵌套 map 更新写清 panic 测试。</p>
  <p><strong>适用边界：</strong>若团队已统一 <code>*T</code> value 且接受分配，不必为臆想的语法糖重构存量 map 类型。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Go 规范极简主义者 / 「临时变量并不丢人」派</p>
  <p class="rebuttal-text">为省两行显式 tmp 就要重写赋值规则并冻结 panic 副作用，还会顺势放开 m[k]++ 和链式索引——语言复杂度通货膨胀的口子一旦打开就关不上。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li><code>map[string]User</code> 的字段赋值被拒源于元素不可寻址，根因是哈希表扩容与禁止暴露不稳定地址，而非「不能改 map 数据」</li>
    <li>#3117 提议用 read-modify-write 语义允许 <code>m["foo"].x = 4</code>，难点在 Ian Lance Taylor 提出的边界扩张：方法、自增、切片等是否一并纳入</li>
    <li>Neil Donnelly 的 settable operand 试图统一赋值左侧规则，并可能覆盖 ++/--，但 Randall77 的 panic/副作用例子说明规范必须细到求值顺序</li>
    <li>2026 年 7 月重启、12 月进入 Active（discussion ongoing），委员会要求 analyzer 与完整 spec；Active 不等于 Accepted</li>
    <li>今日工程解仍是取-改-写三步，或改用 <code>map[K]*T</code>；并发 map 访问仍需显式同步</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>审计代码库中 <code>map[...]Struct{...}</code> 字段更新，统一为标准三步写回或评估改为指针 value</li>
    <li>在 GitHub watch #3117 与 proposal review minutes，等待 spec 与 analyzer 结论再规划升级</li>
    <li>对 <code>m[k][i] = v</code> 类链式更新补充 panic 后 map 状态的单元测试（与将来 spec 对齐）</li>
    <li>Code review 中区分「指针 value 已合法」与「值类型 struct 痛点」，避免误以为 Go 禁改 map</li>
    <li>向团队说明：即便提案通过，也不会让并发写 map 变安全</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>这不是「编译器故意刁难」的语法怪癖，而是动态 map 实现与赋值规则之间的刻意权衡；14 年争论说明 Go 愿为极小表面语法变动支付全规范一致性代价，而当前答案仍在评审桌上。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');