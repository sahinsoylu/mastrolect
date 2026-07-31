import { useContext } from "react";
import { Html } from "@react-three/drei";
import { PARTS, type Part } from "../../data/parts";
import { ControlsContext } from "./DeviceCanvas";

type HotspotsProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

export default function Hotspots({ activeId, onSelect }: HotspotsProps) {
  return (
    <>
      {PARTS.map((part, i) => (
        <Marker
          key={part.id}
          part={part}
          index={i + 1}
          active={activeId === part.id}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

function Marker({
  part,
  index,
  active,
  onSelect,
}: {
  part: Part;
  index: number;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const { pause } = useContext(ControlsContext);

  return (
    <Html position={part.position} center zIndexRange={[40, 0]} style={{ pointerEvents: "none" }}>
      <div className="group marker-root relative" style={{ pointerEvents: "auto" }}>
        {/* floating label (kept out of flow so the dot sits exactly on the point) */}
        <div
          className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-wide backdrop-blur-md transition-all duration-300 ${
            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
          style={{
            borderColor: active ? part.accent : "rgba(148,163,184,0.35)",
            background: active
              ? `linear-gradient(180deg, ${part.accent}33, rgba(8,10,20,0.85))`
              : "rgba(8,10,20,0.8)",
            color: active ? "#fff" : "#cbd5e1",
            boxShadow: active ? `0 0 18px -2px ${part.accent}aa` : "none",
          }}
        >
          {part.label}
        </div>

        {/* the marker dot */}
        <button
          onClick={() => onSelect(part.id)}
          onPointerEnter={() => pause(true)}
          onPointerLeave={() => pause(false)}
          className="relative grid h-7 w-7 place-items-center rounded-full"
          aria-label={part.label}
          style={{ cursor: "pointer" }}
        >
          {!active && (
            <span
              className="ring-ping absolute inset-0 rounded-full"
              style={{ border: `1.5px solid ${part.accent}` }}
            />
          )}
          <span
            className="absolute inset-0 rounded-full blur-[6px] transition-opacity duration-300"
            style={{ background: part.accent, opacity: active ? 0.9 : 0.35 }}
          />
          <span
            className="relative grid h-7 w-7 place-items-center rounded-full border text-[11px] font-bold transition-all duration-300"
            style={{
              borderColor: active ? part.accent : "rgba(203,213,225,0.6)",
              background: active
                ? `radial-gradient(circle at 35% 30%, #ffffff, ${part.accent})`
                : "rgba(8,10,20,0.85)",
              color: active ? "#06121a" : "#e2e8f0",
              transform: active ? "scale(1.14)" : "scale(1)",
            }}
          >
            {index}
          </span>
        </button>
      </div>
    </Html>
  );
}
