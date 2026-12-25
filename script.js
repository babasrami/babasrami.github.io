(() => {
  // Scroll-triggered reveal animations
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10px 0px", threshold: 0.01 },
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Safety net: reveal anything already in the viewport right away
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-visible");
        }
      });
    });
  }

  // Ambient cursor light field
  window.addEventListener(
    "pointermove",
    (e) => {
      const x = (e.clientX / Math.max(window.innerWidth, 1)) * 100;
      const y = (e.clientY / Math.max(window.innerHeight, 1)) * 100;
      document.documentElement.style.setProperty("--cursor-x", `${x.toFixed(1)}%`);
      document.documentElement.style.setProperty("--cursor-y", `${y.toFixed(1)}%`);
    },
    { passive: true },
  );

  // Scroll progress bar & subtle hero 3D depth parallax
  const progressBar = document.getElementById("scroll-progress-bar");
  const heroCopy = document.querySelector(".hero-copy");
  const helixWrapper = document.querySelector(".helix-wrapper");
  let scrollTicking = false;

  const updateScrollEffects = () => {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (scrollY < window.innerHeight * 1.35) {
      if (heroCopy) {
        heroCopy.style.transform = `translate3d(0, ${(scrollY * 0.08).toFixed(1)}px, 0)`;
      }
      if (helixWrapper) {
        helixWrapper.style.transform = `translate3d(0, ${(scrollY * -0.06).toFixed(1)}px, 0)`;
      }
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true },
  );
  updateScrollEffects();

  // Interactive 3D tilt cards with dynamic glare
  const tiltSurfaces = document.querySelectorAll(".tilt-surface");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (finePointer) {
    tiltSurfaces.forEach((card) => {
      const maxAngle = parseFloat(card.getAttribute("data-tilt") || "6");

      const handleMove = (e) => {
        const rect = card.getBoundingClientRect();
        const px = Math.min(Math.max((e.clientX - rect.left) / Math.max(rect.width, 1), 0), 1);
        const py = Math.min(Math.max((e.clientY - rect.top) / Math.max(rect.height, 1), 0), 1);
        const ry = (px - 0.5) * 2 * maxAngle;
        const rx = (0.5 - py) * 2 * maxAngle;

        card.classList.add("is-tilting");
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--tz", "8px");
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      };

      const handleLeave = () => {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--tz", "0px");
      };

      card.addEventListener("pointermove", handleMove);
      card.addEventListener("pointerleave", handleLeave);
    });
  }

  // Zero-dependency 3D-projected DNA double helix on Canvas
  // Works offline, on file://, and on GitHub Pages with continuous rotation + elastic stretching.
  const stage = document.getElementById("dna-sculpture");
  const fallback = document.getElementById("dna-fallback");
  const controls = document.getElementById("dna-controls");
  const toggleBtn = document.getElementById("dna-toggle");

  if (!stage || !fallback || !controls || !toggleBtn) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  stage.appendChild(canvas);
  fallback.hidden = true;
  controls.hidden = false;

  let paused = false;
  const updateToggleLabel = () => {
    toggleBtn.disabled = false;
    toggleBtn.textContent = paused ? "Resume motion" : "Pause motion";
  };
  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    updateToggleLabel();
  });
  updateToggleLabel();

  let width = 1;
  let height = 1;
  let dpr = 1;

  const resize = () => {
    width = Math.max(stage.clientWidth, 1);
    height = Math.max(stage.clientHeight, 1);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  };
  resize();

  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(stage);
  } else {
    window.addEventListener("resize", resize);
  }

  let angle = 0;
  let velocity = 0;
  let targetX = 0;
  let targetY = 0;
  let tiltX = 0;
  let shiftX = 0;
  let drag = false;
  let lastX = 0;

  stage.addEventListener("pointerdown", (e) => {
    drag = true;
    velocity = 0;
    lastX = e.clientX;
    if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    targetX = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    targetY = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    if (drag) {
      const dx = (e.clientX - lastX) * 0.014;
      angle += dx;
      velocity = dx * 16;
    }
    lastX = e.clientX;
  });

  const endDrag = () => {
    drag = false;
    targetX = 0;
    targetY = 0;
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", () => {
    if (!drag) {
      targetX = 0;
      targetY = 0;
    }
  });

  // Rotation helpers around X and Z axes after Y-axis spin
  const transformPoint = (x, y, z, rotY, rotX, rotZ) => {
    // Rotate around Y
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;

    // Rotate around X
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    // Rotate around Z (classic diagonal tilt)
    const cosZ = Math.cos(rotZ);
    const sinZ = Math.sin(rotZ);
    const x3 = x1 * cosZ - y2 * sinZ;
    const y3 = x1 * sinZ + y2 * cosZ;

    return { x: x3, y: y3, z: z2 };
  };

  const count = 46;
  const half = (count - 1) / 2;
  const cameraDist = 7.4;

  // Palette matching the editorial warm stone tokens
  const colors = {
    strandA: { r: 78, g: 68, b: 58 },     // --sculpture
    strandB: { r: 158, g: 149, b: 136 },  // --sculpture-light
    rungDark: [120, 111, 100],
    rungLight: [184, 176, 164],
  };

  let previous = performance.now();
  let elapsed = 0;

  const drawFrame = (now) => {
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;

    if (!paused) {
      elapsed += delta;
      if (!drag) {
        angle += delta * 0.48 + velocity * delta;
        velocity *= Math.pow(0.08, delta);
      }
    }

    tiltX += ((paused ? 0 : targetY * 0.42) - tiltX) * 0.06;
    shiftX += ((paused ? 0 : targetX * 0.45) - shiftX) * 0.06;

    // Continuous elastic stretching & subtle unwinding wave
    const globalStretch = 1 + Math.sin(elapsed * 1.15) * 0.19;
    const radius = 1.05 / Math.sqrt(globalStretch);
    const spacing = 0.105 * globalStretch;
    const twistStep = 0.34 - (globalStretch - 1) * 0.1;
    const rotZ = -0.38 + Math.sin(elapsed * 0.5) * 0.05;
    const floatY = Math.sin(elapsed * 0.85) * 0.14;

    const worldScale = Math.min(width * 0.16, height * 0.116);
    const cx = width * 0.5 + shiftX * 36;
    const cy = height * 0.5 + floatY * worldScale;

    const drawList = [];
    const proj = (p) => {
      const persp = cameraDist / (cameraDist + p.z);
      return {
        sx: cx + p.x * worldScale * persp,
        sy: cy - p.y * worldScale * persp,
        z: p.z,
        s: persp,
      };
    };

    for (let i = 0; i < count; i++) {
      // Gentle local travelling wave so the helix visibly stretches organically
      const wave = 1 + Math.sin(elapsed * 2.0 - i * 0.24) * 0.055;
      const t = i * twistStep;
      const y = (i - half) * spacing;
      const rLocal = radius * wave;

      const rawA = { x: Math.cos(t) * rLocal, y, z: Math.sin(t) * rLocal };
      const rawB = { x: -rawA.x, y, z: -rawA.z };

      const wA = transformPoint(rawA.x, rawA.y, rawA.z, angle, tiltX, rotZ);
      const wB = transformPoint(rawB.x, rawB.y, rawB.z, angle, tiltX, rotZ);

      const pA = proj(wA);
      const pB = proj(wB);

      if (i % 2 === 0) {
        drawList.push({
          type: "rung",
          z: (wA.z + wB.z) * 0.5,
          a: pA,
          b: pB,
        });
      }

      drawList.push({ type: "bead", strand: "A", z: wA.z, p: pA });
      drawList.push({ type: "bead", strand: "B", z: wB.z, p: pB });
    }

    // Back-to-front painter's sort
    drawList.sort((item1, item2) => item2.z - item1.z);

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const beadBase = Math.max(Math.min(width, height) * 0.0175, 5.0);

    for (let k = 0; k < drawList.length; k++) {
      const item = drawList[k];
      // Normalized depth: 0 = farthest back, 1 = closest front
      const depth = Math.min(Math.max((1.6 - item.z) / 3.2, 0), 1);

      if (item.type === "rung") {
        const grad = ctx.createLinearGradient(item.a.sx, item.a.sy, item.b.sx, item.b.sy);
        const alpha = 0.28 + depth * 0.5;
        grad.addColorStop(
          0,
          `rgba(${colors.rungDark[0]}, ${colors.rungDark[1]}, ${colors.rungDark[2]}, ${alpha.toFixed(2)})`,
        );
        grad.addColorStop(
          1,
          `rgba(${colors.rungLight[0]}, ${colors.rungLight[1]}, ${colors.rungLight[2]}, ${alpha.toFixed(2)})`,
        );
        ctx.beginPath();
        ctx.moveTo(item.a.sx, item.a.sy);
        ctx.lineTo(item.b.sx, item.b.sy);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max((1.3 + depth * 1.4) * ((item.a.s + item.b.s) * 0.5), 1.1);
        ctx.lineCap = "round";
        ctx.stroke();
      } else {
        const base = item.strand === "A" ? colors.strandA : colors.strandB;
        const rad = beadBase * item.p.s * (0.88 + depth * 0.16);
        const lightFactor = 0.62 + depth * 0.42;

        const rHi = Math.min(255, Math.round(base.r * lightFactor + 72));
        const gHi = Math.min(255, Math.round(base.g * lightFactor + 68));
        const bHi = Math.min(255, Math.round(base.b * lightFactor + 60));

        const rMid = Math.min(255, Math.round(base.r * lightFactor));
        const gMid = Math.min(255, Math.round(base.g * lightFactor));
        const bMid = Math.min(255, Math.round(base.b * lightFactor));

        const rLo = Math.max(0, Math.round(base.r * lightFactor * 0.62));
        const gLo = Math.max(0, Math.round(base.g * lightFactor * 0.62));
        const bLo = Math.max(0, Math.round(base.b * lightFactor * 0.62));

        const alpha = 0.52 + depth * 0.48;
        const grad = ctx.createRadialGradient(
          item.p.sx - rad * 0.34,
          item.p.sy - rad * 0.36,
          rad * 0.08,
          item.p.sx,
          item.p.sy,
          rad,
        );
        grad.addColorStop(0, `rgba(${rHi}, ${gHi}, ${bHi}, ${alpha.toFixed(2)})`);
        grad.addColorStop(0.55, `rgba(${rMid}, ${gMid}, ${bMid}, ${alpha.toFixed(2)})`);
        grad.addColorStop(1, `rgba(${rLo}, ${gLo}, ${bLo}, ${alpha.toFixed(2)})`);

        ctx.beginPath();
        ctx.arc(item.p.sx, item.p.sy, rad, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    ctx.restore();
    stage.dataset.rotation = angle.toFixed(4);
    requestAnimationFrame(drawFrame);
  };

  requestAnimationFrame(drawFrame);
})();
