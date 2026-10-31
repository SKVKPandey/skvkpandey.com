/* =================================================================
   SKVK PANDEY — script.js
   Vanilla JS, no dependencies. Mobile nav, scroll progress, scroll
   reveal, hero word reveal, rotating word, glow/tilt/magnetic
   micro-interactions, scrollspy, dynamic year.
   ================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Dynamic year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("navMenu");

  function closeMenu() {
    if (!menu || !toggle) return;
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Nav border + scroll progress ---------- */
  var nav = document.getElementById("nav");
  var progress = document.querySelector(".scroll-progress");
  function onScroll() {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--scroll", max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Hero title: word-by-word reveal ---------- */
  var heroTitle = document.getElementById("heroTitle");
  if (heroTitle && !reduceMotion) {
    var wordIndex = 0;
    var splitNode = function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement("span");
          w.className = "w";
          var inner = document.createElement("span");
          inner.className = "w__inner";
          inner.style.setProperty("--i", wordIndex++);
          inner.textContent = part;
          w.appendChild(inner);
          frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        Array.prototype.slice.call(node.childNodes).forEach(splitNode);
      }
    };
    Array.prototype.slice.call(heroTitle.childNodes).forEach(splitNode);
    heroTitle.classList.add("is-split");
  }

  /* ---------- Rotating "currently shipping" word ---------- */
  var rotator = document.getElementById("rotator");
  if (rotator && !reduceMotion) {
    var words = ["websites that convert", "SaaS web apps", "building risk maps on Azure", "technical SEO fixes", "AI search visibility", "360° virtual tours"];
    var wEl = rotator.querySelector(".rotator__word");
    var idx = 0;
    setInterval(function () {
      wEl.classList.remove("is-on");
      wEl.classList.add("is-off");
      setTimeout(function () {
        idx = (idx + 1) % words.length;
        wEl.textContent = words[idx];
        wEl.classList.remove("is-off");
        wEl.classList.add("is-on");
      }, 360);
    }, 3200);
  }

  /* ---------- Cursor-aware glow + gentle tilt ---------- */
  if (finePointer && !reduceMotion) {
    var glowTargets = document.querySelectorAll(".venture, .skillgroup, .edu__item");
    glowTargets.forEach(function (el) {
      var glow = document.createElement("span");
      glow.className = "glow";
      glow.setAttribute("aria-hidden", "true");
      el.appendChild(glow);
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });

    var tiltTargets = document.querySelectorAll(".skillgroup, .edu__item");
    tiltTargets.forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        el.style.transform = "perspective(700px) translateY(-4px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });

    document.querySelectorAll(".btn--magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px, " + (dy - 2).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Scrollspy ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__menu a[href^="#"]:not(.btn)')
  );
  var spySections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if (spySections.length && "IntersectionObserver" in window) {
    var spyIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spySections.forEach(function (s) { spyIo.observe(s); });
  }
})();
