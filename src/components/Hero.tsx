import DeviceCanvas from "./three/DeviceCanvas";
import { Eyebrow } from "./ui";
import { ArrowIcon, RotateIcon } from "./icons";

const STATS = [
  { value: "±2 mA", label: "Akım hassasiyeti" },
  { value: "12 sa", label: "Batarya ömrü" },
  { value: "16-bit", label: "DAC çözünürlük" },
  { value: "BLE 5.2", label: "Kablosuz bağlantı" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36">
      {/* background wash */}
      <div className="pointer-events-none absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,black,transparent)]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-mint/15 blur-[90px]" />
      <div className="pointer-events-none absolute -right-16 top-40 h-80 w-80 rounded-full bg-peri/20 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-amber/10 blur-[90px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left: copy */}
        <div className="text-center lg:text-left">
          <div className="flex justify-center lg:justify-start">
            <Eyebrow>Galvanik Vestibüler Stimülasyon</Eyebrow>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Dengeyi <span className="mark">hassasiyetle</span>
            <br className="hidden sm:block" /> uyaran nörostimülasyon
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink2 sm:text-lg lg:mx-0">
            Mastrolect, kulak arkasına yerleşen elektrotlarla vestibüler siniri
            mikroamper hassasiyetinde uyaran klinik sınıf bir GVS cihazıdır.
            Denge, odak ve uzamsal algı üzerinde gerçek zamanlı, güvenli kontrol.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#kesfet"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full btn-gradient px-6 py-3.5 text-sm font-bold shadow-soft transition-transform hover:scale-[1.04] sm:w-auto"
            >
              Cihazı Keşfet
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#teknoloji"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-paper px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-mint/40 hover:text-mintdeep sm:w-auto"
            >
              Nasıl Çalışır?
            </a>
          </div>

          {/* stats */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="card rounded-2xl px-3 py-4 text-center shadow-soft lg:text-left">
                <div className="font-display text-xl font-extrabold text-ink sm:text-2xl">{s.value}</div>
                <div className="mt-1 text-[11px] font-medium leading-tight text-ink2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 3D */}
        <div className="relative">
          <div className="card relative overflow-hidden rounded-[2rem] p-1.5 shadow-soft-lg">
            <div
              className="relative h-[360px] w-full sm:h-[460px] lg:h-[560px]"
              style={{ background: "radial-gradient(120% 100% at 70% 15%, #dce8fb 0%, #ecf1fb 55%, #dfe7f6 100%)" }}
            >
              <DeviceCanvas className="absolute inset-0" />

              {/* floating chips */}
              <div className="pointer-events-none absolute left-4 top-6 flex items-center gap-2 rounded-full border border-mint/25 bg-paper/80 px-3 py-1.5 shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulseDot" />
                <span className="font-mono text-[11px] font-semibold text-mintdeep">CANLI · 1 kHz</span>
              </div>
              <div className="pointer-events-none absolute bottom-16 right-4 rounded-xl border border-line bg-paper/85 px-3 py-2 shadow-soft">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink2">Akım</div>
                <div className="font-display text-lg font-extrabold text-coraldeep">±2.00 mA</div>
              </div>

              <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1.5 text-[11px] font-medium text-ink2 shadow-soft">
                <RotateIcon className="h-3.5 w-3.5 text-mintdeep" />
                Sürükleyerek döndür
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
