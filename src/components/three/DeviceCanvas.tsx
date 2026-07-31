import { Suspense, createContext, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Lightformer,
  AdaptiveDpr,
} from "@react-three/drei";
import DeviceModel from "./DeviceModel";
import Hotspots from "./Hotspots";

type DeviceCanvasProps = {
  showHotspots?: boolean;
  activeId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
};

export const ControlsContext = createContext<{ pause: (b: boolean) => void }>({
  pause: () => {},
});

export default function DeviceCanvas({
  showHotspots = false,
  activeId = null,
  onSelect,
  className,
}: DeviceCanvasProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const controlsRef = useRef<any>(null);

  const ctx = useMemo(
    () => ({
      pause: (b: boolean) => {
        if (controlsRef.current) controlsRef.current.autoRotate = !b;
      },
    }),
    []
  );

  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [3.7, 1.0, 4.4], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      className={className}
    >
      <ControlsContext.Provider value={ctx}>
        <Suspense fallback={null}>
          {/* Lighting tuned for a WHITE product: soft fill + blue rim + navy back for edge contrast */}
          <ambientLight intensity={0.85} />
          <hemisphereLight args={["#ffffff", "#9fb1d2", 0.9]} />
          <directionalLight position={[5, 7, 4]} intensity={2.2} color="#ffffff" />
          <directionalLight position={[-6, 3, -5]} intensity={1.3} color="#2f6bf6" />
          <pointLight position={[3, -1, 3]} intensity={14} color="#7b86f5" distance={16} />
          <pointLight position={[-4, 2, 2]} intensity={10} color="#4fa3f7" distance={16} />

          <group rotation={[0, 0.35, 0]}>
            <DeviceModel activeId={activeId} />
          </group>

          <ContactShadows
            position={[0, -0.92, 0]}
            opacity={0.28}
            scale={9}
            blur={2.8}
            far={3.2}
            color="#16294e"
          />

          {/* studio env: light-blue backdrop + a darker navy former behind so the white edges read */}
          <Environment resolution={256} frames={1}>
            <color attach="background" args={["#d8e2f4"]} />
            <Lightformer intensity={2.2} position={[0, 3, -3]} scale={[8, 3, 1]} color="#ffffff" />
            <Lightformer intensity={1.4} position={[-4, 1, 3]} scale={[5, 4, 1]} color="#2f6bf6" />
            <Lightformer intensity={1.1} position={[4, 2, 3]} scale={[4, 3, 1]} color="#7b86f5" />
            <Lightformer intensity={0.7} position={[0, 1, -6]} scale={[6, 4, 1]} color="#1a2a52" />
          </Environment>

          {showHotspots && onSelect && (
            <Hotspots activeId={activeId ?? ""} onSelect={onSelect} />
          )}
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan={false}
          enableZoom={showHotspots}
          autoRotate
          autoRotateSpeed={0.8}
          minDistance={3.4}
          maxDistance={8}
          minPolarAngle={0.55}
          maxPolarAngle={1.95}
          target={[0, 0.12, 0]}
          enableDamping
          dampingFactor={0.08}
        />
        <AdaptiveDpr pixelated />
      </ControlsContext.Provider>
    </Canvas>
  );
}
