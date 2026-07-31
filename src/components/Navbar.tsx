import { useEffect, useState } from "react";
import { Logo } from "./icons";

const LINKS = [
  { label: "Cihazı Keşfet", href: "#kesfet" },
  { label: "Teknoloji", href: "#teknoloji" },
  { label: "Özellikler", href: "#ozellikler" },
  { label: "Spesifikasyon", href: "#spesifikasyon" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2.5" : "py-4"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled ? "card shadow-soft" : "border border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5">
            <Logo className="h-8 w-8" />
            <span className="flex items-baseline gap-1.5">
              <span className="font-display text-lg font-bold tracking-tight text-ink">Mastrolect</span>
              <span className="rounded-md border border-mint/30 bg-mintsoft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-mintdeep">
                GVS
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-ink2 transition-colors hover:bg-mintsoft hover:text-mintdeep"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#iletisim"
              className="hidden rounded-full btn-gradient px-4 py-2 text-sm font-bold shadow-soft transition-transform hover:scale-[1.04] sm:inline-block"
            >
              Ön Sipariş
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-paper text-ink md:hidden"
              aria-label="Menü"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="card mt-2 flex flex-col gap-1 rounded-2xl p-2 shadow-soft md:hidden">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-ink2 hover:bg-mintsoft">
                {l.label}
              </a>
            ))}
            <a href="#iletisim" onClick={() => setOpen(false)} className="rounded-xl btn-gradient px-4 py-3 text-center text-sm font-bold">
              Ön Sipariş
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
