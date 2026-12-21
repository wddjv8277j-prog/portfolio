/* ============================================================
   site.js — 主题 / 提示气泡 / 滚动动效 / 筛选 / 复制 / 打印
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 0. 调试参数 ---------- */
  var noanim = /(^|[?&])noanim=1/.test(window.location.search);
  if (noanim) document.documentElement.setAttribute("data-noanim", "1");

  /* ---------- 1. 图标精灵 ---------- */
  var sprite = [
    '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">',
    '<symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3.2l2.5 5.4 5.9.7-4.4 4 1.2 5.8L12 16.3 6.8 19.1 8 13.3 3.6 9.3l5.9-.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-star-solid" viewBox="0 0 24 24"><path d="M12 2.6l3 6.4 7 .8-5.2 4.7 1.4 6.9L12 17.9l-6.2 3.5 1.4-6.9L2 9.8l7-.8z" fill="currentColor"/></symbol>',
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.4" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.8 20.2c.6-3.7 3.5-5.6 7.2-5.6s6.6 1.9 7.2 5.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>',
    '<symbol id="i-folder" viewBox="0 0 24 24"><path d="M3.4 7.2c0-.8.6-1.4 1.4-1.4h4l1.8 2.1h7.6c.8 0 1.4.6 1.4 1.4v7.6c0 .8-.6 1.4-1.4 1.4H4.8c-.8 0-1.4-.6-1.4-1.4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3.6l8 4-8 4-8-4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M4 12.2l8 4 8-4M4 16.6l8 4 8-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.2" y="5.6" width="17.6" height="12.8" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.8 6.6L12 13l8.2-6.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4.6 12h14M13.4 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5.4M6.6 10.8L12 5.2l5.4 5.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-grin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.4 13.6c.9 1.6 2.1 2.4 3.6 2.4s2.7-.8 3.6-2.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8.8 9.4h.02M15.2 9.4h.02" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>',
    '<symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3.6l1.7 5.1 5.1 1.7-5.1 1.7L12 17.2l-1.7-5.1L5.2 10.4l5.1-1.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8.4" y="8.4" width="11.2" height="11.2" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.6 8.4V5.6c0-.7-.5-1.2-1.2-1.2H5.6c-.7 0-1.2.5-1.2 1.2v8.8c0 .7.5 1.2 1.2 1.2h2.8" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>',
    '<symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3.6h7.6l4.4 4.4v12.4H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M13.4 3.6v4.6h4.6M8.8 12.4h6.4M8.8 16h4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>',
    '<symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3.6v11M7.4 10.4L12 15l4.6-4.6M4.6 19.4h14.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 4.8c2.6-.9 5.3-.9 8 1.2 2.7-2.1 5.4-2.1 8-1.2v13.4c-2.6-.9-5.3-.9-8 1.2-2.7-2.1-5.4-2.1-8-1.2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 6v13.4" stroke="currentColor" stroke-width="1.7"/></symbol>',
    '<symbol id="i-signpost" viewBox="0 0 24 24"><path d="M12 3.4v17.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M12 6.2h6.6l2 2.4-2 2.4H12z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 11.6H5.4l-2 2.4 2 2.4H12z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>',
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M3.8 6.2c0-.9.7-1.6 1.6-1.6h13.2c.9 0 1.6.7 1.6 1.6v8.2c0 .9-.7 1.6-1.6 1.6H9.4L4.8 20v-4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 9.2h8M8 12.2h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>',
    '<symbol id="i-play" viewBox="0 0 24 24"><rect x="3.4" y="5" width="17.2" height="14" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10.4 9.2l5 2.8-5 2.8z" fill="currentColor"/></symbol>',
    '<symbol id="i-list" viewBox="0 0 24 24"><path d="M8.6 6.6h11M8.6 12h11M8.6 17.4h11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="4.6" cy="6.6" r="1.2" fill="currentColor"/><circle cx="4.6" cy="12" r="1.2" fill="currentColor"/><circle cx="4.6" cy="17.4" r="1.2" fill="currentColor"/></symbol>',
    '<symbol id="i-pen" viewBox="0 0 24 24"><path d="M4.4 19.6l1-4.4L15.9 4.7l3.4 3.4L8.8 18.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14.3 6.3l3.4 3.4" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>',
    "</svg>"
  ].join("");

  if (!document.getElementById("i-star")) {
    document.body.insertAdjacentHTML("afterbegin", sprite);
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 2. 存储 ---------- */
  var store = {
    get: function (k, d) {
      try { return localStorage.getItem(k) || d; } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, v); } catch (e) {}
    }
  };

  /* ---------- 3. 主题 ---------- */
  var THEMES = ["light", "green", "dark", "gray"];
  var root = document.documentElement;

  function setTheme(id) {
    if (THEMES.indexOf(id) < 0) id = "light";
    root.setAttribute("data-theme", id);
    var sel = document.getElementById("themeSelect");
    if (sel && sel.value !== id) sel.value = id;
    document.querySelectorAll('[data-tone]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.tone===id)));
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=getComputedStyle(root).getPropertyValue('--paper').trim();
    store.set("dd.theme", id);
  }

  setTheme(store.get("dd.theme", store.get("xm.theme", "light")));

  var themeSelect = document.getElementById("themeSelect");
  if (themeSelect) {
    themeSelect.value = root.getAttribute("data-theme") || "light";
    themeSelect.addEventListener("change", function () { setTheme(this.value); });
  }

  // 同一套色样同时服务开场、站内导航和键盘快捷键。
  const tones = [['青蓝','#0877a1','#aae3f1'],['松石','#02675f','#96e1c6'],['午夜','#131d42','#8fa6ff'],['鸢尾','#6945b5','#dfb7e8']];
  const cover = document.querySelector('.opening');
  const landing = document.querySelector('.frontispiece');
  function palette(host) {
    const bar = document.createElement('div');
    bar.className = 'pigments';bar.setAttribute('role','group');bar.setAttribute('aria-label','作品集配色');
    tones.forEach(([label,deep,soft],i)=>{
      const dot=document.createElement('button');dot.type='button';dot.title=label;
      dot.dataset.tone=THEMES[i];dot.style.setProperty('--deep',deep);dot.style.setProperty('--soft',soft);
      dot.setAttribute('aria-label',label);dot.onclick=()=>setTheme(THEMES[i]);bar.append(dot);
    });
    host.append(bar);
  }
  if(themeSelect){[...themeSelect.options].forEach((o,i)=>o.textContent=tones[i][0]);palette(themeSelect.parentElement);themeSelect.hidden=true;}
  if(cover) palette(cover);
  setTheme(root.dataset.theme);
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const freeze = new URLSearchParams(location.search).get('noanim')==='1';
  function field(host){
    const fx=document.createElement('div');fx.className='ink-field';fx.setAttribute('aria-hidden','true');
    fx.innerHTML='<i></i><i></i><i></i>';host.prepend(fx);
    const glow=document.createElement('span');glow.className='ink-trace';glow.setAttribute('aria-hidden','true');fx.after(glow);
  }
  field(document.body);if(cover)field(cover);
  if(!freeze){
    const clearGlow=()=>root.classList.remove('pointer-lit');
    document.documentElement.addEventListener('pointerleave',clearGlow);
    window.addEventListener('blur',clearGlow);
    reducedMotion.addEventListener('change',clearGlow);
    let frame=0, x=0, y=0;
    window.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||reducedMotion.matches||root.classList.contains('resting'))return clearGlow();
      root.classList.add('pointer-lit');
      x=e.clientX;y=e.clientY;
      if(!frame)frame=requestAnimationFrame(()=>{
        frame=0;root.style.setProperty('--mx',x+'px');root.style.setProperty('--my',y+'px');
        root.style.setProperty('--lean-x',(x-innerWidth/2)*.105+'px');root.style.setProperty('--lean-y',(y-innerHeight/2)*.12+'px');
      });
    },{passive:true});
  }
  if(freeze)root.classList.add('resting');
  if(!freeze && matchMedia('(any-pointer:fine)').matches){
    const trail=document.createElement('div');
    trail.className='flight-trail'; trail.setAttribute('aria-hidden','true');
    trail.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147483646';
    const dots=[7,5,3].map((size,i)=>{
      const dot=document.createElement('i');
      dot.style.cssText=`position:absolute;top:0;left:0;width:${size}px;height:${size}px;border-radius:50%;background:var(--sky);box-shadow:0 0 8px var(--pigment);opacity:0;transition:transform ${75+i*55}ms ease-out,opacity 210ms`;
      trail.append(dot);return dot;
    });
    let timer,active=false;
    function fade(){active=false;dots.forEach(d=>d.style.opacity=0)}
    window.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||reducedMotion.matches)return fade();
      const host=document.querySelector('dialog[open]')||document.body;
      if(trail.parentNode!==host){host.append(trail);active=false}
      dots.forEach((dot,i)=>{
        const pos=`translate3d(${e.clientX+3-i*3}px,${e.clientY+19+i*4}px,0)`;
        dot.style.transitionDuration=active?`${75+i*55}ms,210ms`:'0ms,100ms';
        dot.style.transform=pos;dot.style.opacity=.65-i*.15;
      });
      active=true;clearTimeout(timer);timer=setTimeout(fade,180);
    },{passive:true});
    document.documentElement.addEventListener('pointerleave',fade);window.addEventListener('blur',fade);
  }
  // 采用项目本身的图片，而非统一图标。
  const shots={'case-xhs.html':'xhs-profile-wall.jpg','case-ipr.html':'ip-geographical-cover.jpg','case-cs.html':'cs-selected-cover.jpg','case-market.html':'tt-03-ar-result.jpg','case-wechat.html':'law-baijiahao-cover.jpg','case-committee.html':'committee-2024.jpg'};
  document.querySelectorAll('.case-card, .experience-link').forEach(a=>{
    const box=a.querySelector('.case-thumb'),name=shots[a.getAttribute('href')];if(!box||!name)return;
    const img=new Image();img.alt='';img.loading='lazy';img.src='assets/img/works/'+name;box.replaceChildren(img);
  });
  // 技能页手风琴：点开一条技能，原地展开看案例
  var skillItems = document.querySelectorAll(".skill-item");
  // 静态展开版（skills.html 已改为直接展开）：不绑定折叠交互
  if (document.querySelector(".skill-accordion.static")) skillItems = [];
  if (skillItems.length) {
    skillItems.forEach(function (item) {
      var head = item.querySelector(".skill-item-head");
      if (!head) return;
      head.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        // 同时只展开一条：先收起其他
        skillItems.forEach(function (o) {
          if (o !== item && o.classList.contains("open")) {
            o.classList.remove("open");
            var h = o.querySelector(".skill-item-head");
            if (h) h.setAttribute("aria-expanded", "false");
          }
        });
        item.classList.toggle("open", !isOpen);
        head.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
    if (e.key === "t" || e.key === "T") {
      var cur = root.getAttribute("data-theme");
      setTheme(THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length]);
    }
  });

  /* ---------- 4. 提示气泡 ---------- */
  var tipBox = document.createElement("div");
  tipBox.id = "tipBox";
  document.body.appendChild(tipBox);

  document.querySelectorAll("[data-tip]").forEach(function (el) {
    el.addEventListener("mouseenter", function () {
      tipBox.textContent = el.getAttribute("data-tip");
      tipBox.style.display = "block";
    });
    el.addEventListener("mousemove", function (e) {
      var x = Math.min(e.clientX + 14, window.innerWidth - tipBox.offsetWidth - 8);
      var y = Math.min(e.clientY + 18, window.innerHeight - tipBox.offsetHeight - 8);
      tipBox.style.left = x + "px";
      tipBox.style.top = y + "px";
    });
    el.addEventListener("mouseleave", function () {
      tipBox.style.display = "none";
    });
  });

  /* ---------- 5. 滚动显现 ---------- */
  var io = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          io.unobserve(en.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;

  document.querySelectorAll(".reveal").forEach(function (el, i) {
    var d = el.getAttribute("data-delay");
    if (d) el.style.transitionDelay = d + "ms";
    else if (i < 12) el.style.transitionDelay = (i % 4) * 55 + "ms";
    if (io && !noanim) io.observe(el);
    else el.classList.add("in");
  });

  /* ---------- 5b. 标语逐词点亮（B11） ---------- */
  // 每个词单独观察，按阅读顺序给递增过渡延迟，确保逐词点亮而非整块齐亮
  var manifesto = document.querySelector("[data-manifesto]");
  if (manifesto) {
    var mWords = Array.prototype.slice.call(manifesto.querySelectorAll(".m-word"));
    mWords.forEach(function (w, i) { w.style.transitionDelay = Math.min(i * 65, 520) + "ms"; });
    if (reduce || noanim || !("IntersectionObserver" in window)) {
      mWords.forEach(function (w) { w.classList.add("lit"); });
    } else {
      var mio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("lit");
          mio.unobserve(en.target);
        });
      }, { rootMargin: "0px 0px -28% 0px", threshold: 0.2 });
      mWords.forEach(function (w) { mio.observe(w); });
    }
  }

  /* ---------- 6. 项目筛选 ---------- */
  var filterBar = document.querySelector("[data-filter-bar]");
  if (filterBar) {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-tags]"));
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      filterBar.querySelectorAll("[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      items.forEach(function (it) {
        var tags = (it.getAttribute("data-tags") || "").split(/\s+/);
        var show = f === "all" || tags.indexOf(f) > -1;
        it.classList.toggle("hidden", !show);
        if (show) {
          it.style.animation = "none";
          void it.offsetWidth;
          it.style.animation = "fadeIn .3s ease";
        }
      });
      var countEl = document.querySelector("[data-filter-count]");
      if (countEl) countEl.textContent = items.filter(function (it) {
        return !it.classList.contains("hidden");
      }).length;
    });
  }

  /* ---------- 7. 复制 ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var label = btn.querySelector("span") || btn;
      var old = label.textContent;
      var done = function () {
        label.textContent = "已复制";
        btn.classList.add("copied");
        window.setTimeout(function () {
          label.textContent = old;
          btn.classList.remove("copied");
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  /* ---------- 8. 阅读进度 + 回到顶部 ---------- */
  var bar = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  var ticking = false;

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? window.scrollY / max : 0;
    if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
    if (toTop) toTop.classList.toggle("show", window.scrollY > 320);
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce || noanim ? "auto" : "smooth" });
    });
  }

  /* ---------- 9. 打印 ---------- */
  document.querySelectorAll("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      window.print();
    });
  });

  /* ---------- 10. 年份 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 11. 首页点按小交互 ---------- */
  // 问候贴纸：点一下换一句，文案不重复
  var helloBtn = document.querySelector("[data-hello]");
  if (helloBtn) {
    var hellos = [
      "保持热爱，自有光芒",
      "慢慢来，也会很快",
      "认真做的事，自有回响",
      "每一步都算数",
      "光会落在肯走的人身上",
      "把日子过成喜欢的模样",
      "心里有光，脚下有路",
      "今天也在好好向前"
    ];
    var hi = 0;
    var helloTxt = helloBtn.querySelector("[data-hello-text]");
    helloBtn.addEventListener("click", function () {
      hi = (hi + 1) % hellos.length;
      if (helloTxt) helloTxt.textContent = hellos[hi];
      helloBtn.classList.remove("swap");
      void helloBtn.offsetWidth;
      helloBtn.classList.add("swap");
    });
  }

  // Toolbox 标签：点一下掀起，再点落下（可多个同时掀起）
  document.querySelectorAll("[data-tap]").forEach(function (chip) {
    chip.setAttribute("role", "button");
    chip.setAttribute("tabindex", "0");
    chip.setAttribute("aria-pressed", "false");
    var toggle = function () {
      var on = chip.classList.toggle("tapped");
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    };
    chip.addEventListener("click", toggle);
    chip.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });
  /* ---------- 12. 漫画翻书转场 ---------- */
  (function () {
    var KEY = "dd.flipIn";
    var zones = document.querySelectorAll(".collage .zone");
    var fromFlip = false;
    try { fromFlip = sessionStorage.getItem(KEY) === "1"; sessionStorage.removeItem(KEY); } catch (e) {}

    // 目标页：入场时整页像刚翻开一样落位
    if (fromFlip && !reduce && !noanim) {
      document.documentElement.classList.add("fb-in");
      window.setTimeout(function () {
        document.documentElement.classList.remove("fb-in");
      }, 650);
    }

    if (!zones.length || reduce || noanim) return;

    var busy = false;
    zones.forEach(function (zone) {
      zone.addEventListener("click", function (e) {
        // 放行组合键（新标签/新窗口打开）
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var href = zone.getAttribute("href");
        if (!href || busy) return;
        e.preventDefault();
        busy = true;

        var label = zone.querySelector(".zone-label");
        var en = "Next", zh = "";
        if (label) {
          var b = label.querySelector(".en"), s = label.querySelector("small");
          if (b) en = b.textContent;
          if (s) zh = s.textContent;
        }
        var img = document.querySelector(".collage-img");
        var imgSrc = img ? img.getAttribute("src") : "";

        var fb = document.createElement("div");
        fb.className = "flipbook";
        fb.setAttribute("aria-hidden", "true");
        fb.innerHTML =
          '<div class="fb-under"><div class="fb-u-inner">' +
            '<span class="fb-u-en">' + en + '</span>' +
            '<span class="fb-u-zh">' + zh + '</span>' +
            '<span class="fb-u-tip">turn the page</span>' +
          '</div></div>' +
          '<div class="fb-sheet">' +
            '<div class="fb-face fb-front"><img src="' + imgSrc + '" alt=""></div>' +
            '<div class="fb-face fb-back"><span>DD</span></div>' +
          '</div>';
        document.body.appendChild(fb);
        fb.classList.add("on");
        var sheet = fb.querySelector(".fb-sheet");

        // 从原图的实际位置翻开，不再闪现一张被放大的全屏裁图。
        var box = img.getBoundingClientRect();
        Object.assign(sheet.style, {left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px'});
        window.addEventListener('pageshow', function () { fb.remove(); busy = false; }, {once:true});
        var turn = sheet.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-94deg)'}],{duration:390,easing:'cubic-bezier(.55,.02,.24,1)',fill:'forwards'});
        turn.finished.then(function () {
          try {sessionStorage.setItem(KEY, '1')} catch (err) {}
          window.location.href = href;
        });
      });
    });
  })();
})();
