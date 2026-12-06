(function (global) {
  "use strict";

  function createGradientField(options) {
    var canvas = options.canvas;
    if (!canvas || !canvas.getContext) {
      return null;
    }

    var ctx = canvas.getContext("2d");
    var wrap = canvas.parentElement;
    var motionQuery = global.matchMedia
      ? global.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    var state = {
      theme: options.initialTheme === "light" ? "light" : "dark",
      width: 960,
      height: 520,
      dpr: Math.min(global.devicePixelRatio || 1, 2),
      reducedMotion: Boolean(motionQuery && motionQuery.matches),
      inViewport: true,
      tabVisible: !document.hidden,
      cursorActive: false,
      cursorX: 0.65,
      cursorY: 0.45,
      rafId: null,
      contourCache: null,
      particles: []
    };

    // Analytic multi-well loss surface in normalized [0..1] coordinates
    var wells = [
      { x: 0.72, y: 0.42, amp: 1.15, sigma2: 0.048 },
      { x: 0.28, y: 0.72, amp: 0.78, sigma2: 0.055 },
      { x: 0.85, y: 0.78, amp: 0.62, sigma2: 0.035 }
    ];

    function lossAt(nx, ny, includeCursor) {
      var val = 0;
      for (var i = 0; i < wells.length; i++) {
        var w = wells[i];
        var dx = nx - w.x;
        var dy = ny - w.y;
        val -= w.amp * Math.exp(-(dx * dx + dy * dy) / (2 * w.sigma2));
      }
      if (includeCursor && state.cursorActive) {
        var cdx = nx - state.cursorX;
        var cdy = ny - state.cursorY;
        val -= 0.72 * Math.exp(-(cdx * cdx + cdy * cdy) / (2 * 0.022));
      }
      return val;
    }

    function gradAt(nx, ny) {
      var gx = 0;
      var gy = 0;
      for (var i = 0; i < wells.length; i++) {
        var w = wells[i];
        var dx = nx - w.x;
        var dy = ny - w.y;
        var e = w.amp * Math.exp(-(dx * dx + dy * dy) / (2 * w.sigma2)) / w.sigma2;
        gx += dx * e;
        gy += dy * e;
      }
      if (state.cursorActive) {
        var cdx = nx - state.cursorX;
        var cdy = ny - state.cursorY;
        var ce = 0.72 * Math.exp(-(cdx * cdx + cdy * cdy) / (2 * 0.022)) / 0.022;
        gx += cdx * ce;
        gy += cdy * ce;
      }
      return { x: gx, y: gy };
    }

    function spawnParticle() {
      return {
        x: Math.random(),
        y: Math.random(),
        px: 0,
        py: 0,
        life: 60 + Math.floor(Math.random() * 140),
        age: 0,
        accent: Math.random() < 0.22
      };
    }

    function initParticles() {
      var count = state.width < 768 ? 64 : 210;
      state.particles = [];
      for (var i = 0; i < count; i++) {
        var p = spawnParticle();
        p.px = p.x;
        p.py = p.y;
        p.age = Math.floor(Math.random() * p.life);
        state.particles.push(p);
      }
    }

    function buildContourCache() {
      var off = document.createElement("canvas");
      off.width = Math.max(1, Math.round(state.width * state.dpr));
      off.height = Math.max(1, Math.round(state.height * state.dpr));
      var octx = off.getContext("2d");
      octx.scale(state.dpr, state.dpr);

      var isDark = state.theme === "dark";
      var cols = Math.max(40, Math.floor(state.width / 16));
      var rows = Math.max(24, Math.floor(state.height / 16));
      var cellW = state.width / cols;
      var cellH = state.height / rows;

      var grid = [];
      for (var r = 0; r <= rows; r++) {
        var row = [];
        for (var c = 0; c <= cols; c++) {
          row.push(lossAt(c / cols, r / rows, false));
        }
        grid.push(row);
      }

      var levels = [-1.05, -0.88, -0.72, -0.56, -0.42, -0.28, -0.16];
      octx.lineWidth = 1;

      for (var l = 0; l < levels.length; l++) {
        var iso = levels[l];
        var isInner = l <= 1;
        octx.strokeStyle = isDark
          ? (isInner ? "rgba(76, 195, 217, 0.2)" : "rgba(91, 107, 127, 0.22)")
          : (isInner ? "rgba(14, 116, 144, 0.18)" : "rgba(100, 116, 139, 0.2)");

        octx.beginPath();
        for (var r2 = 0; r2 < rows; r2++) {
          for (var c2 = 0; c2 < cols; c2++) {
            var v0 = grid[r2][c2];
            var v1 = grid[r2][c2 + 1];
            var v2 = grid[r2 + 1][c2 + 1];
            var v3 = grid[r2 + 1][c2];

            var pts = [];
            if ((v0 < iso) !== (v1 < iso)) {
              var t0 = (iso - v0) / (v1 - v0);
              pts.push([c2 * cellW + t0 * cellW, r2 * cellH]);
            }
            if ((v1 < iso) !== (v2 < iso)) {
              var t1 = (iso - v1) / (v2 - v1);
              pts.push([(c2 + 1) * cellW, r2 * cellH + t1 * cellH]);
            }
            if ((v2 < iso) !== (v3 < iso)) {
              var t2 = (iso - v3) / (v2 - v3);
              pts.push([c2 * cellW + t2 * cellW, (r2 + 1) * cellH]);
            }
            if ((v3 < iso) !== (v0 < iso)) {
              var t3 = (iso - v0) / (v3 - v0);
              pts.push([c2 * cellW, r2 * cellH + t3 * cellH]);
            }

            if (pts.length === 2) {
              octx.moveTo(pts[0][0], pts[0][1]);
              octx.lineTo(pts[1][0], pts[1][1]);
            }
          }
        }
        octx.stroke();
      }

      // Subtle minima crosshairs
      octx.strokeStyle = isDark ? "rgba(76, 195, 217, 0.26)" : "rgba(14, 116, 144, 0.24)";
      for (var wIdx = 0; wIdx < wells.length; wIdx++) {
        var wx = wells[wIdx].x * state.width;
        var wy = wells[wIdx].y * state.height;
        octx.beginPath();
        octx.moveTo(wx - 5, wy);
        octx.lineTo(wx + 5, wy);
        octx.moveTo(wx, wy - 5);
        octx.lineTo(wx, wy + 5);
        octx.stroke();
      }

      state.contourCache = off;
    }

    function drawStatic() {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (state.contourCache) {
        ctx.drawImage(state.contourCache, 0, 0);
      }
      ctx.restore();
    }

    function stopLoop() {
      if (state.rafId !== null) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    }

    function step() {
      if (state.reducedMotion || !state.inViewport || !state.tabVisible) {
        stopLoop();
        return;
      }

      var isDark = state.theme === "dark";
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (state.contourCache) {
        ctx.drawImage(state.contourCache, 0, 0);
      }
      ctx.scale(state.dpr, state.dpr);

      var lr = 0.00058;
      for (var i = 0; i < state.particles.length; i++) {
        var p = state.particles[i];
        p.px = p.x;
        p.py = p.y;

        var g = gradAt(p.x, p.y);
        p.x -= g.x * lr;
        p.y -= g.y * lr;
        p.age++;

        var speedSq = g.x * g.x + g.y * g.y;
        if (
          p.age > p.life ||
          p.x < 0 || p.x > 1 || p.y < 0 || p.y > 1 ||
          speedSq < 0.008
        ) {
          var fresh = spawnParticle();
          p.x = fresh.x;
          p.y = fresh.y;
          p.px = fresh.x;
          p.py = fresh.y;
          p.life = fresh.life;
          p.age = 0;
          continue;
        }

        var fade = Math.sin((p.age / p.life) * Math.PI);
        ctx.beginPath();
        ctx.moveTo(p.px * state.width, p.py * state.height);
        ctx.lineTo(p.x * state.width, p.y * state.height);
        if (p.accent) {
          ctx.strokeStyle = isDark
            ? "rgba(76, 195, 217, " + (0.34 * fade).toFixed(3) + ")"
            : "rgba(14, 116, 144, " + (0.28 * fade).toFixed(3) + ")";
        } else {
          ctx.strokeStyle = isDark
            ? "rgba(154, 160, 168, " + (0.24 * fade).toFixed(3) + ")"
            : "rgba(91, 107, 127, " + (0.24 * fade).toFixed(3) + ")";
        }
        ctx.lineWidth = 1.15;
        ctx.stroke();

        ctx.fillStyle = p.accent
          ? (isDark ? "rgba(76, 195, 217, " + (0.55 * fade).toFixed(3) + ")" : "rgba(14, 116, 144, " + (0.45 * fade).toFixed(3) + ")")
          : (isDark ? "rgba(236, 234, 228, " + (0.32 * fade).toFixed(3) + ")" : "rgba(21, 23, 26, " + (0.25 * fade).toFixed(3) + ")");
        ctx.fillRect(p.x * state.width - 0.8, p.y * state.height - 0.8, 1.8, 1.8);
      }

      if (state.cursorActive) {
        var cx = state.cursorX * state.width;
        var cy = state.cursorY * state.height;
        ctx.beginPath();
        ctx.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? "rgba(255, 122, 69, 0.2)" : "rgba(194, 65, 12, 0.18)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.restore();
      state.rafId = global.requestAnimationFrame(step);
    }

    function ensureLoop() {
      if (state.reducedMotion) {
        stopLoop();
        drawStatic();
        return;
      }
      if (state.rafId === null && state.inViewport && state.tabVisible) {
        state.rafId = global.requestAnimationFrame(step);
      }
    }

    function resize() {
      var rect = wrap ? wrap.getBoundingClientRect() : { width: 960, height: 520 };
      state.width = Math.max(300, Math.floor(rect.width));
      state.height = Math.max(320, Math.floor(rect.height));
      state.dpr = Math.min(global.devicePixelRatio || 1, 2);

      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);

      buildContourCache();
      initParticles();
      drawStatic();
      ensureLoop();
    }

    var heroStage = canvas.closest ? canvas.closest(".hero-stage") : null;
    if (heroStage) {
      heroStage.addEventListener("pointermove", function (evt) {
        if (evt.pointerType !== "mouse" || state.width < 768) {
          return;
        }
        var rect = heroStage.getBoundingClientRect();
        state.cursorX = Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width));
        state.cursorY = Math.max(0, Math.min(1, (evt.clientY - rect.top) / rect.height));
        state.cursorActive = true;
      });
      heroStage.addEventListener("pointerleave", function () {
        state.cursorActive = false;
      });
    }

    if ("IntersectionObserver" in global) {
      var io = new IntersectionObserver(
        function (entries) {
          state.inViewport = entries[0] ? entries[0].isIntersecting : true;
          if (state.inViewport) {
            ensureLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0 }
      );
      io.observe(canvas);
    }

    document.addEventListener("visibilitychange", function () {
      state.tabVisible = !document.hidden;
      if (state.tabVisible) {
        ensureLoop();
      } else {
        stopLoop();
      }
    });

    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener("change", function (e) {
        state.reducedMotion = e.matches;
        ensureLoop();
      });
    }

    if ("ResizeObserver" in global && wrap) {
      var ro = new ResizeObserver(resize);
      ro.observe(wrap);
    } else {
      global.addEventListener("resize", resize);
    }

    if (wrap) {
      wrap.classList.add("has-canvas");
    }
    resize();

    return {
      setTheme: function (theme) {
        state.theme = theme === "light" ? "light" : "dark";
        buildContourCache();
        drawStatic();
      }
    };
  }

  global.createGradientField = createGradientField;
})(window);
