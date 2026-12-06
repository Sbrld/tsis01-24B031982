(function (global) {
  "use strict";

  var CLUSTERS = {
    ml: { cx: 0.25, cy: 0.34, rx: 0.20, ry: 0.23, dark: "#4CC3D9", light: "#0E7490", labelKey: "skills.clusterMl" },
    ai: { cx: 0.72, cy: 0.25, rx: 0.17, ry: 0.14, dark: "#FF7A45", light: "#C2410C", labelKey: "skills.clusterAi" },
    backend: { cx: 0.74, cy: 0.67, rx: 0.18, ry: 0.19, dark: "#7D93AE", light: "#475569", labelKey: "skills.clusterBackend" },
    frontend: { cx: 0.28, cy: 0.78, rx: 0.19, ry: 0.14, dark: "#A3B18A", light: "#4D6B3C", labelKey: "skills.clusterFrontend" }
  };

  // Well-spaced domain coordinates so labels stay separated across 375px-1440px
  var POINTS = [
    // ML & Data
    { name: "Python", cluster: "ml", x: 0.14, y: 0.20, proofs: ["skills.proofCareerLens", "skills.proofDs"] },
    { name: "scikit-learn", cluster: "ml", x: 0.31, y: 0.22, proofs: ["skills.proofCareerLens", "skills.proofDs"] },
    { name: "pandas", cluster: "ml", x: 0.11, y: 0.30, proofs: ["skills.proofCareerLens", "skills.proofDs"] },
    { name: "5-fold CV", cluster: "ml", x: 0.34, y: 0.32, proofs: ["skills.proofCareerLens"] },
    { name: "NumPy", cluster: "ml", x: 0.14, y: 0.40, proofs: ["skills.proofCareerLens", "skills.proofDs"] },
    { name: "Jupyter", cluster: "ml", x: 0.33, y: 0.42, proofs: ["skills.proofDs"] },
    { name: "Hypothesis testing", cluster: "ml", x: 0.14, y: 0.51, proofs: ["skills.proofDs"] },
    // Applied ML / NLP
    { name: "NLP extraction", cluster: "ai", x: 0.66, y: 0.19, proofs: ["skills.proofCareerLens"] },
    { name: "ML pipelines", cluster: "ai", x: 0.79, y: 0.27, proofs: ["skills.proofCareerLens"] },
    { name: "Google ML Course", cluster: "ai", x: 0.67, y: 0.35, proofs: ["skills.proofGoogleMl"] },
    // Backend & Ops
    { name: "FastAPI", cluster: "backend", x: 0.66, y: 0.56, proofs: ["skills.proofCareerLens"] },
    { name: "Django / DRF", cluster: "backend", x: 0.84, y: 0.61, proofs: ["skills.proofFindIt"] },
    { name: "REST APIs", cluster: "backend", x: 0.65, y: 0.68, proofs: ["skills.proofCareerLens", "skills.proofFindIt"] },
    { name: "Docker", cluster: "backend", x: 0.83, y: 0.74, proofs: ["skills.proofCareerLens"] },
    { name: "Git", cluster: "backend", x: 0.69, y: 0.80, proofs: ["skills.proofCareerLens", "skills.proofFindIt", "skills.proofCampus"] },
    // Frontend
    { name: "React", cluster: "frontend", x: 0.16, y: 0.72, proofs: ["skills.proofCareerLens", "skills.proofCampus"] },
    { name: "TypeScript", cluster: "frontend", x: 0.36, y: 0.72, proofs: ["skills.proofCampus"] },
    { name: "Angular", cluster: "frontend", x: 0.16, y: 0.84, proofs: ["skills.proofFindIt"] },
    { name: "Tailwind CSS", cluster: "frontend", x: 0.36, y: 0.84, proofs: ["skills.proofCampus"] }
  ];

  function createEmbeddingSpace(options) {
    var canvas = options.canvas;
    var tooltipEl = options.tooltipEl;
    var resetBtn = options.resetBtn;
    var t = options.t;
    var onClusterSelect = options.onClusterSelect;

    if (!canvas || !canvas.getContext) {
      return null;
    }

    var ctx = canvas.getContext("2d");
    var wrap = canvas.parentElement;

    var state = {
      theme: options.initialTheme === "light" ? "light" : "dark",
      width: 600,
      height: 400,
      dpr: Math.min(global.devicePixelRatio || 1, 2),
      panX: 0,
      panY: 0,
      isDragging: false,
      downX: 0,
      downY: 0,
      lastX: 0,
      lastY: 0,
      activeCluster: "all",
      hoveredPoint: null,
      pinnedPoint: null
    };

    function clusterColor(clusterId) {
      var c = CLUSTERS[clusterId];
      return state.theme === "dark" ? c.dark : c.light;
    }

    function toScreen(nx, ny) {
      var padX = state.width < 460 ? 22 : 34;
      var padY = 34;
      var w = state.width - padX * 2;
      var h = state.height - padY * 2;
      return {
        x: padX + nx * w + state.panX,
        y: padY + ny * h + state.panY
      };
    }

    function updateTooltip() {
      if (!tooltipEl) return;
      var pt = state.hoveredPoint || state.pinnedPoint;
      if (!pt) {
        tooltipEl.hidden = true;
        tooltipEl.textContent = "";
        return;
      }
      var proofStr = pt.proofs.map(function (k) { return t(k); }).join(", ");
      tooltipEl.textContent = pt.name + " -> " + proofStr;
      tooltipEl.hidden = false;
    }

    function rectsOverlap(a, b) {
      return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
    }

    function placeLabel(pos, textW, textH, placedBoxes) {
      var margin = 8;
      var candidates = [
        // Right of dot
        { x: pos.x + 9, y: pos.y - textH / 2, align: "left" },
        // Left of dot
        { x: pos.x - 9 - textW, y: pos.y - textH / 2, align: "left" },
        // Below dot centered
        { x: pos.x - textW / 2, y: pos.y + 8, align: "left" },
        // Above dot centered
        { x: pos.x - textW / 2, y: pos.y - 8 - textH, align: "left" },
        // Shifted lower-right
        { x: pos.x + 9, y: pos.y + 6, align: "left" },
        // Shifted upper-left
        { x: pos.x - 9 - textW, y: pos.y - 6 - textH, align: "left" }
      ];

      for (var i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        var box = { x: c.x - 2, y: c.y - 1, w: textW + 4, h: textH + 2 };
        var inBounds = box.x >= margin && box.x + box.w <= state.width - margin && box.y >= 12 && box.y + box.h <= state.height - 8;
        if (!inBounds) continue;

        var collides = false;
        for (var j = 0; j < placedBoxes.length; j++) {
          if (rectsOverlap(box, placedBoxes[j])) {
            collides = true;
            break;
          }
        }
        if (!collides) {
          placedBoxes.push(box);
          return { x: c.x, y: c.y + textH / 2 };
        }
      }

      // Fallback clamped inside canvas bounds
      var clampedX = Math.max(margin, Math.min(state.width - margin - textW, pos.x + 9));
      var clampedY = Math.max(14, Math.min(state.height - 10 - textH, pos.y - textH / 2));
      placedBoxes.push({ x: clampedX - 2, y: clampedY - 1, w: textW + 4, h: textH + 2 });
      return { x: clampedX, y: clampedY + textH / 2 };
    }

    function draw() {
      var isDark = state.theme === "dark";
      ctx.save();
      ctx.scale(state.dpr, state.dpr);
      ctx.clearRect(0, 0, state.width, state.height);

      // Subtle background grid
      ctx.strokeStyle = isDark ? "rgba(91, 107, 127, 0.14)" : "rgba(100, 116, 139, 0.14)";
      ctx.lineWidth = 1;
      var stepX = Math.max(64, Math.floor(state.width / 7));
      var stepY = Math.max(64, Math.floor(state.height / 5));

      ctx.beginPath();
      for (var gx = stepX; gx < state.width; gx += stepX) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, state.height);
      }
      for (var gy = stepY; gy < state.height; gy += stepY) {
        ctx.moveTo(0, gy);
        ctx.lineTo(state.width, gy);
      }
      ctx.stroke();

      var placedBoxes = [];

      // Draw dashed domain groups and clamped titles
      var clusterKeys = Object.keys(CLUSTERS);
      for (var cIdx = 0; cIdx < clusterKeys.length; cIdx++) {
        var cid = clusterKeys[cIdx];
        var cl = CLUSTERS[cid];
        var center = toScreen(cl.cx, cl.cy);
        var rx = Math.max(30, cl.rx * (state.width - 68));
        var ry = Math.max(24, cl.ry * (state.height - 68));
        var isDimmed = state.activeCluster !== "all" && state.activeCluster !== cid;
        var col = clusterColor(cid);

        ctx.save();
        ctx.globalAlpha = isDimmed ? 0.18 : 0.65;
        ctx.strokeStyle = col;
        ctx.lineWidth = state.activeCluster === cid ? 1.5 : 1;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.ellipse(center.x, center.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        var title = t(cl.labelKey).toUpperCase();
        ctx.font = "500 10.5px 'JetBrains Mono', monospace";
        var tw = ctx.measureText(title).width;
        var tx = Math.max(10 + tw / 2, Math.min(state.width - 10 - tw / 2, center.x));
        var ty = Math.max(16, center.y - ry - 6);
        ctx.fillStyle = col;
        ctx.textAlign = "center";
        ctx.fillText(title, tx, ty);
        placedBoxes.push({ x: tx - tw / 2 - 3, y: ty - 11, w: tw + 6, h: 14 });
        ctx.restore();
      }

      // Draw points + collision-free labels
      var focusPt = state.hoveredPoint || state.pinnedPoint;
      var fontSize = state.width < 460 ? 10.5 : 11.5;

      for (var i = 0; i < POINTS.length; i++) {
        var pt = POINTS[i];
        var pos = toScreen(pt.x, pt.y);
        var isDim = state.activeCluster !== "all" && state.activeCluster !== pt.cluster;
        var isFocus = pt === focusPt;
        var ptColor = clusterColor(pt.cluster);

        ctx.save();
        ctx.globalAlpha = isDim ? 0.24 : 1;

        if (isFocus) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 9.5, 0, Math.PI * 2);
          ctx.strokeStyle = ptColor;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, isFocus ? 5.2 : 4, 0, Math.PI * 2);
        ctx.fillStyle = ptColor;
        ctx.fill();

        ctx.font = (isFocus ? "600 " : "500 ") + fontSize + "px 'JetBrains Mono', monospace";
        var labelW = ctx.measureText(pt.name).width;
        var labelPos = placeLabel(pos, labelW, fontSize + 3, placedBoxes);

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isFocus
          ? (isDark ? "#ECEAE4" : "#15171A")
          : (isDark ? "#9AA0A8" : "#484E57");
        ctx.fillText(pt.name, labelPos.x, labelPos.y);
        ctx.restore();
      }

      ctx.restore();
    }

    function hitPoint(x, y) {
      var best = null;
      var bestDist = 260;
      for (var i = 0; i < POINTS.length; i++) {
        var pos = toScreen(POINTS[i].x, POINTS[i].y);
        var dx = x - pos.x;
        var dy = y - pos.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < bestDist) {
          bestDist = d2;
          best = POINTS[i];
        }
      }
      return best;
    }

    function hitCluster(x, y) {
      var keys = Object.keys(CLUSTERS);
      for (var i = 0; i < keys.length; i++) {
        var cid = keys[i];
        var cl = CLUSTERS[cid];
        var center = toScreen(cl.cx, cl.cy);
        var rx = Math.max(30, cl.rx * (state.width - 68));
        var ry = Math.max(24, cl.ry * (state.height - 68));
        var nx = (x - center.x) / rx;
        var ny = (y - center.y) / ry;
        if (nx * nx + ny * ny <= 1.1) return cid;
      }
      return null;
    }

    function getCoords(evt) {
      var rect = canvas.getBoundingClientRect();
      return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
    }

    function resize() {
      var rect = wrap ? wrap.getBoundingClientRect() : { width: 600, height: 400 };
      state.width = Math.max(260, Math.floor(rect.width));
      state.height = Math.max(300, Math.floor(rect.height));
      state.dpr = Math.min(global.devicePixelRatio || 1, 2);

      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      draw();
    }

    canvas.addEventListener("pointerdown", function (evt) {
      var pos = getCoords(evt);
      state.isDragging = true;
      state.downX = pos.x;
      state.downY = pos.y;
      state.lastX = pos.x;
      state.lastY = pos.y;
    });

    canvas.addEventListener("pointermove", function (evt) {
      var pos = getCoords(evt);
      if (state.isDragging) {
        var dx = pos.x - state.lastX;
        var dy = pos.y - state.lastY;
        state.panX = Math.max(-120, Math.min(120, state.panX + dx));
        state.panY = Math.max(-90, Math.min(90, state.panY + dy));
        state.lastX = pos.x;
        state.lastY = pos.y;
        draw();
      } else if (evt.pointerType === "mouse") {
        var hovered = hitPoint(pos.x, pos.y);
        if (hovered !== state.hoveredPoint) {
          state.hoveredPoint = hovered;
          canvas.style.cursor = hovered ? "pointer" : "grab";
          updateTooltip();
          draw();
        }
      }
    });

    canvas.addEventListener("pointerup", function (evt) {
      if (!state.isDragging) return;
      var pos = getCoords(evt);
      var moved = Math.hypot(pos.x - state.downX, pos.y - state.downY);
      state.isDragging = false;

      if (moved < 6) {
        var pt = hitPoint(pos.x, pos.y);
        if (pt) {
          state.pinnedPoint = pt === state.pinnedPoint ? null : pt;
          updateTooltip();
          draw();
          return;
        }
        var cid = hitCluster(pos.x, pos.y);
        if (cid && onClusterSelect) {
          onClusterSelect(state.activeCluster === cid ? "all" : cid);
        } else {
          state.pinnedPoint = null;
          updateTooltip();
          draw();
        }
      }
    });

    canvas.addEventListener("pointerleave", function () {
      state.isDragging = false;
      if (state.hoveredPoint) {
        state.hoveredPoint = null;
        updateTooltip();
        draw();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.panX = 0;
        state.panY = 0;
        state.pinnedPoint = null;
        updateTooltip();
        if (onClusterSelect) onClusterSelect("all");
        draw();
      });
    }

    if ("ResizeObserver" in global && wrap) {
      var ro = new ResizeObserver(resize);
      ro.observe(wrap);
    } else {
      global.addEventListener("resize", resize);
    }

    resize();

    return {
      setTheme: function (theme) {
        state.theme = theme === "light" ? "light" : "dark";
        draw();
      },
      setCluster: function (clusterId) {
        state.activeCluster = clusterId || "all";
        draw();
      },
      refreshLabels: function () {
        updateTooltip();
        draw();
      }
    };
  }

  global.createEmbeddingSpace = createEmbeddingSpace;
})(window);
