/* ============================================================
   intro.js — 开场封面（扉页 / 创刊号）
   质感背景 + Newsreader 衬线 WUDI + 编辑排版体系。
   阶段 0：封面 + 刊头 + 点击提示
   点击 1 → WUDI 下方显现四个等大词卡（逐列对齐）
   点击 2 → 淡出退场 → 进入首页 index.html
   保留纸飞机光标（CSS）、键盘/读屏支持、减少动态偏好。
   使用 sessionStorage 让本次会话只展示一次。
   ============================================================ */
(function () {
  "use strict";

  if (!document.querySelector('.frontispiece')) {document.documentElement.classList.remove('intro-pending');return;}
  var KEY = "dd.intro.done";
  var noanim = /(^|[?&])noanim=1/.test(window.location.search);
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fast = noanim || reduced;

  // 已经看过引导 → 直接放行（skip=1 供调试/预览直接进首页）
  var seen = /(^|[?&])skip=1/.test(window.location.search);
  try { seen = seen || sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (seen) {
    document.documentElement.classList.remove("intro-pending");
    return;
  }

  var overlay = document.createElement("div");
  overlay.className = "intro-overlay";
  overlay.setAttribute("role", "button");
  overlay.setAttribute("tabindex", "0");
  overlay.setAttribute("aria-label", "点击显现 WUDI 的含义，再点击一次进入首页");

  // 动态背景：用户提供的 WUDI 天空视频
  var video = document.createElement("video");
  video.className = "intro-video";
  video.setAttribute("aria-hidden", "true");
  video.setAttribute("playsinline", "");
  video.setAttribute("muted", "");
  video.setAttribute("loop", "");
  video.setAttribute("preload", "auto");
  video.setAttribute("poster", "assets/video/intro-new-poster.jpg");
  if (!fast) video.setAttribute("autoplay", "");
  ["assets/video/intro-new.webm", "assets/video/intro-new.mp4"].forEach(function (url, i) {
    var source = document.createElement("source");
    source.setAttribute("src", url);
    source.setAttribute("type", i === 0 ? "video/webm" : "video/mp4");
    video.appendChild(source);
  });

  // 四角定位标记
  var crops = document.createElement("div");
  crops.className = "intro-crops";
  crops.setAttribute("aria-hidden", "true");
  ["tl", "tr", "bl", "br"].forEach(function (c) {
    var el = document.createElement("span");
    el.className = "intro-crop " + c;
    crops.appendChild(el);
  });

  // 中央报头
  var center = document.createElement("div");
  center.className = "intro-center";
  center.innerHTML =
    '<div class="intro-kicker"><span class="k-line"></span>' +
    '<span class="k-text">她是这样的</span><span class="k-line"></span></div>' +
    '<h1 class="intro-title">WUDI</h1>';

  // 四词卡
  var words = document.createElement("div");
  words.className = "intro-words";
  words.setAttribute("aria-hidden", "true");
  var WORDS = [
    { cls: "w1", num: "01", term: "wise" },
    { cls: "w2", num: "02", term: "understanding" },
    { cls: "w3", num: "03", term: "dedicated" },
    { cls: "w4", num: "04", term: "inspiring" }
  ];
  var wordEls = [];
  WORDS.forEach(function (w) {
    var el = document.createElement("div");
    el.className = "intro-word " + w.cls;
    var n = document.createElement("span");
    n.className = "num";
    n.textContent = w.num;
    var t = document.createElement("span");
    t.className = "term";
    t.textContent = w.term;
    el.appendChild(n);
    el.appendChild(t);
    words.appendChild(el);
    wordEls.push(el);
  });

  overlay.appendChild(video);
  overlay.appendChild(crops);
  overlay.appendChild(center);
  overlay.appendChild(words);
  document.body.appendChild(overlay);

  // 词卡按视频里 WUDI 四个字母的真实中心对齐，并整体落在字母与轨道线下方。
  // 视频原始尺寸 1920×1080；letterX 为四个字母中心的源坐标。
  var VIDEO_W = 1920, VIDEO_H = 1080;
  var LETTER_X = [658, 961, 1185, 1360];
  var WUDI_BOTTOM = 665;
  var wideQuery = window.matchMedia
    ? window.matchMedia("(min-width: 681px) and (min-aspect-ratio: 5/4)")
    : null;

  function isWide() {
    return wideQuery
      ? wideQuery.matches
      : (window.innerWidth > 680 && window.innerWidth / window.innerHeight > 1.25);
  }

  function layoutWords() {
    if (!isWide()) {
      words.style.top = "";
      wordEls.forEach(function (el) {
        el.style.left = "";
        el.style.removeProperty("--tx");
      });
      return;
    }
    var vw = window.innerWidth, vh = window.innerHeight;
    var scale = Math.max(vw / VIDEO_W, vh / VIDEO_H);
    var bottomY = vh / 2 + (WUDI_BOTTOM - VIDEO_H / 2) * scale;
    var topY = Math.min(bottomY + Math.max(16, vh * 0.022), vh * 0.84);
    words.style.top = topY + "px";
    wordEls.forEach(function (el, i) {
      el.style.left = (vw / 2 + (LETTER_X[i] - VIDEO_W / 2) * scale) + "px";
      el.style.setProperty("--tx", "-50%");
    });
  }
  layoutWords();
  window.addEventListener("resize", layoutWords);

  // 部分浏览器忽略 autoplay 属性，这里再显式触发一次（静音，不会打扰用户）
  if (!fast && typeof video.play === "function") {
    try { var p = video.play(); if (p && typeof p.catch === "function") p.catch(function () {}); } catch (e) {}
  }

  // 引导层就位，放开正文显示
  document.documentElement.classList.remove("intro-pending");

  var stage = 0; // 0: 待首次点击  1: 单词已显现  2: 正在离场

  function revealWords() {
    if (stage !== 0) return;
    stage = 1;
    overlay.classList.add("revealed");
  }

  function leave() {
    if (stage !== 1) return;
    stage = 2;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    overlay.classList.add("leaving");
    window.setTimeout(function () {
      window.location.href = "index.html";
    }, fast ? 30 : 600);
  }

  function advance() {
    if (stage === 0) revealWords();
    else if (stage === 1) leave();
  }

  overlay.addEventListener("click", advance);
  document.addEventListener("keydown", function (e) {
    if (stage >= 2) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      advance();
    }
  });

  // 焦点也放到引导层，兼顾读屏与键盘用户
  try { overlay.focus({ preventScroll: true }); } catch (e) { try { overlay.focus(); } catch (e2) {} }

  // 极端情况兜底：脚本执行后若 3 秒仍未就绪，强制放开正文
  window.setTimeout(function () {
    document.documentElement.classList.remove("intro-pending");
  }, 3000);
})();
