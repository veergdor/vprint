# VPrint · 功能说明（VPrint-Dashboard / VPrint-Pomodoro）

纯静态前端项目，HTML + CSS + 原生 JavaScript，**无构建、无框架、无包管理器**。
本 README 只讲两个成品功能：**VPrint-Dashboard**（仪表盘）和 **VPrint-Pomodoro**（番茄钟）。

---

## 0. 代码归属边界（先看这个）

| 目录 | 归属 | 说明 |
|---|---|---|
| `js/` | **本人原创** | 全部功能逻辑：`index.js` 46 行、`dashboard.js` 313 行、`vpomodoro.js` 235 行 |
| `css/` | **本人原创** | `index.css` 346 行（布局与响应式）、`bootstrap-like.css` 110 行（自写工具类，不是 Bootstrap）、`dashboard.css` 50 行、`vpomodor.css` 54 行 |
| `img/` `audio/` | 本人整理的素材 | 24 张节气图标（`img/solarterms/`）、30 张天气图标（`img/weather/`：16 张天况 + 10 张指标 + 4 张通用 UI）、8 张月相图标（`img/moons/`）、9 个番茄钟控制图标（`img/pomodoro/`）、2 个提示音 mp3 |
| `lib/` | **第三方库，非本人编写** | `lunar-javascript@1.7.8.js`（8539 行，节气/农历计算，vendored 原样引入）；`@aigne-moonphase.mjs`（117 行，月相计算） |
| `pages/` | 内容页 | 博客正文页 |

`.gitattributes` 里已声明 `lib/** linguist-vendored`，所以 GitHub 的语言统计**不会**把第三方库计入，仓库语言占比反映的是自己写的 HTML/CSS/JS。

> 一句话：**功能逻辑没有一行来自第三方**，第三方只负责"节气"和"月相"两个天文计算。

---

## 1. 本地运行

需要 **HTTP 服务**打开，不要双击 `index.html`（原因见 §4）。

```bash
# 方式一：VS Code Live Server（.vscode/settings.json 已配好端口 5501）
# 方式二：任意静态服务器
python -m http.server 8080
npx serve .
```

- 入口：`index.html`（左侧导航 + 右侧内容面板）
- 直达：`dashboard.html`、`vpomodoro.html`（独立可访问，但没有左侧导航）

依赖：现代浏览器（Chrome / Edge / Firefox 近两年版本）。无需 API Key —— 天气接口是免密钥的 Open-Meteo。

---

## 2. VPrint-Dashboard 仪表盘

页面：`dashboard.html` · 逻辑：`js/dashboard.js` · 样式：`css/dashboard.css`

### 2.1 卡片一览

| 卡片 | 内容 | 刷新频率 | 相关 DOM |
|---|---|---|---|
| 日期时间 | 年-月-日-星期 / 时:分:秒 | 1 s | `#years #months #date #days #hour #minutes #seronds` |
| 今日 / 今年进度 | 百分比 + `<progress>` 条（3 位小数） | 1 s | `#today-progress` `#years-progress` |
| 节气 | 当前节气、下一节气、剩余天数 + 节气图标 | 1 h | `#nowsolar #nextsolar #nextsolardays #solarticons` |
| 天气 A | 气温、天气描述、地点 + 128px 天气图标 | 30 min | `#temp #desc #city #weathericon` |
| 天气 B | 体感温度、风力等级、阵风 + **旋转风向箭头** | 30 min | `#feeltemp #windlevel #gust #wind-icon` |
| 天气 C | 湿度、降水量、日出/日落状态 + **月相图标** | 30 min | `#humidity #precipitation #day-status #day-status-next-time #moonicon` |
| 数据来源 | Open-Meteo + CC BY 4.0 署名 | — | `dashboard.html:123-135` |
| 站点运行时长 | 距 `2026-12-03 00:00 (+08:00)` 的天/时/分/秒 | 1 s | `#nowrunningtimes-dayhours` `#nowrunningtimes-minsecs` |

### 2.2 天气模块

数据源 **Open-Meteo Forecast API**（免密钥、CC BY 4.0）：

```
GET https://api.open-meteo.com/v1/forecast
    ?latitude={lat}&longitude={lon}
    &current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,
             weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m
    &wind_speed_unit=kmh
    &daily=sunrise,sunset,precipitation_sum
    &timezone=auto
```
请求构造：`js/dashboard.js:62-68`

这套模块做了 5 件工程上的事（`js/dashboard.js:39-139`）：

1. **本地缓存优先** — `localStorage` key `weatherCache`，TTL 30 分钟（`dashboard.js:35-36`）。命中直接渲染，不打网络。
2. **失败降级到旧缓存** — 请求出错时若有过期/旧数据，仍然渲染旧值而不是报错（`dashboard.js:110`）。
3. **8 秒硬超时** — `AbortController`（`dashboard.js:70-72`）；单独识别 `429` 限流（`dashboard.js:75`）。
4. **失败重试退避** — 最多 3 次，间隔 `3000 + 3000*(3-剩余次数)`（`dashboard.js:3`、`:112-118`）。
5. **定位失败降级默认城市** — 默认 `北京 39.9042, 116.4074`（`dashboard.js:4`、`:191`）。

**坐标与权限**：用 `navigator.geolocation`，保留 4 位小数、`timeout 5000ms`、`maximumAge 30min`、`enableHighAccuracy:false`（`dashboard.js:183-195`）。浏览器会弹定位授权；拒绝授权不会崩，自动换成北京。

**对原始数据做的两处加工**（`about.html:25` 也有说明）：

- **风向 +180°**（`dashboard.js:97`）：Open-Meteo 的 `wind_direction_10m` 是"风从哪来"，而页面箭头画的是"风吹向哪"，所以整体加 180。
- **风速 → 风力等级**：`windToLevel()`（`dashboard.js:140-181`）按标准 km/h 区间换算 0–12 级（≤1 → 0 级，≤5 → 1 级 … ≤133 → 12 级，超过记 `12+`）。

**天气码翻译**：`WMO` 表把 WMO 天气码译成中文（`dashboard.js:5-11`），`WMOICONS` 表映射到本地图标（`dashboard.js:24-33`）。图标是 `img/weather/` 下的中文文件名。

### 2.3 节气模块

第三方 `lunar-javascript@1.7.8`（`lib/`）提供 `Solar.fromDate().getLunar()`：

```js
// js/dashboard.js:287-297
const lunar = Solar.fromDate(new Date()).getLunar();
const prev  = lunar.getPrevJieQi();   // 当前节气
const next  = lunar.getNextJieQi();   // 下一节气
const days  = next.getSolar().subtract(Solar.fromDate(new Date()));  // 剩余天数
solarticons.src = "./img/solarterms/" + prev + ".png";   // 按节气名取图标
```
每小时刷新一次（`dashboard.js:311`）。24 个节气图标齐全，位于 `img/solarterms/`。

### 2.4 月相模块

第三方 `@aigne-moonphase.mjs`（`lib/`，纯数学：儒略日 + 29.53058770576 会合周期 + 相位边界表）：

```html
<!-- dashboard.html:156-161 -->
<script type="module" defer>
  import { getPhaseInfo } from "./lib/@aigne-moonphase.mjs";
  const info = getPhaseInfo(new Date());
  setMoonIcon(info.phase);
</script>
```
`phase` → `moonsataus` 映射表（`dashboard.js:14-23`）→ `img/moons/*.png` 共 8 张。

### 2.5 进度计算

- **今日已过** = `(时*3600 + 分*60 + 秒) / 86400`（`dashboard.js:224-226`）
- **今年已过** = 年内已过秒数 / 全年秒数，闰年判断后调整 2 月天数（`dashboard.js:227-238`、`getDaysSum` `:274-282`）

---

## 3. VPrint-Pomodoro 番茄钟

页面：`vpomodoro.html` · 逻辑：`js/vpomodoro.js` · 样式：`css/vpomodor.css`

### 3.1 参数与上下限

| 参数 | 默认 | 范围 | 定义位置 |
|---|---|---|---|
| 专注时长 | 25 min | **1 – 60 min** | `vpomodoro.js:1`，夹取在 `:51-73` |
| 休息时长 | 5 min | **1 – 60 min** | `vpomodoro.js:12`，夹取在 `:75-94` |
| 调整步进 | ±1 / ±5 min | — | `vpomodoro.html:47-87` 四个按钮 |
| 大循环 | 每 **4** 个番茄一次大休息 | 固定 | `vpomodoro.js:153-155` |
| 大休息时长 | `180 × 休息时长` = 普通休息的 **3 倍** | — | `vpomodoro.js:154` |

### 3.2 状态机

```
        ┌──────────── 专注 25min ────────────┐
        │  ticking(): 每秒 -1，只在此阶段累计专注时长
        └──► 到 0 ► playTip() ► doroCount++ / allDoroCount++
                    │
                    ├─ doroCount % 4 != 0 ─► 休息  5min（1×休息）
                    └─ doroCount % 4 == 0 ─► 大休息 15min（3×休息）
                              │
                              └──► 到 0 ► 回到专注，循环继续
```

核心循环 `ticking()`：`vpomodoro.js:123-170`。阶段切换在同一函数内完成，切换后立即重建 1 秒定时器（`:168`）。

**只有专注阶段计入"累计已专注"**（`vpomodoro.js:137-139` 的 `if (dorostatus)`）——休息不计时，标签"累计已专注"名副其实。

### 3.3 四个按钮

| 按钮 | 函数 | 行为 |
|---|---|---|
| ■ 停止 | `stop()` `vpomodoro.js:192-204` | 停表，倒计时回到当前设定时长的整分 |
| ▶/⏸ 播放暂停 | `startOrPause()` `vpomodoro.js:97-113` | 暂停保留剩余秒数；继续时接着倒数 |
| ↺ 重置 | `restart()` `vpomodoro.js:181-191` | 专注/休息时长回到 25/5；**不清空累计统计** |
| 🔊 静音 | `mute()` `vpomodoro.js:114-122` | 切换提示音开关并换图标 |

提示音：`audio/willRest.mp3`（进入休息）、`audio/willFocus.mp3`（回到专注），判定在 `playTip()` `vpomodoro.js:172-180`。

### 3.4 两组统计：会话内 vs 跨会话

| 显示项 | 变量 | 是否持久化 | 说明 |
|---|---|---|---|
| 当前番茄 | `doroCount` `:13` | ❌ 会话内 | 用于驱动 4 番茄大循环 |
| 距离大休息 | `bigRestDistantCount` `:15` | ❌ 会话内 | 剩 0 个时显示 `Now` |
| **累计已专注** | `allTimeCount`（秒）`:16` | ✅ `localStorage: "allTimeCount"` | 渲染成 `h:m:s`（`vpomodoro.js:207-212`） |
| **累计番茄** | `allDoroCount` `:14` | ✅ `localStorage: "allDoroCount"` | 刷新后保留 |

持久化路径：
- 写：`autoSave()` `vpomodoro.js:214-217`，计时中每 3 秒一次（`vpomodoro.js:111`）
- 读：`initvdoro()` `vpomodoro.js:229-230`，页面加载时恢复，`null` 兜底为 0

### 3.5 界面卡片

`vpomodoro.html` 共 6 张卡：计时卡（状态 + `25:00` + 进度条，`:14-20`）、控制卡（4 个按钮，`:22-38`）、专注时长设置卡（`:40-64`）、休息时长设置卡（`:66-88`）、当前番茄/大休息倒计时卡（`:90-98`）、累计统计卡（`:101-109`）。

---

## 4. 已知限制（诚实清单）

发布前值得知道，按影响排序：

1. **必须用 HTTP 打开，不能直接双击 HTML。** `dashboard.html:156-161` 用了 ES module `import`，`file://` 协议下浏览器按 CORS 拦截模块加载 → **月相图标不显示**。用 Live Server 或 `python -m http.server` 即可。
2. **定位只在安全上下文生效。** `navigator.geolocation` 需要 HTTPS 或 `localhost`。用 `http://192.168.x.x` 从手机访问时会直接降级成默认城市北京。
3. **Firefox 下进度条无样式。** 只写了 `progress::-webkit-progress-value`（`css/dashboard.css:28-30`、`css/vpomodor.css:10-12`），缺 `::-moz-progress-bar`。
4. **缓存 key 不含坐标**（`dashboard.js:35`）。30 分钟内换城市/换地点，仍显示上一个地点的天气。
5. **番茄钟加减时长显示错位**：`lessTimeRest()` 写的是 `maxMin` 而非 `maxMinRest`（`vpomodoro.js:88`、`:91`）→ 按"休息 −1Min"时屏幕上变的是专注时长数字。
6. **休息阶段进度条恒满格**：`timeProg.value = vdoroTimeAllS / (60 * vdoroTimeM)` 分母恒为专注时长，而 HTML 里 `max="1"`（`vpomodoro.html:18`）→ 普通休息超 1、大休息超 3（`vpomodoro.js:142`）。
7. **暂停/重置后自动保存定时器不会被回收**：`stop()` `:192-196`、`restart()` `:181-186` 只清 `setintervalId`，不清 `serAutosaveIntervalld`；再次播放会新建一个 → 长开页面会累积多余的 3 秒写盘循环。
8. **计时基于 `setInterval` 累减**（`vpomodoro.js:124`），不是时间戳锚点。后台标签页节流或系统休眠会少计几秒；因为统计已持久化，这个偏差会跨会话累积进"累计已专注"。
9. **跨刷新状态是半新半旧**：`doroCount`、时长设置、静音状态都未持久化，刷新后会看到"累计番茄 9 / 当前番茄 0 / 距离大休息 4"，4 番茄大循环也从第 1 个重新数。
10. **重试退避没生效**：`sleep(...)` 缺 `await`（`dashboard.js:112`），失败时是紧凑递归重试而不是退避。
11. **闰年分支只加不减**：`monthDays[1] = 29` 后不复位（`dashboard.js:227-229`），闰年之后"今年已过"的百分比会一直按 366 天算。
12. **WMO 图标表缺码无兜底**：`WMOICONS[d.code]` 未覆盖 56/57 等码（`dashboard.js:24-33`）→ 该情况下天气图标破图。
13. **节气图标依赖库的中文输出**：`"./img/solarterms/" + prev + ".png"`（`dashboard.js:296`）把第三方库的节气字符串直接拼成文件名；加上仓库有 51 个非 ASCII 文件名，跨平台/CDN 部署时需注意编码。
14. **番茄钟首屏体积偏大**：`vpomodoro.js:19-20` 页面加载即 `new Audio()` 实例化两个 mp3，合计 539 KB。

---

## 5. 常见改动位置速查

| 想改什么 | 改哪里 |
|---|---|
| 默认专注 / 休息时长 | `js/vpomodoro.js:1`、`:12` |
| 时长上下限 | `js/vpomodoro.js:54-58`、`:66-70`、`:76-80`、`:87-91` |
| 大循环的番茄数（4） | `js/vpomodoro.js:153`、`:157` |
| 大休息倍数（3×） | `js/vpomodoro.js:154` |
| 自动保存周期（3 s） | `js/vpomodoro.js:111` |
| 默认城市 / 坐标 | `js/dashboard.js:4` |
| 天气缓存 TTL（30 min） | `js/dashboard.js:36` |
| 天气刷新周期 | `js/dashboard.js:312` |
| 请求超时（8 s） | `js/dashboard.js:71` |
| 站点运行起点时间 | `js/dashboard.js:253` |
| 新增天气码中文/图标 | `js/dashboard.js:5-11`、`:24-33` |
| 风力等级阈值 | `js/dashboard.js:140-181` |
| 左侧导航指向的页面 | `js/index.js:31-45` |
| 卡片宽度 / 断点 | `css/index.css:124-232` |

---

## 6. 第三方库致谢

| 库 | 版本 | 用途 | 位置 |
|---|---|---|---|
| [lunar-javascript](https://github.com/6tail/lunar-javascript) | 1.7.8 | 节气 / 农历计算 | `lib/lunar-javascript@1.7.8.js` |
| @aigne/moonphase | — | 月相与照明度计算 | `lib/@aigne-moonphase.mjs` |
| [Open-Meteo](https://open-meteo.com/) | — | 天气数据（**CC BY 4.0**，页面内已署名，见 `dashboard.html:123-135`） | 运行时 API |

`lib/` 下文件为原样 vendored，非本人编写；本人编写的代码全部位于 `js/` 与 `css/`。