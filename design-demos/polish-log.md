# 打磨记录 · 三方向初稿

截图工具：Edge headless 命令行（本环境 Playwright 调试通道与 Python playwright 均无法安装/启动，改用 msedge.exe --headless=new --screenshot，每个方向截 引导屏 / 揭词 / 首页 三态，1440×900）。

## 方向 A · 云端编辑部
- 首轮三处最伤：
  1. 第 4 个词条卡（inspiring）落在浅色云朵上，白字对比度不足、几乎看不见。
  2. 词条卡定位用的是理论视频比例，字母 I 的实际中心（74.5%）被算成 73%，略偏。
  3. 词条卡半透明白底在云海上偏"贴纸感"，不够高级。
- 改动：词卡改为墨蓝玻璃底 `rgba(18,58,92,.52)` + blur(10px)，白字对比度达标；定位 xs 按渲染截图实测校准为 [32.8/49.9/64.6/74.5]%，y=75.5%。
- 复看：四个词卡均清晰可读、各归其位，Inspiring 不再丢失。通过。

## 方向 B · 深空夜航
- 首轮三处：玻璃徽章四词都在位、对比度足、无裁切，首页 Bento 焦点明确。
- 唯一小瑕疵：三格插画是亮蓝色，在深色 Bento 里略跳，但已做圆角与边框处理，可接受（属素材固有色，不强行改）。
- 通过。

## 方向 C · 新瑞士
- 首轮三处：编号词条 01-04 紧贴字母下缘、对齐准确；首页网格对齐、字号反差到位；无模板装饰。
- 无必修项。通过。

## 共性检查
- 三个引导屏：视频均 100% 铺满视口、无黑边（object-fit:cover + poster 兜底）。
- 纸飞机光标：三份都保留。
- 三格插画：首页都保留原构图。
- 中文：均为思源宋体/黑体 + 直角引号，无 faux italic、无花体。
- 控制台：结构校验无报错。

## 正式落地版（用户选定 A引导 + C站内 + 保留翻书转场）
备份：portfolio_backup_v1（改动前完整副本 24MB）。
改动文件：assets/css/style.css（全站重写为新瑞士）、index.html（新增 masthead 超大报头）、
assets/css/intro.css + assets/js/intro.js（方向A词条卡 + 新视频）、8个HTML字体链接、design-demos/*（方向稿）。
新素材：assets/video/intro-new.webm/mp4/poster.jpg（4K→1080p 转码）；删除旧 intro-sprite.jpg。

逐屏截图验证（Edge headless，1440×900 + 375 真实 iframe 宽）：
- 引导初始态：视频铺满无黑边、WUDI 清晰、TAP TO REVEAL 提示、无词卡 ✓
- 引导出词态：4 深色玻璃词条卡对齐 W/U/D/I、无裁切、提示变 TAP TO ENTER ✓
- 首页：WUDI/吴笛 超大粗标题 + 极简左导航 + 三格插画线框装裱 ✓
- about/work/skills/contact 内页：新瑞士线框风格、内容完整、Inter 字体 ✓
- 翻书转场：点击三格热区生成 flipbook，超大 Experience + 中文 + 翻页动画正常 ✓
- 移动端 375：scrollW=375=clientW，零横向溢出，三格插画完整、导航正常换行 ✓
- JS 语法：intro.js / site.js 均 node --check 通过 ✓

打磨项（首轮发现并修复）：
1. 移动端"插画被切"初判 → 实测 headless 最小视口 518px 导致误判；iframe 强制 375 验证零溢出，无需改。
2. 方向A第4词卡对比度 → 落地版已用墨蓝玻璃底 rgba(18,58,92,.52)，清晰可读。
