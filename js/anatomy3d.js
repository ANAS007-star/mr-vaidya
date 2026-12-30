// MediVision 3D — Interactive Real-Time 3D Anatomical Pathology Engine
// Zero-dependency high-DPI Canvas 3D renderer with orbit camera, zoom,
// lighting, X-ray shell transparency, hotspot projection, and animated progression.

window.Anatomy3DViewer = (function () {
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mixColor(c1, c2, t) {
    t = clamp(t, 0, 1);
    return [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
  }
  function rgb(c, a = 1) { return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }

  function shadeColor(base, intensity, rim = 0) {
    const k = clamp(intensity, 0.25, 1.35);
    const r = clamp(Math.round(base[0] * k + rim * 120), 0, 255);
    const g = clamp(Math.round(base[1] * k + rim * 220), 0, 255);
    const b = clamp(Math.round(base[2] * k + rim * 235), 0, 255);
    return [r, g, b];
  }

  class Viewer {
    constructor(canvas, tooltipEl) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.tooltipEl = tooltipEl;

      this.conditionId = "knee";
      this.modelIdOverride = "knee";
      this.complaintText = "";
      this.effectMode = "general";
      this.reliefMode = false;
      this.reliefLevel = 0; // smoothly animated 0..1
      this.hotspotsMeta = [];
      this.progress = 0.65; // 0..1
      this.showXray = true;
      this.showLabels = true;
      this.autoOrbit = true;
      this.playing = false;

      // Camera spherical coordinates + smooth damped targets + inertia
      this.rotY = 0.35;
      this.rotX = 0.22;
      this.zoom = 1.05;
      this.targetRotY = 0.35;
      this.targetRotX = 0.22;
      this.targetZoom = 1.05;
      this.velY = 0;
      this.velX = 0;
      this.isDragging = false;
      this.lastX = 0;
      this.lastY = 0;
      this.activePointers = new Map();
      this.lastPinchDist = null;

      // Ambient studio dust/depth particles
      this.ambientDots = Array.from({ length: 24 }, (_, i) => ({
        x: Math.sin(i * 12.7) * 195,
        y: Math.cos(i * 7.3) * 125,
        z: Math.sin(i * 4.1) * 150,
        r: 1.4 + (i % 3) * 0.9,
        sp: 0.3 + (i % 5) * 0.14
      }));

      this.time = 0;
      this.rafId = null;
      this.lastTs = 0;
      this.projectedPins = [];
      this.activePinId = null;
      this.hoverPinId = null;

      this.onProgressChange = null;
      this.onEffectChange = null;
      this.bindEvents();
      this.resize();
      this.startLoop();
    }

    detectEffectMode(condition, complaintText) {
      const blob = `${condition?.title || ""} ${condition?.shortName || ""} ${complaintText || ""}`.toLowerCase();
      const mid = condition?.modelId || condition?.id || "";
      if (/nebuliz|sinus|rhinitis|post.?nasal|sneez|blocked nose|runny nose|dust allergy|pollen/.test(blob)) return "sinus_nebulizer";
      if (mid === "snoring" && /snor|apnea|sleep/.test(blob)) return "snoring_vib";
      if (mid === "lungs" && /wheez|asthma|bronchit|inhaler|cough|breath/.test(blob)) return "asthma_wheeze";
      if (mid === "stomach" && /acid|reflux|gerd|heartburn|acidity|ulcer/.test(blob)) return "reflux_burn";
      if (mid === "kidney" && /stone|calculus|flank/.test(blob)) return "kidney_stone";
      if (mid === "heart") return "cardiac_plaque";
      if (mid === "spine") return "nerve_calm";
      if (mid === "knee") return "joint_relief";
      if (mid === "headache") return "headache_calm";
      if (mid === "skin") return "skin_soothe";
      return "general_relief";
    }

    getEffectMeta() {
      const map = {
        sinus_nebulizer: { badge: "● Live: Sinus Swelling + Post-Nasal Drip", reliefBadge: "● Nebulizer Mist Active — Clearing Sinus & Airway", reliefBtn: "💨 Nebulizer Mist" },
        snoring_vib: { badge: "● Live: Palate Vibration + Narrowed Airway", reliefBadge: "● Open Airway Support Active — Calm Flow", reliefBtn: "💨 Open Airway" },
        asthma_wheeze: { badge: "● Live: Bronchial Constriction + Wheeze", reliefBadge: "● Inhaler / Nebulizer Relief — Airways Open", reliefBtn: "💨 Inhaler Relief" },
        reflux_burn: { badge: "● Live: Gastric Acid Reflux Splash", reliefBadge: "● Acid Neutralized — LES Valve Calm", reliefBtn: "💊 Calm Acid" },
        kidney_stone: { badge: "● Live: Stone Obstruction + Flow Stress", reliefBadge: "● Hydration Flush — Clear Urine Flow", reliefBtn: "💧 Flush Flow" },
        cardiac_plaque: { badge: "● Live: Narrowed Artery + Blood Cells", reliefBadge: "● Improved Coronary Blood Flow Preview", reliefBtn: "❤️ Open Flow" },
        nerve_calm: { badge: "● Live: Disc Bulge + Sciatic Nerve Pulses", reliefBadge: "● Decompression — Calm Nerve Signal", reliefBtn: "🧘 Decompress" },
        joint_relief: { badge: "● Live: Cartilage Wear + Friction Glow", reliefBadge: "● Cushion & Anti-Inflammatory Relief", reliefBtn: "🧊 Reduce Swelling" },
        headache_calm: { badge: "● Live: Vessel Throb + Trigeminal Flare", reliefBadge: "● Vessels Relaxed — Calm Aura", reliefBtn: "🌿 Calm Vessels" },
        skin_soothe: { badge: "● Live: Barrier Irritation + Itch Flare", reliefBadge: "● Barrier Soothing — Redness Calming", reliefBtn: "🧴 Soothe Skin" },
        general_relief: { badge: "● Live: Problem Progression Animation", reliefBadge: "● Recovery / Relief Simulation Active", reliefBtn: "💊 Show Relief" }
      };
      return map[this.effectMode] || map.general_relief;
    }

    setReliefMode(flag) {
      this.reliefMode = Boolean(flag);
      if (this.onEffectChange) this.onEffectChange(this.getEffectMeta(), this.reliefMode);
    }

    setModel(condition, complaintText = "") {
      this.conditionId = condition.modelId || condition.id;
      this.modelIdOverride = condition.modelId || condition.id;
      this.complaintText = complaintText || "";
      this.effectMode = this.detectEffectMode(condition, this.complaintText);
      // Use dedicated Sinus & Nebulizer anatomy whenever user asks about sinus / allergy / nebulizer!
      if (this.effectMode === "sinus_nebulizer") {
        this.modelIdOverride = "sinus";
        this.hotspotsMeta = [
          { id: "frontal", label: "Frontal Sinus (Forehead)", text: "Trapped mucus & swelling here causes heavy forehead/eyebrow pressure." },
          { id: "maxillary", label: "Maxillary Sinus (Cheek)", text: "Allergic inflammation swells cheek cavities and triggers sneezing." },
          { id: "drip", label: "Post-Nasal Drip", text: "Mucus sliding down the throat irritates airways causing night cough or wheeze." },
          { id: "nebulizer", label: "Airway / Nebulizer Zone", text: "Sterile 0.9% saline mist (or Rx respules) reaches deep airway to loosen thick mucus." }
        ];
      } else {
        this.hotspotsMeta = condition.hotspots || [];
      }
      this.reliefMode = false;
      this.reliefLevel = 0;
      this.activePinId = null;
      this.hideTooltip();
      this.resetView();
      if (this.onEffectChange) this.onEffectChange(this.getEffectMeta(), this.reliefMode);
    }

    setProgress(val) {
      this.progress = clamp(val, 0, 1);
    }

    setPlaying(flag) {
      this.playing = Boolean(flag);
      if (this.playing && this.progress >= 0.98) {
        this.progress = 0;
      }
    }

    resetView() {
      const defaults = {
        knee: { rx: 0.14, ry: 0.28, z: 1.08 },
        heart: { rx: 0.12, ry: -0.22, z: 1.08 },
        spine: { rx: 0.20, ry: -0.45, z: 1.05 },
        lungs: { rx: 0.10, ry: 0.22, z: 1.05 },
        pancreas: { rx: 0.18, ry: 0.16, z: 1.08 },
        stomach: { rx: 0.12, ry: -0.18, z: 1.06 },
        snoring: { rx: 0.08, ry: -0.28, z: 1.08 },
        sinus: { rx: 0.06, ry: -0.22, z: 1.1 },
        headache: { rx: 0.16, ry: 0.26, z: 1.08 },
        skin: { rx: 0.22, ry: 0.35, z: 1.05 },
        eye: { rx: 0.08, ry: -0.26, z: 1.08 },
        ear: { rx: 0.12, ry: 0.22, z: 1.08 },
        tooth: { rx: 0.14, ry: 0.28, z: 1.06 },
        kidney: { rx: 0.12, ry: 0.18, z: 1.06 },
        liver: { rx: 0.14, ry: -0.20, z: 1.08 },
        thyroid: { rx: 0.08, ry: 0.20, z: 1.08 }
      };
      const d = defaults[this.modelIdOverride] || defaults[this.conditionId] || { rx: 0.15, ry: 0.25, z: 1.05 };
      this.targetRotX = d.rx;
      this.targetRotY = d.ry;
      this.targetZoom = d.z;
      this.velX = 0;
      this.velY = 0;
    }

    setViewPreset(preset) {
      this.autoOrbit = false;
      this.syncAutoOrbitBtn();
      this.velX = 0;
      this.velY = 0;
      if (preset === "front") { this.targetRotX = 0.08; this.targetRotY = 0.0; this.targetZoom = 1.08; }
      else if (preset === "side") { this.targetRotX = 0.06; this.targetRotY = -1.25; this.targetZoom = 1.12; }
      else if (preset === "top") { this.targetRotX = 0.88; this.targetRotY = 0.18; this.targetZoom = 1.05; }
      else if (preset === "close") { this.targetZoom = 1.48; }
    }

    focusPinByIndex(idx) {
      if (!this.projectedPins.length) return;
      const safeIdx = ((idx % this.projectedPins.length) + this.projectedPins.length) % this.projectedPins.length;
      const pin = this.projectedPins[safeIdx];
      this.activePinId = pin.id;
      this.autoOrbit = false;
      this.syncAutoOrbitBtn();
      // Gently turn camera slightly toward the pin's side
      const nudge = pin.sx < this.w * 0.45 ? 0.18 : (pin.sx > this.w * 0.55 ? -0.18 : 0);
      this.targetRotY += nudge;
      this.showTooltip(pin, safeIdx);
    }

    tourNext(delta = 1) {
      if (!this.projectedPins.length) return;
      const cur = this.projectedPins.findIndex((p) => p.id === this.activePinId);
      const next = cur < 0 ? 0 : cur + delta;
      this.focusPinByIndex(next);
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(300, rect.width);
      this.h = Math.max(260, rect.height);
      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    bindEvents() {
      window.addEventListener("resize", () => this.resize());

      this.canvas.addEventListener("pointerdown", (e) => {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.activePointers.size === 2) {
          const pts = Array.from(this.activePointers.values());
          this.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          this.isDragging = false;
          return;
        }
        const hitIdx = this.projectedPins.findIndex((p) => Math.hypot(e.clientX - this.canvas.getBoundingClientRect().left - p.sx, e.clientY - this.canvas.getBoundingClientRect().top - p.sy) < 18);
        if (this.showLabels && hitIdx >= 0) {
          const hit = this.projectedPins[hitIdx];
          if (this.activePinId === hit.id) {
            this.activePinId = null;
            this.hideTooltip();
          } else {
            this.focusPinByIndex(hitIdx);
          }
          return;
        }
        this.isDragging = true;
        this.autoOrbit = false;
        this.velX = 0;
        this.velY = 0;
        this.syncAutoOrbitBtn();
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      });

      this.canvas.addEventListener("pointermove", (e) => {
        if (this.activePointers.has(e.pointerId)) {
          this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }
        if (this.activePointers.size === 2) {
          const pts = Array.from(this.activePointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (this.lastPinchDist) {
            const delta = (dist - this.lastPinchDist) * 0.004;
            this.targetZoom = clamp(this.targetZoom + delta, 0.72, 1.72);
          }
          this.lastPinchDist = dist;
          return;
        }
        if (this.isDragging) {
          const dx = e.clientX - this.lastX;
          const dy = e.clientY - this.lastY;
          this.targetRotY += dx * 0.009;
          this.targetRotX = clamp(this.targetRotX + dy * 0.0072, -1.05, 1.05);
          this.velY = dx * 0.00055;
          this.velX = dy * 0.0004;
          this.lastX = e.clientX;
          this.lastY = e.clientY;
          return;
        }
        const hit = this.hitTestPin(e);
        this.hoverPinId = hit ? hit.id : null;
        this.canvas.style.cursor = hit ? "pointer" : "grab";
        if (hit && this.showLabels && !this.activePinId) {
          const idx = this.projectedPins.findIndex((p) => p.id === hit.id);
          this.showTooltip(hit, idx);
        } else if (!this.activePinId) {
          this.hideTooltip();
        }
      });

      const stopDrag = (e) => {
        if (e && this.activePointers.has(e.pointerId)) this.activePointers.delete(e.pointerId);
        if (this.activePointers.size < 2) this.lastPinchDist = null;
        this.isDragging = false;
      };
      this.canvas.addEventListener("pointerup", stopDrag);
      this.canvas.addEventListener("pointercancel", stopDrag);
      this.canvas.addEventListener("dblclick", () => this.resetView());

      this.canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.targetZoom = clamp(this.targetZoom - e.deltaY * 0.0011, 0.72, 1.72);
      }, { passive: false });
    }

    syncAutoOrbitBtn() {
      const btn = document.getElementById("btnToggleAuto");
      if (btn) btn.classList.toggle("active", this.autoOrbit);
    }

    hitTestPin(e) {
      if (!this.showLabels) return null;
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const pin of this.projectedPins) {
        const d = Math.hypot(mx - pin.sx, my - pin.sy);
        if (d < 16) return pin;
      }
      return null;
    }

    showTooltip(pin, idx = 0) {
      if (!this.tooltipEl) return;
      const total = this.projectedPins.length || 1;
      this.tooltipEl.hidden = false;
      this.tooltipEl.innerHTML = `
        <strong>${idx + 1}. ${pin.label}</strong>
        <span>${pin.text}</span>
        <div class="hotspot-tour-btns">
          <button type="button" data-tour="-1">‹ Prev</button>
          <span>Part ${idx + 1} of ${total}</span>
          <button type="button" data-tour="1">Next ›</button>
        </div>
      `;
      this.tooltipEl.querySelectorAll("[data-tour]").forEach((b) => {
        b.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this.tourNext(Number(b.dataset.tour));
        });
      });
    }

    hideTooltip() {
      if (!this.tooltipEl) return;
      this.tooltipEl.hidden = true;
    }

    // Transform 3D point (x, y, z) -> screen { sx, sy, z, scale }
    project(x, y, z) {
      const cy = Math.cos(this.rotY), sy = Math.sin(this.rotY);
      const cx = Math.cos(this.rotX), sx = Math.sin(this.rotX);

      // Rotate Y
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      // Rotate X
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      const fov = 560;
      const camZ = 470 / this.zoom;
      const denom = Math.max(80, camZ + z2);
      const s = fov / denom;
      return {
        sx: this.w * 0.5 + x1 * s,
        sy: this.h * 0.5 + y2 * s,
        z: z2,
        scale: s,
        nx: x1, ny: y2, nz: z2
      };
    }

    // Helper: push shaded ellipsoid/sphere primitive to draw list
    pushSphere(list, x, y, z, rx, ry, rz, color, alpha = 1, specular = 0.55, outline = null) {
      const p = this.project(x, y, z);
      list.push({
        type: "ellipsoid",
        z: p.z,
        sx: p.sx,
        sy: p.sy,
        rx: Math.max(1.5, rx * p.scale),
        ry: Math.max(1.5, ry * p.scale),
        rz: rz * p.scale,
        color,
        alpha,
        specular,
        outline
      });
    }

    // Helper: push glowing particle
    pushGlow(list, x, y, z, r, color, alpha = 0.85) {
      const p = this.project(x, y, z);
      list.push({
        type: "glow",
        z: p.z,
        sx: p.sx,
        sy: p.sy,
        r: Math.max(1.5, r * p.scale),
        color,
        alpha
      });
    }

    // Helper: push thick 3D capsule segment between two points
    pushCapsule(list, p1, p2, radius, color, alpha = 1, outline = null) {
      const a = this.project(p1[0], p1[1], p1[2]);
      const b = this.project(p2[0], p2[1], p2[2]);
      list.push({
        type: "capsule",
        z: (a.z + b.z) * 0.5,
        a, b,
        radius: Math.max(2, radius * ((a.scale + b.scale) * 0.5)),
        color,
        alpha,
        outline
      });
    }

    // Helper: push shaded 3D disc ring / cylinder slice
    pushRing(list, x, y, z, rx, ry, color, strokeWidth, alpha = 1) {
      const p = this.project(x, y, z);
      list.push({
        type: "ring",
        z: p.z,
        sx: p.sx,
        sy: p.sy,
        rx: Math.max(2, rx * p.scale),
        ry: Math.max(2, ry * p.scale),
        color,
        lw: Math.max(1.5, strokeWidth * p.scale),
        alpha
      });
    }

    // Render all sorted primitives cleanly
    renderList(list) {
      const ctx = this.ctx;
      list.sort((a, b) => b.z - a.z); // far to near

      for (const item of list) {
        ctx.save();
        if (item.type === "ellipsoid") {
          const { sx, sy, rx, ry, color, alpha, specular, outline } = item;
          const grad = ctx.createRadialGradient(
            sx - rx * 0.32, sy - ry * 0.32, Math.max(1, Math.min(rx, ry) * 0.08),
            sx, sy, Math.max(rx, ry) * 1.1
          );
          const hi = shadeColor(color, 1.28, specular * 0.35);
          const mid = shadeColor(color, 0.96);
          const lo = shadeColor(color, 0.48);
          grad.addColorStop(0, rgb(hi, alpha));
          grad.addColorStop(0.5, rgb(mid, alpha));
          grad.addColorStop(1, rgb(lo, alpha * 0.96));

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();

          if (specular > 0.35 && alpha > 0.35) {
            ctx.fillStyle = `rgba(255,255,255,${alpha * specular * 0.42})`;
            ctx.beginPath();
            ctx.ellipse(sx - rx * 0.28, sy - ry * 0.32, rx * 0.24, ry * 0.14, -0.4, 0, Math.PI * 2);
            ctx.fill();
          }

          if (outline) {
            ctx.strokeStyle = outline;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        } else if (item.type === "capsule") {
          const { a, b, radius, color, alpha, outline } = item;
          ctx.lineCap = "round";
          // Darker body stroke
          ctx.strokeStyle = rgb(shadeColor(color, 0.52), alpha);
          ctx.lineWidth = radius * 2;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
          // Midtone
          ctx.strokeStyle = rgb(color, alpha);
          ctx.lineWidth = radius * 1.55;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
          // Specular ridge
          ctx.strokeStyle = rgb(shadeColor(color, 1.32, 0.25), alpha * 0.65);
          ctx.lineWidth = Math.max(1, radius * 0.55);
          ctx.beginPath();
          ctx.moveTo(a.sx - radius * 0.22, a.sy - radius * 0.22);
          ctx.lineTo(b.sx - radius * 0.22, b.sy - radius * 0.22);
          ctx.stroke();
          if (outline) {
            ctx.strokeStyle = outline;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        } else if (item.type === "glow") {
          const grad = ctx.createRadialGradient(item.sx, item.sy, 0, item.sx, item.sy, item.r);
          grad.addColorStop(0, rgb(item.color, item.alpha));
          grad.addColorStop(0.4, rgb(item.color, item.alpha * 0.55));
          grad.addColorStop(1, rgb(item.color, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, item.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (item.type === "ring") {
          ctx.strokeStyle = rgb(item.color, item.alpha);
          ctx.lineWidth = item.lw;
          ctx.beginPath();
          ctx.ellipse(item.sx, item.sy, item.rx, item.ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    drawBackgroundGrid() {
      const ctx = this.ctx;
      // Subtle clinical radial atmosphere
      const bg = ctx.createRadialGradient(this.w * 0.5, this.h * 0.42, 30, this.w * 0.5, this.h * 0.5, Math.max(this.w, this.h) * 0.65);
      bg.addColorStop(0, "#153244");
      bg.addColorStop(0.55, "#0a1924");
      bg.addColorStop(1, "#050b12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, this.w, this.h);

      // Perspective floor grid ring
      ctx.save();
      ctx.strokeStyle = "rgba(94, 234, 212, 0.11)";
      ctx.lineWidth = 1;
      for (const r of [95, 145, 195]) {
        const pts = [];
        for (let i = 0; i <= 48; i++) {
          const ang = (i / 48) * Math.PI * 2;
          pts.push(this.project(Math.cos(ang) * r, 145, Math.sin(ang) * r));
        }
        ctx.beginPath();
        pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy));
        ctx.stroke();
      }
      // Subtle floating ambient studio depth particles
      for (const dot of this.ambientDots) {
        const py = dot.y + Math.sin(this.time * dot.sp + dot.x * 0.03) * 14;
        const p = this.project(dot.x, py, dot.z);
        if (p.sx < 0 || p.sx > this.w || p.sy < 0 || p.sy > this.h) continue;
        ctx.fillStyle = this.reliefLevel > 0.25 ? "rgba(52, 211, 153, 0.22)" : "rgba(94, 234, 212, 0.16)";
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dot.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawHotspots(pinCoords) {
      this.projectedPins = [];
      if (!this.showLabels) return;
      const ctx = this.ctx;

      pinCoords.forEach((pc, idx) => {
        const meta = this.hotspotsMeta[idx] || { id: pc.id, label: pc.id, text: "" };
        const p = this.project(pc.x, pc.y, pc.z);
        const item = { id: meta.id, label: meta.label, text: meta.text, sx: p.sx, sy: p.sy };
        this.projectedPins.push(item);

        const isActive = this.activePinId === item.id || this.hoverPinId === item.id;
        const pulse = 1 + Math.sin(this.time * 4 + idx) * 0.18;

        ctx.save();
        ctx.strokeStyle = isActive ? "#5eead4" : "rgba(94,234,212,0.55)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 11 * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = isActive ? "#0d9488" : "#0f172a";
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#5eead4";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.font = "700 10px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(idx + 1), p.sx, p.sy + 0.5);

        // Mini label pill
        if (isActive || this.w > 460) {
          ctx.font = "600 10.5px system-ui, sans-serif";
          const tw = ctx.measureText(item.label).width;
          const side = p.sx > this.w * 0.55 ? -1 : 1;
          const lx = side > 0 ? p.sx + 16 : p.sx - 16 - (tw + 12);
          const ly = p.sy - 10;
          ctx.fillStyle = isActive ? "rgba(13,148,136,0.92)" : "rgba(15,23,42,0.72)";
          ctx.strokeStyle = isActive ? "#99f6e4" : "rgba(148,163,184,0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lx, ly, tw + 12, 20, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#f1f5f9";
          ctx.textAlign = "left";
          ctx.fillText(item.label, lx + 6, ly + 10.5);
        }
        ctx.restore();
      });
    }

    // ==================== 6 ANATOMICAL 3D MODELS ====================

    buildKnee(list, t) {
      const bone = [232, 224, 205];
      const boneDark = [212, 202, 180];
      const cartHealthy = [56, 189, 248];
      const cartBad = [225, 29, 72];
      const gapShrink = t * 18; // bones draw closer together

      // Femur shaft + condyles (upper)
      for (let i = 0; i < 6; i++) {
        this.pushCapsule(list, [0, -135 + i * 18, 0], [0, -110 + i * 18, 0], 24 + i * 1.4, bone, 1);
      }
      this.pushSphere(list, -26, -24 + gapShrink * 0.45, 0, 31, 28, 30, bone, 1, 0.45);
      this.pushSphere(list, 26, -24 + gapShrink * 0.45, 0, 31, 28, 30, bone, 1, 0.45);
      this.pushSphere(list, 0, -28 + gapShrink * 0.45, -4, 30, 22, 24, boneDark, 1, 0.35);

      // Articular cartilage coating (erodes & reddens on medial left side)
      const cartThickness = lerp(11, 2.2, t);
      const medCartCol = mixColor(cartHealthy, cartBad, t);
      this.pushSphere(list, -26, -3 + gapShrink * 0.42, 4, 29 - t * 6, cartThickness, 27, medCartCol, lerp(0.92, 0.72, t), 0.7);
      this.pushSphere(list, 26, -2 + gapShrink * 0.42, 4, 29, lerp(11, 7.5, t), 27, mixColor(cartHealthy, [245, 158, 11], t * 0.45), 0.88, 0.7);

      // Meniscus wedges
      const menCol = mixColor([45, 212, 191], [234, 88, 12], t * 0.8);
      this.pushRing(list, -24, 10 + gapShrink * 0.1, 4, 25 + t * 5, 8, menCol, lerp(8, 4.5, t), 0.9);
      this.pushRing(list, 24, 10 + gapShrink * 0.1, 4, 24, 8, [45, 212, 191], 8, 0.9);

      // Osteophyte bone spurs appearing on edges as t rises
      if (t > 0.32) {
        const sp = (t - 0.32) / 0.68;
        this.pushSphere(list, -56, 18, 8, 7 * sp, 6 * sp, 6 * sp, [245, 190, 145], 0.95, 0.4);
        this.pushSphere(list, -53, -8 + gapShrink * 0.4, 6, 6 * sp, 5 * sp, 5 * sp, [245, 190, 145], 0.95, 0.4);
        this.pushSphere(list, 54, 17, 6, 5 * sp, 4 * sp, 4 * sp, [245, 190, 145], 0.9, 0.4);
      }

      // Tibia plateau + lower shaft
      this.pushSphere(list, -26, 26 - gapShrink * 0.35, 0, 32, 16, 30, bone, 1, 0.42);
      this.pushSphere(list, 26, 26 - gapShrink * 0.35, 0, 32, 16, 30, bone, 1, 0.42);
      this.pushCapsule(list, [0, 32, 0], [0, 128, 0], 24, boneDark, 1);
      // Fibula side rod
      this.pushCapsule(list, [42, 34, -8], [46, 126, -10], 9.5, bone, 0.96);

      // Patella (kneecap floating front in X-ray mode)
      this.pushSphere(list, 0, -16, 46, 20, 23, 10, bone, this.showXray ? 0.34 : 0.95, 0.55, "rgba(255,255,255,0.28)");

      // Synovial fluid swelling capsule
      if (this.showXray) {
        const swellR = lerp(64, 82, t);
        const synCol = mixColor([56, 189, 248], [244, 63, 94], t * 0.72);
        this.pushSphere(list, -8 * t, 4, 0, swellR, lerp(58, 72, t), 56, synCol, lerp(0.11, 0.25, t), 0.25, "rgba(125,211,252,0.22)");
      }

      // Animated inflammation & friction spark particles on medial compartment
      if (t > 0.2) {
        const count = Math.round(t * 16);
        for (let i = 0; i < count; i++) {
          const ang = this.time * 2.1 + i * 1.4;
          const r = 8 + Math.sin(this.time * 3 + i) * 16;
          this.pushGlow(list, -26 + Math.cos(ang) * r, 8 + Math.sin(ang * 1.3) * 8, 12 + Math.sin(ang) * 12, 10 + t * 8, [251, 113, 133], 0.55 * t);
        }
      }

      return [
        { id: "femur", x: 18, y: -62, z: 22 },
        { id: "cartilage", x: -32, y: 2, z: 26 },
        { id: "meniscus", x: 34, y: 12, z: 24 },
        { id: "synovium", x: -58, y: 16, z: 16 }
      ];
    }

    buildHeart(list, t) {
      const beat = Math.sin(this.time * (this.playing ? 5.8 : 4.2));
      const pulse = 1 + Math.pow(Math.max(0, beat), 4) * 0.055;
      const myoColor = mixColor([190, 24, 62], [150, 28, 52], t * 0.5);

      // Heart chambers (beating translucent shell if X-ray)
      const alpha = this.showXray ? 0.58 : 0.94;
      this.pushSphere(list, 14, 16, 0, 56 * pulse, 68 * pulse, 50 * pulse, myoColor, alpha, 0.55); // Left ventricle
      this.pushSphere(list, -24, 6, 8, 42 * pulse, 54 * pulse, 42 * pulse, [215, 42, 76], alpha, 0.5); // Right ventricle
      this.pushSphere(list, 28, -38, -8, 28 * pulse, 26 * pulse, 26 * pulse, [175, 25, 58], alpha, 0.45); // LA
      this.pushSphere(list, -28, -34, 4, 28 * pulse, 28 * pulse, 24 * pulse, [160, 32, 68], alpha, 0.45); // RA

      // Aortic arch & vessels
      this.pushCapsule(list, [-6, -52, -4], [-4, -95, -6], 18, [220, 38, 70], 0.92);
      this.pushCapsule(list, [-4, -95, -6], [28, -90, -10], 16, [220, 38, 70], 0.9);
      this.pushCapsule(list, [10, -56, 10], [-26, -78, 12], 14, [59, 130, 246], 0.85); // Pulmonary artery

      // Main anterior coronary artery (cutaway tube right down the front)
      const vesselPts = [
        [2, -32, 46],
        [8, -6, 54],
        [14, 24, 52],
        [22, 54, 44],
        [28, 80, 32]
      ];
      for (let i = 0; i < vesselPts.length - 1; i++) {
        this.pushCapsule(list, vesselPts[i], vesselPts[i + 1], 11, [244, 63, 94], 0.38, "rgba(255,200,210,0.45)");
      }

      // Magnified plaque cutaway zone inside coronary lumen
      const plaqueScale = lerp(0.05, 1.0, t);
      if (t > 0.08) {
        this.pushSphere(list, -2, 18, 56, 10 * plaqueScale, 20 * plaqueScale, 9 * plaqueScale, [250, 204, 21], 0.96, 0.45, "rgba(254,240,138,0.6)");
        this.pushSphere(list, 17, 26, 55, 8.5 * plaqueScale, 15 * plaqueScale, 8 * plaqueScale, [234, 179, 8], 0.92, 0.4);
      }

      // Animated red blood cells squeezing through narrowed artery
      const count = 14;
      for (let i = 0; i < count; i++) {
        const u = ((this.time * (0.36 - t * 0.14) + i / count) % 1);
        const idx = Math.min(vesselPts.length - 2, Math.floor(u * (vesselPts.length - 1)));
        const lt = (u * (vesselPts.length - 1)) - idx;
        let bx = lerp(vesselPts[idx][0], vesselPts[idx + 1][0], lt);
        const by = lerp(vesselPts[idx][1], vesselPts[idx + 1][1], lt);
        const bz = lerp(vesselPts[idx][2], vesselPts[idx + 1][2], lt);
        // Squeeze & shift at plaque region
        if (by > 4 && by < 42 && t > 0.25) {
          bx += Math.sin(this.time * 10 + i) * (2.5 * t) + 2.5 * t;
        }
        const cellCol = by > 30 && t > 0.55 ? [217, 70, 90] : [255, 70, 88];
        this.pushSphere(list, bx, by, bz + 2, 4.4, 3.6, 4.4, cellCol, 0.95, 0.7);
      }

      // Downstream ischemic warning glow
      if (t > 0.45) {
        const isch = (t - 0.45) / 0.55;
        this.pushGlow(list, 22, 58, 42, 46, [251, 146, 60], 0.42 * isch * (0.8 + 0.2 * Math.sin(this.time * 4)));
      }

      return [
        { id: "myocardium", x: -42, y: 12, z: 32 },
        { id: "plaque", x: -6, y: 16, z: 62 },
        { id: "lumen", x: 18, y: 40, z: 54 },
        { id: "aorta", x: 14, y: -90, z: 0 }
      ];
    }

    buildSpine(list, t) {
      const bone = [232, 225, 208];
      const discCol = mixColor([56, 189, 248], [244, 63, 94], t * 0.65);

      // L4 Vertebra (top) & L5 Vertebra (bottom)
      const drawVertebra = (y) => {
        // Vertebral body cylinder/oval
        this.pushSphere(list, 0, y, 0, 52, 26, 44, bone, this.showXray ? 0.72 : 1, 0.4);
        // Transverse wings
        this.pushCapsule(list, [-42, y, -16], [-74, y + 6, -34], 10, bone, 0.95);
        this.pushCapsule(list, [42, y, -16], [74, y + 6, -34], 10, bone, 0.95);
        // Rear spinous process
        this.pushCapsule(list, [0, y - 4, -36], [0, y + 18, -74], 12, bone, 0.96);
      };

      drawVertebra(-52);
      drawVertebra(54);

      // Intervertebral L4-L5 Cushion Disc (slightly compresses as t increases)
      this.pushSphere(list, 0, 1, 0, 50, lerp(20, 15, t), 42, [45, 212, 191], this.showXray ? 0.56 : 0.92, 0.55);

      // Inner Nucleus Pulposus Gel herniating backward-left toward nerve root!
      const bulge = t * 38;
      this.pushSphere(list, -bulge * 0.45, 2, -bulge, 22 + t * 8, lerp(11, 13, t), 22 + t * 12, discCol, 0.95, 0.75);

      // Vertical Spinal Cord
      this.pushCapsule(list, [0, -125, -34], [0, 118, -34], 12, [250, 204, 21], 0.95);

      // Left (affected) & Right (healthy) Exiting Sciatic Nerve Roots
      const rightPts = [[6, -12, -34], [28, 22, -36], [42, 72, -30], [50, 128, -22]];
      for (let i = 0; i < rightPts.length - 1; i++) {
        this.pushCapsule(list, rightPts[i], rightPts[i + 1], 7, [250, 204, 21], 0.92);
      }

      const pinchShift = t * 10;
      const leftPts = [
        [-6, -12, -34],
        [-24 - pinchShift, 22, -40 - pinchShift * 0.6],
        [-42 - pinchShift * 0.4, 72, -34],
        [-50, 128, -24]
      ];
      const leftCol = mixColor([250, 204, 21], [244, 63, 94], t * 0.85);
      for (let i = 0; i < leftPts.length - 1; i++) {
        this.pushCapsule(list, leftPts[i], leftPts[i + 1], 7.5, leftCol, 0.96);
      }

      // Inflammation & electric pain pulses firing downward on left sciatic nerve
      if (t > 0.25) {
        this.pushGlow(list, -20, 6, -38, 28 + t * 22, [244, 63, 94], 0.58 * t);
        for (let i = 0; i < 6; i++) {
          const u = (this.time * 0.95 + i / 6) % 1;
          const idx = Math.min(leftPts.length - 2, Math.floor(u * (leftPts.length - 1)));
          const lt = u * (leftPts.length - 1) - idx;
          const px = lerp(leftPts[idx][0], leftPts[idx + 1][0], lt);
          const py = lerp(leftPts[idx][1], leftPts[idx + 1][1], lt);
          const pz = lerp(leftPts[idx][2], leftPts[idx + 1][2], lt);
          this.pushGlow(list, px, py, pz, 14, [253, 186, 116], 0.9 * t);
        }
      }

      return [
        { id: "vertebra", x: 34, y: -56, z: 26 },
        { id: "disc", x: -20, y: 2, z: -26 - bulge * 0.4 },
        { id: "nerve", x: -48, y: 78, z: -24 },
        { id: "inflammation", x: -30, y: 18, z: -48 }
      ];
    }

    buildLungs(list, t) {
      const breath = 1 + Math.sin(this.time * 1.9) * 0.045;
      const healthyPink = [244, 138, 162];
      const infectedCol = [234, 88, 12];
      const alpha = this.showXray ? 0.42 : 0.85;

      // Trachea & Bronchi
      this.pushCapsule(list, [0, -120, 0], [0, -45, 0], 12, [203, 213, 225], 0.92);
      this.pushCapsule(list, [0, -45, 0], [-42, -8, 2], 8.5, [148, 163, 184], 0.92); // Right bronchus (viewer left)
      this.pushCapsule(list, [0, -45, 0], [42, -8, 2], 8.5, [148, 163, 184], 0.92);  // Left bronchus
      // Sub-branches
      this.pushCapsule(list, [-42, -8, 2], [-58, 42, 8], 5.5, [148, 163, 184], 0.9);
      this.pushCapsule(list, [-42, -8, 2], [-32, 48, 10], 5.0, [148, 163, 184], 0.9);
      this.pushCapsule(list, [42, -8, 2], [58, 42, 8], 5.5, [148, 163, 184], 0.9);
      this.pushCapsule(list, [42, -8, 2], [34, 48, 10], 5.0, [148, 163, 184], 0.9);

      // Left Healthy Lung (viewer's right)
      this.pushSphere(list, 52, 16, 0, 46 * breath, 88 * breath, 42 * breath, healthyPink, alpha, 0.55, "rgba(255,200,215,0.35)");
      // Right Lung (viewer's left) with lower-lobe consolidation!
      this.pushSphere(list, -52, 16, 0, 46 * breath, 88 * breath, 42 * breath, mixColor(healthyPink, [251, 146, 60], t * 0.25), alpha, 0.55, "rgba(255,200,215,0.35)");

      // Consolidation infiltrate filling right lower lobe (alveolar fluid)
      if (t > 0.1) {
        const infR = lerp(10, 42, t);
        const infCol = mixColor([251, 191, 36], infectedCol, t);
        this.pushSphere(list, -54, 46, 8, infR, infR * 0.85, infR * 0.82, infCol, lerp(0.25, 0.86, t), 0.35);
        this.pushGlow(list, -52, 52, 14, infR * 1.45, [251, 113, 133], 0.45 * t);
      }

      // Oxygen bubbles rising smoothly in healthy left lung & reduced in congested right lung
      for (let i = 0; i < 10; i++) {
        const phase = (this.time * 0.9 + i * 0.3) % 1;
        this.pushGlow(list, 48 + Math.sin(i * 2) * 18, 60 - phase * 90, 12, 8, [56, 189, 248], 0.72);
      }
      // Cough/mucus particles drifting upward inside right bronchus when infected
      if (t > 0.3) {
        const mCount = Math.round(t * 10);
        for (let i = 0; i < mCount; i++) {
          const p = (this.time * 0.65 + i / mCount) % 1;
          this.pushSphere(list, lerp(-50, -6, p), lerp(48, -42, p), 14, 4.5, 4.5, 4.5, [253, 224, 71], 0.82 * t, 0.3);
        }
      }

      return [
        { id: "trachea", x: 0, y: -88, z: 12 },
        { id: "lobe", x: -58, y: 48, z: 24 },
        { id: "leftlung", x: 64, y: 18, z: 24 },
        { id: "diaphragm", x: 0, y: 98, z: 12 }
      ];
    }

    buildPancreas(list, t) {
      // Sculpted organic Pancreas curving across upper area
      const pCol = mixColor([246, 196, 120], [234, 88, 12], t * 0.42);
      const pts = [
        [-78, -28, -4, 24], // Head
        [-42, -36, 0, 21],
        [-2, -46, 4, 18],   // Body
        [36, -54, 2, 16],
        [72, -58, -4, 13]   // Tail
      ];
      for (const [x, y, z, r] of pts) {
        this.pushSphere(list, x, y, z, r * 1.4, r, r, pCol, this.showXray ? 0.78 : 0.96, 0.5);
      }

      // Glowing Beta-Cell Islets working overtime
      for (let i = 0; i < 6; i++) {
        const bx = -58 + i * 24;
        const by = -32 - i * 5;
        const glowCol = mixColor([16, 185, 129], [251, 146, 60], t);
        this.pushGlow(list, bx, by, 14, 14 + t * 10 * (0.7 + 0.3 * Math.sin(this.time * 5 + i)), glowCol, 0.8);
      }

      // Foreground Blood Vessel cutaway
      this.pushCapsule(list, [-108, 42, 12], [108, 42, 12], 32, [190, 24, 62], 0.32, "rgba(255,160,180,0.4)");

      // Cell receptor gates lining the vessel floor
      const gateCol = mixColor([16, 185, 129], [249, 115, 22], t);
      for (let i = -3; i <= 3; i++) {
        const gx = i * 28;
        this.pushSphere(list, gx, 74, 16, 10, 8, 10, gateCol, 0.95, 0.55);
      }

      // Flowing cyan Glucose particles (count climbs sharply with resistance!)
      const gCount = Math.round(lerp(8, 28, t));
      for (let i = 0; i < gCount; i++) {
        const prog = (this.time * 0.25 + i / gCount) % 1;
        let gx = lerp(-102, 102, prog);
        let gy = 40 + Math.sin(this.time * 3 + i * 1.9) * 14;
        // Healthy: glucose enters cells downward cleanly
        if (t < 0.38 && prog > 0.5) gy += (prog - 0.5) * 85;
        this.pushSphere(list, gx, gy, 24, 5.2, 5.2, 5.2, [56, 189, 248], 0.95, 0.85);
      }

      // Emerald Insulin keys floating down from pancreas
      for (let i = 0; i < 8; i++) {
        const ip = (this.time * 0.4 + i / 8) % 1;
        const ix = -60 + i * 18;
        const iy = lerp(-24, 58, ip);
        this.pushSphere(list, ix, iy, 22, 4.4, 4.4, 4.4, [52, 211, 153], 0.9, 0.7);
      }

      return [
        { id: "pancreas", x: -58, y: -32, z: 18 },
        { id: "glucose", x: 12, y: 40, z: 32 },
        { id: "receptor", x: 52, y: 74, z: 22 },
        { id: "beta", x: 58, y: -56, z: 12 }
      ];
    }

    buildStomach(list, t) {
      const tissueCol = mixColor([244, 143, 152], [239, 68, 68], t * 0.22);
      const alpha = this.showXray ? 0.38 : 0.82;

      // Vertical Esophagus tube
      const esoColor = mixColor([244, 160, 168], [225, 29, 72], t * 0.88);
      this.pushCapsule(list, [-18, -125, 0], [-14, -36, 0], 17, esoColor, alpha + 0.14);

      // Lower Esophageal Sphincter (LES) Muscular Valve Ring — relaxes wider as t rises!
      const lesCol = mixColor([45, 212, 191], [249, 115, 22], t);
      this.pushRing(list, -14, -34, 4, lerp(16, 26, t), 7, lesCol, 7, 0.95);

      // J-Shaped Stomach Pouch (fundus, body, antrum)
      this.pushSphere(list, 28, -2, 0, 52, 54, 42, tissueCol, alpha, 0.55);
      this.pushSphere(list, -8, 36, 2, 54, 42, 40, tissueCol, alpha, 0.55);
      this.pushSphere(list, -50, 50, 0, 34, 24, 30, tissueCol, alpha, 0.5);
      // Duodenum exit
      this.pushCapsule(list, [-72, 48, 0], [-102, 26, -6], 14, [244, 160, 168], 0.72);

      // Bubbling Gastric Acid pool inside stomach
      const acidColor = [163, 230, 53];
      const acidWarn = [251, 146, 60];
      const poolCol = mixColor(acidColor, acidWarn, t * 0.55);
      const acidLevel = lerp(34, 12, t);
      this.pushSphere(list, 10, acidLevel + 18, 6, 46, 24, 30, poolCol, 0.76, 0.6);
      this.pushSphere(list, -26, acidLevel + 24, 6, 32, 16, 24, poolCol, 0.72, 0.6);

      // Reflux acid splash droplets rising into esophagus when LES relaxes!
      if (t > 0.16) {
        const drops = Math.round(t * 14);
        for (let i = 0; i < drops; i++) {
          const u = (this.time * 0.78 + i / drops) % 1;
          const dy = lerp(16, -24 - t * 82, u);
          const dx = -14 + Math.sin(this.time * 6 + i * 2) * (6 + t * 5);
          this.pushSphere(list, dx, dy, 10, 4.5, 5.5, 4.5, mixColor(acidColor, [251, 113, 133], u * t), 0.92 * t, 0.75);
        }
        // Irritated burning glow in lower esophagus lining
        this.pushGlow(list, -14, -56, 12, 34 * t + 12, [244, 63, 94], 0.48 * t);
      }

      return [
        { id: "les", x: -14, y: -34, z: 22 },
        { id: "esophagus", x: -16, y: -82, z: 16 },
        { id: "acid", x: 16, y: 34, z: 32 },
        { id: "antrum", x: -56, y: 52, z: 20 }
      ];
    }

    buildSnoring(list, t) {
      // Side-profile translucent Head/Neck Upper Airway cutaway
      const shellAlpha = this.showXray ? 0.28 : 0.72;
      const skinCol = [148, 163, 184];
      const throatCol = mixColor([244, 150, 162], [239, 68, 68], t * 0.52);

      // Head dome & neck silhouette shell
      this.pushSphere(list, 6, -34, -2, 74, 72, 56, skinCol, shellAlpha, 0.35, "rgba(186,230,253,0.28)");
      this.pushCapsule(list, [-18, 28, -4], [-18, 118, -4], 42, skinCol, shellAlpha * 0.9, "rgba(186,230,253,0.22)");

      // Nasal cavity tunnel (top front)
      const nasalCol = mixColor([56, 189, 248], [249, 115, 22], t * 0.72);
      this.pushCapsule(list, [54, -46, 14], [4, -42, 12], lerp(13, 6.5, t), nasalCol, 0.72);
      // Turbinate swelling indicator inside nose
      if (t > 0.25) {
        this.pushSphere(list, 30, -43, 15, 13 * t, 7 * t, 7, [251, 113, 133], 0.78, 0.45);
      }

      // Main Pharynx / Windpipe Airway channel
      this.pushCapsule(list, [-18, -32, 6], [-18, 114, 6], lerp(20, 9.5, t * 0.85), [14, 165, 233], 0.36, "rgba(125,211,252,0.5)");

      // Soft Palate & Uvula hanging downward & vibrating rapidly with t!
      const vib = Math.sin(this.time * (12 + t * 24)) * (1.2 + t * 7.5);
      const palateCol = mixColor([251, 164, 174], [244, 63, 94], t * 0.7);
      this.pushCapsule(list, [18, -28, 12], [-6 - t * 14 + vib, 4, 10], 8.5, palateCol, 0.94);
      this.pushSphere(list, -6 - t * 14 + vib, 10, 11, 7.5, 9, 7.5, palateCol, 0.95, 0.65);

      // Tongue base sliding backward toward airway wall as t rises!
      const tongueShift = t * 26;
      this.pushSphere(list, 32 - tongueShift * 0.85, 24, 14, 34, 21, 26, throatCol, 0.92, 0.55);

      // Animated Oxygen airflow particles squeezing through throat
      const count = 14;
      for (let i = 0; i < count; i++) {
        const u = (this.time * (0.42 + t * 0.2) + i / count) % 1;
        let ax, ay;
        if (u < 0.38) {
          const p = u / 0.38;
          ax = lerp(64, -14, p);
          ay = lerp(-46, -24, p);
        } else {
          const p = (u - 0.38) / 0.62;
          ax = -16 + (t > 0.3 && p < 0.45 ? Math.sin(this.time * 18 + i) * 4 * t : 0);
          ay = lerp(-24, 112, p);
        }
        const airCol = u > 0.38 && u < 0.68 && t > 0.35 ? [251, 191, 36] : [56, 189, 248];
        this.pushGlow(list, ax, ay, 16, 7.5 + (airCol[0] === 251 ? 3 : 0), airCol, 0.88);
      }

      // Snoring Vibration Sound-Wave Rings pulsing outward from throat!
      if (t > 0.22) {
        const w1 = (this.time * 1.4) % 1;
        const w2 = (this.time * 1.4 + 0.5) % 1;
        this.pushRing(list, -12, 6, 18, 18 + w1 * 56, 14 + w1 * 38, [251, 146, 60], 2.5, (1 - w1) * 0.78 * t);
        this.pushRing(list, -12, 6, 18, 18 + w2 * 56, 14 + w2 * 38, [251, 113, 133], 2.5, (1 - w2) * 0.78 * t);
      }

      return [
        { id: "nasal", x: 38, y: -44, z: 22 },
        { id: "palate", x: -4, y: -2, z: 24 },
        { id: "tongue", x: 24 - tongueShift * 0.5, y: 26, z: 32 },
        { id: "airway", x: -18, y: 76, z: 22 }
      ];
    }

    buildHeadache(list, t) {
      const alpha = this.showXray ? 0.42 : 0.9;
      const brainBase = mixColor([238, 186, 196], [239, 68, 68], t * 0.16);

      // Dual 3D Cerebral Hemispheres
      this.pushSphere(list, -28, -16, 0, 48, 60, 62, brainBase, alpha, 0.55, "rgba(255,215,225,0.32)");
      this.pushSphere(list, 28, -16, 0, 48, 60, 62, brainBase, alpha, 0.55, "rgba(255,215,225,0.32)");
      // Cerebellum & Brainstem
      this.pushSphere(list, 0, 48, -32, 38, 22, 24, [215, 165, 178], alpha + 0.15, 0.4);
      this.pushCapsule(list, [0, 38, -22], [0, 108, -24], 15, [225, 200, 195], 0.85);

      // Pulsing Surface Blood Vessels (dilate & throb with progression!)
      const pulse = 1 + Math.pow(Math.max(0, Math.sin(this.time * (3.5 + t * 3))), 2) * (0.25 + t * 0.5);
      const vesselCol = mixColor([56, 189, 248], [244, 63, 94], t);
      const vPts = [
        [28, 36, 42],
        [44, 8, 48],
        [52, -24, 38],
        [42, -52, 20]
      ];
      for (let i = 0; i < vPts.length - 1; i++) {
        this.pushCapsule(list, vPts[i], vPts[i + 1], lerp(3.8, 7.2, t) * pulse, vesselCol, 0.94);
      }

      // Trigeminal Nerve Branch glowing amber
      const nerveCol = mixColor([250, 204, 21], [251, 113, 133], t * 0.8);
      this.pushCapsule(list, [0, 42, -4], [46, -8, 40], 4.8, nerveCol, 0.95);
      this.pushCapsule(list, [46, -8, 40], [32, -48, 42], 3.8, nerveCol, 0.9);
      this.pushCapsule(list, [0, 42, -4], [-42, -10, 38], 4.2, [250, 204, 21], 0.72);

      // Throbbing Aura / Pain Rings on right temple
      if (t > 0.18) {
        const w = (this.time * 1.15) % 1;
        this.pushGlow(list, 48, -18, 40, 36 * t + 16, [251, 113, 133], 0.55 * t);
        this.pushRing(list, 52, -18, 42, 16 + w * 48, 16 + w * 48, [251, 191, 36], 2.5, (1 - w) * 0.75 * t);
      }

      return [
        { id: "cortex", x: -34, y: -38, z: 42 },
        { id: "vessels", x: 52, y: -32, z: 36 },
        { id: "trigeminal", x: 42, y: 12, z: 42 },
        { id: "neck", x: 0, y: 88, z: -12 }
      ];
    }

    buildSkin(list, t) {
      // Layered 3D Skin Block Cutaway: Epidermis, Dermis, Subcutaneous, Hair Follicle
      const epiCol = mixColor([244, 198, 168], [239, 68, 68], t * 0.65);
      const dermCol = mixColor([236, 148, 138], [225, 29, 72], t * 0.35);
      const fatCol = [251, 211, 128];

      // Build thick stacked 3D slabs
      for (let x = -72; x <= 72; x += 28) {
        this.pushSphere(list, x, -44, 0, 28, 12, 54, epiCol, 0.94, 0.45);
        this.pushSphere(list, x, -6, 0, 28, 30, 52, dermCol, this.showXray ? 0.65 : 0.94, 0.35);
        this.pushSphere(list, x, 46, 0, 28, 26, 52, fatCol, 0.9, 0.4);
      }
      // Hair shaft + follicle root
      this.pushCapsule(list, [18, 26, 18], [20, -48, 16], 7, [120, 72, 48], 0.95);
      this.pushCapsule(list, [20, -48, 16], [26, -104, 18], 3.8, [71, 45, 32], 0.98);
      this.pushSphere(list, 34, -18, 20, 12, 10, 10, [253, 224, 71], 0.85, 0.5); // oil gland

      // Animated inflammation/rash glow & itch particles
      if (t > 0.2) {
        const count = Math.round(t * 14);
        for (let i = 0; i < count; i++) {
          const rx = -48 + (i * 19) % 96;
          this.pushGlow(list, rx, -46 + Math.sin(this.time * 4 + i) * 6, 26, 18 + t * 14, [251, 113, 133], 0.55 * t);
        }
      }
      return [
        { id: "epidermis", x: -46, y: -48, z: 32 },
        { id: "dermis", x: -24, y: -4, z: 38 },
        { id: "follicle", x: 24, y: -62, z: 22 },
        { id: "hypodermis", x: 44, y: 46, z: 32 }
      ];
    }

    buildEye(list, t) {
      const alpha = this.showXray ? 0.58 : 0.96;
      // Sclera Eyeball Sphere
      this.pushSphere(list, 0, 0, 0, 74, 72, 74, [241, 245, 249], alpha, 0.72, "rgba(186,230,253,0.45)");
      // Optic Nerve out back
      this.pushCapsule(list, [-64, 4, -22], [-116, 10, -40], 14, [250, 204, 21], 0.92);
      // Iris & Pupil + clear Cornea bulge
      this.pushSphere(list, 48, 0, 40, 28, 34, 18, [14, 165, 233], 0.95, 0.65);
      this.pushSphere(list, 56, 0, 46, 12, 16, 10, [15, 23, 42], 0.98, 0.8);
      this.pushSphere(list, 54, 0, 44, 34, 38, 22, [186, 230, 253], 0.25, 0.9, "rgba(255,255,255,0.45)");
      // Inner Crystalline Lens visible in X-Ray
      if (this.showXray) {
        this.pushSphere(list, 26, 0, 18, 12, 26, 20, [253, 224, 71], 0.55, 0.6);
      }
      // Redness vessels appearing around cornea with t!
      if (t > 0.16) {
        const col = [244, 63, 94];
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + 0.3;
          this.pushCapsule(list, [44 + Math.cos(ang) * 28, Math.sin(ang) * 30, 38], [26 + Math.cos(ang) * 52, Math.sin(ang) * 52, 24], 2.2 * t + 0.8, col, 0.85 * t);
        }
        this.pushGlow(list, 42, 0, 44, 38 * t + 12, [251, 113, 133], 0.36 * t);
      }
      return [
        { id: "cornea", x: 64, y: -12, z: 46 },
        { id: "lens", x: 24, y: 0, z: 28 },
        { id: "sclera", x: 4, y: -56, z: 42 },
        { id: "optic", x: -96, y: 10, z: -32 }
      ];
    }

    buildEar(list, t) {
      // Outer Ear Canal -> Eardrum -> Middle Bones -> Spiral Cochlea
      const canalCol = mixColor([244, 196, 174], [244, 63, 94], t * 0.55);
      this.pushCapsule(list, [-92, 0, 8], [-12, 0, 4], 20, canalCol, this.showXray ? 0.52 : 0.92, "rgba(255,220,200,0.4)");
      // Outer Auricle rim
      this.pushRing(list, -96, 0, 10, 22, 46, [244, 196, 174], 8, 0.9);
      // Eardrum disc
      const drumCol = mixColor([226, 232, 240], [251, 113, 133], t * 0.72);
      this.pushSphere(list, -8, 0, 4, 7, 24, 24, drumCol, 0.92, 0.7);
      // Ossicles bridge
      this.pushCapsule(list, [-2, -8, 4], [28, -2, 6], 5, [248, 250, 252], 0.96);
      // Spiral Cochlea
      this.pushSphere(list, 62, 6, 4, 30, 30, 28, [56, 189, 248], 0.86, 0.65);
      this.pushRing(list, 62, 6, 16, 20, 20, [186, 230, 253], 3.5, 0.9);
      this.pushRing(list, 62, 6, 22, 10, 10, [255, 255, 255], 2.5, 0.85);
      // Animated wax/pressure & ringing waves
      if (t > 0.2) {
        this.pushSphere(list, -42, 4, 8, 12 * t, 14 * t, 12 * t, [250, 204, 21], 0.88, 0.4);
        const w = (this.time * 1.6) % 1;
        this.pushRing(list, 62, 6, 20, 16 + w * 46, 16 + w * 46, [251, 191, 36], 2.2, (1 - w) * 0.78 * t);
      }
      return [
        { id: "canal", x: -58, y: -22, z: 16 },
        { id: "drum", x: -8, y: -28, z: 18 },
        { id: "ossicles", x: 18, y: -14, z: 18 },
        { id: "cochlea", x: 64, y: 36, z: 20 }
      ];
    }

    buildTooth(list, t) {
      const enamel = [248, 250, 252];
      const gum = mixColor([244, 143, 158], [225, 29, 72], t * 0.55);
      const alpha = this.showXray ? 0.56 : 0.96;

      // Gum collar base
      this.pushSphere(list, 0, 26, 0, 68, 24, 52, gum, 0.88, 0.45);
      // Two roots extending down
      this.pushCapsule(list, [-24, 24, 0], [-28, 96, 0], 17, [238, 232, 215], alpha);
      this.pushCapsule(list, [24, 24, 0], [28, 96, 0], 17, [238, 232, 215], alpha);
      // Molar Crown (two lobes)
      this.pushSphere(list, -20, -24, 0, 32, 42, 34, enamel, alpha, 0.75);
      this.pushSphere(list, 20, -24, 0, 32, 42, 34, enamel, alpha, 0.75);
      // Inner Living Pulp Nerve
      const pulpCol = mixColor([251, 113, 133], [244, 63, 94], t);
      this.pushSphere(list, 0, 6, 8, 22, 18, 18, pulpCol, 0.94, 0.6);
      this.pushCapsule(list, [-18, 12, 8], [-26, 92, 6], 5, pulpCol, 0.9);
      this.pushCapsule(list, [18, 12, 8], [26, 92, 6], 5, pulpCol, 0.9);
      // Cavity dark decay & pulsing nerve ache
      if (t > 0.16) {
        this.pushSphere(list, 14, -54, 18, 14 * t + 4, 18 * t + 4, 12 * t, [88, 56, 36], 0.95, 0.25);
        this.pushGlow(list, 0, 6, 18, 28 + t * 28 * (0.7 + 0.3 * Math.sin(this.time * 6)), [251, 113, 133], 0.65 * t);
      }
      return [
        { id: "enamel", x: -34, y: -42, z: 24 },
        { id: "dentin", x: 18, y: -50, z: 24 },
        { id: "pulp", x: 0, y: 6, z: 24 },
        { id: "gum", x: 52, y: 26, z: 26 }
      ];
    }

    buildKidney(list, t) {
      const kCol = [168, 58, 74];
      const alpha = this.showXray ? 0.56 : 0.94;
      // Classic Bean Shape (two overlapping lobes tilted)
      this.pushSphere(list, -10, -40, 0, 56, 54, 42, kCol, alpha, 0.55);
      this.pushSphere(list, -10, 32, 0, 56, 54, 42, kCol, alpha, 0.55);
      // Inner Renal Pelvis Funnel
      this.pushSphere(list, 12, -2, 8, 30, 36, 24, [253, 224, 71], 0.68, 0.5);
      // Ureter pipe going down
      this.pushCapsule(list, [26, 8, 8], [32, 118, 6], 11, [244, 196, 168], 0.78);
      // Animated stone + urine flow
      const stoneY = lerp(-8, 62, t);
      if (t > 0.12) {
        this.pushSphere(list, 26, stoneY, 16, 11 * t + 3, 9 * t + 3, 9 * t + 3, [251, 191, 36], 0.98, 0.8);
        this.pushGlow(list, 26, stoneY, 16, 26 * t + 10, [251, 113, 133], 0.55 * t);
      }
      for (let i = 0; i < 6; i++) {
        const u = (this.time * 0.55 + i / 6) % 1;
        this.pushGlow(list, 28, lerp(0, 114, u), 14, 6, [56, 189, 248], 0.7);
      }
      return [
        { id: "cortex", x: -46, y: -32, z: 24 },
        { id: "pelvis", x: 10, y: -12, z: 26 },
        { id: "stone", x: 30, y: stoneY, z: 24 },
        { id: "ureter", x: 34, y: 94, z: 18 }
      ];
    }

    buildLiver(list, t) {
      const livCol = mixColor([148, 36, 52], [186, 112, 48], t * 0.65);
      const alpha = this.showXray ? 0.62 : 0.95;
      // Right large lobe + Left tapered lobe
      this.pushSphere(list, -32, -6, 0, 74, 58, 48, livCol, alpha, 0.52);
      this.pushSphere(list, 48, -22, 6, 54, 34, 36, livCol, alpha, 0.5);
      // Green Gallbladder tucked underneath
      this.pushSphere(list, -26, 56, 18, 20, 26, 18, [16, 185, 129], 0.92, 0.68);
      this.pushCapsule(list, [-16, 58, 16], [18, 92, 12], 5.5, [16, 185, 129], 0.9);
      // Fatty yellow lipid droplets appearing inside liver tissue!
      if (t > 0.14) {
        const n = Math.round(t * 16);
        for (let i = 0; i < n; i++) {
          const lx = -72 + ((i * 29) % 120);
          const ly = -34 + ((i * 23) % 52);
          this.pushSphere(list, lx, ly, 36, 6.5 * t + 2, 6.5 * t + 2, 5, [253, 224, 71], 0.78 * t, 0.6);
        }
      }
      return [
        { id: "lobe", x: -56, y: -22, z: 32 },
        { id: "fat", x: 18, y: -18, z: 34 },
        { id: "gallbladder", x: -28, y: 60, z: 30 },
        { id: "duct", x: 12, y: 84, z: 22 }
      ];
    }

    buildThyroid(list, t) {
      // Trachea vertical windpipe rings behind
      this.pushCapsule(list, [0, -108, -8], [0, 108, -8], 18, [203, 213, 225], 0.9);
      for (let y = -76; y <= 76; y += 20) {
        this.pushRing(list, 0, y, -6, 19, 5, [148, 163, 184], 3.5, 0.85);
      }
      // Butterfly Thyroid Lobes
      const gCol = mixColor([244, 134, 148], [249, 115, 22], t * 0.55);
      const swell = 1 + t * 0.34;
      this.pushSphere(list, -42, 4, 14, 30 * swell, 52 * swell, 28 * swell, gCol, 0.9, 0.62);
      this.pushSphere(list, 42, 4, 14, 30 * swell, 52 * swell, 28 * swell, gCol, 0.9, 0.62);
      this.pushSphere(list, 0, 16, 18, 28, 16, 14, gCol, 0.92, 0.55); // isthmus
      // Hormone glow pulsing outward
      this.pushGlow(list, -42, 0, 26, 26 + t * 24, mixColor([56, 189, 248], [251, 146, 60], t), 0.48);
      this.pushGlow(list, 42, 0, 26, 26 + t * 24, mixColor([56, 189, 248], [251, 146, 60], t), 0.48);
      return [
        { id: "left", x: -48, y: -12, z: 32 },
        { id: "right", x: 48, y: -12, z: 32 },
        { id: "isthmus", x: 0, y: 18, z: 32 },
        { id: "trachea", x: 0, y: -76, z: 12 }
      ];
    }

    buildSinusAirway(list, t, relief) {
      // Dedicated Interactive 3D Sinus / Allergy / Post-Nasal Drip + Nebulizer Mist Model!
      const shellAlpha = this.showXray ? 0.26 : 0.72;
      const skullCol = [148, 163, 184];
      const swell = t * (1 - relief * 0.78);
      const inflCol = mixColor([56, 189, 248], [244, 63, 94], swell);

      // Side-profile translucent head & neck cutaway
      this.pushSphere(list, 2, -26, -2, 76, 76, 58, skullCol, shellAlpha, 0.35, "rgba(186,230,253,0.28)");
      this.pushCapsule(list, [-16, 26, -4], [-16, 122, -4], 42, skullCol, shellAlpha * 0.9, "rgba(186,230,253,0.22)");
      // Nose bridge silhouette
      this.pushCapsule(list, [58, -32, 12], [78, -6, 14], 12, skullCol, 0.42, "rgba(186,230,253,0.38)");

      // Frontal Sinus Cavity (forehead)
      this.pushSphere(list, 44, -68, 22, 15 + swell * 5, 11 + swell * 4, 14, inflCol, 0.85, 0.65);
      this.pushGlow(list, 44, -68, 24, 24 + swell * 20, inflCol, 0.45 + swell * 0.25);

      // Maxillary Sinus Cavity (cheek)
      this.pushSphere(list, 38, -22, 34, 18 + swell * 5, 16 + swell * 4, 16, inflCol, 0.84, 0.65);
      this.pushGlow(list, 38, -22, 36, 26 + swell * 18, inflCol, 0.42 + swell * 0.22);

      // Nasal Passage + Swollen Turbinates
      const nasalOpen = lerp(13, 6.2, swell);
      this.pushCapsule(list, [72, -10, 14], [0, -28, 12], nasalOpen, mixColor([56, 189, 248], [249, 115, 22], swell * 0.85), 0.72);
      if (swell > 0.18) {
        this.pushSphere(list, 34, -18, 16, 14 * swell, 8 * swell, 9, [251, 113, 133], 0.82, 0.45);
      }

      // Vertical Throat -> Lower Trachea / Chest Airway
      this.pushCapsule(list, [-14, -30, 8], [-14, 120, 8], lerp(20, 11, swell * 0.65), [14, 165, 233], 0.38, "rgba(125,211,252,0.5)");

      // Animated POST-NASAL DRIP sliding down back wall of throat -> chest!
      if (swell > 0.12) {
        const dripCount = Math.max(3, Math.round(swell * 10));
        for (let i = 0; i < dripCount; i++) {
          const u = (this.time * (0.48 + swell * 0.25) + i / dripCount) % 1;
          const dx = u < 0.3 ? lerp(28, -12, u / 0.3) : -12 + Math.sin(this.time * 5 + i) * 3;
          const dy = u < 0.3 ? lerp(-24, -16, u / 0.3) : lerp(-16, 112, (u - 0.3) / 0.7);
          this.pushSphere(list, dx, dy, 16, 4.2 + swell * 1.6, 5.2 + swell * 1.6, 4.2, [253, 224, 71], 0.85 * Math.min(1, swell + 0.3), 0.7);
        }
      }

      // Floating Dust / Pollen Triggers outside nose when relief is OFF
      if (relief < 0.55) {
        for (let i = 0; i < 8; i++) {
          const px = 92 + Math.sin(this.time * 1.4 + i * 2) * 18;
          const py = -22 + Math.cos(this.time * 1.2 + i * 1.7) * 28;
          this.pushSphere(list, px, py, 14, 3.2, 3.2, 3.2, [251, 191, 36], (1 - relief * 1.7) * 0.78, 0.3);
        }
      }

      // NEBULIZER COOL CYAN MIST CLOUD spraying smoothly into nose, sinuses & deep airway!
      const mistPower = Math.max(relief, /nebuliz/i.test(this.complaintText) ? 0.32 : 0);
      if (mistPower > 0.05) {
        const mCount = Math.round(14 + mistPower * 14);
        for (let i = 0; i < mCount; i++) {
          const u = (this.time * (0.58 + mistPower * 0.25) + i / mCount) % 1;
          let mx, my;
          if (u < 0.42) {
            const p = u / 0.42;
            mx = lerp(118, 22, p);
            my = lerp(-6, -24, p) + Math.sin(this.time * 7 + i * 2.1) * (6 + p * 8);
          } else {
            const p = (u - 0.42) / 0.58;
            mx = lerp(22, -14, Math.min(1, p * 1.4)) + Math.sin(this.time * 6 + i) * 7;
            my = lerp(-24, 114, p);
          }
          this.pushGlow(list, mx, my, 20, 7 + mistPower * 8, [103, 232, 249], 0.52 * mistPower);
        }
      }

      return [
        { id: "frontal", x: 46, y: -70, z: 34 },
        { id: "maxillary", x: 44, y: -22, z: 48 },
        { id: "drip", x: -4, y: 24, z: 24 },
        { id: "nebulizer", x: 84, y: -6, z: 22 }
      ];
    }

    drawFrame() {
      this.drawBackgroundGrid();
      const list = [];
      let pins = [];
      const mid = this.modelIdOverride || this.conditionId;
      const tEff = lerp(this.progress, Math.max(0.06, this.progress * 0.14), this.reliefLevel);

      if (mid === "sinus") pins = this.buildSinusAirway(list, this.progress, this.reliefLevel);
      else if (mid === "knee") pins = this.buildKnee(list, tEff);
      else if (mid === "heart") pins = this.buildHeart(list, tEff);
      else if (mid === "spine") pins = this.buildSpine(list, tEff);
      else if (mid === "lungs") pins = this.buildLungs(list, tEff);
      else if (mid === "pancreas") pins = this.buildPancreas(list, tEff);
      else if (mid === "stomach") pins = this.buildStomach(list, tEff);
      else if (mid === "snoring") pins = this.buildSnoring(list, tEff);
      else if (mid === "headache") pins = this.buildHeadache(list, tEff);
      else if (mid === "skin") pins = this.buildSkin(list, tEff);
      else if (mid === "eye") pins = this.buildEye(list, tEff);
      else if (mid === "ear") pins = this.buildEar(list, tEff);
      else if (mid === "tooth") pins = this.buildTooth(list, tEff);
      else if (mid === "kidney") pins = this.buildKidney(list, tEff);
      else if (mid === "liver") pins = this.buildLiver(list, tEff);
      else if (mid === "thyroid") pins = this.buildThyroid(list, tEff);
      else pins = this.buildLungs(list, tEff);

      // Gentle soothing cyan/emerald relief halo on ANY model when Relief Mode is active!
      if (this.reliefLevel > 0.08 && mid !== "sinus") {
        const pulse = 1 + Math.sin(this.time * 3.2) * 0.12;
        this.pushGlow(list, 0, 0, 26, 92 * pulse, [52, 211, 153], 0.24 * this.reliefLevel);
        for (let i = 0; i < 10; i++) {
          const u = (this.time * 0.45 + i / 10) % 1;
          const ang = u * Math.PI * 2 + i * 0.8;
          this.pushGlow(list, Math.cos(ang) * 58, Math.sin(ang * 1.3) * 62, Math.sin(ang) * 28, 9, [103, 232, 249], 0.55 * this.reliefLevel);
        }
      }

      this.renderList(list);
      this.drawHotspots(pins);
    }

    startLoop() {
      const tick = (ts) => {
        if (!this.lastTs) this.lastTs = ts;
        const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
        this.lastTs = ts;
        this.time += dt;

        // Smooth inertia after flicking
        if (!this.isDragging && (Math.abs(this.velY) > 0.0001 || Math.abs(this.velX) > 0.0001)) {
          this.targetRotY += this.velY * 16 * dt;
          this.targetRotX = clamp(this.targetRotX + this.velX * 16 * dt, -1.05, 1.05);
          this.velY *= 0.91;
          this.velX *= 0.91;
        }

        if (this.autoOrbit && !this.isDragging) {
          this.targetRotY += dt * 0.28;
        }

        // Smooth damped camera easing
        this.rotX = lerp(this.rotX, this.targetRotX, 0.14);
        this.rotY = lerp(this.rotY, this.targetRotY, 0.14);
        this.zoom = lerp(this.zoom, this.targetZoom, 0.14);

        // Smooth relief animation transition
        const rTarget = this.reliefMode ? 1 : 0;
        this.reliefLevel = lerp(this.reliefLevel, rTarget, 0.08);

        if (this.playing) {
          this.progress += dt * 0.19;
          if (this.progress >= 1) {
            this.progress = 1;
            this.playing = false;
          }
          if (this.onProgressChange) {
            this.onProgressChange(this.progress, this.playing);
          }
        }

        if (this.canvas.offsetParent !== null) {
          this.drawFrame();
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }

  return { Viewer };
})();
