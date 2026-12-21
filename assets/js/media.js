/* ============================================================
   media.js — 项目材料灯箱（图片 / 视频）
   依赖：无。按 data-media-group 分组，支持键盘、方向切换与焦点回收。
   ============================================================ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-media]"));
  if (!triggers.length) return;

  var groups = {};
  triggers.forEach(function (el) {
    var g = el.getAttribute("data-media-group") || "default";
    if (!groups[g]) groups[g] = [];
    groups[g].push(el);
  });

  var lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "项目材料查看");
  lb.innerHTML =
    '<div class="lb-backdrop" data-lb-close></div>' +
    '<div class="lb-inner">' +
      '<div class="lb-top"><span class="lb-count"></span>' +
        '<button class="lb-close" type="button" data-lb-close aria-label="关闭">关闭 ✕</button></div>' +
      '<div class="lb-stage" data-lb-close></div>' +
      '<div class="lb-bottom"><span class="lb-cap"></span><span class="lb-sub"></span></div>' +
      '<button class="lb-nav lb-prev" type="button" aria-label="上一张">‹</button>' +
      '<button class="lb-nav lb-next" type="button" aria-label="下一张">›</button>' +
    '</div>';
  document.body.appendChild(lb);

  var stage = lb.querySelector(".lb-stage");
  var countEl = lb.querySelector(".lb-count");
  var capEl = lb.querySelector(".lb-cap");
  var subEl = lb.querySelector(".lb-sub");
  var prev = lb.querySelector(".lb-prev");
  var next = lb.querySelector(".lb-next");
  var closeBtn = lb.querySelector(".lb-close");
  var current = [];
  var idx = 0;
  var opener = null;

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function render() {
    var el = current[idx];
    if (!el) return;
    var type = el.getAttribute("data-media");
    var src = el.getAttribute("data-src");
    var cap = el.getAttribute("data-cap") || "";
    var sub = el.getAttribute("data-sub") || "";

    stage.innerHTML = "";
    if (type === "video") {
      var v = document.createElement("video");
      v.src = src;
      v.controls = true;
      v.autoplay = !reduce;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.preload = "metadata";
      var poster = el.getAttribute("data-poster");
      if (poster) v.poster = poster;
      stage.appendChild(v);
    } else {
      var im = document.createElement("img");
      im.src = src;
      im.alt = cap;
      if (el.hasAttribute("data-scroll-poster")) im.className = "lb-long-poster";
      stage.appendChild(im);
    }

    countEl.textContent = pad(idx + 1) + " / " + pad(current.length);
    capEl.textContent = cap;
    subEl.textContent = sub;
    prev.disabled = current.length < 2;
    next.disabled = current.length < 2;
    prev.style.display = current.length < 2 ? "none" : "";
    next.style.display = current.length < 2 ? "none" : "";
  }

  function stopVideo() {
    var v = stage.querySelector("video");
    if (v) { try { v.pause(); } catch (e) {} }
  }

  function open(el) {
    var g = el.getAttribute("data-media-group") || "default";
    current = groups[g] || [el];
    idx = Math.max(0, current.indexOf(el));
    opener = document.activeElement;
    lb.classList.add("on");
    document.body.classList.add("locked");
    render();
    closeBtn.focus();
  }

  function close() {
    if (!lb.classList.contains("on")) return;
    stopVideo();
    stage.innerHTML = "";
    lb.classList.remove("on");
    document.body.classList.remove("locked");
    if (opener && opener.focus) opener.focus();
    opener = null;
  }

  function step(d) {
    if (current.length < 2) return;
    stopVideo();
    idx = (idx + d + current.length) % current.length;
    render();
  }

  triggers.forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      open(el);
    });
  });

  lb.addEventListener("click", function (e) {
    if (e.target.closest("[data-lb-close]")) close();
  });
  prev.addEventListener("click", function () { step(-1); });
  next.addEventListener("click", function () { step(1); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "Tab") {
      // 焦点锁在关闭按钮与两侧导航之间
      var focusables = [closeBtn, prev, next].filter(function (b) { return b.style.display !== "none"; });
      var i = focusables.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
      else if (!e.shiftKey && i === focusables.length - 1) { e.preventDefault(); focusables[0].focus(); }
    }
  });
})();
