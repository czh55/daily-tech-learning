import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'rust-reference-string-str-ref-string-differences.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#fff7ed,#ffedd5);padding:48px 60px;color:#1e293b}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#c2410c,#ea580c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-orange{background:#ffedd5;color:#9a3412}.tag-amber{background:#fef3c7;color:#92400e}.tag-slate{background:#f1f5f9;color:#334155}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #ea580c}
.card h3{font-size:22px;font-weight:700;color:#c2410c;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ffedd5,#fed7aa);border:2px solid #fdba74;border-radius:14px;padding:10px 14px;text-align:center;min-width:72px;font-weight:700;font-size:11px;color:#9a3412}
.node-em{background:linear-gradient(135deg,#fef3c7,#fde68a);border-color:#fbbf24;color:#92400e}
.arrow-sym{font-size:14px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#c2410c,#ea580c);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p,.conclusion ol li{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
th{background:#ffedd5;padding:10px 12px;text-align:left;font-weight:700;color:#9a3412;border-bottom:2px solid #fdba74}
td{padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
.correction{background:#fef3c7;border:2px solid #f59e0b;border-radius:16px;padding:24px;margin-bottom:24px;text-align:center}
.correction h3{color:#92400e;margin-bottom:8px}
.rebuttal{background:#eff6ff;border:2px solid #2563eb;border-radius:16px;padding:28px 32px;margin-bottom:24px}
.rebuttal h3{color:#1e40af;margin-bottom:12px;font-size:22px;font-weight:700}
.rebuttal-role{font-size:14px;color:#1d4ed8;font-weight:600;margin-bottom:10px}
.rebuttal-text{font-size:17px;line-height:1.8;color:#1e3a8a}
.subtitle{font-size:17px;color:#64748b;margin-bottom:32px;line-height:1.6}`;

const body = `
<h1>Rust 字符串：String / str / &str / &String</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-orange">Rust</span>
  <span class="tag tag-amber">UTF-8 / 所有权</span>
  <span class="tag tag-slate">函数形参</span>
</div>
<p class="subtitle">本文解决的核心问题是：四种「字符串」类型在内存布局与所有权上的本质差异，UTF-8 带来的三个反直觉行为，以及为何函数只读参数应写 &amp;str、永远不要写 &amp;String。</p>

<div class="map">
  <h3 style="font-size:20px;color:#c2410c;margin-bottom:12px;text-align:center">与切片一一对应：Vec&lt;u8&gt;+UTF-8 约束</h3>
  <div class="diagram">
    <div class="node">Vec&lt;T&gt;</div><span class="arrow-sym">↔</span>
    <div class="node node-em">String</div><span class="arrow-sym">|</span>
    <div class="node">[T]</div><span class="arrow-sym">↔</span>
    <div class="node node-em">str</div>
  </div>
  <div class="diagram">
    <div class="node">&amp;[T]</div><span class="arrow-sym">↔</span>
    <div class="node node-em">&amp;str</div><span class="arrow-sym">≠</span>
    <div class="node" style="opacity:0.85">&amp;String</div><span class="arrow-sym">多余一层</span>
  </div>
  <p style="text-align:center;font-size:14px;color:#64748b;margin-top:12px">String 栈上 24B（ptr+cap+len）；&amp;str 胖指针 16B；&amp;String 瘦指针 8B 仅指管理结构</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">误解：手里是 String，参数写 &amp;String 更「贴切」。实际上 &amp;String 比 &amp;str 多绕一层、不接受字面量与子串，Clippy ptr_arg 会警告；只读一律 &amp;str。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】四种相关类型</h3>
  <p><strong>在讲什么问题：</strong>四个名字都叫字符串，为何不能互换？</p>
  <p><strong>关键理解：</strong>String 所有者（堆内容+24B 栈结构）；str 是 DST；&amp;str 16B 胖指针（合法 UTF-8 字节视图）；&amp;String 8B 瘦指针指栈结构，无额外价值。</p>
  <p><strong>和其他概念关系：</strong>str 是「带 UTF-8 约束的字节切片」，与 Vec/&amp;[T] 关系同构；字面量类型是 &amp;'static str，编译期进只读段。</p>
  <p><strong>怎么落地用：</strong>playground 打印 size_of；&amp;s / Deref 从 String→&amp;str 零成本。</p>
  <p><strong>边界说明：</strong>str 不能作变量或按值形参；要增长长度用 &amp;mut String，不是 &amp;mut str。</p>
  <p><strong>原文依据：</strong>「读用 &amp;str，拥有用 String，永远不要写 &amp;String。」</p>
</div>

<div class="card">
  <h3>【概念拆解卡】UTF-8 三个反直觉</h3>
  <p><strong>反直觉一：</strong>len() 是字节数，非字符数——用 chars().count()。</p>
  <p><strong>反直觉二：</strong>不能 s[i] 按下标取字符；用 chars()、char_indices()、as_bytes() 显式意图。</p>
  <p><strong>反直觉三：</strong>切片区间按字节，落字符中间 panic；不可信输入用 get 得 Option。</p>
  <p><strong>共同逻辑：</strong>Rust 不让「看起来 O(1)、实际错或 O(n)」的写法悄悄通过。</p>
  <p><strong>字素簇：</strong>码点≠用户感知字符时引入 unicode-segmentation。</p>
</div>

<div class="card">
  <h3>【跨概念对比表】C++ / Go / Python / Rust</h3>
  <table>
    <tr><th>维度</th><th>C++</th><th>Go</th><th>Python</th><th>Rust</th></tr>
    <tr><td>所有者</td><td>std::string</td><td>无（GC）</td><td>无（GC）</td><td>String</td></tr>
    <tr><td>只读视图</td><td>string_view（C++17）</td><td>string（16B）</td><td>无</td><td>&amp;str（16B）</td></tr>
    <tr><td>保证 UTF-8</td><td>否</td><td>否</td><td>码点序列</td><td>是（类型约束）</td></tr>
    <tr><td>按下标取「字符」</td><td>字节</td><td>字节</td><td>码点 O(1)</td><td>不允许</td></tr>
    <tr><td>悬垂视图</td><td>string_view UB</td><td>无（GC）</td><td>无（GC）</td><td>编译期拒绝</td></tr>
    <tr><td>结论</td><td>视图晚来</td><td>像 &amp;str 无所有权</td><td>偏码点</td><td>显式所有权+借用检查</td></tr>
  </table>
</div>

<div class="card">
  <h3>【决策/选型表】函数签名怎么写</h3>
  <table>
    <tr><th>需求</th><th>写法</th><th>说明</th><th>不推荐</th><th>原因</th></tr>
    <tr><td>只读参数</td><td>&amp;str</td><td>字面量/String/子串通吃</td><td>&amp;String</td><td>窄+多一层间接</td></tr>
    <tr><td>拿走所有权</td><td>String</td><td>存字段/跨线程</td><td>内部偷偷 clone</td><td>成本不透明</td></tr>
    <tr><td>构造更友好</td><td>impl Into&lt;String&gt;</td><td>&amp;str 与 String 皆可</td><td>到处泛型</td><td>文档膨胀</td></tr>
    <tr><td>放宽输入</td><td>AsRef&lt;str&gt;</td><td>偶尔用</td><td>默认 AsRef</td><td>&amp;str 已够</td></tr>
    <tr><td>原地增长</td><td>&amp;mut String</td><td>push/append</td><td>&amp;mut str</td><td>不能改长度</td></tr>
    <tr><td>新造字符串</td><td>返回 String</td><td>所有权交出</td><td>返回 &amp;str 借局部</td><td>悬垂</td></tr>
    <tr><td>结构体字段</td><td>String</td><td>默认存储</td><td>&amp;'a str</td><td>生命周期传染</td></tr>
    <tr><td>偶尔才分配</td><td>Cow&lt;'_, str&gt;</td><td>不改则借用</td><td>总返回 String</td><td>多余分配</td></tr>
    <tr><td>HashMap 查找</td><td>get(&amp;str)</td><td>Borrow 语义</td><td>get(&amp;key.to_string())</td><td>无谓分配</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】Cow 与转换成本</h3>
  <p><strong>核心思路：</strong>Cow 写时克隆——多数路径 Cow::Borrowed 零分配，需改才 Cow::Owned；from_utf8_lossy 同模式。</p>
  <p><strong>操作步骤：</strong>① 只读 API 写 &amp;str → ② String→&amp;str 用 &amp;s 或 as_str() → ③ &amp;str→String 才堆分配（from/to_string/into）。</p>
  <p><strong>避坑：</strong>s1 + &amp;s2 移动左操作数；借用视图存在时不可 mut 清空所有者（与 C++ string_view 悬垂对照）。</p>
  <p><strong>对比相邻方法：</strong>Deref 让 String 拥有 str 上大多数方法；增长类方法才是 String 独有。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】签名与 UTF-8 暗礁</h3>
  <p><strong>坑名：</strong>fn f(s: &amp;String)。<strong>原因：</strong>严格弱于 &amp;str。<strong>解法：</strong>改 &amp;str。<strong>严重程度：</strong>小心（Clippy）。</p>
  <p><strong>坑名：</strong>fn foo(s: str)。<strong>原因：</strong>DST 不能入参。<strong>解法：</strong>&amp;str。<strong>严重程度：</strong>致命（不编译）。</p>
  <p><strong>坑名：</strong>&amp;s[0..2] 中文中间。<strong>原因：</strong>字节边界非字符边界。<strong>解法：</strong>get 或 char_indices。<strong>严重程度：</strong>小心（panic）。</p>
  <p><strong>坑名：</strong>持 &amp;str 视图时 clear String。<strong>原因：</strong>别名可变违反借用。<strong>解法：</strong>缩作用域或返回 String。<strong>严重程度：</strong>编译期拦截。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：Go/Python 转轨开发者 / 「全用 String 省事」派</p>
  <p class="rebuttal-text">多记四种类型是洁癖——业务里照抄 &amp;str 当参数、String 存字段就够，UTF-8 细节和 Cow 属于库作者操心的事，不如把时间花在错误处理和并发上。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结</strong></p>
  <ol>
    <li>Rust 拆成所有者 String 与借用视图 &amp;str；str 是 DST，&amp;String 多绕一层且无实用优势。</li>
    <li>与 Vec/[T]/&amp;[T] 同构，多一条合法 UTF-8 约束，解释 len、无下标、切片 panic。</li>
    <li>只读形参默认 &amp;str；要所有权用 String 或 impl Into&lt;String&gt;；永不在只读场景写 &amp;String。</li>
    <li>相对 C++/Go/Python：显式所有权、编译期防悬垂、用紧凑 UTF-8 换 O(1) 取码点。</li>
    <li>Cow 兼顾「偶发分配」：normalize、lossy 解码类 API 的常备工具。</li>
  </ol>
  <p><strong>行动清单</strong></p>
  <ol>
    <li>用 Clippy 扫一遍 &amp;String、&amp;Vec 形参，批量改为 &amp;str / &amp;[T]。</li>
    <li>在 playground 验证 size_of 与三种 greet 调用路径零拷贝。</li>
    <li>用户可见「前 N 个字符」用 chars().take(N)，禁止用字节 len 当字符数。</li>
    <li>HashMap 查找改为 &amp;str 键，删掉循环里的 to_string()。</li>
    <li>思考题：解析器 Token 用 &amp;'a str 零拷贝 vs 全链路生命周期成本的权衡。</li>
  </ol>
  <p><strong>关键认知转变</strong></p>
  <p>字符串不是「一种类型」，而是「UTF-8 约束下的序列所有权体系」——&amp;str 与 &amp;[T] 是同一套胖指针哲学，搞懂它，生命周期与 API 设计会自然对齐标准库。</p>
</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg);
console.log(`Wrote ${OUT} (${height}px)`);