# VPrint

一个纯静态的个人博客 / 生活记录站。没有构建工具、没有框架、没有 CDN 依赖——克隆下来直接用任意静态服务器打开 `index.html` 就能跑。

作者：**veergdor** · 站点起点：`2026-12-03T00:00:00+08:00`（dashboard 的"已运行"计时以这个锚点为准）

---

## 快速开始

纯静态站点，任选一种：

```powershell
# 1) VS Code + Live Server 扩展（已带 .vscode/settings.json，端口 5501）
#    右键 index.html → Open with Live Server

# 2) Python
python -m http.server 8039
# 然后打开 http://127.0.0.1:8039

# 3) 直接双击 index.html 也能看，但 fetch/geolocation 在 file:// 下会受限
```

> dashboard 需要网络访问 Open-Meteo；定位被拒绝时会自动回落到默认城市（北京）。

部署：整目录扔到任意静态托管（GitHub Pages / Cloudflare Pages / 对象存储 / nginx）即可，无需任何构建步骤。

---

## 目录结构

```
vprint/
├── index.html            外壳页：左侧导航 + 打字机消息 + 右侧内容面板
├── main.html             首页内容（卡片网格 + 精选列表）
├── dashboard.html        仪表盘（天气 / 节气 / 光阴 / 博客年龄）
├── thecenology.html      技术栏目索引（Java / JS / AE / C++ / MySQL / Spring）
├── community.html        杂谈栏目索引（占位）
├── about.html            关于页（含天气数据的加工说明）
├── template.html         卡片/列表项的抄用模板
│
├── css/
│   ├── index.css             全站布局、卡片、导航、响应式断点
│   ├── bootstrap-like.css    自造的间距 / display 工具类
│   └── dashboard.css         仪表盘专用尺寸与进度条样式
│
├── js/
│   ├── index.js              外壳逻辑：面板切换 + 打字机
│   └── dashboard.js          天气链路 + 时钟 + 进度 + 节气 + 月相
│
├── lib/
│   ├── lunar-javascript@1.7.8.js   农历 / 节气库（vendored）
│   └── @aigne-moonphase.mjs        月相计算
│
├── img/
│   ├── VprintLogo.png / VprintIcon.png / veergdor-256x.png
│   ├── main.png  community.png  thecenology.png  about.png   # 导航图标
│   ├── weather/      25 张天气图标（中文文件名，含风向箭头）
│   ├── solarterms/   24 张节气图标
│   ├── moons/        8 张月相图标
│   └── pages/main/   卡片配图
│
└── pages/thecenology/
    ├── java.html  js.html  ae.html  cpp.html  mysql.html  spring.html   # 各栏目列表
    └── js-1.html      第一篇教程：用 JS 做简单的数字时钟
```

---

## 架构

### 1. 外壳 + iframe 的无框架路由

`index.html` 是一个 grid 外壳：

```
grid-template-columns: 450px 1fr      (≤865px → 310px 1fr，≤660px → 单列)
```

- 左栏 `#app`：logo、四个导航图标、打字机消息、底部关于入口
- 右栏 `.panel-right`：`<iframe id="p-r">`，默认 `./main.html`

导航点击走 `js/index.js` 的 `editPage()` 换 iframe 的 src：

| `editPage('...')` | 实际加载 |
|---|---|
| `main` | `./main.html` |
| `talks` | `./community.html` |
| `thecenology` | `./thecenology.html` |
| `about` | `./about.html` |

两个刻意的处理：

- `.panel-left` / `.panel-right` / `.mp-banner-item` 都显式 `min-width: 0` —— grid/flex 子项默认 `min-width:auto` 会被内容撑破，这一行是防溢出契约。
- `height: 100vh` 后紧跟 `height: 100dvh` —— 老浏览器回落 `vh`，iOS Safari 用 `dvh` 避免地址栏跳动。

页面模式类：`.body-index`（外壳，不滚动）、`.body-main`（内容页，可滚动）。

### 2. dashboard 的天气数据链路

`js/dashboard.js` 的取数顺序是「缓存 → 定位 → 请求 → 降级」：

```
localStorage["weatherCache"] 命中且未过期 (cacheTtl = 30 * 60 * 1000)
        └─ 命中 → 直接 render(cached.d)，不发请求
        └─ 未命中 → getLocation()
                        ├─ navigator.geolocation 成功 → 用真实经纬度
                        └─ 拒绝 / 超时 / 不支持 → defaultLocal = { lat: 39.9042, lon: 116.4074, name: "北京" }
                 → fetch Open-Meteo
                        ├─ AbortController 超时 8000ms
                        ├─ status 429 → 单独识别为限流（不当普通错误）
                        └─ 失败 → if (cached) render(cached.d)   // 回退旧数据，不白屏
                                    else      "稍后更新"
```

刷新节奏：

| 任务 | 周期 |
|---|---|
| 时钟 / 进度 / 博客年龄 `update()` | 1s |
| 节气 `setSolarTerms()` | 1h |
| 天气 `refresh()` | 30min（与 cacheTtl 一致） |
| 月相 | 1h（见「已知问题」#1） |

**数据语义修正**：气象报的是"风从哪个方向吹来"，页面上的箭头要画"吹向哪个方向"，所以

```js
windDir: Math.round(c.wind_direction_10m) + 180
```

风力等级走的是真实蒲福风界（km/h）：`1 / 5 / 11 / 19 / 28 / 38 / 49 / 61 / 74 / 88 / 102 / 117 / 133` → 0–12 级。

**进度按秒算，不按天算**：`todaySum / 86400`、`nowDaysSecSum / yearDaysSecSum`，三位小数——所以进度条在一天之内也在平滑走动，而不是每天跳一格。

### 3. 时间与历法

- **节气**：用 `lunar-javascript@1.7.8`，`Solar.fromDate().getLunar().getPrevJieQi() / getNextJieQi()`，倒计时走 `next.getSolar().subtract(today)`，图标按 `./img/solarterms/<节气名>.png` 取。
- **月相**：用 `lib/@aigne-moonphase.mjs`，纯数学零依赖。参考历元 `START_JDN = 2451550.1`（2000-01-06 18:14 UTC），朔望月 `SYNODIC_MONTH = 29.53058770576` 天，8 段相位边界 + `(1 - cos) / 2` 照度。导出 `getLunarDay / getLunarPhase / getIllumination / getPhaseInfo / getMonthPhases / toJDN / fromJDN`。
- **闰年**：`nyears % 4 === 0 && nyears % 100 !== 0 || nyears % 400 === 0` → `monthDays[1] = 29`。

取舍原则：**节气交给库（查表 + 高精度），月相使用@aigne/moonphase@1.11.0-beta.12**。

---

## 设计语言

### 自造的间距 scale

`css/bootstrap-like.css` 不是照抄 Bootstrap 的 1–5 档，而是补了半步：

```css
.mt-1 = 1rem      .mt-a1 = 0.5rem
.mt-2 = 2rem      .mt-a2 = 1.5rem
.mt-3/4/5         .mb-* .ml-* .mr-* 同构
.d-flex  .d-grid  .d-none  .d-inline  .d-inline-block  .flex-warp
```

`-a1 / -a2` 是实际排版中 1rem 太跳、0 太挤时用的中间档。

### 动效方向跟布局方向走

- 纵向卡片 `.mp-banner-item:hover` → `translateY(-15px)`
- 横向列表项 `.mp-banner-text-item:hover` → `translateX(16px)`
- 导航图标 `.pl-nav-a:hover` → `translateY(8px)`
- 风向箭头 `.db-weather-status` → `transition: transform 1s`（风向变化是"转过去"而不是瞬跳）

### 进度条自制

```css
progress { height: 16px; border-radius: 50px; overflow: hidden; }
progress::-webkit-progress-value { background: white; }
```

不引第三方组件库。

### 响应式

| 断点 | 变化 |
|---|---|
| 865px | 左栏 450 → 310，logo 换 `VprintIcon.png`，导航图标缩到 48px |
| 660px | 单列，左栏塌成 64px 顶栏；`.desktop-display` 隐藏、`.mobiel-display` 显示（关于入口位移到顶栏） |
| 1180 / 870 / 790 / 460 / 375 | 卡片宽度、正文宽度、字号微调 |

图标资源也分档：宽屏用长条 logo `VprintLogo.png`，窄屏用方图标 `VprintIcon.png`。

### 命名

栏目叫 **thecenology**（tech + technology 的私人拼法），卡片文案是"后端核心出装""前端交互核心出装"这类个人说法，导航打字机文案 `心情惬意,来杯Java吧`。这些是刻意的个人味道，不是笔误——但 `flex-warp` / `mobiel-display` / `moonsataus` / `seronds` 这类是笔误，见「已知问题」。

---

## 内容页格式

技术教程沿用固定三段式（见 `pages/thecenology/js-1.html`）：

1. **思路**：文字步骤讲清怎么做
2. **可运行 demo**：页面内直接嵌 live 实现（数字时钟真的在跑）
3. **完整代码**：`<pre>` 贴出的代码与页面实际运行的脚本一致

新文章直接抄 `template.html` 的卡片结构。dashboard 的时钟本身就是第一篇教程的来源——「自己在用的东西 → 变成内容」是这个博客的主要产出路径。

---

## 第三方数据与依赖

| 项目 | 来源 | 许可 |
|---|---|---|
| 天气数据 | [Open-Meteo.com](https://open-meteo.com/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，本项目对风向 (+180°) 与风力（等级化）做了加工 |
| 农历 / 节气 | `lib/lunar-javascript@1.7.8.js` | vendored 本地副本，无 CDN |
| 月相 | `lib/@aigne-moonphase.mjs` |app.unpkg.com/@aigne/moonphase@1.11.0-beta.12/files/dist |

dashboard 底部有署名卡片（`dashboard.html` 的 attribution 卡），`about.html` 里写明了数据加工方式。