import { Component, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { MODEL } from "../../data/config";

type DeviceModelProps = {
  /** id of the currently selected part (drives the highlight pulse). */
  activeId?: string | null;
};

/**
 * Model renderer.
 *  - MODEL.path doluysa  -> kendi .glb/.gltf modelini gösterir.
 *  - MODEL.path boşsa    -> BEYAZ yer tutucu prosedürel modeli gösterir.
 *
 *  Kendi modelin otomatik olarak MERKEZLENİR ve sahneye sığacak şekilde
 *  ÖLÇEKLENİR; bu yüzden orijinal boyutu ne olursa olsun görünür.
 *  Yükleme başarısız olursa (yanlış yol vb.) örnek modele düşer.
 */
export default function DeviceModel({ activeId = null }: DeviceModelProps) {
  console.info("[Mastrolect] MODEL.path =", JSON.stringify(MODEL.path) || '"" (boş → örnek model gösterilir)');
  if (MODEL.path) {
    return (
      <ModelBoundary fallback={<ProceduralModel activeId={activeId} />}>
        <UserModel />
      </ModelBoundary>
    );
  }
  return <ProceduralModel activeId={activeId} />;
}

/** Hata durumunda (örn. yanlış dosya yolu) örnek modele düşer. */
class ModelBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    // Neden başarısız olduğunu konsola yaz: 404, bozuk dosya, Draco sıkıştırması vb.
    console.error(
      "[Mastrolect] 3D model YÜKLENEMEDİ →",
      JSON.stringify(MODEL.path),
      "\nOlası nedenler: dosya public/ içinde değil, isim/büyük harf farklı, veya model Draco/Meshopt ile sıkıştırılmış.\nHata:",
      error
    );
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Kullanıcının kendi 3D modeli (.glb / .gltf) — otomatik merkezlenir ve ölçeklenir. */
function UserModel() {
  const { scene: loaded } = useGLTF(MODEL.path);
  // Her canvas bağımsız olsun diye klonla (Hero + tur aynı anda render edilir).
  const scene = useMemo(() => loaded.clone(true), [loaded]);

  const { center, scale } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const TARGET = 1.8; // sahnedeki hedef maksimum boyut
    const scale = (TARGET / maxDim) * (MODEL.scale ?? 1);
    console.info(
      "[Mastrolect] Model yüklendi ✓  orijinal boyut [x,y,z]:",
      [size.x, size.y, size.z].map((v) => v.toFixed(2)),
      "→ ölçek:",
      scale.toFixed(3),
      " merkez (orijine taşınıyor):",
      [center.x, center.y, center.z].map((v) => v.toFixed(2))
    );
    return { center, scale };
  }, [scene]);

  // İç içe iki grup: önce modeli MERKEZDE orijine taşı, sonra ölçekle/döndür/kaydır.
  // (Tek grupta scale + position bir arada merkezlemeyi bozuyordu.)
  return (
    <group position={MODEL.position} rotation={MODEL.rotation} scale={scale}>
      <group position={[-center.x, -center.y, -center.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

/** Yer tutucu, prosedürel örnek cihaz modeli. */
function ProceduralModel({ activeId = null }: DeviceModelProps) {
  const root = useRef<THREE.Group>(null!);

  const podMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#e9eefb", metalness: 0.2, roughness: 0.5 }),
    []
  );
  const capMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 0.18, roughness: 0.32 }),
    []
  );
  const ringMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#b9c6e0", metalness: 0.85, roughness: 0.3 }),
    []
  );
  const bandShellMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#dde5f2", metalness: 0.0, roughness: 0.75 }),
    []
  );

  const electrodeMat = useEmissive("#22d3ee");
  const controllerMat = useEmissive("#818cf8");
  const powerMat = useEmissive("#06b6d4");
  const wirelessMat = useEmissive("#38bdf8");
  const sensorMat = useEmissive("#a855f7");
  const bandCoreMat = useEmissive("#6e7bf5");

  const highlight = [
    { mat: electrodeMat, id: "electrodes", lo: 0.4, hi: 2.6 },
    { mat: controllerMat, id: "controller", lo: 0.55, hi: 3.2 },
    { mat: powerMat, id: "power", lo: 0.55, hi: 3.0 },
    { mat: wirelessMat, id: "wireless", lo: 0.55, hi: 3.0 },
    { mat: sensorMat, id: "sensors", lo: 0.55, hi: 3.0 },
    { mat: bandCoreMat, id: "band", lo: 0.3, hi: 2.4 },
  ];

  const bandGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(0.8, 0.06, 0.02),
      new THREE.Vector3(0.5, 0.42, -0.5),
      new THREE.Vector3(0.16, 0.6, -0.78),
      new THREE.Vector3(-0.16, 0.6, -0.78),
      new THREE.Vector3(-0.5, 0.42, -0.5),
      new THREE.Vector3(-0.8, 0.06, 0.02),
    ];
    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    return new THREE.TubeGeometry(curve, 90, 0.05, 18, false);
  }, []);

  const bandCoreGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(0.8, 0.06, 0.02),
      new THREE.Vector3(0.5, 0.42, -0.5),
      new THREE.Vector3(0.16, 0.6, -0.78),
      new THREE.Vector3(-0.16, 0.6, -0.78),
      new THREE.Vector3(-0.5, 0.42, -0.5),
      new THREE.Vector3(-0.8, 0.06, 0.02),
    ];
    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    return new THREE.TubeGeometry(curve, 90, 0.022, 12, false);
  }, []);

  useFrame((state, delta) => {
    if (root.current) {
      root.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
      root.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.012;
    }
    const d = Math.min(1, delta * 6);
    for (const h of highlight) {
      const target = activeId === h.id ? h.hi : h.lo;
      h.mat.emissiveIntensity += (target - h.mat.emissiveIntensity) * d;
    }
  });

  return (
    <group ref={root} dispose={null}>
      <Pod side={1} podMat={podMat} capMat={capMat} ringMat={ringMat}
        electrodeMat={electrodeMat} accentMat={sensorMat} />
      <Pod side={-1} podMat={podMat} capMat={capMat} ringMat={ringMat}
        electrodeMat={electrodeMat} accentMat={wirelessMat} />

      <mesh geometry={bandGeo} material={bandShellMat} />
      <mesh geometry={bandCoreGeo} material={bandCoreMat} />

      <group position={[0, 0.52, -0.74]}>
        <RoundedBox args={[0.44, 0.22, 0.14]} radius={0.05} smoothness={6} material={podMat} />
        <RoundedBox args={[0.4, 0.16, 0.1]} radius={0.045} smoothness={6}
          position={[0, 0.02, 0.045]} material={capMat} />
        <mesh position={[0, 0.05, -0.072]} material={controllerMat}>
          <boxGeometry args={[0.26, 0.035, 0.012]} />
        </mesh>
        <mesh position={[0.15, -0.05, 0.03]} material={powerMat}>
          <sphereGeometry args={[0.022, 18, 18]} />
        </mesh>
        <mesh position={[-0.15, -0.05, 0.03]}>
          <sphereGeometry args={[0.014, 16, 16]} />
          <meshStandardMaterial color="#9cabcb" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function useEmissive(color: string) {
  return useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#e8eefb",
        emissive: new THREE.Color(color),
        emissiveIntensity: 0.35,
        metalness: 0.1,
        roughness: 0.5,
      }),
    [color]
  );
}

type PodProps = {
  side: 1 | -1;
  podMat: THREE.Material;
  capMat: THREE.Material;
  ringMat: THREE.Material;
  electrodeMat: THREE.Material;
  accentMat: THREE.Material;
};

function Pod({ side, podMat, capMat, ringMat, electrodeMat, accentMat }: PodProps) {
  return (
    <group position={[0.82 * side, 0, 0]}>
      <RoundedBox args={[0.34, 0.52, 0.34]} radius={0.16} smoothness={6} material={podMat} />
      <RoundedBox args={[0.06, 0.3, 0.3]} radius={0.03} smoothness={5}
        position={[0.16 * side, 0, 0]} material={capMat} />
      <mesh position={[0.185 * side, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={ringMat}>
        <torusGeometry args={[0.1, 0.016, 16, 36]} />
      </mesh>
      <mesh position={[-0.17 * side, 0, 0.1]} rotation={[0, 0, Math.PI / 2]} material={electrodeMat}>
        <cylinderGeometry args={[0.1, 0.1, 0.04, 40]} />
      </mesh>
      <mesh position={[-0.17 * side, 0, 0.1]} rotation={[0, Math.PI / 2, 0]} material={ringMat}>
        <torusGeometry args={[0.12, 0.018, 16, 40]} />
      </mesh>
      <mesh position={[0.16 * side, 0.17, 0.02]} material={accentMat}>
        <sphereGeometry args={[0.026, 18, 18]} />
      </mesh>
    </group>
  );
}
