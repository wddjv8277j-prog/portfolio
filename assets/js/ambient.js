/* ================================================================
   ambient.js — 新瑞士网格背景的轻量交互层
   规则网点 + 鼠标引力 + 邻近细线 + 点击涟漪

   完全独立：删掉本文件与页面里的 script 标签即可整体移除，
   不影响翻书转场 / 纸飞机光标 / 主题切换等任何现有交互。
   ================================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var noanim = /(^|[?&])noanim=1/.test(window.location.search);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;

  // 触屏 / 减少动态 / 显式关闭：不加载任何东西
  if (!fine || reduce || noanim || document.querySelector('.brand')) return;

  var SPACING = 34;      // 网格间距
  var R = 172;           // 鼠标影响半径
  var MAX_PULL = 5;      // 最大引力偏移 (px)
  var LERP = 0.12;       // 缓动系数

  var canvas = document.createElement("canvas");
  canvas.className = "ambient-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext("2d");

  var W = 0, H = 0, dpr = 1, dots = [], cols = 0, rows = 0;
  var mx = -9999, my = -9999, hasMouse = false;
  var ripples = [];
  var running = true;

  /* ---------- 颜色：跟随主题变量 ---------- */
  var dotRGB = "14,44,69", lineRGB = "46,134,171";

  function hexToRGB(s) {
    s = (s || "").trim().replace("#", "");
    if (s.length === 3) s = s.charAt(0) + s.charAt(0) + s.charAt(1) + s.charAt(1) + s.charAt(2) + s.charAt(2);
    if (!/^[0-9a-f]{6}$/i.test(s)) return null;
    return parseInt(s.slice(0, 2), 16) + "," + parseInt(s.slice(2, 4), 16) + "," + parseInt(s.slice(4, 6), 16);
  }

  function readColors() {
    var cs = getComputedStyle(root);
    dotRGB = hexToRGB(cs.getPropertyValue("--ink")) || dotRGB;
    lineRGB = hexToRGB(cs.getPropertyValue("--sky")) || lineRGB;
  }
  readColors();

  if (window.MutationObserver) {
    new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  }

  /* ---------- 尺寸与网格 ---------- */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    cols = Math.ceil(W / SPACING) + 1;
    rows = Math.ceil(H / SPACING) + 1;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var bx = c * SPACING + SPACING / 2;
        var by = r * SPACING + SPACING / 2;
        dots.push({ bx: bx, by: by, x: bx, y: by, a: 0, c: c, r: r });
      }
    }
  }

  function dotAt(c, r) {
    if (c < 0 || r < 0 || c >= cols || r >= rows) return null;
    return dots[r * cols + c];
  }

  /* ---------- 事件 ---------- */
  window.addEventListener("mousemove", function (e) {
    mx = e.clientX;
    my = e.clientY;
    hasMouse = true;
  }, { passive: true });

  document.addEventListener("mouseleave", function () { hasMouse = false; });
  window.addEventListener("blur", function () { hasMouse = false; });
  window.addEventListener("resize", resize, { passive: true });

  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    ripples.push({ x: e.clientX, y: e.clientY, t: 0 });
    if (ripples.length > 4) ripples.shift();
  }, { passive: true });

  resize();

  /* ---------- 渲染 ---------- */
  function frame() {
    if (!running) return;

    ctx.clearRect(0, 0, W, H);

    var active = [];

    // 只处理鼠标邻域的网格点，不做全屏粒子模拟
    if (hasMouse) {
      var c0 = Math.max(0, Math.floor((mx - R) / SPACING));
      var c1 = Math.min(cols - 1, Math.ceil((mx + R) / SPACING));
      var r0 = Math.max(0, Math.floor((my - R) / SPACING));
      var r1 = Math.min(rows - 1, Math.ceil((my + R) / SPACING));

      for (var r = r0; r <= r1; r++) {
        for (var c = c0; c <= c1; c++) {
          var d = dotAt(c, r);
          if (!d) continue;
          var dx = mx - d.bx;
          var dy = my - d.by;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > R) continue;

          var pull = 1 - dist / R;
          var nx = dx / (dist || 1);
          var ny = dy / (dist || 1);
          d.x += (d.bx + nx * pull * MAX_PULL - d.x) * LERP;
          d.y += (d.by + ny * pull * MAX_PULL - d.y) * LERP;
          d.a = pull;
          active.push(d);
        }
      }
    }

    // 静态网点：纸张印刷网点质感，极淡
    ctx.fillStyle = "rgba(" + dotRGB + ",0.14)";
    for (var i = 0; i < dots.length; i++) {
      var p = dots[i];
      if (p.a > 0.01) continue;
      ctx.fillRect(p.x - 0.9, p.y - 0.9, 1.8, 1.8);
      p.x += (p.bx - p.x) * LERP;
      p.y += (p.by - p.y) * LERP;
    }

    // 活跃点：只连右邻与下邻，保持网格秩序，不织蜘蛛网
    if (active.length) {
      ctx.lineWidth = 0.6;
      for (var j = 0; j < active.length; j++) {
        var a = active[j];
        var right = dotAt(a.c + 1, a.r);
        if (right && right.a > 0.01) {
          ctx.strokeStyle = "rgba(" + lineRGB + "," + (Math.min(a.a, right.a) * 0.2).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(right.x, right.y);
          ctx.stroke();
        }
        var down = dotAt(a.c, a.r + 1);
        if (down && down.a > 0.01) {
          ctx.strokeStyle = "rgba(" + lineRGB + "," + (Math.min(a.a, down.a) * 0.2).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(down.x, down.y);
          ctx.stroke();
        }
      }

      // 活跃点提亮，距离越近越亮、越大
      for (var k = 0; k < active.length; k++) {
        var q = active[k];
        ctx.fillStyle = "rgba(" + lineRGB + "," + (0.14 + q.a * 0.52).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(q.x, q.y, 1 + q.a * 1.1, 0, 6.2832);
        ctx.fill();
      }
    }

    // 每帧末重置活跃标记，下一帧走回位逻辑
    for (var m = 0; m < dots.length; m++) dots[m].a = 0;

    // 点击涟漪：一圈细环，克制扩散
    for (var n = ripples.length - 1; n >= 0; n--) {
      var rp = ripples[n];
      rp.t += 0.016;
      var progress = rp.t / 0.7;
      if (progress >= 1) {
        ripples.splice(n, 1);
        continue;
      }
      ctx.strokeStyle = "rgba(" + lineRGB + "," + ((1 - progress) * 0.3).toFixed(3) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, 8 + progress * 58, 0, 6.2832);
      ctx.stroke();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  // 页面不可见时暂停绘制，省电
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
    } else if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  });
})();
