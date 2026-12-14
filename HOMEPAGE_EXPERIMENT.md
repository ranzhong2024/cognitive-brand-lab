# 中文首页 50/50 实验

实验 ID 为 `homepage_brand_story_2026q4`，基线为 `b412a17d7113797211e92160291bc048d316a09b`。A 是现有首页原组件。B 是确认后的本地候选稿，包含碎裂数字、全暗色叙事、平面中枢插画与六题自查。英文首页沿用原实现。

## 路由与发布

- 访客共享 `https://ranbrandos.com/`。Cloudflare Worker 在现有语言处理后按 50/50 分配中文首页。首次 GET 使用加密随机字节，首方 `brandos_home_exp_v1` Cookie 固定组别 30 天。
- B 从 `/qa/home-b/` 内部读取静态资源。两版 canonical 均为 `/`，实验 HTML 禁止共享缓存。原有爬虫语言直达行为保留，中文根路径的随机规则与普通访客一致。
- `/qa/home-a/` 与 `/qa/home-b/` 只供验收。两条地址不入 sitemap、不写实验 Cookie、不发送分析事件，并返回 `X-Robots-Tag: noindex`。视觉参考见 `reference-screenshots/home-zh-variant-b-desktop.jpg` 与 `reference-screenshots/home-zh-variant-b-mobile.jpg`。
- `wrangler.json` 的 `HOME_AB_ENABLED` 为 `true` 时启用实验。关闭设为 `false` 并重新部署，中文首页恢复 A。B 资产异常时也回落到 A，且不记录此次实验曝光。

## 统计口径

- 共用现有 GA4。可见页面曝光后发送 `experiment_impression`，携带 `experiment_id`、`variant_id`。页内点击按 `module_click`、`essay_click`、`knowledge_explore`、`home_primary_cta`、`about_click`、`linkedin_click`、`consult_click` 分类。B 版自查事件仅作诊断。代码不新增第三方脚本，带 GPC 或 DNT 信号的请求不注入实验埋点标识。
- **主指标**为有效知识探索率，即同一期合格曝光访客中，至少点击一次文章详情或模块详情的比例。咨询点击记录意向，实际咨询成功需有可核实结果。次指标为研究深度、咨询意向及按浏览器口径统计的 7/30 日回访。LCP、INP 和 CLS 是性能对照项。
- 启动前在 GA4 注册事件级维度 `experiment_id` 与 `variant_id`，核对 DebugView、分析同意配置和内部流量排除规则。回访按首次曝光队列比较。先定基线、最小可检测差异、样本量和最短完整观察周期。日查样本比例。没有足够样本时保留未定结论。

## 验收与交接

- 本地 TypeScript 校验通过，静态构建 65 页，全站 AEO 0 错误、0 警告。浏览器核对 B 桌面与移动版首屏。Worker 模拟覆盖两组、Cookie 固定、缓存、语言、QA、隐私信号、关停及 B 资产缺失回退。
- 合并和上线前请确认 GA4 维度与同意状态。发布后验证 `/` 的响应 Cookie、两个 QA 页面、`/en/` 和生产 GA4 事件。实验结果明确后移除分流与 QA 路由，并更新 `CHANGELOG.md`。
