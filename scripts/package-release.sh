#!/usr/bin/env bash
set -euo pipefail

VERSION="${1:-v1.2.1}"
OUT_DIR="${2:-dist}"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

mkdir -p "$WORK_DIR/chrome-pack" "$WORK_DIR/steam-pack" "$WORK_DIR/antigravity-pack" "$REPO_ROOT/$OUT_DIR"

# --- 1. Chrome Customization Pack ---
cp -r "$REPO_ROOT/chrome-theme-rainbow-catgirl" "$WORK_DIR/chrome-pack/"
cp -r "$REPO_ROOT/chrome-newtab-rainbow-catgirl" "$WORK_DIR/chrome-pack/"
cp -r "$REPO_ROOT/mobile-theme" "$WORK_DIR/chrome-pack/"
cp -r "$REPO_ROOT/icons" "$WORK_DIR/chrome-pack/"

cat > "$WORK_DIR/chrome-pack/INSTALL_CHROME.txt" <<EOF
Chrome Rainbow Catgirl 美化包 (${VERSION}) 安装说明
==================================================

包含内容：
1. chrome-theme-rainbow-catgirl/   桌面端 Chrome 简约暗夜主题（顶栏/标签页/地址栏配色）
2. chrome-newtab-rainbow-catgirl/  桌面端配套新标签页扩展（Gemini 六元素小猫 Google 游乐场徽标）
3. mobile-theme/                   手机端 Chrome 新标签页竖屏壁纸（六元素小猫全家福版 & 极简纯猫娘版，各含 9:20 与 9:16）
4. icons/                          两套应用图标（Chibi 二头身猫娘版 & Q版小猫咪版，含 PNG 与 Windows .ico）

桌面端安装步骤（无需打包）：
1. 将本压缩包解压到一个固定目录（不要解压后删除，否则 Chrome 加载的未打包扩展会失效）。
2. 在 Chrome 地址栏打开：chrome://extensions/
3. 开启右上角的「开发者模式」开关。
4. 点击左上角「加载未打包的扩展程序」，先选择 chrome-theme-rainbow-catgirl 文件夹。
5. 再次点击「加载未打包的扩展程序」，选择 chrome-newtab-rainbow-catgirl 文件夹。
6. 打开一个新标签页即可看到完整暗夜星空主题 + 六元素小猫 Google 游乐场徽标（点击徽标可切换元素图鉴条）。

手机端 Chrome 使用方法：
1. 将 mobile-theme/ 中喜欢的版本传到手机相册（全面屏手机推荐 9x20，标准 16:9 选 9x16）。
2. 在手机 Chrome 新标签页点击「自定义 Chrome / 更改背景 -> 从设备上传」即可生效（建议同步开启深色模式，并可关闭底部 Discover 卡片获得最清爽的极简效果）。

更换 Windows 桌面/任务栏 Chrome 图标：
- 右键 Chrome 快捷方式 -> 属性 -> 快捷方式 -> 更改图标 -> 选择 icons/chibi 或 icons/cat 下的 .ico 文件。

恢复默认：
- 在 chrome://extensions/ 中停用或移除新标签页扩展；
- 在 chrome://settings/appearance 中点击「重置为默认设置」。
EOF

# --- 2. Steam Customization Pack ---
cp -r "$REPO_ROOT/steam-theme" "$WORK_DIR/steam-pack/"
cp -r "$REPO_ROOT/icons" "$WORK_DIR/steam-pack/"

cat > "$WORK_DIR/steam-pack/INSTALL_STEAM.txt" <<EOF
Steam Rainbow Catgirl 美化包 (${VERSION}) 配置说明
==================================================

包含内容：
1. steam-theme/
   - 1_cover_600x900.png       竖版封面图片（600x900）
   - 2_hero_3840x1240.png      详情页超宽背景（3840x1240）
   - 3_logo.png                透明底徽标（1280x491）
   - 4_wide_cover_920x430.png  宽幅封面图片（920x430）
2. icons/
   - chibi/chrome_chibi_icon.png & .ico   Chibi 二头身猫娘图标
   - cat/chrome_cat_icon.png & .ico       Q 版小猫咪图标

Steam 自定义图替换方法：
1. 封面 / 宽幅封面：在 Steam 库网格中右键 Google Chrome -> 管理 -> 设置自定义艺术作品，分别选用 1_cover_600x900.png 与 4_wide_cover_920x430.png。
2. 背景与徽标：进入详情页，右键顶部横幅 -> 设置自定义背景（选 2_hero_3840x1240.png）-> 设置自定义徽标（选 3_logo.png）-> 右键「设定徽标位置」微调至左侧居中或左下。
3. 快捷方式图标：右键 Google Chrome -> 属性 -> 快捷方式 -> 点击左上角图标，选择 icons/ 下的 .png。

Steam 全屏启动 Chrome 参数建议（属性 -> 常规 -> 启动选项）：
- 真全屏（等同 F11）：--start-fullscreen
- 无边框 Kiosk 模式：--kiosk
- 独立配置目录（避免被后台已有 Chrome 进程合并导致参数失效）：
  --start-fullscreen --user-data-dir="C:\ChromeSteamProfile"
EOF

# --- 3. Antigravity UI Theme Pack ---
cp -r "$REPO_ROOT/antigravity-theme-rainbow-catgirl-daylight" "$WORK_DIR/antigravity-pack/rainbow-catgirl-daylight"

cat > "$WORK_DIR/antigravity-pack/INSTALL_ANTIGRAVITY.txt" <<EOF
Antigravity Rainbow Catgirl Daylight 主题插件 (${VERSION}) 安装说明
==================================================================

包含内容：
- rainbow-catgirl-daylight/
  - plugin.json                             插件清单（Rainbow Catgirl Daylight）
  - themes/rainbow-catgirl-daylight.json    浅色模式（奶白水彩猫咪游行）
  - themes/rainbow-catgirl-daylight-dark.json 深色模式（Monokai 炭黑 #272822 + 薰衣草紫）
  - assets/                                 8K (7680x4320) Home / Chat 双模式无损壁纸与动态猫咪游行 SVG 叠层

安装步骤：
1. 将本压缩包中的 rainbow-catgirl-daylight/ 文件夹复制到 Antigravity 全局插件目录：
   - Windows:       %USERPROFILE%\.gemini\config\plugins\rainbow-catgirl-daylight
   - macOS / Linux: ~/.gemini/config/plugins/rainbow-catgirl-daylight
2. 打开 Antigravity，在插件管理中启用 Rainbow Catgirl Daylight。
3. 进入 Settings -> Appearance -> Preset，选择 Rainbow Catgirl Daylight 应用即可
   （浅色与深色模式共用同一预设名，切换深浅外观时自动匹配对应主题与壁纸）。
EOF

CHROME_ZIP="$REPO_ROOT/$OUT_DIR/Chrome-Rainbow-Catgirl-Pack-${VERSION}.zip"
STEAM_ZIP="$REPO_ROOT/$OUT_DIR/Steam-Rainbow-Catgirl-Pack-${VERSION}.zip"
ANTIGRAVITY_ZIP="$REPO_ROOT/$OUT_DIR/Antigravity-Rainbow-Catgirl-Theme-${VERSION}.zip"
rm -f "$CHROME_ZIP" "$STEAM_ZIP" "$ANTIGRAVITY_ZIP"

(cd "$WORK_DIR/chrome-pack" && zip -rq "$CHROME_ZIP" .)
(cd "$WORK_DIR/steam-pack" && zip -rq "$STEAM_ZIP" .)
(cd "$WORK_DIR/antigravity-pack" && zip -rq "$ANTIGRAVITY_ZIP" .)

echo "Built release packages:"
ls -lh "$CHROME_ZIP" "$STEAM_ZIP" "$ANTIGRAVITY_ZIP"
