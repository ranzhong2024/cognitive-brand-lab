import type { Lang } from '../utils/i18n';

export interface ModuleSection {
  number: string;
  title: string;
  desc: string;
}

export interface ModuleLinkRef {
  slug: string;
  name: string;
}

export interface ModuleFaq {
  question: string;
  answer: string;
}

export interface ModuleDefinition {
  slug: string;
  id: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6';
  title: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  systemContext: string;
  nextModule: ModuleLinkRef | null;
  prevModule: ModuleLinkRef | null;
  sections: ModuleSection[];
  faqs?: ModuleFaq[];
}

export const MODULES_DATA: Record<Lang, ModuleDefinition[]> = {
  zh: [
    {
      slug: 'm1-brand-foundations',
      id: 'M1',
      title: 'M1 勘测心智：锁定真实生活场景与心智入口 (Demand Radar & Mental Sensing)',
      seoTitle: 'M1 需求雷达：用 CEPs 与 JTBD 抢占心智第一想起权 | BrandOS',
      seoDescription: '告别拍脑袋定位：融合 Byron Sharp CEPs 场景网格与 Clayton Christensen JTBD 四力模型，锁定 3 个高转化空白痛点，在 58.5% 零点击搜索时代抢占 AI 首推。',
      description: '怎么让海外用户在产生需求的一瞬间，第一个想起你？基于 Byron Sharp CEPs 场景网格与 Clayton Christensen JTBD 任务雇佣理论。',
      systemContext: 'Layer 01 • 基础层 (Foundation Layer)',
      nextModule: { slug: 'm2-behavioral-science', name: 'M2: 信任质押与硬核公信力' },
      prevModule: null,
      sections: [
        { number: '01', title: 'Byron Sharp CEPs 场景网格构建', desc: '5W1H 购买触发情境扫描，构建多维度心智检索通路与物理可得性。' },
        { number: '02', title: 'Clayton Christensen JTBD 进展力学', desc: '推进力、拉动力、焦虑阻力与习惯惯性的四力平衡分析。' },
        { number: '03', title: 'AEO 机器语义与主题簇确权', desc: '在 ChatGPT / Perplexity / Google SGE 知识图谱中建立第一信源索引。' },
      ],
      faqs: [
        {
          question: 'M1 勘测心智如何替代传统按年龄、性别划分的无效人群画像？',
          answer: 'M1 基于 Byron Sharp 的品类进入点 (CEPs) 理论，通过 5W1H 购买触发情境与负评 NLP 聚类锁定真实生活摩擦瞬间。相比人口标签，将品牌锚定到 3 个 Tier-1 空白场景能确保买家问题爆发时第一时间检索想起。',
        },
        {
          question: 'Clayton Christensen 的 JTBD 四力模型在 M1 中如何排查转化阻力？',
          answer: 'M1 运用推力 (Push)、拉力 (Pull)、焦虑阻力 (Anxiety) 与习惯惯性 (Habit) 四力公式诊断用户切换门槛：只有推力加拉力显著压倒新方案焦虑与旧习惯惰性，高溢价新品才能跨过冷启动。',
        },
        {
          question: '为什么 M1 要把 AEO 机器语义确权前置到需求勘测阶段？',
          answer: '在 58.5% 美国搜索呈零点击、买家先向 ChatGPT 与 AI Overviews 咨询的场景下，M1 将 CEPs 语义集群直接写入 Schema.org 知识图谱与主体内容，使大模型把品牌索引为该购买场景的首推信源。',
        },
      ],
    },
    {
      slug: 'm2-behavioral-science',
      id: 'M2',
      title: 'M2 信任质押：打造不可伪造的硬核公信力与品牌指纹 (Unfakeable Trust & Proof Pledge)',
      seoTitle: 'M2 信任质押：诺奖昂贵信号与 DBA 打造 50% 品牌溢价 | BrandOS',
      seoDescription: '打破海外买家防备心：用 Michael Spence 昂贵信号、NRTL 权威认证、10 年质保与 Byron Sharp DBA 独特资产网格，建立抄袭即破产的信任护城河。',
      description: '破译海外买家的信任防御机制，用 Michael Spence 昂贵信号与 Byron Sharp 独特品牌资产构建公信力护城河。',
      systemContext: 'Layer 01 • 基础层 (Foundation Layer)',
      nextModule: { slug: 'm3-strategic-pricing', name: 'M3: 价值定价与毛利工程' },
      prevModule: { slug: 'm1-brand-foundations', name: 'M1: 勘测心智与需求雷达' },
      sections: [
        { number: '01', title: 'Michael Spence 昂贵信号单次穿越', desc: '为什么口头宣传是零价值的？如何用高成本不可伪造投入实现分离均衡。' },
        { number: '02', title: 'Byron Sharp DBA 独特品牌资产网格', desc: '专属构型轮廓、色彩编码与声纹指纹的心智检索垄断。' },
        { number: '03', title: 'Rory Sutherland 仰巴脚效应 (Pratfall Effect)', desc: '主动暴露适用边界与劝退非目标客群，反向倍增核心承诺的可信度。' },
      ],
      faqs: [
        {
          question: '为什么口头标榜“工匠品质”在欧美市场几乎零价值？',
          answer: '基于 Michael Spence 诺奖昂贵信号理论，零成本口号属于 Cheap Talk，劣质仿品也能零代价复制。只有通过假冒者模仿即破产的高沉没投入（如 NRTL 实验室直连认证、10 年包换准备金、极限工况实测），才能达成信任分离均衡。',
        },
        {
          question: 'M2 的 DBA 独特品牌资产网格具体包含哪些不可抄袭元素？',
          answer: '依据 Ehrenberg-Bass 独特品牌资产标准，M2 优先构建非文字的工业构型轮廓、专属色彩编码与声纹/材质指纹，使消费者在 2 秒内无需读出文字也能识别品牌，保护广告归因与 50%–100% 溢价空间。',
        },
        {
          question: '为什么 M2 引入仰巴脚效应（Pratfall Effect）主动劝退部分买家？',
          answer: '主动写明适用边界与不适用场景（劝退非目标客群）构成诚实信号，能显著降低挑剔买家的防备心理，让核心性能承诺的可信度大幅倍增。',
        },
      ],
    },
    {
      slug: 'm3-strategic-pricing',
      id: 'M3',
      title: 'M3 价值定价：依据心理账户与 WTP 锁死 65%+ 战略毛利 (Strategic Value Pricing)',
      seoTitle: 'M3 价值定价：价格瀑布与 GBB 矩阵锁死 65%+ 口袋毛利 | BrandOS',
      seoDescription: '价格每提 1% 营业利润暴涨 11.1%。用麦肯锡 10 阶价格瀑布审计漏损（<=15%）与 Good-Better-Best 三碗面阶梯定价，告别低价促销内卷。',
      description: '怎么把商品卖得比对手贵 30%，还能捕获全部利润？拒绝亏本赚吆喝的恶性价格战。',
      systemContext: 'Layer 02 • 战略层 (Strategy Layer)',
      nextModule: { slug: 'm4-algorithmic-resonance', name: 'M4: 算法共振与创作者套利' },
      prevModule: { slug: 'm2-behavioral-science', name: 'M2: 信任质押与硬核背书' },
      sections: [
        { number: '01', title: 'Hermann Simon 定价微积分与利润杠杆', desc: '1% 价格改善带来 11.1% 营业利润增长的微观机制。' },
        { number: '02', title: 'McKinsey 价格瀑布漏损审计', desc: '堵住渠道佣金、运费逆向折损与 PPC 广告补贴黑洞。' },
        { number: '03', title: 'Good-Better-Best 3 档阶梯利润沙盘', desc: '通过阶梯产品矩阵提取消费者剩余，主推款毛利锁定在 65%+。' },
      ],
      faqs: [
        {
          question: '为什么 M3 强调“价格微积分”胜过降价换销量？',
          answer: '实证研究（Marn & Rosiello / Hermann Simon）显示，在典型利润结构下，实收价格每提升 1% 可带动约 11.1% 营业利润增长；反之靠打折换量会直接侵蚀现金流并摧毁用户参考价格锚点。',
        },
        {
          question: 'McKinsey 价格瀑布审计如何守住 65%+ 口袋毛利率？',
          answer: 'M3 逐层追踪标牌零售价到口袋实收净价之间的渠道佣金、运费补贴、退货折损与折扣券漏损，将全链路价格漏损严格控制在 15% 以内，确保综合口袋毛利率维持在 65% 以上。',
        },
        {
          question: 'Good-Better-Best 三档阶梯矩阵在实战中如何分配销量与毛利？',
          answer: 'M3 用极高规格 Best 旗舰款树立权威与价值天花板，用入门 Good 款降低首次尝试门槛，让中间主推款 Better（毛利 68%–72%）自然承接约 70% 销量，在无须打折的前提下最大化消费者剩余提取。',
        },
      ],
    },
    {
      slug: 'm4-algorithmic-resonance',
      id: 'M4',
      title: 'M4 算法共振：素材即定向探针与创作者信誉套利 (Algorithmic Resonance)',
      seoTitle: 'M4 算法共振：Meta Andromeda 宽投 + 白标降低 35% CPA | BrandOS',
      seoDescription: '停止人工切片受众：基于 Meta DLRM 与说服知识模型（PKM），用 Broad 1-CBO、3 秒高冲突 Hook 与红人白标授权，让算法自动找人并大幅压低 CPA。',
      description: '为什么人工受众细分正在杀死利润？深度解构 Meta DLRM 算法拍卖动力学、说服知识模型 (PKM) 与红人白标授权。',
      systemContext: 'Layer 03 • 规模层 (Scale Layer)',
      nextModule: { slug: 'm5-conversion-engineering', name: 'M5: 极速转化与主权基建' },
      prevModule: { slug: 'm3-strategic-pricing', name: 'M3: 价值定价与毛利工程' },
      sections: [
        { number: '01', title: 'Meta DLRM 现代推荐拍卖与 AL-CAT', desc: '素材即定向：用高维语义探针让千亿参数算法自动找人。' },
        { number: '02', title: '说服知识模型 (PKM) 与准社会关系 (PSI)', desc: '为什么官方账号自夸被秒划走？借创作者信任资产击碎用户防御。' },
        { number: '03', title: 'Broad 1-CBO 极简账户与 3 秒 Hook 模式库', desc: '认知冲突、极限酷刑测试与前后对比模式，实现 CPA 规模化降低。' },
      ],
      faqs: [
        {
          question: '在 Meta Andromeda 与 DLRM 时代，为什么人工切分 20 个兴趣受众组会推高成本？',
          answer: '现代深度推荐引擎通过实时多模态检索信号识别购买意图；人工拆分窄受众会割裂竞价流动性并抑制算法探索。M4 采用 Broad 1-CBO 极简账户集中信号，将 3 秒高冲突 Hook 素材作为定向探针让算法自主寻人。',
        },
        {
          question: '创作者白标授权（Whitelisting / Partnership Ads）如何降低约 35% CPA？',
          answer: '基于说服知识模型 (PKM) 与准社会关系 (PSI)，用户对品牌官方硬广天生设防，而通过垂直达人认证主页投流可借用真实人际信用消除防御心理，显著拉高 3 秒停留率并压低增量 CPA。',
        },
        {
          question: 'M4 的 3 秒 Hook 素材库有哪些高胜率实证模式？',
          answer: 'M4 重点沉淀认知模式打断、极限物理酷刑测试与真实使用前后对比三类原生实拍探针，配合 1:3:6 创意分布与 POAS 毛利门槛，避免盲目追逐无转化播放量。',
        },
      ],
    },
    {
      slug: 'm5-conversion-engineering',
      id: 'M5',
      title: 'M5 极速转化：极速转化科学与 100px 近地证据链 (Rapid Conversion Science)',
      seoTitle: 'M5 极速转化：LCP<1s + 100px 近地证据链提升 42% 转化率 | BrandOS',
      seoDescription: '破解 70.2% 独立站弃购难题：落地 MECLABS 启发式方程、LCP < 1.0s Core Web Vitals、按钮旁 100px 信任证明与 Schema.org AEO 结构化索引。',
      description: '让人脑 3 秒秒懂，让 AI 问答引擎主动首推。基于 MECLABS 启发式方程、System 1 直觉流畅性与 Core Web Vitals。',
      systemContext: 'Layer 03 • 转化层 (Conversion Layer)',
      nextModule: { slug: 'm6-compounding-retention', name: 'M6: 复利留存与因果度量' },
      prevModule: { slug: 'm4-algorithmic-resonance', name: 'M4: 算法共振与创作者套利' },
      sections: [
        { number: '01', title: 'MECLABS 转化启发式方程深度拆解', desc: '动机 4m + 价值 3v + 激励 2(i-f) - 焦虑 2a 的全链路落地。' },
        { number: '02', title: '100px 近地证据链与 3 秒首屏黄金三角', desc: '在结账 CTA 上下 100 像素内密织质保、时效、退换与安全支付防伪网。' },
        { number: '03', title: 'Google Core Web Vitals 物理性能底线', desc: 'LCP < 1.0s, INP < 100ms, CLS = 0 与 Schema.org JSON-LD 结构化数据。' },
      ],
      faqs: [
        {
          question: 'MECLABS 转化方程中影响结账成败的最大杠杆在哪里？',
          answer: 'MECLABS 表明提升价值清晰度、压缩操作摩擦并消除结账焦虑 (2a) 的转化杠杆远大于盲目加码打折激励。M5 通过首屏 3 秒黄金三角传递清晰差异化价值，替代浮夸却模糊的品牌口号。',
        },
        {
          question: '什么是结账 CTA 周围 100px 近地证据链，为什么能显著压低 70.2% 弃购率？',
          answer: '买家的购买焦虑在点击付款前的一厘米达到顶峰。M5 将交付时效、多年度质保、无忧退换条款、真实好评数与 Apple Pay / Shop Pay 一键支付直接锚定在加购与结账按钮 100 像素视野内，消除临门犹豫。',
        },
        {
          question: '为什么 M5 强制要求 LCP < 1.0s 并全站部署 Schema.org JSON-LD？',
          answer: '亚秒级加载速度保证移动付费流量不因卡顿在首屏流失，而完整的 Schema.org 实体图谱则让 AI 搜索引擎与购物代理能够零歧义读取商品规格、价格与可信证据，稳住转化率 +42% 的基建底座。',
        },
      ],
    },
    {
      slug: 'm6-compounding-retention',
      id: 'M6',
      title: 'M6 复利留存：复利留存与因果增量度量 (Compounding Retention & Causal Lab)',
      seoTitle: 'M6 复利留存：GeoLift 因果停投实验算清真 iROAS 与 LTV | BrandOS',
      seoDescription: '撕掉虚假高 ROAS 滤镜：用 Rubin 因果推断与 GeoLift 停投实验验证 iROAS >= 1.20、MER 3.5–5.0，配合 6 大自适应行为流贡献 50%+ CRM 利润。',
      description: '自适应行为流做管家，因果实验算清真利润。基于 Reforge 留存微笑曲线、沃顿商学院 BG/NBD 客户模型与 Rubin 因果推断。',
      systemContext: 'Layer 04 • 复利层 (Compounding Layer)',
      nextModule: null,
      prevModule: { slug: 'm5-conversion-engineering', name: 'M5: 极速转化与主权基建' },
      sections: [
        { number: '01', title: 'Donald Rubin 潜在因果推断与 Geo-Lift Holdout', desc: '通过停投实验剔除自然截流假归因，测算真实的 iROAS 净现金流。' },
        { number: '02', title: '沃顿商学院 Peter Fader BG/NBD 概率模型', desc: '后验存活概率 P(Alive) 精准分层与自适应生命周期动作。' },
        { number: '03', title: '6 大核心自适应流与发信域名物理信誉', desc: 'Flow-First 架构贡献 50%~70% CRM 利润，严格遵循 SPF/DKIM/DMARC 治理。' },
      ],
      faqs: [
        {
          question: '广告后台显示 ROAS 达 4.0+，为什么 GeoLift 因果实验却常测出真实亏损？',
          answer: '平台归因采用相关性抢功，经常把本就会自然搜索购买的品牌老客计入广告贡献。M6 依据 Rubin 潜在因果框架运行区域 Holdout Geo-Lift 对照实验，剔除自然基线后考核真实 iROAS（红线 >= 1.20）与全店 MER（3.5–5.0）。',
        },
        {
          question: '沃顿 BG/NBD 模型在 M6 留存系统中用来解决什么实际问题？',
          answer: 'BG/NBD 根据每位客户的历史下单频率与最近购买间隔计算其“仍然存活”的后验概率 P(Alive)，使品牌在老客彻底沉默前触发精准补给或挽回动作，避免向全库无差别群发促销券。',
        },
        {
          question: '为什么 M6 坚持 Flow-First 贡献 50%~70% CRM 利润，并严守域名信誉？',
          answer: '基于浏览、弃购、开箱、补给与 VIP 节点自动触发的 6 大行为流（Flow-First）在精准情境送达相关价值，配合 SPF/DKIM/DMARC 物理认证与低投诉率管控，既能保护发信域进入收件箱，又能稳步放大客户 3 年 LTV。',
        },
      ],
    },
  ],
  en: [
    {
      slug: 'm1-brand-foundations',
      id: 'M1',
      title: 'M1 Demand Radar: Owning Real Buying Situations & Category Entry Points',
      seoTitle: 'M1 Demand Radar: CEPs & JTBD to Win 58.5% Zero-Click Recall',
      seoDescription: 'Stop targeting demographics. Pair Byron Sharp CEPs, Christensen JTBD Four Forces & review NLP to own Tier-1 buying moments and capture AI citations.',
      description: 'Become the first brand buyers think of when a real problem strikes. Built on Byron Sharp’s Category Entry Points (CEPs) and Clayton Christensen’s Jobs-to-be-Done.',
      systemContext: 'Layer 01 • Foundation Layer',
      nextModule: { slug: 'm2-behavioral-science', name: 'M2: Unfakeable Trust & Costly Signaling' },
      prevModule: null,
      sections: [
        { number: '01', title: 'Byron Sharp CEP Situational Grid', desc: 'Map 5W1H trigger moments into distinct mental retrieval paths paired with broad physical availability.' },
        { number: '02', title: 'Clayton Christensen JTBD Four Forces', desc: 'Diagnose Push, Pull, Anxiety, and Habit inertia across switch interviews and negative review mining.' },
        { number: '03', title: 'AEO Entity & Answer Engine Authority', desc: 'Structure semantic knowledge graphs so ChatGPT, Perplexity, and Google AI Overviews cite you as primary source.' },
      ],
      faqs: [
        {
          question: 'How does M1 Demand Radar replace static demographic personas with Category Entry Points (CEPs)?',
          answer: 'Grounded in Ehrenberg-Bass marketing science, M1 clusters 1-to-3-star competitor reviews and 5W1H trigger scenarios to isolate three uncontested Tier-1 buying moments—ensuring buyers retrieve your brand immediately when urgency hits rather than targeting narrow demographic labels.',
        },
        {
          question: 'How does Clayton Christensen’s JTBD Four Forces framework guide M1 product positioning?',
          answer: 'M1 models the balance of Push, Pull, Anxiety, and Habit inertia from real buyer switch timelines. A brand wins sustained conversion only when Push plus Pull decisively outweighs switching friction and existing habits.',
        },
        {
          question: 'Why does M1 embed Answer Engine Optimization (AEO) during demand discovery?',
          answer: 'With 58.5% of U.S. Google searches ending without an open-web click and shoppers querying AI assistants upstream, structuring CEP language and Schema.org entities early ensures ChatGPT, Perplexity, and AI Overviews retrieve your brand as a primary citation.',
        },
      ],
    },
    {
      slug: 'm2-behavioral-science',
      id: 'M2',
      title: 'M2 Unfakeable Trust: Costly Signaling & Distinctive Brand Assets',
      seoTitle: 'M2 Unfakeable Trust: Costly Signaling & DBAs for 50% Premium',
      seoDescription: 'Dismantle DTC skepticism using Michael Spence Costly Signaling, NRTL lab proof, multi-year warranties & Distinctive Brand Assets copycats cannot fake.',
      description: 'Dismantle cross-border buyer skepticism using Michael Spence’s Costly Signaling equilibrium and Byron Sharp’s Distinctive Brand Assets (DBAs).',
      systemContext: 'Layer 01 • Foundation Layer',
      nextModule: { slug: 'm3-strategic-pricing', name: 'M3: Strategic Value Pricing & 65%+ Margin' },
      prevModule: { slug: 'm1-brand-foundations', name: 'M1: Demand Radar & Mental Sensing' },
      sections: [
        { number: '01', title: 'Michael Spence Costly Signaling', desc: 'Why zero-cost promises fail—and how uncopiable lab proof, torture tests, and long warranties create separating equilibria.' },
        { number: '02', title: 'Distinctive Brand Asset (DBA) Grid', desc: 'Monopolize visual recognition across industrial silhouettes, palette codes, and sonic cues rather than fragile taglines.' },
        { number: '03', title: 'Rory Sutherland Pratfall Effect', desc: 'Proactively state who your product is not for to multiply credibility on every core performance promise.' },
      ],
      faqs: [
        {
          question: 'Why do empty quality claims fail with overseas DTC buyers under Costly Signaling Theory?',
          answer: 'Per Nobel laureate Michael Spence, zero-cost slogans are cheap talk that dishonest imitators copy effortlessly. Only sunk-cost commitments copycats cannot afford—independent NRTL lab certifications, destructive torture footage, and 5-to-10-year warranties—produce a separating trust equilibrium.',
        },
        {
          question: 'Which Distinctive Brand Assets (DBAs) win fastest shelf and social-feed recognition?',
          answer: 'M2 prioritizes non-verbal product shapes, signature color codes, and sonic cues tested on Fame × Uniqueness grids so shoppers identify the brand within 2 seconds on 150px marketplace tiles or TikTok feeds without reading logos.',
        },
        {
          question: 'How does the Pratfall Effect strengthen high-ticket conversion in M2?',
          answer: 'Explicitly disclosing product limitations and stating who should not buy acts as an honest signal that removes buyer defensiveness, boosting trust across every primary performance claim.',
        },
      ],
    },
    {
      slug: 'm3-strategic-pricing',
      id: 'M3',
      title: 'M3 Strategic Value Pricing: Protecting 65%+ Pocket Gross Margin',
      seoTitle: 'M3 Value Pricing: 65%+ Margin via Price Waterfall & GBB',
      seoDescription: 'A 1% price gain lifts profit ~11.1%. Audit Price Waterfall leakage (<=15%) and engineer Good-Better-Best tiers to protect 65%+ blended pocket margin.',
      description: 'Charge 30%–50% above lookalikes while winning higher conversion. Escape cost-plus traps with mental accounting and Good-Better-Best ladders.',
      systemContext: 'Layer 02 • Strategy Layer',
      nextModule: { slug: 'm4-algorithmic-resonance', name: 'M4: Algorithmic Resonance & Creator Whitelisting' },
      prevModule: { slug: 'm2-behavioral-science', name: 'M2: Unfakeable Trust & Costly Signaling' },
      sections: [
        { number: '01', title: 'Hermann Simon Pricing Leverage', desc: 'Unlock why a 1% price realization gain lifts operating profit by ~11.1%—far outperforming volume discounts.' },
        { number: '02', title: 'Price Waterfall Leakage Audit', desc: 'Cap marketplace fees, shipping subsidization, return friction, and promo slippage strictly under 15%.' },
        { number: '03', title: 'Good-Better-Best Three-Tier Matrix', desc: 'Anchor perceived value with an extreme Best tier while steering 70% of volume into a 68%+ margin Better flagship.' },
      ],
      faqs: [
        {
          question: 'Why does M3 treat pricing power as the highest-leverage profit driver over discounting?',
          answer: 'Empirical research (Marn & Rosiello; Hermann Simon) shows a 1% improvement in realized price expands operating profit by ~11.1% on average, whereas blanket discounting erodes pocket cash and trains buyers to delay full-price purchases.',
        },
        {
          question: 'How does McKinsey’s Price Waterfall audit defend a 65%+ blended pocket gross margin?',
          answer: 'M3 tracks every deduction between list price and realized pocket revenue—channel commissions, freight subsidies, returns, and promo codes—capping total waterfall leakage at <=15% so unit economics stay resilient against rising CAC and tariffs.',
        },
        {
          question: 'How does Good-Better-Best tiering steer ~70% of orders into a high-margin Hero SKU?',
          answer: 'M3 pairs an approachable Good entry option with an uncompromising Best flagship anchor, making the center Better tier (68%–72% gross margin) feel like the smartest value-maximizing choice for roughly 70% of shoppers.',
        },
      ],
    },
    {
      slug: 'm4-algorithmic-resonance',
      id: 'M4',
      title: 'M4 Algorithmic Resonance: Creative Is Targeting & Creator Whitelisting',
      seoTitle: 'M4 Meta Andromeda Ads: Broad 1-CBO & Whitelisting (-35% CPA)',
      seoDescription: 'Interest stacking kills auction liquidity. Deploy Broad 1-CBO creative probes, 3-second visual hooks & whitelisted creator Partnership Ads to cut CPA by ~35%.',
      description: 'Why manual interest targeting kills margin. Master Meta DLRM recommendation auctions, Persuasion Knowledge Model (PKM), and creator whitelisting.',
      systemContext: 'Layer 03 • Scale Layer',
      nextModule: { slug: 'm5-conversion-engineering', name: 'M5: Rapid Conversion & Sovereign Storefront' },
      prevModule: { slug: 'm3-strategic-pricing', name: 'M3: Strategic Value Pricing & 65%+ Margin' },
      sections: [
        { number: '01', title: 'Meta DLRM & AL-CAT Creative Probes', desc: 'Consolidate into Broad 1-CBO campaigns where distinct visual hooks let recommendation models find high-intent buyers.' },
        { number: '02', title: 'Persuasion Knowledge & Creator Trust', desc: 'Bypass ad blindness by distributing authentic proof through whitelisted creator identities (Partnership Ads).' },
        { number: '03', title: '3-Second Hook Pattern Vault', desc: 'Systematize cognitive pattern interrupts, torture tests, and side-by-side contrasts to compress CPA at scale.' },
      ],
      faqs: [
        {
          question: 'Why does Broad 1-CBO outperform slicing 20 narrow interest ad sets in Meta Andromeda auctions?',
          answer: 'Deep learning retrieval models evaluate billions of live behavioral signals; fragmenting budgets across narrow interest groups starves auction liquidity. Consolidating into Broad 1-CBO lets high-contrast creative hooks act as retrieval probes so the model finds high-intent buyers efficiently.',
        },
        {
          question: 'How does creator whitelisting (Partnership Ads) reduce CPA by ~35% under the Persuasion Knowledge Model?',
          answer: 'Buyers instantly activate skepticism toward cold brand ads. Distributing raw demonstrations through trusted creator handles leverages parasocial familiarity to disarm ad blindness, raising 3-second thumbstop rates and cutting incremental CPA.',
        },
        {
          question: 'What creative hook patterns drive scalable acquisition inside M4?',
          answer: 'M4 prioritizes 0-to-3-second visual pattern interrupts, destructive torture tests, and side-by-side product contrasts governed by profit-on-ad-spend (POAS) thresholds rather than empty view-through vanity metrics.',
        },
      ],
    },
    {
      slug: 'm5-conversion-engineering',
      id: 'M5',
      title: 'M5 Rapid Conversion Science: Sub-Second Speed & 100px Proof Mesh',
      seoTitle: 'M5 Conversion Engineering: <1s LCP & 100px Proof (+42% CVR)',
      seoDescription: 'Lift ecommerce CVR by ~42% and beat 70.2% cart abandonment with MECLABS clarity, <1.0s Core Web Vitals, 100px near-CTA trust proof, and Schema.org AEO.',
      description: 'Make human System 1 decide in 3 seconds and AI search engines recommend first. Grounded in MECLABS heuristics and Core Web Vitals.',
      systemContext: 'Layer 03 • Conversion Layer',
      nextModule: { slug: 'm6-compounding-retention', name: 'M6: Compounding Retention & Causal Lift' },
      prevModule: { slug: 'm4-algorithmic-resonance', name: 'M4: Algorithmic Resonance & Creator Whitelisting' },
      sections: [
        { number: '01', title: 'MECLABS Conversion Heuristic', desc: 'Operationalize motivation, value clarity, friction removal, and anxiety reversal across every landing scroll depth.' },
        { number: '02', title: '100px Near-CTA Evidence Cluster', desc: 'Place review proof, multi-year warranty, delivery SLA, and free-return guarantees directly beside checkout buttons.' },
        { number: '03', title: 'Core Web Vitals & Schema.org Graph', desc: 'Enforce LCP < 1.0s, INP < 100ms, CLS = 0, and clean JSON-LD entities across every product and editorial URL.' },
      ],
      faqs: [
        {
          question: 'What does the 100px near-CTA evidence cluster do to overcome 70.2% cart abandonment?',
          answer: 'Purchase anxiety peaks right before tapping Pay. Placing verified review counts, delivery SLAs, hassle-free return terms, multi-year warranties, and Apple Pay / Shop Pay Express Checkout directly within 100px of the primary CTA removes last-second hesitation.',
        },
        {
          question: 'How does M5 translate the MECLABS heuristic into above-the-fold page architecture?',
          answer: 'MECLABS demonstrates that value clarity and anxiety reduction outweigh coupon incentives. M5 enforces a 3-second above-the-fold clarity triangle stating the core job solved, proof anchor, and next action immediately on mobile screens.',
        },
        {
          question: 'Why are sub-second Core Web Vitals and Schema.org graphs built into the same conversion module?',
          answer: 'LCP < 1.0s ensures paid mobile clicks render before shoppers bounce, while clean Schema.org JSON-LD exposes unambiguous specs, pricing, and proof entities so AI answer engines recommend the storefront cleanly.',
        },
      ],
    },
    {
      slug: 'm6-compounding-retention',
      id: 'M6',
      title: 'M6 Compounding Retention: Behavioral Flows & Causal Incrementality',
      seoTitle: 'M6 Causal Retention: GeoLift Holdouts (iROAS >=1.2) & BG/NBD',
      seoDescription: 'Expose fake platform ROAS with Rubin Potential Outcomes & GeoLift holdout tests (iROAS >= 1.20, MER 3.5-5.0), Wharton BG/NBD scoring, and 6 adaptive flows.',
      description: 'Automate high-margin repeat revenue and measure true incremental lift via Reforge retention loops, BG/NBD modeling, and Rubin Causal Holdouts.',
      systemContext: 'Layer 04 • Compounding Layer',
      nextModule: null,
      prevModule: { slug: 'm5-conversion-engineering', name: 'M5: Rapid Conversion & Sovereign Storefront' },
      sections: [
        { number: '01', title: 'Donald Rubin Geo-Lift Holdout Tests', desc: 'Strip out organic cannibalization illusions to measure true incremental ROAS (iROAS >= 1.20) and net profit.' },
        { number: '02', title: 'Wharton BG/NBD P(Alive) Scoring', desc: 'Predict customer alive probability and repurchase cadence before churn hardens into permanent defection.' },
        { number: '03', title: 'Six Adaptive Flows & Domain Reputation', desc: 'Drive 50%–70% of CRM profit from automated event flows under strict SPF/DKIM/DMARC deliverability governance.' },
      ],
      faqs: [
        {
          question: 'Why does M6 replace platform ROAS reporting with Rubin GeoLift holdout experiments?',
          answer: 'Platform dashboards routinely claim credit for repeat customers and branded searchers who would convert organically. By comparing holdout control regions against counterfactual baselines, GeoLift isolates true incremental ROAS (target iROAS >= 1.20) alongside storewide MER (3.5–5.0).',
        },
        {
          question: 'How does Wharton’s BG/NBD model improve customer retention efficiency?',
          answer: 'BG/NBD computes each buyer’s posterior P(Alive) probability from recency and purchase frequency, triggering timely replenishment or win-back interventions before valuable cohorts silently churn—without spamming active buyers with blanket discounts.',
        },
        {
          question: 'Why do six adaptive behavioral flows generate 50%–70% of CRM profit?',
          answer: 'Event-triggered flows across welcome, browse/cart recovery, post-purchase onboarding, replenishment, and VIP tiers deliver relevant proof at peak buyer intent while strict SPF/DKIM/DMARC authentication and <0.3% spam governance protect inbox placement.',
        },
      ],
    },
  ],
};

export function getModules(lang: Lang): ModuleDefinition[] {
  return MODULES_DATA[lang];
}
