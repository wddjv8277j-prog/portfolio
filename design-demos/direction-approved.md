# 方向选择记录

## 展示的三个方向（各自完整版初稿）
- 方向 A · 云端编辑部 Editorial Sky → design-demos/dir-A.html
- 方向 B · 深空夜航 Midnight Voyage → design-demos/dir-B.html
- 方向 C · 新瑞士 Neo-Swiss → design-demos/dir-C.html

每个方向截图三态：引导屏（shot-*-intro.png）、点击出词（shot-*-words.png）、站内首页（shot-*-home.png）。
九宫格对比板：design-demos/compare-board.png

## 三个备选（未做完整版）
- 媒体级粗野主义：巨号 Helvetica 压小正文，气质太凶，不适合求职场景。
- 日式留白白盒：过于空，信息承载弱，运营作品集需要展示数据。
- 复古未来太空图录：与方向 B 的深空氛围重叠。

## 用户选择（原话）
「导引页用A，风格用C，但是保留原有的点击图片跳转至相应部分的设计」

解读：
- 引导页 = 方向 A（云端编辑部）：视频铺满 + 深色玻璃词条卡（01 wise / 02 understanding / 03 dedicated / 04 inspiring）
- 站内全站 = 方向 C（新瑞士）：白底 + 墨蓝超大粗标题 + 严格网格 + 天青点缀 + 极简线框
- 必须保留：原有首页三格插画热区「点击图片 → 翻书转场 → 跳转对应页面」的交互

## 落地面（选定后执行）
1. 用新视频替换引导页：把 intro-new.webm/mp4 接入，删掉旧的精灵帧 follow（新视频无角色）。
2. 按选定方向重做全站 CSS（style.css）+ 引导层（intro.css / intro.js）。
3. 单词设计按选定方向（词条卡 / 玻璃徽章 / 编号）升级。
4. 保留：纸飞机光标、点击两段式、三格热区、所有真实文案与数据。
