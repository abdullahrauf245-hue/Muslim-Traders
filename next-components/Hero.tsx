import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const navItems = [
  { label: "Operations", href: "#operations" },
  { label: "Price Board", href: "#price-board" },
  { label: "Portfolio", href: "#catalog" },
  { label: "Contact", href: "#contact" }
];

export function Hero() {
  return (
    <section
      className={`${inter.className} relative isolate overflow-hidden rounded-3xl border border-white/10 bg-slate-950 px-4 pb-16 pt-5 text-slate-100 shadow-[0_20px_90px_-45px_rgba(56,189,248,0.55)] sm:px-8 sm:pt-6 lg:px-12 lg:pb-20`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 18%, rgba(14,165,233,0.18), transparent 42%), radial-gradient(circle at 80% 22%, rgba(168,85,247,0.14), transparent 36%), radial-gradient(circle at 45% 78%, rgba(34,197,94,0.1), transparent 34%)"
        }}
      />

      <div className="relative z-10">
        <div className="mx-auto mb-10 w-full max-w-6xl">
          <nav className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl border border-sky-300/40 bg-sky-400/15 text-sm font-bold text-sky-200">
                MT
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-300/80">Official Distributor</p>
                <p className="text-sm font-semibold tracking-tight text-white">Muslim Traders</p>
              </div>
            </div>

            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-cyan-200/80 sm:text-sm">Mohallah Eid Gah, Chakwal</p>

          <h1 className="max-w-4xl text-balance text-4xl font-black tracking-tight text-transparent sm:text-5xl lg:text-7xl">
            <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-emerald-300 bg-clip-text">
              Wholesale Distribution Hub For PTC Brands And Velo
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-pretty text-sm leading-7 text-slate-300 sm:text-base">
            Muslim Traders connects manufacturer dispatch to local retailers with compliant, high-volume wholesale distribution across
            Chakwal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#price-board"
              className="inline-flex items-center rounded-xl border border-cyan-300/40 bg-cyan-300/20 px-5 py-3 text-sm font-semibold text-cyan-100 backdrop-blur transition hover:bg-cyan-300/30"
            >
              View Live Prices
            </Link>
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Rate fixed • WS Filer/Non-Filer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
