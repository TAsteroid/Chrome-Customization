# Chrome Rainbow Catgirl Customization

[English](README.md) | **简体中文**

一套以 **Gemini 彩虹猫猫** 为主题的 Google Chrome / Steam / Antigravity 简约美化资源包，包含：

- **Google Chrome 简约暗夜主题**（护眼低疲劳藏青配色 + 右下角留白壁纸）
- **配套新标签页扩展**（将单调的默认 `Google` 标志升级为 **Gemini 六元素小猫游乐场艺术徽标**，支持搜索与自定义快捷方式）
- **手机端 Chrome 竖屏新标签页背景**（提供 **六元素小猫全家福版** & **极简纯猫娘版**，均含 `9:20` 全面屏与 `9:16` 竖屏，顶部对齐 `#0F1525`）
- **Steam 库自定义图四件套**（竖版封面、超宽背景、透明底徽标、宽幅封面）及全屏启动配置指南
- **两套应用图标**（Chibi 二头身人形猫娘版 & 小猫咪版，提供 `512×512` 透明 PNG 与 Windows 多分辨率 `.ico`）
- **Antigravity 界面主题插件（`Rainbow Catgirl Daylight`）**（浅色奶白水彩猫咪游行 + 深色 Monokai 炭黑 `#272822` 薰衣草紫双模式配色，含专属 Home / Chat 壁纸与动态 Q 版猫咪游行 SVG 叠层）

> [!TIP]
> 想直接下载成品压缩包？前往 [Latest Release](https://github.com/TAsteroid/Chrome-Customization/releases/latest) 即可按需下载 **Chrome 美化包**、**Steam 美化包** 与 **Antigravity 主题包**。

---

## 目录结构

```text
.
├── chrome-theme-rainbow-catgirl/   # Chrome 简约暗夜主题（Manifest V3，负责顶栏/标签页/地址栏配色）
│   ├── manifest.json
│   └── images/
│       └── theme_ntp_background.png
├── chrome-newtab-rainbow-catgirl/  # 配套新标签页扩展（Manifest V3，Gemini 六元素小猫 Google 艺术徽标）
│   ├── manifest.json
│   ├── newtab.html
│   ├── newtab.css
│   ├── newtab.js
│   └── images/
│       ├── google_kittens_logo.png
│       ├── theme_ntp_background.png
│       └── icon128.png
├── mobile-theme/                   # 手机端 Chrome 竖屏新标签页壁纸（对齐 #0F1525）
│   ├── chrome_mobile_ntp_kittens_9x20.png
│   ├── chrome_mobile_ntp_kittens_9x16.png
│   ├── chrome_mobile_ntp_solo_9x20.png
│   └── chrome_mobile_ntp_solo_9x16.png
├── icons/                          # 卷成一团的彩虹猫猫应用图标
│   ├── chibi/                      # Chibi 二头身人形猫娘版
│   │   ├── chrome_chibi_icon.png
│   │   └── chrome_chibi_icon.ico
│   └── cat/                        # Q 版毛茸茸小猫咪版
│       ├── chrome_cat_icon.png
│       └── chrome_cat_icon.ico
├── steam-theme/                    # Steam 非 Steam 游戏四件套自定义图
│   ├── 1_cover_600x900.png
│   ├── 2_hero_3840x1240.png
│   ├── 3_logo.png
│   └── 4_wide_cover_920x430.png
├── antigravity-theme-rainbow-catgirl-daylight/  # Antigravity 界面主题插件（浅色+深色双模式）
│   ├── plugin.json
│   ├── themes/
│   │   ├── rainbow-catgirl-daylight.json
│   │   └── rainbow-catgirl-daylight-dark.json
│   └── assets/
│       ├── logo.jpg
│       ├── home-wallpaper.png
│       ├── home-wallpaper-dark.png
│       ├── chat-wallpaper.png
│       ├── chat-wallpaper-dark.png
│       ├── cat-parade-overlay.svg
│       └── cat-parade-overlay-dark.svg
├── previews/                       # 效果预览图
└── scripts/
    └── package-release.sh          # 一键构建 Chrome / Steam / Antigravity 发布压缩包
```

---

## 1. Google Chrome 简约暗夜主题 & 六元素小猫新标签页

![Chrome 新标签页 Gemini 六元素小猫 Google 游乐场徽标效果预览](previews/chrome_newtab_kittens_mockup.png)

### 设计特点
- **顶栏与工具栏零花纹**：采用低疲劳暗夜藏青色阶与柔和薰衣草紫图标点缀，长时间浏览不刺眼。
- **右下角无缝留白壁纸**：壁纸上边缘与左边缘已羽化并严格对齐底色 `#0F1525`（`right bottom` 锚定），在不同分辨率或超宽屏窗口下均不会出现割裂边界，也不会遮挡中间的搜索栏与快捷方式。
- **Gemini 六元素小猫 Google 游乐场徽标**：配套新标签页扩展将原本单调的纯白 `Google` 标志升级为艺术插画——6 只代表新 Gemini 元素模型的小猫正好把 `G o o g l e` 六个字母当成游乐场玩耍，点击徽标还可切换底部元素图鉴徽章：

| 字母 | 对应模型小猫 | 互动设计 |
| :--- | :--- | :--- |
| **`G`** | **Gemini Argon (`Ar`)** | 淡紫白小猫蜷缩在 `G` 的弯弧里呼呼大睡（`Zzz`） |
| **`o`** | **Gemini Carbon (`C`)** | 炭黑小猫从第一个 `o` 的圆洞里探头眨眼卖萌 |
| **`o`** | **Gemini Hydrogen (`H`)** | 冰蓝雪白小猫坐在第二个 `o` 顶上举爪欢呼，周围漂浮水泡 |
| **`g`** | **Gemini Neon (`Ne`)** | 赛博霓虹紫小猫挂在 `g` 的下环上荡秋千，尾巴带霓虹光轨 |
| **`l`** | **Gemini Krypton (`Kr`)** | 银薄荷色小猫戴小圆眼镜抱着 `l` 滑杆，身旁悬浮翠绿晶体 |
| **`e`** | **Gemini Oxygen (`O` / `O₂`)** | 粉白小猫趴在 `e` 顶上伸爪轻拍旁边的透明蓝 `O₂` 泡泡 |

<details>
<summary>查看纯主题版（不含新标签页扩展时的极简纯白 Google 徽标效果）</summary>

![Chrome 彩虹猫猫简约主题效果预览](previews/chrome_theme_mockup.png)

</details>

### 核心配色

| 部位 | 色值 | 用途 |
| :--- | :--- | :--- |
| 窗口框架 & 新标签页底色 | `#0F1525` | 与壁纸边缘无缝衔接 |
| 工具栏 & 活动标签页 | `#192036` | 柔和层次区分，无生硬边界 |
| 地址栏底色 | `#12182A` | 沉稳内嵌，高对比星光白文字 |
| 工具栏图标 | `#BAB4F2` | 呼应角色蓝紫发色的低饱和点缀 |

### 安装方法（无需打包）
1. 从 [Releases](https://github.com/TAsteroid/Chrome-Customization/releases/latest) 下载并解压 Chrome 美化包（或克隆本仓库）到一个固定目录。
2. 在 Chrome 地址栏打开 `chrome://extensions/`。
3. 开启右上角的 **开发者模式** 开关。
4. 点击左上角 **加载未打包的扩展程序**，先选择 `chrome-theme-rainbow-catgirl` 文件夹（应用暗夜顶栏与标签页配色）。
5. 再次点击 **加载未打包的扩展程序**，选择 `chrome-newtab-rainbow-catgirl` 文件夹（启用 **Gemini 六元素小猫 Google 艺术徽标** 新标签页，支持 Google 搜索与自定义快捷方式）。
6. 如需恢复默认，可在 `chrome://extensions/` 中停用/移除新标签页扩展，并在 `chrome://settings/appearance` 中点击 **重置为默认设置**。

> [!NOTE]
> 由于 Chrome 原生主题（`theme`）机制不允许替换内置新标签页的 `Google` 徽标，因此采用「主题 + 轻量新标签页扩展」双件套组合实现完整视觉效果。如果你为 Steam 单独配置了 `--user-data-dir` 独立配置目录，请在从 Steam 启动的 Chrome 窗口中同样加载这两个文件夹。

---

## 2. 手机端 Chrome 竖屏新标签页背景

![手机端 Chrome 新标签页双版本效果预览](previews/chrome_mobile_ntp_mockup.png)

专为手机端 Chrome 新标签页设计的竖屏暗夜壁纸，两套风格均将顶部星空严格校准为 `#0F1525`（`rgb(15, 21, 37)`），上方保留约 60% 纯净留白，确保手机端 `Google` 徽标、搜索框与快捷方式清晰易读不被遮挡：

| 版本 | 文件 | 尺寸 | 比例 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **六元素小猫全家福版（推荐）** | [`mobile-theme/chrome_mobile_ntp_kittens_9x20.png`](mobile-theme/chrome_mobile_ntp_kittens_9x20.png) | `1080×2400` | `9:20` | 主流全面屏手机（Android 20:9 / iPhone 19.5:9） |
| **六元素小猫全家福版** | [`mobile-theme/chrome_mobile_ntp_kittens_9x16.png`](mobile-theme/chrome_mobile_ntp_kittens_9x16.png) | `1080×1920` | `9:16` | 经典 16:9 竖屏或 Chrome 内置裁剪框 |
| **极简纯猫娘版** | [`mobile-theme/chrome_mobile_ntp_solo_9x20.png`](mobile-theme/chrome_mobile_ntp_solo_9x20.png) | `1080×2400` | `9:20` | 主流全面屏手机，与桌面端同款素雅留白 |
| **极简纯猫娘版** | [`mobile-theme/chrome_mobile_ntp_solo_9x16.png`](mobile-theme/chrome_mobile_ntp_solo_9x16.png) | `1080×1920` | `9:16` | 经典 16:9 竖屏 |

### 手机端使用方法
1. 将 `mobile-theme/` 中对应比例的壁纸（已随 [Releases](https://github.com/TAsteroid/Chrome-Customization/releases/latest) 的 Chrome 美化包一并打包）保存到手机相册。
2. 在手机 Chrome 新标签页点击 **自定义 Chrome**（或 **更改背景**）→ **从设备上传** 并选中该壁纸。
3. 推荐同时开启手机 Chrome **深色模式**，并可按需关闭底部 Discover 推荐卡片获得最清爽的极简视觉效果。

> [!NOTE]
> 官方手机版 Chrome（Android / iOS）不支持扩展程序（无法替换内置 `Google` 标志）。**六元素小猫全家福版** 将 `Ar / C / H / Ne / Kr / O₂` 六只小猫直接融进底部陪伴彩虹猫猫，不依赖不同机型的 `Google` 标像素对齐，任何手机上都能稳定呈现。

---

## 3. Steam 库自定义图四件套 & 全屏启动指南

### 详情页顶部「背景 + 徽标」叠加效果

![Steam 详情页背景与徽标叠加效果](previews/steam_hero_logo_mockup.png)

> [!TIP]
> 在 Steam 详情页设置好 **背景** 与 **徽标** 后，右键点击顶部背景图 → **设定徽标位置**，将徽标调整至左侧居中或左下即可获得上图效果。

### 文件一览

| Steam 自定义项 | 文件 | 尺寸 | 说明 |
| :--- | :--- | :--- | :--- |
| **封面图片** | [`steam-theme/1_cover_600x900.png`](steam-theme/1_cover_600x900.png) | `600×900` | 2:3 竖版全身立绘 + 虹彩标题 |
| **背景** | [`steam-theme/2_hero_3840x1240.png`](steam-theme/2_hero_3840x1240.png) | `3840×1240` | 右侧角色 + 左侧星空极光留白 |
| **徽标** | [`steam-theme/3_logo.png`](steam-theme/3_logo.png) | `1280×491` | 透明底 PNG |
| **宽幅封面图片** | [`steam-theme/4_wide_cover_920x430.png`](steam-theme/4_wide_cover_920x430.png) | `920×430` | 横版半身特写 + 左侧醒目标题 |

<details>
<summary>展开查看单张封面图预览</summary>

| 竖版封面 (`600×900`) | 宽幅封面 (`920×430`) |
| :---: | :---: |
| <img src="steam-theme/1_cover_600x900.png" width="240" alt="Steam 竖版封面" /> | <img src="steam-theme/4_wide_cover_920x430.png" width="460" alt="Steam 宽幅封面" /> |

</details>

### Steam 全屏启动 Chrome 设置
在 Steam 库中右键 **Google Chrome → 属性 → 常规 → 启动选项**，按需填入以下参数：

- **真全屏（等同于 `F11`）**：
  ```text
  --start-fullscreen
  ```
- **纯无边框 Kiosk 模式（需 `Alt + F4` 关闭）**：
  ```text
  --kiosk
  ```
- **仅窗口最大化**：
  ```text
  --start-maximized
  ```

> [!IMPORTANT]
> **参数不生效 / Steam 叠加界面失效的常见原因**：Chrome 默认采用单主进程机制，若后台已运行 Chrome，通过 Steam 启动的新窗口会直接合并到已有进程并忽略命令行参数。解决方法二选一：
> 1. 在 Chrome 的 `设置 → 系统` 中关闭 **关闭 Google Chrome 后继续运行后台应用**，并确保启动前已彻底关闭 Chrome。
> 2. 在启动选项中指定独立数据目录（与日常浏览器完全隔离，随时可独立启动）：
>    ```text
>    --start-fullscreen --user-data-dir="C:\ChromeSteamProfile"
>    ```

---

## 4. 应用图标（卷成一团的彩虹猫猫）

两套图标均包含 `512×512` 透明底 PNG（适用于 Steam / 通用快捷方式）以及内含 `256 / 128 / 64 / 48 / 32 / 16` 六档分辨率的 Windows `.ico`。

### Chibi 二头身人形猫娘版

![Chibi 二头身彩虹猫娘图标深浅背景及小尺寸预览](previews/chrome_chibi_icon_preview.png)

- PNG（`512×512`）：[`icons/chibi/chrome_chibi_icon.png`](icons/chibi/chrome_chibi_icon.png)
- Windows 图标（`.ico`）：[`icons/chibi/chrome_chibi_icon.ico`](icons/chibi/chrome_chibi_icon.ico)

### Q 版小猫咪版

![小猫咪版图标深浅背景及小尺寸预览](previews/chrome_cat_icon_preview.png)

- PNG（`512×512`）：[`icons/cat/chrome_cat_icon.png`](icons/cat/chrome_cat_icon.png)
- Windows 图标（`.ico`）：[`icons/cat/chrome_cat_icon.ico`](icons/cat/chrome_cat_icon.ico)

### 替换方法
- **Steam 库快捷方式**：右键 Google Chrome → **属性 → 快捷方式** → 点击左上角原图标 → 选取对应的 `.png` 文件。
- **Windows 桌面 / 开始菜单 / 任务栏**：右键快捷方式 → **属性 → 快捷方式 → 更改图标** → 选择对应的 `.ico` 文件（请将 `.ico` 存放在固定目录避免后续丢失；若任务栏未及时刷新，重启「Windows 资源管理器」或取消固定后重新固定即可）。

---

## 5. Antigravity 界面主题插件（`Rainbow Catgirl Daylight`）

为 **Google Antigravity** 打造的浅色 + 深色双模式 UI 主题插件（`v1.2.1`），包含界面与代码语法高亮配色、专属 **8K（`7680×4320`）** 无损 PNG Home / Chat 双模式壁纸，以及纯 CSS 动画驱动的 Q 版猫咪游行叠层：

| 模式 | Home 主页壁纸 (`8K`) | Chat 对话壁纸 (`8K`) |
| :---: | :---: | :---: |
| **浅色（Light）**（奶白水彩 `#FDFCFF`） | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/home-wallpaper.png" width="360" alt="Antigravity 浅色主页壁纸" /> | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/chat-wallpaper.png" width="360" alt="Antigravity 浅色对话壁纸" /> |
| **深色（Dark）**（Monokai 炭黑 `#272822`） | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/home-wallpaper-dark.png" width="360" alt="Antigravity 深色主页壁纸" /> | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/chat-wallpaper-dark.png" width="360" alt="Antigravity 深色对话壁纸" /> |

### 核心配色

| 颜色键 | 浅色模式 | 深色模式 |
| :--- | :--- | :--- |
| `background`（主背景） | `#FDFCFF` | `#272822` |
| `foreground`（正文文字） | `#2A2550` | `#F8F8F2` |
| `primary`（强调色） | `#6554C0` | `#BAB4F2` |
| `sidebar`（侧边栏） | `#EFEAF9` | `#1E1F1C` |
| `card`（卡片与输入区） | `#F5F1FC` | `#2F3029` |
| `link`（链接色） | `#624EC2` | `#BAAEF8` |

### 安装方法
1. 从 [Releases](https://github.com/TAsteroid/Chrome-Customization/releases/latest) 下载并解压 `Antigravity-Rainbow-Catgirl-Theme-*.zip`（或直接复制仓库中的 [`antigravity-theme-rainbow-catgirl-daylight/`](antigravity-theme-rainbow-catgirl-daylight/plugin.json) 并命名为 `rainbow-catgirl-daylight/`）。
2. 将 `rainbow-catgirl-daylight/` 文件夹放入 Antigravity 全局插件目录：
   - **Windows**：`%USERPROFILE%\.gemini\config\plugins\rainbow-catgirl-daylight\`
   - **macOS / Linux**：`~/.gemini/config/plugins/rainbow-catgirl-daylight/`
3. 在 Antigravity 的插件管理中启用 **Rainbow Catgirl Daylight**，随后在 **Settings → Appearance → Preset** 中选择 **Rainbow Catgirl Daylight** 应用即可（浅色与深色模式共用同一预设名，切换系统/应用深浅模式会自动匹配对应配色与壁纸）。

---

## 声明

本项目为个人桌面、Steam 与 Antigravity 美化二创分享，与 Google（Chrome / Antigravity）及 Valve / Steam 无官方关联。
