# 中文首页 50/50 实验

实验 ID 为 `homepage_brand_story_2026q4`，初始实现基线为 `b412a17d7113797211e92160291bc048d316a09b`（PR #22 合入 `main` `@6ac3ba6d`，后续埋点与文档同步迭代以最新 `main` 为准）。A 是现有首页原组件。B 是确认后的本地候选稿，包含碎裂数字、全暗色叙事、平面中枢插画与六题自查。英文首页沿用原实现。

## 路由与发布

- 访客共享 `https://ranbrandos.com/`。Cloudflare Worker 在现有语言处理后按 50/50 分配中文首页。首次 GET 使用加密随机字节，首方 `brandos_home_exp_v1` Cookie 固定组别 30 天。
- B 从 `/qa/home-b/` 内部读取静态资源。两版 canonical 均为 `/`，实验 HTML 禁止共享缓存。原有爬虫语言直达行为保留，中文根路径的随机规则与普通访客一致。
- `/qa/home-a/` 与 `/qa/home-b/` 只供验收。两条地址不入 sitemap、不写实验 Cookie、不发送分析事件，并返回 `X-Robots-Tag: noindex`。视觉参考见 `reference-screenshots/home-zh-variant-b-desktop.jpg` 与 `reference-screenshots/home-zh-variant-b-mobile.jpg`。
- `wrangler.json` 的 `HOME_AB_ENABLED` 为 `true` 时启用实验。关闭设为 `false` 并重新部署，中文首页恢复 A。B 资产异常时也回落到 A，且不记录此次实验曝光。
- Variant B 底部 `English →` 按钮携带 `data-set-lang="en"`，确保中国大陆访客点击后写入 `ranbrandos_lang=en` Cookie 并顺利进入 `/en/`。

## 统计口径与 GA4 注册清单

- 共用现有 GA4（`G-5GBCJV3K49`）。代码不新增第三方脚本，带 GPC 或 DNT 信号的请求不注入实验埋点标识。
- 可见页面曝光后：
  - 设置 GA4 **用户属性**：`home_exp_id`（`homepage_brand_story_2026q4`）与 `home_exp_variant`（`A` | `B`），使下游 `/essays/`、`/about/` 咨询转化与 7/30 日回访会话天然绑定实验分组。
  - 发送 `experiment_impression`，携带 `experiment_id`、`variant_id`。
  - 页内点击按 `module_click`、`essay_click`、`knowledge_explore`、`home_primary_cta`（含自查结果 `#project-contact` 跳转）、`about_click`、`linkedin_click`、`consult_click` 分类；B 版自查事件（`growth_check_start`、`growth_check_complete`）作诊断。所有点击均附带 **`time_to_convert_sec`**（曝光至点击的活跃秒数，用于统计**转化时间**）、`wall_time_to_convert_sec`、`is_first_conversion`、`target_path` 与 `cta_surface`。
  - 新增 **`home_scroll_depth`**（`percent_scrolled`: `25 | 50 | 75 | 90`, `elapsed_sec`）与 **`home_dwell_summary`**（页面切后台 `visibilitychange` 或离开 `pagehide` 时按增量秒数发送 `active_dwell_sec`、`wall_dwell_sec`、`max_scroll_pct`、`dwell_bucket`、`had_conversion`、`conversion_count`、`first_conversion_sec`、`exit_reason`，防止切页重复累计，精确度量**访客停留时间**）。
- **主指标**为有效知识探索率，即同一期合格曝光访客中，至少点击一次文章详情或模块详情的比例。次指标为平均转化时间（`time_to_convert_sec`）、活跃停留时长（`active_dwell_sec`）、滚动深度、咨询意向（`consult_click` 及关联 `about_project_contact_click`）及按浏览器/用户属性口径统计的 7/30 日回访。LCP、INP 和 CLS 是性能对照项。
- **GA4 后台必须注册项**：
  - **用户作用域自定义维度（2）**：`home_exp_id`、`home_exp_variant`
  - **事件作用域自定义维度（8）**：`experiment_id`、`variant_id`、`target_path`、`cta_surface`、`dwell_bucket`、`percent_scrolled`、`is_first_conversion`、`had_conversion`
  - **事件作用域自定义指标（3）**：`time_to_convert_sec`（单位：秒 Seconds）、`active_dwell_sec`（单位：秒 Seconds）、`max_scroll_pct`（标准 Standard）
  - **关键事件（Key Events）**：建议标记 `consult_click`、`knowledge_explore`、`essay_click`、`module_click`（以及 About 页 `about_project_contact_click`、`about_career_contact_click`）

## 验收与交接

- 本地 TypeScript 校验通过，静态构建 65 页，全站 AEO 0 错误、0 警告。浏览器核对 B 桌面与移动版首屏及 `HomeExperimentTracking` 曝光/转化耗时/停留时长事件。
- 上线后需在 GA4 DebugView 与实时/探索报表中核验上述自定义维度与指标已正常入库，日查样本比例，样本不足前保留未定结论。实验结果明确后移除分流与 QA 路由，并更新 `CHANGELOG.md` 与共享架构文档。
