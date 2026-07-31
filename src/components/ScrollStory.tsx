import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  AdaptiveDpr,
  Html,
} from "@react-three/drei";
import * as THREE from "three";
import DeviceModel from "./three/DeviceModel";
import { PARTS } from "../data/parts";
import { CAMERA_ZOOM } from "../data/config";
import { PartIcon } from "./icons";
import { Eyebrow } from "./ui";

const N = PARTS.length;

type Shot = { cam: THREE.Vector3; target: THREE.Vector3 };
const UP = new THREE.Vector3(0, 0.45, 0);
const SHOTS: Shot[] = PARTS.map((p) => {
  const target = new THREE.Vector3(p.position[0], p.position[1], p.position[2]);
  const dir = target.lengthSq() > 1e-6 ? target.clone().normalize() : new THREE.Vector3(0, 0, 1);
  const cam = target.clone().add(dir.multiplyScalar(CAMERA_ZOOM)).add(UP);
  return { cam, target };
});

const smooth = (t: number) => t * t * (3 - 2 * t);
const _cam = new THREE.Vector3();
const _tgt = new THREE.Vector3();

function CameraRig({ progressRef }: { progressRef: { current: number } }) {
  const lookAt = useMemo(() => SHOTS[0].target.clone(), []);

  useFrame((state, dt) => {
    const p = progressRef.current;
    const f = p * (N - 1);
    const lo = Math.floor(f);
    const hi = Math.min(lo + 1, N - 1);
    const t = smooth(f - lo);

    _cam.copy(SHOTS[lo].cam).lerp(SHOTS[hi].cam, t);
    _tgt.copy(SHOTS[lo].target).lerp(SHOTS[hi].target, t);

    const k = Math.min(1, dt * 3.2);
    state.camera.position.lerp(_cam, k);
    lookAt.lerp(_tgt, k);
    state.camera.lookAt(lookAt);
  });

  return null;
}

function ActiveTag({ position, label, accent }: { position: [number, number, number]; label: string; accent: string }) {
  return (
    <Html position={position} center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
      <div
        className="whitespace-nowrap rounded-full border bg-paper/90 px-3 py-1 text-[11px] font-bold shadow-soft"
        style={{ borderColor: `${accent}66`, color: "#0b1b3f" }}
      >
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: accent }} />
        {label}
      </div>
    </Html>
  );
}

export default function ScrollStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const activeIdxRef = useRef(0);
  const headingRef = useRef(true);
  const [activeId, setActiveId] = useState(PARTS[0].id);
  const [showHeading, setShowHeading] = useState(true);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = el.offsetHeight - vh;
      let p = total > 0 ? -rect.top / total : 0;
      p = Math.min(1, Math.max(0, p));
      progressRef.current = p;

      const idx = Math.round(p * (N - 1));
      if (idx !== activeIdxRef.current) {
        activeIdxRef.current = idx;
        setActiveId(PARTS[idx].id);
      }
      const vis = p < 0.12;
      if (vis !== headingRef.current) {
        headingRef.current = vis;
        setShowHeading(vis);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const activeIdx = PARTS.findIndex((p) => p.id === activeId);
  const active = PARTS[activeIdx];
  const tagPos: [number, number, number] = [active.position[0], active.position[1] + 0.22, active.position[2]];

  return (
    <section id="kesfet" ref={sectionRef} className="relative" style={{ height: `${N * 100}vh` }}>
      {/* sticky 3D stage */}
      <div
        className="sticky top-0 z-0 h-screen w-full overflow-hidden"
        style={{ background: "radial-gradient(120% 90% at 50% 30%, #ecf1fb 0%, #e1e9f7 55%, #d8e2f4 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)]" />

        <Canvas
          shadows
          dpr={[1, 1.8]}
          camera={{ position: [2.3, 0.7, 1.9], fov: 36 }}
          gl={{ antialias: true, alpha: true }}
          className="absolute inset-0"
        >
          <CameraRig progressRef={progressRef} />

          <ambientLight intensity={0.85} />
          <hemisphereLight args={["#ffffff", "#9fb1d2", 0.9]} />
          <directionalLight position={[5, 7, 4]} intensity={2.2} color="#ffffff" />
          <directionalLight position={[-6, 3, -5]} intensity={1.3} color="#2f6bf6" />
          <pointLight position={[3, -1, 3]} intensity={14} color="#7b86f5" distance={16} />
          <pointLight position={[-4, 2, 2]} intensity={10} color="#4fa3f7" distance={16} />

          <Suspense fallback={null}>
            <DeviceModel activeId={activeId} />
            <ActiveTag position={tagPos} label={active.label} accent={active.accent} />
          </Suspense>

          <ContactShadows position={[0, -0.92, 0]} opacity={0.26} scale={9} blur={2.8} far={3.2} color="#16294e" />

          <Environment resolution={256} frames={1}>
            <color attach="background" args={["#d8e2f4"]} />
            <Lightformer intensity={2.2} position={[0, 3, -3]} scale={[8, 3, 1]} color="#ffffff" />
            <Lightformer intensity={1.4} position={[-4, 1, 3]} scale={[5, 4, 1]} color="#2f6bf6" />
            <Lightformer intensity={1.1} position={[4, 2, 3]} scale={[4, 3, 1]} color="#7b86f5" />
            <Lightformer intensity={0.7} position={[0, 1, -6]} scale={[6, 4, 1]} color="#1a2a52" />
          </Environment>

          <AdaptiveDpr pixelated />
        </Canvas>

        {/* accent wash */}
        <div
          className="pointer-events-none absolute inset-0 transition-colors duration-500"
          style={{ background: `radial-gradient(circle at 50% 42%, ${active.accent}1a, transparent 62%)` }}
        />

        {/* top heading */}
        <div
          className="pointer-events-none absolute inset-x-0 top-24 z-20 flex flex-col items-center px-4 text-center transition-opacity duration-500"
          style={{ opacity: showHeading ? 1 : 0 }}
        >
          <Eyebrow>İnteraktif Tur</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Cihazı parça parça <span className="text-gradient">keşfedin</span>
          </h2>
          <p className="mt-2 text-sm font-medium text-ink2">Aşağı kaydırın — kamera her bileşene otomatik yaklaşır.</p>
        </div>

        {/* progress rail */}
        <div className="pointer-events-none absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
          {PARTS.map((p, i) => {
            const on = i === activeIdx;
            return (
              <div key={p.id} className="flex items-center gap-2">
                <span
                  className="block w-1 rounded-full transition-all duration-300"
                  style={{
                    height: on ? 26 : 8,
                    background: on ? p.accent : "rgba(11,27,63,0.22)",
                    boxShadow: on ? `0 0 12px ${p.accent}` : "none",
                  }}
                />
                <span
                  className={`text-[10px] font-bold transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                  style={{ color: "#0b1b3f" }}
                >
                  {p.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* scrolling feature cards */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {PARTS.map((part, i) => (
          <div key={part.id} className="flex h-screen items-end justify-center pb-8 sm:pb-12">
            <div className="pointer-events-auto w-full max-w-xl px-5">
              <div className="card rounded-2xl p-6 shadow-lift">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border"
                    style={{ borderColor: `${part.accent}55`, color: part.accent, background: `${part.accent}14` }}
                  >
                    <PartIcon name={part.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-ink2">
                      PARÇA {String(i + 1).padStart(2, "0")} / 0{N}
                    </div>
                    <h3 className="font-display text-lg font-extrabold leading-tight text-ink">{part.label}</h3>
                  </div>
                </div>

                <p className="mt-4 text-sm font-bold" style={{ color: part.accent }}>{part.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{part.description}</p>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {part.specs.map((s) => (
                    <div key={s.label} className="rounded-xl border border-line bg-cream/60 px-3 py-2">
                      <div className="font-mono text-[10px] uppercase tracking-wide text-ink2">{s.label}</div>
                      <div className="mt-0.5 font-display text-sm font-bold text-ink">{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
