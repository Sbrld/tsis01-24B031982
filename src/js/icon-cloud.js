(function (global) {
  "use strict";

  var TECH_ITEMS = [
    { name: "Python", slug: "python", short: "Py", color: "#3776AB" },
    { name: "TypeScript", slug: "typescript", short: "TS", color: "#3178C6" },
    { name: "JavaScript", slug: "javascript", short: "JS", color: "#CA8A04" },
    { name: "HTML5", slug: "html5", short: "HTML", color: "#E34F26" },
    { name: "CSS3", slug: "css", short: "CSS", color: "#1572B6" },
    { name: "FastAPI", slug: "fastapi", short: "API", color: "#009688" },
    { name: "Django", slug: "django", short: "Dj", color: "#092E20" },
    { name: "React", slug: "react", short: "Re", color: "#0284C7" },
    { name: "Angular", slug: "angular", short: "Ng", color: "#DD0031" },
    { name: "Tailwind CSS", slug: "tailwindcss", short: "TW", color: "#06B6D4" },
    { name: "Vite", slug: "vite", short: "Vite", color: "#646CFF" },
    { name: "pandas", slug: "pandas", short: "pd", color: "#150458" },
    { name: "NumPy", slug: "numpy", short: "np", color: "#013243" },
    { name: "scikit-learn", slug: "scikitlearn", short: "sk", color: "#E67E22" },
    { name: "Jupyter", slug: "jupyter", short: "Jup", color: "#F37626" },
    { name: "Git", slug: "git", short: "Git", color: "#F05032" },
    { name: "GitHub", slug: "github", short: "GH", color: "#181717" },
    { name: "Docker", slug: "docker", short: "Doc", color: "#2496ED" },
    { name: "Vitest", slug: "vitest", short: "Vt", color: "#6E9F18" }
  ];

  function createIconCloud(options) {
    var canvas = options.canvas;
    var activeLabelEl = options.activeLabelEl;
    var toggleBtn = options.toggleBtn;
    var getHintText = options.getHintText;
    var getReducedMotionHint = options.getReducedMotionHint;
    var getToggleLabels = options.getToggleLabels;

    if (!canvas || !canvas.getContext) {
      return null;
    }

    var ctx = canvas.getContext("2d");
    var motionQuery = global.matchMedia
      ? global.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    var state = {
      width: 300,
      height: 300,
      dpr: Math.min(global.devicePixelRatio || 1, 2),
      rotX: -0.22,
      rotY: 0.45,
      velX: 0.0022,
      velY: 0.0046,
      targetVelX: 0.0022,
      targetVelY: 0.0046,
      isDragging: false,
      lastPointerX: 0,
      lastPointerY: 0,
      pointerX: -999,
      pointerY: -999,
      pointerInside: false,
      hoveredItem: null,
      paused: Boolean(motionQuery && motionQuery.matches),
      reducedMotion: Boolean(motionQuery && motionQuery.matches),
      rafId: null
    };

    // Distribute points evenly on a unit sphere via Fibonacci lattice
    var count = TECH_ITEMS.length;
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));

    var nodes = TECH_ITEMS.map(function (item, idx) {
      var y = 1 - (idx / (count - 1)) * 2;
      var radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      var theta = goldenAngle * idx;

      var node = {
        name: item.name,
        short: item.short,
        color: item.color,
        x: Math.cos(theta) * radiusAtY,
        y: y,
        z: Math.sin(theta) * radiusAtY,
        img: null,
        loaded: false,
        screenX: 0,
        screenY: 0,
        screenR: 18,
        depth: 0
      };

      var img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = function () {
        node.img = img;
        node.loaded = true;
        if (state.paused) {
          drawFrame();
        }
      };
      img.onerror = function () {
        node.loaded = false;
      };
      var hex = item.color.replace("#", "");
      img.src = "https://cdn.simpleicons.org/" + item.slug + "/" + hex;

      return node;
    });

    function resize() {
      var parentWidth = canvas.parentElement ? canvas.parentElement.clientWidth : 300;
      var size = Math.max(220, Math.min(300, Math.floor(parentWidth)));
      state.width = size;
      state.height = size;
      state.dpr = Math.min(global.devicePixelRatio || 1, 2);

      canvas.width = Math.round(size * state.dpr);
      canvas.height = Math.round(size * state.dpr);
      canvas.style.width = size + "px";
      canvas.style.height = size + "px";

      drawFrame();
    }

    function syncToggleButton() {
      if (!toggleBtn || !getToggleLabels) {
        return;
      }
      var labels = getToggleLabels();
      toggleBtn.textContent = state.paused ? labels.resume : labels.pause;
      toggleBtn.setAttribute("aria-pressed", String(state.paused));
    }

    function updateCaption() {
      if (!activeLabelEl) {
        return;
      }
      if (state.hoveredItem) {
        activeLabelEl.textContent = state.hoveredItem.name;
      } else if (state.reducedMotion && getReducedMotionHint) {
        activeLabelEl.textContent = getReducedMotionHint();
      } else if (getHintText) {
        activeLabelEl.textContent = getHintText();
      }
    }

    function projectNodes() {
      var cosX = Math.cos(state.rotX);
      var sinX = Math.sin(state.rotX);
      var cosY = Math.cos(state.rotY);
      var sinY = Math.sin(state.rotY);

      var cx = state.width / 2;
      var cy = state.height / 2;
      var sphereRadius = state.width * 0.37;
      var perspective = 3.1;

      var projected = nodes.map(function (node) {
        // Rotate around Y then X
        var x1 = node.x * cosY - node.z * sinY;
        var z1 = node.x * sinY + node.z * cosY;

        var y2 = node.y * cosX - z1 * sinX;
        var z2 = node.y * sinX + z1 * cosX;

        var scale = perspective / (perspective - z2);
        node.screenX = cx + x1 * sphereRadius * scale;
        node.screenY = cy + y2 * sphereRadius * scale;
        node.depth = z2; // -1 (back) to +1 (front)
        node.screenR = (13.5 + ((z2 + 1) * 0.5) * 6.5) * (state.width / 300);

        return node;
      });

      projected.sort(function (a, b) {
        return a.depth - b.depth;
      });

      return projected;
    }

    function detectHovered(projected) {
      if (!state.pointerInside) {
        return null;
      }
      for (var i = projected.length - 1; i >= 0; i--) {
        var n = projected[i];
        var dx = state.pointerX - n.screenX;
        var dy = state.pointerY - n.screenY;
        if (dx * dx + dy * dy <= (n.screenR + 4) * (n.screenR + 4)) {
          return n;
        }
      }
      return null;
    }

    function drawFrame() {
      ctx.save();
      ctx.scale(state.dpr, state.dpr);
      ctx.clearRect(0, 0, state.width, state.height);

      // Subtle architectural guide circle
      var cx = state.width / 2;
      var cy = state.height / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, state.width * 0.43, 0, Math.PI * 2);
      ctx.strokeStyle = "#F3F4F6";
      ctx.lineWidth = 1;
      ctx.stroke();

      var projected = projectNodes();
      var hovered = detectHovered(projected);

      if (hovered !== state.hoveredItem) {
        state.hoveredItem = hovered;
        updateCaption();
      }

      for (var i = 0; i < projected.length; i++) {
        var n = projected[i];
        var isHovered = n === hovered;
        var depthNorm = (n.depth + 1) * 0.5; // 0..1
        var alpha = isHovered ? 1 : 0.34 + depthNorm * 0.66;
        var r = isHovered ? n.screenR * 1.15 : n.screenR;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Crisp circular tile
        ctx.beginPath();
        ctx.arc(n.screenX, n.screenY, r, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.lineWidth = isHovered ? 1.6 : 1;
        ctx.strokeStyle = isHovered ? "#0F766E" : "#E5E7EB";
        ctx.stroke();

        if (n.loaded && n.img) {
          var iconSize = r * 1.12;
          ctx.drawImage(
            n.img,
            n.screenX - iconSize / 2,
            n.screenY - iconSize / 2,
            iconSize,
            iconSize
          );
        } else {
          // Crisp fallback monogram badge
          ctx.fillStyle = n.color;
          ctx.font = "600 " + Math.max(9, Math.round(r * 0.62)) + "px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.short, n.screenX, n.screenY + 0.5);
        }

        ctx.restore();
      }

      ctx.restore();
    }

    function step() {
      if (!state.paused && !state.isDragging) {
        state.velX += (state.targetVelX - state.velX) * 0.08;
        state.velY += (state.targetVelY - state.velY) * 0.08;
        state.rotX += state.velX;
        state.rotY += state.velY;
      }

      drawFrame();

      if (!state.paused || state.isDragging || state.pointerInside) {
        state.rafId = global.requestAnimationFrame(step);
      } else {
        state.rafId = null;
      }
    }

    function ensureLoop() {
      if (state.rafId === null) {
        state.rafId = global.requestAnimationFrame(step);
      }
    }

    function getCanvasCoords(evt) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top
      };
    }

    canvas.addEventListener("pointerenter", function () {
      state.pointerInside = true;
      ensureLoop();
    });

    canvas.addEventListener("pointerleave", function () {
      state.pointerInside = false;
      state.isDragging = false;
      state.pointerX = -999;
      state.pointerY = -999;
      state.targetVelX = 0.0022;
      state.targetVelY = 0.0046;
      state.hoveredItem = null;
      updateCaption();
      drawFrame();
    });

    canvas.addEventListener("pointerdown", function (evt) {
      var pos = getCanvasCoords(evt);
      state.isDragging = true;
      state.lastPointerX = pos.x;
      state.lastPointerY = pos.y;
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(evt.pointerId);
        } catch (_) {
          // Ignore capture errors on unsupported devices
        }
      }
      ensureLoop();
    });

    canvas.addEventListener("pointermove", function (evt) {
      var pos = getCanvasCoords(evt);
      state.pointerX = pos.x;
      state.pointerY = pos.y;
      state.pointerInside = true;

      if (state.isDragging) {
        var dx = pos.x - state.lastPointerX;
        var dy = pos.y - state.lastPointerY;
        state.rotY += dx * 0.0085;
        state.rotX -= dy * 0.0085;
        state.lastPointerX = pos.x;
        state.lastPointerY = pos.y;
        drawFrame();
      } else if (!state.paused) {
        var normX = (pos.x / state.width - 0.5) * 2;
        var normY = (pos.y / state.height - 0.5) * 2;
        state.targetVelY = normX * 0.011;
        state.targetVelX = -normY * 0.011;
      } else {
        drawFrame();
      }
    });

    canvas.addEventListener("pointerup", function () {
      state.isDragging = false;
    });

    canvas.addEventListener("pointercancel", function () {
      state.isDragging = false;
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        state.paused = !state.paused;
        syncToggleButton();
        if (!state.paused) {
          ensureLoop();
        } else {
          drawFrame();
        }
      });
    }

    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener("change", function (e) {
        state.reducedMotion = e.matches;
        state.paused = e.matches;
        syncToggleButton();
        updateCaption();
        if (!state.paused) {
          ensureLoop();
        } else {
          drawFrame();
        }
      });
    }

    global.addEventListener("resize", resize);

    resize();
    syncToggleButton();
    updateCaption();

    if (!state.paused) {
      ensureLoop();
    }

    return {
      refreshLabels: function () {
        syncToggleButton();
        updateCaption();
      }
    };
  }

  global.createTechIconCloud = createIconCloud;
})(window);
