export interface TheoryEntity {
  id: string;
  nameEn: string;
  nameZh: string;
  sameAs?: string;
  originator?: string;
}

export interface PrimaryCitation {
  name: string;
  author: string;
  year: string;
  url: string;
}

export interface ModuleAeoProfile {
  theories: TheoryEntity[];
  citations: PrimaryCitation[];
  complementaryModules: string[];
}

export const THEORY_ENTITIES: Record<string, TheoryEntity> = {
  cbbe: {
    id: 'cbbe',
    nameEn: 'Customer-Based Brand Equity (CBBE)',
    nameZh: '凯勒基于顾客的品牌资产模型 (CBBE)',
    sameAs: 'https://en.wikipedia.org/wiki/Brand_equity',
    originator: 'Kevin Lane Keller',
  },
  ceps: {
    id: 'ceps',
    nameEn: 'Mental Availability & Category Entry Points (CEPs)',
    nameZh: '心智显著性与品类进入点 (CEPs)',
    sameAs: 'https://www.marketingscience.info/',
    originator: 'Byron Sharp & Jenni Romaniuk (Ehrenberg-Bass Institute)',
  },
  dbas: {
    id: 'dbas',
    nameEn: 'Distinctive Brand Assets (DBAs)',
    nameZh: '独特品牌资产 (DBAs)',
    sameAs: 'https://www.jenniromaniuk.com/',
    originator: 'Jenni Romaniuk & Byron Sharp',
  },
  jtbd: {
    id: 'jtbd',
    nameEn: 'Jobs-to-be-Done (JTBD) Theory',
    nameZh: '待办任务理论 (Jobs-to-be-Done)',
    sameAs: 'https://hbr.org/2016/09/know-your-customers-jobs-to-be-done',
    originator: 'Clayton M. Christensen & Bob Moesta',
  },
  costlySignaling: {
    id: 'costlySignaling',
    nameEn: 'Spence Costly Signaling & Separating Equilibrium',
    nameZh: '斯宾塞昂贵信号理论与分离均衡',
    sameAs: 'https://en.wikipedia.org/wiki/Signalling_(economics)',
    originator: 'A. Michael Spence (Nobel Laureate, 2001)',
  },
  lemons: {
    id: 'lemons',
    nameEn: 'Information Asymmetry & Market for Lemons',
    nameZh: '信息不对称与柠檬市场理论',
    sameAs: 'https://en.wikipedia.org/wiki/The_Market_for_Lemons',
    originator: 'George A. Akerlof (Nobel Laureate, 2001)',
  },
  priceWaterfall: {
    id: 'priceWaterfall',
    nameEn: 'Pocket Price Waterfall & Value-Based Pricing',
    nameZh: '口袋价格瀑布与战略价值定价',
    sameAs: 'https://hbr.org/1992/09/managing-price-gaining-profit',
    originator: 'Michael V. Marn, Robert L. Rosiello & Hermann Simon',
  },
  tce: {
    id: 'tce',
    nameEn: 'Transaction Cost Economics (TCE)',
    nameZh: '交易成本经济学 (Transaction Cost Economics)',
    sameAs: 'https://en.wikipedia.org/wiki/Transaction_cost',
    originator: 'Ronald Coase & Oliver E. Williamson',
  },
  prospectTheory: {
    id: 'prospectTheory',
    nameEn: 'Prospect Theory & Mental Accounting',
    nameZh: '前景理论与心理账户',
    sameAs: 'https://en.wikipedia.org/wiki/Prospect_theory',
    originator: 'Daniel Kahneman, Amos Tversky & Richard H. Thaler',
  },
  andromeda: {
    id: 'andromeda',
    nameEn: 'Algorithmic Ads Retrieval (Meta Andromeda) & Persuasion Knowledge Model',
    nameZh: '算法广告检索引擎 (Andromeda) 与说服知识模型 (PKM)',
    sameAs: 'https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/',
    originator: 'Meta AI Engineering; Friestad & Wright',
  },
  meclabs: {
    id: 'meclabs',
    nameEn: 'MECLABS Conversion Heuristic & Core Web Vitals',
    nameZh: 'MECLABS 转化启发式方程与 Core Web Vitals',
    sameAs: 'https://web.dev/articles/vitals',
    originator: 'Flint McGlaughlin & Google Web Performance',
  },
  causalLift: {
    id: 'causalLift',
    nameEn: 'Rubin Potential Outcomes & Synthetic Control GeoLift',
    nameZh: '鲁宾潜在因果推断与合成控制 GeoLift 实验',
    sameAs: 'https://facebookincubator.github.io/GeoLift/',
    originator: 'Donald B. Rubin & Meta Marketing Science',
  },
  bgnbd: {
    id: 'bgnbd',
    nameEn: 'BG/NBD Customer Lifetime Value & Retention Economics',
    nameZh: 'BG/NBD 客户存活概率模型与复利留存经济学',
    sameAs: 'https://doi.org/10.1287/mksc.1040.0098',
    originator: 'Peter S. Fader, Bruce G. S. Hardie & Ka Lok Lee',
  },
  aeo: {
    id: 'aeo',
    nameEn: 'Answer Engine Optimization (AEO) & Agentic Commerce',
    nameZh: 'AI 答案引擎优化 (AEO) 与代理式商业',
    sameAs: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data',
    originator: 'BrandOS Lab™ & Schema.org Standards',
  },
};

export const PRIMARY_CITATIONS: Record<string, PrimaryCitation> = {
  keller1993: {
    name: 'Conceptualizing, Measuring, and Managing Customer-Based Brand Equity',
    author: 'Kevin Lane Keller',
    year: '1993',
    url: 'https://doi.org/10.1177/002224299305700101',
  },
  ailawadi2003: {
    name: 'Revenue Premium as an Outcome Measure of Brand Equity',
    author: 'Kusum L. Ailawadi, Donald R. Lehmann & Scott A. Neslin',
    year: '2003',
    url: 'https://doi.org/10.1509/jmkg.67.4.1.18688',
  },
  sharp2010: {
    name: 'How Brands Grow: What Marketers Don’t Know',
    author: 'Byron Sharp (Ehrenberg-Bass Institute)',
    year: '2010',
    url: 'https://www.marketingscience.info/how-brands-grow/',
  },
  christensen2016: {
    name: 'Know Your Customers’ “Jobs to Be Done”',
    author: 'Clayton M. Christensen, Taddy Hall, Karen Dillon & David S. Duncan',
    year: '2016',
    url: 'https://hbr.org/2016/09/know-your-customers-jobs-to-be-done',
  },
  spence1973: {
    name: 'Job Market Signaling',
    author: 'Michael Spence',
    year: '1973',
    url: 'https://academic.oup.com/qje/article-abstract/87/3/355/1885035',
  },
  akerlof1970: {
    name: 'The Market for "Lemons": Quality Uncertainty and the Market Mechanism',
    author: 'George A. Akerlof',
    year: '1970',
    url: 'https://doi.org/10.2307/1879431',
  },
  kantarBrandZ: {
    name: 'Meaningful Difference & Pricing Power (BrandZ Global Evidence)',
    author: 'Kantar',
    year: '2025',
    url: 'https://www.kantar.com/inspiration/brands/the-unseen-armour-how-pricing-power-shields-brands-in-trade-wars',
  },
  marn1992: {
    name: 'Managing Price, Gaining Profit',
    author: 'Michael V. Marn & Robert L. Rosiello',
    year: '1992',
    url: 'https://hbr.org/1992/09/managing-price-gaining-profit',
  },
  coase1937: {
    name: 'The Nature of the Firm',
    author: 'R. H. Coase',
    year: '1937',
    url: 'https://doi.org/10.1111/j.1468-0335.1937.tb00002.x',
  },
  metaAndromeda: {
    name: 'Meta Andromeda: Supercharging Advantage+ Automation With Next-Gen Personalized Ads Retrieval',
    author: 'Meta Engineering',
    year: '2024',
    url: 'https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/',
  },
  baymardCart: {
    name: 'Cart Abandonment Rate Statistics',
    author: 'Baymard Institute',
    year: '2026',
    url: 'https://baymard.com/lists/cart-abandonment-rate',
  },
  ftcReviewsRule: {
    name: '16 CFR Part 465: Trade Regulation Rule on the Use of Consumer Reviews and Testimonials',
    author: 'U.S. Federal Trade Commission',
    year: '2024',
    url: 'https://www.ecfr.gov/current/title-16/part-465',
  },
  blake2015: {
    name: 'Consumer Heterogeneity and Paid Search Effectiveness: A Large-Scale Field Experiment',
    author: 'Thomas Blake, Chris Nosko & Steven Tadelis',
    year: '2015',
    url: 'https://doi.org/10.3982/ecta12423',
  },
  fader2005: {
    name: '"Counting Your Customers" the Easy Way: An Alternative to the Pareto/NBD Model',
    author: 'Peter S. Fader, Bruce G. S. Hardie & Ka Lok Lee',
    year: '2005',
    url: 'https://doi.org/10.1287/mksc.1040.0098',
  },
  metaGeoLift: {
    name: 'GeoLift: An End-to-End Geo-Experimental Methodology Using Synthetic Control Methods',
    author: 'Meta Marketing Science',
    year: '2025',
    url: 'https://facebookincubator.github.io/GeoLift/',
  },
  reichheld2003: {
    name: 'The One Number You Need to Grow',
    author: 'Frederick F. Reichheld (Bain & Company)',
    year: '2003',
    url: 'https://hbr.org/2003/12/the-one-number-you-need-to-grow',
  },
  sparktoroZeroClick: {
    name: '2024 Zero-Click Search Study',
    author: 'SparkToro & Datos',
    year: '2024',
    url: 'https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/',
  },
};

export const MODULE_AEO_MAP: Record<string, ModuleAeoProfile> = {
  BrandOS: {
    theories: [THEORY_ENTITIES.cbbe, THEORY_ENTITIES.ceps, THEORY_ENTITIES.costlySignaling, THEORY_ENTITIES.causalLift],
    citations: [PRIMARY_CITATIONS.keller1993, PRIMARY_CITATIONS.sharp2010, PRIMARY_CITATIONS.spence1973, PRIMARY_CITATIONS.reichheld2003],
    complementaryModules: ['M1', 'M2', 'M3', 'M6'],
  },
  M1: {
    theories: [THEORY_ENTITIES.ceps, THEORY_ENTITIES.jtbd, THEORY_ENTITIES.cbbe, THEORY_ENTITIES.aeo],
    citations: [PRIMARY_CITATIONS.sharp2010, PRIMARY_CITATIONS.christensen2016, PRIMARY_CITATIONS.keller1993, PRIMARY_CITATIONS.ailawadi2003, PRIMARY_CITATIONS.sparktoroZeroClick],
    complementaryModules: ['BrandOS', 'M2', 'M4'],
  },
  M2: {
    theories: [THEORY_ENTITIES.costlySignaling, THEORY_ENTITIES.lemons, THEORY_ENTITIES.dbas],
    citations: [PRIMARY_CITATIONS.spence1973, PRIMARY_CITATIONS.akerlof1970, PRIMARY_CITATIONS.kantarBrandZ, PRIMARY_CITATIONS.sharp2010, PRIMARY_CITATIONS.ftcReviewsRule],
    complementaryModules: ['M1', 'M3', 'M5'],
  },
  M3: {
    theories: [THEORY_ENTITIES.priceWaterfall, THEORY_ENTITIES.tce, THEORY_ENTITIES.prospectTheory],
    citations: [PRIMARY_CITATIONS.marn1992, PRIMARY_CITATIONS.coase1937, PRIMARY_CITATIONS.kantarBrandZ],
    complementaryModules: ['M2', 'M6', 'Growth'],
  },
  M4: {
    theories: [THEORY_ENTITIES.andromeda, THEORY_ENTITIES.dbas, THEORY_ENTITIES.causalLift],
    citations: [PRIMARY_CITATIONS.metaAndromeda, PRIMARY_CITATIONS.metaGeoLift, PRIMARY_CITATIONS.sharp2010],
    complementaryModules: ['M1', 'M2', 'M5', 'M6'],
  },
  M5: {
    theories: [THEORY_ENTITIES.meclabs, THEORY_ENTITIES.prospectTheory, THEORY_ENTITIES.aeo],
    citations: [PRIMARY_CITATIONS.baymardCart, PRIMARY_CITATIONS.ftcReviewsRule, PRIMARY_CITATIONS.spence1973],
    complementaryModules: ['M2', 'M4', 'M6'],
  },
  M6: {
    theories: [THEORY_ENTITIES.causalLift, THEORY_ENTITIES.bgnbd, THEORY_ENTITIES.priceWaterfall],
    citations: [PRIMARY_CITATIONS.blake2015, PRIMARY_CITATIONS.metaGeoLift, PRIMARY_CITATIONS.fader2005, PRIMARY_CITATIONS.reichheld2003],
    complementaryModules: ['M3', 'M4', 'Growth'],
  },
  Dispatch: {
    theories: [THEORY_ENTITIES.aeo, THEORY_ENTITIES.priceWaterfall, THEORY_ENTITIES.causalLift],
    citations: [PRIMARY_CITATIONS.sparktoroZeroClick, PRIMARY_CITATIONS.baymardCart, PRIMARY_CITATIONS.marn1992],
    complementaryModules: ['M1', 'M3', 'M5', 'M6'],
  },
  Growth: {
    theories: [THEORY_ENTITIES.priceWaterfall, THEORY_ENTITIES.causalLift, THEORY_ENTITIES.ceps, THEORY_ENTITIES.tce],
    citations: [PRIMARY_CITATIONS.marn1992, PRIMARY_CITATIONS.blake2015, PRIMARY_CITATIONS.metaGeoLift, PRIMARY_CITATIONS.reichheld2003],
    complementaryModules: ['BrandOS', 'M3', 'M5', 'M6'],
  },
};

export const MODULE_ROUTE_META: Record<
  string,
  { slug: string; titleZh: string; titleEn: string }
> = {
  M1: {
    slug: 'm1-brand-foundations',
    titleZh: 'M1 勘测心智：CEPs 与 JTBD 需求工程',
    titleEn: 'M1 Demand Radar: CEPs & JTBD Engineering',
  },
  M2: {
    slug: 'm2-behavioral-science',
    titleZh: 'M2 信任质押：昂贵信号与 DBA 品牌资产',
    titleEn: 'M2 Unfakeable Trust: Costly Signaling & DBAs',
  },
  M3: {
    slug: 'm3-strategic-pricing',
    titleZh: 'M3 价值定价：价格瀑布与 65%+ 战略毛利',
    titleEn: 'M3 Strategic Value Pricing: 65%+ Margin Engine',
  },
  M4: {
    slug: 'm4-algorithmic-resonance',
    titleZh: 'M4 算法共振：素材定向与创作者白标授权',
    titleEn: 'M4 Algorithmic Resonance: Creative & Whitelisting',
  },
  M5: {
    slug: 'm5-conversion-engineering',
    titleZh: 'M5 极速转化：近地证据链与选择架构',
    titleEn: 'M5 Rapid Conversion: Choice Architecture & Speed',
  },
  M6: {
    slug: 'm6-compounding-retention',
    titleZh: 'M6 复利留存：因果增量 GeoLift 与 BG/NBD',
    titleEn: 'M6 Compounding Retention: GeoLift & BG/NBD',
  },
};
