import type { Lang } from '../utils/i18n';

export const FEATURED_GROWTH_SLUG = 'positioning-channels-brand-extension-nike-on-lego';

type LocalizedText = Record<Lang, string>;

interface ArchiveCopy {
  title: LocalizedText;
  headline?: LocalizedText;
  topic?: LocalizedText;
}

// Keys are shared by both locales. New essays can use their full title until edited here.
export const archiveCopy: Partial<Record<string, ArchiveCopy>> = {
  'zero-to-one-brand-framework-architecture': {
    title: {
      zh: '从 0 到 1 搭建出海品牌框架：一笔订单后留下了什么？',
      en: 'Building a brand from 0 to 1: What remains after an order?',
    },
  },
  'weekly-dispatch-2026-12-w4-roas-illusion-seeding-ai-metrics': {
    title: {
      zh: '寄出 100 份样品，卖了 80 单，下一批还寄吗？',
      en: 'Would you send another 100 samples for 80 orders?',
    },
    headline: { zh: '寄出 100 份样品，\n卖了 80 单，还寄吗？', en: '100 samples, 80 orders.\nWould you send more?' },
    topic: { zh: '达人寄样', en: 'Creator seeding' },
  },
  'weekly-dispatch-2026-12-w3-ai-visibility-dark-traffic-margins': {
    title: {
      zh: '买下 AI 引用后，品牌还漏掉了多少匿名流量？',
      en: 'How much AI referral traffic goes untracked?',
    },
  },
  'weekly-dispatch-2026-12-w2-ai-decision-retention-illusions': {
    title: {
      zh: 'AI 订单翻百倍，为什么真正自主结账的还不到 0.5%？',
      en: 'AI orders surged. Why is autonomous checkout still under 0.5%?',
    },
  },
  'amazon-dtc-big-box-transaction-cost-economics': {
    title: {
      zh: '同样卖 100 美元，Amazon、独立站和美国商超谁留下的毛利多？',
      en: 'Who keeps more of a $100 sale? Amazon, DTC and big-box retail',
    },
  },
  'brand-differentiation-vs-distinctiveness-dba-science': {
    title: {
      zh: '从纯果乐换包装看，认出品牌和愿意多付钱差在哪？',
      en: 'Tropicana’s redesign and the gap between recognition and pricing power',
    },
  },
  'information-asymmetry-costly-signaling-us-brand-trust': {
    title: {
      zh: '美国买家凭什么相信你的质保承诺？看 YETI 和 Anker 的做法',
      en: 'Why should buyers trust a warranty? Lessons from YETI and Anker',
    },
  },
  'weekly-dispatch-2026-12-w1-ai-orders-unit-economics': {
    title: {
      zh: 'Shopify 黑五销售额大涨，为什么一些亚马逊卖家只多卖了 1.5%？',
      en: 'Why did units rise just 1.5% for a sample of Amazon sellers as Shopify surged?',
    },
  },
  'cbbe-brand-equity-model-us-legacy-vs-china-global-brands': {
    title: {
      zh: 'CBBE 品牌资产模型：顾客为什么买你，下次还会选你吗？',
      en: 'Keller’s CBBE model: Why would a customer choose you twice?',
    },
  },
  'weekly-dispatch-2026-11-w5-ai-pricing-conversion-margin': {
    title: {
      zh: 'AI 导流增长 127%，为什么购物测试还有 42.8% 失败？',
      en: 'AI referrals rose 127%. Why did 42.8% of shopping tests fail?',
    },
  },
  'team-incentives-ai-boundaries-sharkninja-starbucks': {
    title: {
      zh: '招来一位「全能总监」，为什么反而把品牌做散了？',
      en: 'Why hiring an all-in-one marketing director can dilute a brand',
    },
  },
  'experience-inventory-cash-flow-starbucks-amazon-walmart': {
    title: {
      zh: '从星巴克到沃尔玛，爆单如何拖垮体验和现金流？',
      en: 'How a surge in orders can hurt service and cash flow',
    },
  },
  'roas-illusion-retail-media-incrementality-amazon-walmart-bestbuy': {
    title: {
      zh: '广告后台 ROAS 翻倍，为什么公司账上没多一分钱？',
      en: 'Your ad ROAS doubled. Why didn’t your bank balance grow?',
    },
  },
  'customer-value-tiered-pricing-costco-duolingo-apple': {
    title: {
      zh: 'Costco、多邻国和苹果，怎么算清老客的价值？',
      en: 'How Costco, Duolingo and Apple value repeat customers',
    },
  },
  'positioning-channels-brand-extension-nike-on-lego': {
    title: {
      zh: '同样卖跑鞋，为什么 Nike 直营下滑，On 却主动限制铺货？',
      en: 'Why On held back wholesale as Nike’s direct sales slipped',
    },
    headline: { zh: '同样卖跑鞋，为什么\nOn 主动限制铺货？', en: 'Why does On limit\nwholesale distribution?' },
    topic: { zh: 'Nike × On Running', en: 'Nike × On Running' },
  },
  'five-gears-of-brand-growth': {
    title: {
      zh: '广告越投越猛，生意却越做越累？拆解品牌增长的五个齿轮',
      en: 'Five reasons more ad spending can leave less profit',
    },
  },
  'weekly-dispatch-2026-11-w4-full-price-agentic-access': {
    title: {
      zh: '黑五给顾客打八折，为什么却把 AI 购物助手挡在门外？',
      en: 'Black Friday discounts and the checkout barriers facing AI shoppers',
    },
  },
  'weekly-dispatch-2026-11-w3-brand-ai-commerce': {
    title: {
      zh: 'ChatGPT 开始代付结账，品牌如何守住定价权？',
      en: 'How to protect pricing power when ChatGPT helps shoppers check out',
    },
  },
  'compounding-retention-causal-incrementality-lab': {
    title: {
      zh: '老客复购有多少来自广告？用 GeoLift 测增量',
      en: 'Which repeat sales did your ads generate? A GeoLift test',
    },
  },
  'behavioral-economics-choice-architecture-modern-cases': {
    title: {
      zh: '倒计时、隐藏运费与转化率，购物流程该怎么改？',
      en: 'Countdowns, hidden fees and better checkout design',
    },
  },
  'algorithmic-resonance-creative-targeting-whitelisting': {
    title: {
      zh: 'Meta Andromeda 如何改变广告定向和素材选择？',
      en: 'How Meta Andromeda changes ad targeting and creative strategy',
    },
  },
  'strategic-value-pricing-pocket-margin-engineering': {
    title: {
      zh: '打完折到底赚了多少？用价格瀑布算清一单毛利',
      en: 'The price waterfall: What’s left after discounts and costs?',
    },
  },
  'brave-brand-framework-modern-cases': {
    title: {
      zh: 'B.R.A.V.E. 品牌框架：声量有了，溢价从哪来？',
      en: 'The B.R.A.V.E. framework: Will attention translate into a premium?',
    },
  },
  'demand-radar-ceps-jtbd-mental-availability': {
    title: {
      zh: '顾客准备购买时，怎样让他们先想起你的品牌？',
      en: 'How to come to mind when customers are ready to buy',
    },
  },
};
