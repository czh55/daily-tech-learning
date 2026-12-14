import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from '../../../scripts/svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'llamafactory-sft-lora-finetune.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#faf5ff,#ede9fe);padding:48px 60px;color:#1e293b}
h1{font-size:32px;font-weight:900;background:linear-gradient(135deg,#6b21a8,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.tag{display:inline-block;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-pink{background:#fce7f3;color:#9d174d}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:24px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #8b5cf6}
.card h3{font-size:22px;font-weight:700;color:#6b21a8;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#475569;border:1px dashed #cbd5e1;font-style:italic}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.diagram{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#ede9fe,#ddd6fe);border:2px solid #a78bfa;border-radius:16px;padding:14px 18px;text-align:center;min-width:100px;font-weight:700;font-size:13px;color:#6b21a8}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow-sym{font-size:18px;color:#94a3b8}
.conclusion{background:linear-gradient(135deg,#6b21a8,#8b5cf6);color:#fff;border-radius:20px;padding:36px;margin-top:24px}
.conclusion h2{font-size:26px;margin-bottom:16px}
.conclusion p{font-size:16px;line-height:1.8;opacity:0.95}
.conclusion ol li{font-size:16px;line-height:2;opacity:0.95;margin-left:20px}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#6b21a8;border-bottom:2px solid #cbd5e1}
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
<h1>LLamaFactory 微调实战：专业数据与通用数据如何配比</h1>
<div style="margin-bottom:16px">
  <span class="tag tag-purple">LLamaFactory</span>
  <span class="tag tag-pink">LoRA SFT</span>
  <span class="tag tag-green">Qwen3_32B</span>
  <span class="tag tag-blue">ModelScope</span>
  <span class="tag tag-orange">灾难性遗忘</span>
</div>
<p class="subtitle">本文解决的核心问题是：在已完成增量预训练合并的基座模型上，如何用 LLamaFactory 做领域 SFT——专业数据必须与通用数据按合理比例混合，如何通过 LoRA 超参、loss 区间与 checkpoint 合并导出选出可上线模型，并在训练异常时用对照表逐项调参。</p>

<div class="map">
  <h3 style="font-size:20px;color:#6b21a8;margin-bottom:12px;text-align:center">从数据到可评测 SFT 模型</h3>
  <div class="diagram">
    <div class="node-green">领域 SFT 数据<br><span style="font-size:11px;font-weight:400">如 1 万条</span></div>
    <span class="arrow-sym">+</span>
    <div class="node-orange">通用指令数据<br><span style="font-size:11px;font-weight:400">alpaca/firefly 等</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">cyber_sft_mix<br><span style="font-size:11px;font-weight:400">dataset_info</span></div>
    <span class="arrow-sym">→</span>
    <div class="node">LoRA SFT<br><span style="font-size:11px;font-weight:400">rank 32</span></div>
    <span class="arrow-sym">→</span>
    <div class="node-green">export 合并<br><span style="font-size:11px;font-weight:400">多 checkpoint 评测</span></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:15px;margin-top:12px">微调更像学「如何表述」——但只用窄领域数据会把参数推离预训练安全区</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p style="color:#92400e;font-size:16px">常见误解：「预训练学习率应远高于微调」一律适用于 LoRA。全文参数强调：<strong>全参微调</strong>才需极小学习率防遗忘；<strong>LoRA</strong> 冻结基座，仅训不到 1% 适配器，文中用 <code>1e-4</code> 甚至可略高于预训练，风险落在可插拔 adapter 而非核心权重。</p>
</div>

<div class="card">
  <h3>【概念拆解卡】为什么微调不能只喂专业数据</h3>
  <p><strong>在讲什么问题：</strong>已有大量领域语料，是否全部用于 SFT 就能最强领域模型？</p>
  <p><strong>核心机制：</strong>预训练权重已编码通用语言与世界知识；窄分布 SFT 梯度会系统性把参数推离原流形——领域题更准，普通指令却跑题。</p>
  <p><strong>关键理解：</strong>通用数据的作用不是「教新知识」，而是保住原能力并稀释过拟合；作者对照实验：不加通用数据时十个普通请求约三个跑题，补一万条通用后领域指标几乎不掉。</p>
  <p><strong>典型场景：</strong>网络安全等专业 assistant 在 Qwen3_32B 预训练合并模型上继续 SFT。</p>
  <p><strong>边界说明：</strong>极窄单场景可接受 3:1 专业偏置，但需接受通用能力下滑。</p>
  <div class="quote">「通用数据的作用不是教知识，而是保住模型原本就会的能力，同时稀释领域数据带来的过拟合。」</div>
</div>

<div class="card">
  <h3>【方法/工具卡】通用数据抽样与混合脚本</h3>
  <p><strong>标签：</strong>数据工程 · ModelScope</p>
  <p><strong>核心思路：</strong>从 ModelScope 下载 alpaca-gpt4-data-zh、firefly、COIG-CQIA 等，按建议规模蓄水池抽样，与领域 jsonl 合并 shuffle。</p>
  <p><strong>操作步骤：</strong>① <code>pip install modelscope</code> 并设 <code>MODELSCOPE_CACHE</code>；② <code>modelscope download</code> 到本地目录；③ 用统一 <code>iter_records</code> 处理 csv/jsonl/parquet；④ MD5 去重 instruction、过滤答案长度 30～2000；⑤ 本文示例：领域 10000 + 通用 10000（alpaca 6000 + firefly 4000）写入 <code>cyber_sft_mix.jsonl</code>；⑥ 在 <code>dataset_info.json</code> 注册 <code>cyber_sft_mix</code>。</p>
  <p><strong>选型条件：</strong>需要中文指令多样性与真实口语问法时组合多源，而非单一数据源。</p>
  <p><strong>避坑：</strong>不同源列名不一致，用 <code>output</code> 或 <code>response</code> 兼容；CSV 空单元格可能是 NaN。</p>
  <div class="highlight"><strong>落地建议：</strong>固定随机种子 <code>seed=42</code> 做可复现抽样，合并前后打印专业/通用条数校验。</div>
</div>

<div class="card">
  <h3>【决策/选型表】专业:通用 配比怎么选</h3>
  <table>
    <tr><th>场景</th><th>推荐方案</th><th>核心理由</th><th>慎重选择</th><th>为什么不行</th></tr>
    <tr><td>极窄单任务 API</td><td>3:1 专业:通用</td><td>领域指标最大化</td><td>开放对话助手</td><td>通用请求明显跑题</td></tr>
    <tr><td>领域助理 + 日常指令</td><td>1:1（本文默认）</td><td>两边都不太亏</td><td>0 通用</td><td>过拟合与跑题</td></tr>
    <tr><td>领域略降可接受</td><td>2:1</td><td>折中</td><td>继续加专业不加通用</td><td>验证 loss 升而通用降</td></tr>
    <tr><td>多轮对话占比高</td><td>保留 history 字段注册</td><td>与模板对齐</td><td>当单轮 alpaca 硬训</td><td>格式与模板不匹配</td></tr>
  </table>
</div>

<div class="card">
  <h3>【方法/工具卡】cyber_sft.yaml 与训练启动</h3>
  <p><strong>标签：</strong>LLamaFactory · LoRA</p>
  <p><strong>核心思路：</strong>基座指向预训练合并模型 <code>Qwen3_32B_cyber_pt</code>，<code>stage: sft</code>，LoRA rank 32 / alpha 64，模板 <code>qwen3_nothink</code>。</p>
  <p><strong>操作步骤：</strong>① 写 <code>params/cyber_sft.yaml</code>（cutoff_len 4096、bf16、gradient_checkpointing、cosine lr、warmup 0.1）；② <code>llamafactory-cli train .../cyber_sft.yaml</code>；③ 观察 logging_steps 的 loss/lr/grad_norm；④ <code>plot_loss: true</code> 出 PNG 趋势。</p>
  <p><strong>选型条件：</strong>显存紧时保持 per_device_batch_size=1、accumulation=8，必要时 QLoRA。</p>
  <p><strong>避坑：</strong>学习率勿超 <code>2e-4</code>；调参一次改一项并记录。</p>
  <div class="relation"><strong>对比相邻方法：</strong>相对全参 SFT，LoRA 允许更高 lr 因为破坏面限制在 adapter。</div>
</div>

<div class="card">
  <h3>【跨概念对比表】loss 现象与调参方向</h3>
  <table>
    <tr><th>现象</th><th>大概率原因</th><th>调整方式</th><th>严重程度</th></tr>
    <tr><td>loss 几乎不降</td><td>template/字段映射错、lr 过小</td><td>核对 template；lr 提至 2e-4</td><td>致命</td></tr>
    <tr><td>loss 剧烈震荡</td><td>lr 偏大、effective batch 小</td><td>lr 减半；accumulation→16；warmup 0.1</td><td>小心</td></tr>
    <tr><td>训练降、验证升</td><td>过拟合</td><td>epoch 5→2；lora_dropout 0.1；加通用数据</td><td>小心</td></tr>
    <tr><td>loss 低却答非所问</td><td>重复样本、评测泄漏</td><td>去重；检查评测是否进训练集</td><td>致命</td></tr>
    <tr><td>显存 OOM</td><td>序列或 batch 过大</td><td>cutoff_len→2048；开 checkpointing；QLoRA</td><td>可修复</td></tr>
  </table>
  <p style="margin-top:12px"><strong>目标区间：</strong>unsloth 建议约 0.5，作者实践倾向 0.3～0.5，再低易过拟合。</p>
</div>

<div class="card">
  <h3>【避坑清单卡】checkpoint 选取与导出</h3>
  <p><strong>坑名：</strong>直接拿最后一个 adapter 上线</p>
  <p><strong>原因：</strong>save_steps 会产生多段 checkpoint，末段未必验证最优。</p>
  <p><strong>原文说法：</strong>在 loss 0.3～0.5 间随机挑 1～5 个，有 val 时优先验证 loss 低者，再各自 export 做完整评测。</p>
  <p><strong>解法：</strong>配置 <code>val_size: 0.05</code>、<code>eval_steps: 100</code>；merge yaml 基于预训练合并模型而非原始 base。</p>
  <p><strong>严重程度：</strong>致命</p>
  <p style="margin-top:14px"><strong>坑名：</strong>导出目录磁盘不足</p>
  <p><strong>原因：</strong>32B 级合并模型约 60+ GB。</p>
  <p><strong>解法：</strong><code>export_dir</code> 独立大分区，与 adapter 日志分开。</p>
  <p><strong>严重程度：</strong>小心</p>
</div>

<div class="card">
  <h3>【心法/原则卡】训练完成不等于学得对</h3>
  <p><strong>原则：</strong>导出合并只表示训练流水线结束，质量要靠领域集 + 通用集对比评测与 badcase 反哺数据。</p>
  <p><strong>为什么重要：</strong>下一篇作者将用 EvalScope 对比 SFT 前后——没有评测的 loss 只是代理指标。</p>
  <p><strong>原文支撑：</strong>强调逐项改超参、固定 system、格式增强样本比例等数据侧治理。</p>
  <p><strong>怎么落地：</strong>为 0.3～0.5 loss 段各导出一个模型；预留同一套 hold-out 评测；记录哪个 checkpoint 在通用集未退化。</p>
  <p><strong>适用边界：</strong>系列文假设已具备预训练合并模型与领域 jsonl，新手需先完成第 17～19 篇数据链路。</p>
</div>

<div class="rebuttal">
  <h3>反驳</h3>
  <p class="rebuttal-role">对立视角：「纯领域数据最大化」派</p>
  <p class="rebuttal-text">商务场景只要垂直题库准确率，掺一万条通用指令是在浪费 GPU 步数稀释梯度，1:1 配比是讨好综合 benchmark 的妥协而非单点最优。</p>
</div>

<div class="conclusion">
  <h2>结论</h2>
  <p><strong>总结：</strong></p>
  <ol>
    <li>SFT 必须混合通用数据，否则窄领域梯度损害预训练通用表达能力</li>
    <li>推荐 ModelScope 多源抽样 + 蓄水池去重，本文采用 1:1 一万对一万并注册 dataset_info</li>
    <li>LoRA rank 32、lr 1e-4、模板 qwen3_nothink；loss 目标约 0.3～0.5，异常按对照表单项调整</li>
    <li>从多 checkpoint export 合并后做完整评测，勿迷信最后一步</li>
    <li>训练完成需接 EvalScope 等领域/通用对比与 badcase 迭代（下文预告）</li>
  </ol>
  <p style="margin-top:20px"><strong>行动清单：</strong></p>
  <ol>
    <li>为当前领域 jsonl 按 1:1 生成 mix 文件并核对 shuffle 后条数</li>
    <li>从 alpaca/firefly 各抽样一次，固化脚本与 seed 写入仓库</li>
    <li>复制 cyber_sft.yaml，改 model 路径与 output_dir 后启动一次短 epoch 试跑看 loss 曲线</li>
    <li>开启 val_size 0.05，在 0.3～0.5 区间 export 至少两个 adapter 做 A/B</li>
    <li>建立「改参日志」：每次只动 lr、accumulation 或 epoch 一项</li>
  </ol>
  <p style="margin-top:20px"><strong>关键认知转变：</strong>微调不是在预训练知识上「再刷一遍题库」，而是在不摧毁通用流形的前提下学会领域表述——数据配比与评测集划分与 yaml 超参同等重要。</p>
</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');