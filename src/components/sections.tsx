import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "./ui";
import { Logo, PartIcon, type PartIconName } from "./icons";

/* ============================ How it works ============================ */

const STEPS = [
  { n: "01", title: "Yerleşim", text: "Elektrot modülleri kulak arkasındaki mastoid bölgeye oturur ve cilt ile temas kurar." },
  { n: "02", title: "Uyarım", text: "Hafif galvanik akım, vestibüler siniri çift yönlü (anodik/katodik) olarak uyarır." },
  { n: "03", title: "İletim", text: "Oluşan sinyaller beyindeki vestibüler çekirdeklere ulaşır ve buralarda işlenir." },
  { n: "04", title: "Etki", text: "Denge, postür, odak ve uzamsal algı üzerinde ölçülebilir, kontrollü etki oluşur." },
];

const SCOPE_PARAMS = [
  { k: "Aralık", v: "±2 mA" },
  { k: "Çözünürlük", v: "1 µA" },
  { k: "Frekans", v: "0–100 Hz" },
  { k: "Dalga", v: "DC / AC" },
];

export function HowItWorks() {
  return (
    <section id="teknoloji" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Teknoloji"
          title={<>Galvanik Vestibüler Stimülasyon <span className="text-gradient">nasıl çalışır?</span></>}
          subtitle="Mastrolect, kulak arkasından uygulanan zayıf bir akımla vestibüler siniri hedefler ve beyne giden denge sinyallerini hassas biçimde modüle eder."
        />

        <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent lg:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="card relative h-full rounded-2xl p-5 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-mint/30 bg-mintsoft font-mono text-sm font-bold text-mintdeep">
                    {s.n}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-ink">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink2">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="card mt-6 overflow-hidden rounded-2xl p-5 shadow-soft sm:p-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-mint animate-pulseDot" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-mintdeep">
                    Canlı GVS dalga formu
                  </span>
                </div>
                <div className="relative mt-3 h-40 w-full overflow-hidden rounded-xl border border-line" style={{ background: "#f4f7fd" }}>
                  <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,rgba(11,27,63,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,27,63,0.07)_1px,transparent_1px)] [background-size:28px_28px]" />
                  <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                    <defs>
                      <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#2f6bf6" stopOpacity="0" />
                        <stop offset="30%" stopColor="#2f6bf6" />
                        <stop offset="70%" stopColor="#7b86f5" />
                        <stop offset="100%" stopColor="#7b86f5" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 80 Q 25 20, 50 80 T 100 80 T 150 80 T 200 80 T 250 80 T 300 80 T 350 80 T 400 80" fill="none" stroke="url(#wave)" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M0 80 Q 25 140, 50 80 T 100 80 T 150 80 T 200 80 T 250 80 T 300 80 T 350 80 T 400 80" fill="none" stroke="url(#wave)" strokeWidth="1" strokeOpacity="0.4" />
                  </svg>
                  <motion.div
                    className="absolute top-0 h-full w-px bg-mint"
                    style={{ boxShadow: "0 0 14px 2px rgba(47,107,246,0.6)" }}
                    initial={{ left: "-5%" }}
                    animate={{ left: "105%" }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:w-80">
                {SCOPE_PARAMS.map((p) => (
                  <div key={p.k} className="rounded-xl border border-line bg-cream/50 px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wide text-ink2">{p.k}</div>
                    <div className="mt-1 font-display text-lg font-extrabold text-ink">{p.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================== Features ============================== */

const FEATURES: { icon: PartIconName; title: string; text: string }[] = [
  { icon: "electrode", title: "Mikroamper Hassasiyeti", text: "±2 mA aralığında 16-bit çözünürlük; her seans kararlı, tekrarlanabilir ve güvenli dozlamayla uygulanır." },
  { icon: "chip", title: "Gömülü Sinyal İşlemcisi", text: "32-bit çekirdek, dalga formunu gerçek zamanlı üretir ve akımı anlık olarak düzenleyerek sabit tutar." },
  { icon: "battery", title: "12 Saat Kesintisiz Güç", text: "320 mAh Li-Po hücre ve USB-C hızlı şarj ile uzun oturumlar; akıllı güç yönetimi ile verimli tüketim." },
  { icon: "signal", title: "Kablosuz Telemetri", text: "BLE 5.2 üzerinden mobil uygulamadan protokol, doz ve oturumları düşük gecikmeyle yönetin." },
  { icon: "shield", title: "Çok Katmanlı Güvenlik", text: "Temas kaybı, empedans ve sıcaklık sürekli izlenir; anormallikte akım 5 ms’den kısa sürede kesilir." },
  { icon: "band", title: "Ergonomik & Hipoalerjenik", text: "Medikal silikon gövde, 48 g ağırlık ve IPX5 koruma ile saatlerce süren konforlu kullanım." },
];

const CHIP_COLORS = ["#2f6bf6", "#7b86f5", "#0e1e45", "#4fa3f7"];

export function Features() {
  return (
    <section id="ozellikler" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-20 top-32 h-72 w-72 rounded-full bg-mint/12 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-24 h-72 w-72 rounded-full bg-peri/15 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Özellikler"
          title={<>Hassasiyet, güvenlik ve <span className="text-gradient">konfor</span> bir arada</>}
          subtitle="Araştırma ve klinik kullanım için tasarlanan her detay, güvenli ve tekrarlanabilir bir uyarım deneyimi sunmak üzere optimize edildi."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const c = CHIP_COLORS[i % CHIP_COLORS.length];
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="group card relative h-full overflow-hidden rounded-2xl p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-2xl border"
                    style={{ borderColor: `${c}44`, color: c, background: `${c}14` }}
                  >
                    <PartIcon name={f.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink2">{f.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================ Specs =============================== */

const SPEC_GROUPS = [
  {
    title: "Uyarım Parametreleri",
    rows: [
      ["Akım aralığı", "±2 mA"],
      ["Çözünürlük", "16-bit (≈1 µA)"],
      ["Dalga formları", "DC / AC / Ramp"],
      ["Frekans", "0–100 Hz"],
      ["Polarite", "Çift yönlü"],
      ["Empedans aralığı", "0.5–10 kΩ"],
    ],
  },
  {
    title: "Donanım & Bağlantı",
    rows: [
      ["İşlemci", "32-bit ARM"],
      ["Kablosuz", "Bluetooth LE 5.2"],
      ["Batarya", "320 mAh Li-Po"],
      ["Şarj", "USB-C PD"],
      ["Elektrot", "Ag/AgCl · 15 mm"],
      ["Koruma / Ağırlık", "IPX5 · 48 g"],
    ],
  },
];

export function Specs() {
  return (
    <section id="spesifikasyon" className="relative bg-sand/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Spesifikasyon"
          title={<>Teknik <span className="text-gradient">detaylar</span></>}
          subtitle="Mastrolect'in mühendislik metrikleri. Tüm değerler tasarım hedeflerini temsil eder."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {SPEC_GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.08}>
              <div className="card overflow-hidden rounded-2xl shadow-soft">
                <div className="flex items-center gap-2 border-b border-line bg-cream/50 px-6 py-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                  <h3 className="font-display text-base font-extrabold text-ink">{g.title}</h3>
                </div>
                <dl>
                  {g.rows.map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-4 border-b border-line/70 px-6 py-3.5 last:border-0">
                      <dt className="text-sm font-medium text-ink2">{k}</dt>
                      <dd className="font-mono text-sm font-semibold text-mintdeep">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================= CTA =============================== */

export function CTASection() {
  return (
    <section id="iletisim" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-mintsoft to-cream p-8 text-center shadow-soft-lg sm:p-14">
            <div className="animate-aurora pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-mint/25 blur-[80px]" />
            <div className="animate-aurora pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-peri/25 blur-[80px] [animation-delay:-7s]" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-paper/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-mintdeep">
                <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulseDot" />
                Erken Erişim
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                Mastrolect’i ilk deneyimleyenler arasında olun
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-ink2">
                Sınırlı sayıdaki ön üretim partisi için ön sipariş listesine katılın.
                Lansman ve geliştirici erişimi için sizi bilgilendirelim.
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  placeholder="E-posta adresiniz"
                  className="w-full rounded-full border border-line bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-ink2/60 outline-none transition-colors focus:border-mint/50"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full btn-gradient px-6 py-3.5 text-sm font-bold shadow-soft transition-transform hover:scale-[1.04]"
                >
                  Listeye Katıl
                </button>
              </form>
              <p className="mt-4 text-xs text-ink2">
                GVS cihazları araştırma ve klinik kullanım içindir. Tanı/tedavi amaçlı kullanım için yetkili onay gereklidir.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =============================== Footer =============================== */

export function Footer() {
  const cols = [
    { h: "Ürün", links: ["Cihazı Keşfet", "Teknoloji", "Özellikler", "Spesifikasyon"] },
    { h: "Kaynaklar", links: ["Dokümanlar", "Araştırma", "Geliştirici API", "SSS"] },
    { h: "Şirket", links: ["Hakkımızda", "Kariyer", "İletişim", "Basın"] },
  ];
  return (
    <footer className="border-t border-line bg-cream py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-7 w-7" />
              <span className="font-display text-lg font-extrabold text-ink">Mastrolect</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink2">
              Galvanik vestibüler stimülasyon tabanlı, klinik sınıf nörostimülasyon platformu.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink2">{c.h}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-sm text-ink2 transition-colors hover:text-mintdeep">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-ink2 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mastrolect Neurotech. Tüm hakları saklıdır.</p>
          <p>3B görsel yer tutucudur — nihai ürün tasarımı farklılık gösterebilir.</p>
        </div>
      </div>
    </footer>
  );
}
