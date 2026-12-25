import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Matte, interactive scientific sculpture; Three is loaded only in the browser. */
export function Helix() {
  const ref = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    pausedRef.current = paused || !!reduced;
  }, [paused, reduced]);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    import("three").then((THREE) => {
      const el = ref.current;
      if (!el || disposed) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
      catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);
      // Convert semantic CSS colors through the browser, since Three cannot parse OKLCH.
      const color = (token: string) => {
        const probe = document.createElement("span");
        probe.style.color = `var(${token})`;
        el.appendChild(probe);
        const value = getComputedStyle(probe).color;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const ctx = canvas.getContext("2d");
        if (!ctx) { probe.remove(); return new THREE.Color(); }
        ctx.fillStyle = value; ctx.fillRect(0, 0, 1, 1);
        const rgba = ctx.getImageData(0, 0, 1, 1).data;
        probe.remove();
        return new THREE.Color().setRGB((rgba[0] ?? 0) / 255, (rgba[1] ?? 0) / 255, (rgba[2] ?? 0) / 255, THREE.SRGBColorSpace);
      };
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      camera.position.set(0, 0, 20);
      const group = new THREE.Group(); scene.add(group);
      const sphere = new THREE.SphereGeometry(0.15, 16, 12);
      const material = new THREE.MeshStandardMaterial({ color: color("--sculpture"), roughness: 0.48, metalness: 0.2 });
      const material2 = new THREE.MeshStandardMaterial({ color: color("--sculpture-light"), roughness: 0.6, metalness: 0.12 });
      const rungMaterial = new THREE.MeshStandardMaterial({ color: color("--sculpture-light"), roughness: 0.6 });
      const cylinder = new THREE.CylinderGeometry(0.035, 0.035, 3.5, 8);
      const count = 60;
      const strandA = new THREE.InstancedMesh(sphere, material, count);
      const strandB = new THREE.InstancedMesh(sphere, material2, count);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < count; i++) {
        const t = i * 0.26;
        const y = (i - (count - 1) / 2) * 0.16;
        const a = new THREE.Vector3(Math.cos(t) * 1.75, y, Math.sin(t) * 1.75);
        const b = new THREE.Vector3(-a.x, y, -a.z);
        dummy.position.copy(a); dummy.updateMatrix(); strandA.setMatrixAt(i, dummy.matrix);
        dummy.position.copy(b); dummy.updateMatrix(); strandB.setMatrixAt(i, dummy.matrix);
        if (i % 2 === 0) {
          const rung = new THREE.Mesh(cylinder, rungMaterial);
          rung.position.copy(a).add(b).multiplyScalar(0.5);
          rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
          group.add(rung);
        }
      }
      group.add(strandA, strandB); group.rotation.z = -0.48;
      scene.add(new THREE.AmbientLight(color("--background"), 2));
      const light = new THREE.DirectionalLight(color("--background"), 4);
      light.position.set(5, 5, 8); scene.add(light);
      let angle = 0, targetX = 0, targetY = 0, drag = false, lastX = 0, visible = true;
      const move = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        targetX = (e.clientX - rect.left) / rect.width - 0.5;
        targetY = (e.clientY - rect.top) / rect.height - 0.5;
        if (drag) angle += (e.clientX - lastX) * 0.014;
        lastX = e.clientX;
      };
      const down = (e: PointerEvent) => { drag = true; lastX = e.clientX; el.setPointerCapture(e.pointerId); };
      const up = () => { drag = false; targetX = targetY = 0; };
      const leave = () => { if (!drag) targetX = targetY = 0; };
      el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down);
      el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("pointerleave", leave);
      const resize = new ResizeObserver(() => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / Math.max(el.clientHeight, 1); camera.updateProjectionMatrix();
      }); resize.observe(el);
      const observer = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; }); observer.observe(el);
      let raf = 0, previous = performance.now(), elapsed = 0;
      const tick = (now: number) => {
        const delta = Math.min((now - previous) / 1000, 0.05); previous = now;
        if (visible && !document.hidden) {
          if (!pausedRef.current && !drag) { angle += delta * 0.22; elapsed += delta; }
          group.rotation.y = angle;
          group.rotation.x += ((pausedRef.current ? 0 : targetY * 0.3) - group.rotation.x) * 0.05;
          group.position.x += ((pausedRef.current ? 0 : targetX * 0.6) - group.position.x) * 0.05;
          group.position.y = Math.sin(elapsed * 0.8) * 0.15;
          renderer.render(scene, camera);
          el.dataset["rotation"] = angle.toFixed(4);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick); setReady(true);
      cleanup = () => {
        cancelAnimationFrame(raf); resize.disconnect(); observer.disconnect();
        el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("pointerleave", leave);
        sphere.dispose(); cylinder.dispose(); material.dispose(); material2.dispose(); rungMaterial.dispose();
        strandA.dispose(); strandB.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    }).catch(() => {});
    return () => { disposed = true; cleanup(); };
  }, []);
  return (
    <div className="relative">
      <div ref={ref} role="img" aria-label="Interactive 3D DNA sculpture" data-testid="dna-sculpture" className="relative h-[320px] cursor-grab touch-pan-y active:cursor-grabbing md:h-[430px]">
        {!ready && <div className="absolute inset-0 flex items-center justify-center font-display text-5xl italic text-muted-foreground">DNA</div>}
      </div>
      {ready && <div className="flex flex-wrap items-center justify-between gap-3 px-2 text-[9px] uppercase tracking-[0.12em] text-muted-foreground md:px-6">
        <span>DNA study · Drag to rotate</span>
        <button type="button" onClick={() => setPaused(!paused)} disabled={!!reduced} className="border border-border px-3 py-2 transition-colors hover:bg-secondary disabled:cursor-default">{reduced ? "Motion reduced" : paused ? "Resume motion" : "Pause motion"}</button>
      </div>}
    </div>
  );
}
