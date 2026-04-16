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
      className={`${inter.className} relative isolate overflow-hidden rounded-[30px] border border-white/10 bg-[#050505] px-4 pb-16 pt-5 text-slate-50 shadow-[0_32px_80px_-42px_rgba(2,132,199,0.5)] sm:px-8 sm:pt-6 lg:px-12 lg:pb-20`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(at_top_right,_var(--tw-gradient-stops))] from-indigo-950/20 via-indigo-900/10 to-transparent opacity-90 animate-[pulse_14s_ease-in-out_infinite]"
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-950/25 blur-3xl" />

      <div className="relative z-10">
        <div className="mx-auto mb-10 w-full max-w-6xl">
          <nav className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 backdrop-blur-xl [backdrop-filter:saturate(150%)] transition hover:border-white/25">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-slate-100">
                MT
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Official Distributor</p>
                <p className="text-sm font-semibold tracking-tighter text-slate-50">Muslim Traders</p>
              </div>
            </div>

            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-transparent px-3 py-2 text-sm font-medium tracking-tighter text-slate-300 transition hover:border-white/20 hover:bg-white/5 hover:text-slate-50"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-slate-400 sm:text-sm">Mohallah Eid Gah, Chakwal</p>

          <h1 className="max-w-4xl text-balance text-4xl font-black tracking-tighter text-slate-50 sm:text-5xl lg:text-7xl">
            <span className="text-slate-50">Wholesale Distribution Hub For PTC Brands And Velo</span>
          </h1>

          <p className="mt-6 max-w-3xl text-pretty text-sm leading-7 tracking-tight text-slate-400 sm:text-base">
            Muslim Traders connects manufacturer dispatch to local retailers with compliant, high-volume wholesale distribution across
            Chakwal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#price-board"
              className="inline-flex items-center rounded-xl border border-white/10 bg-slate-900/40 px-5 py-3 text-sm font-semibold tracking-tighter text-slate-50 backdrop-blur-xl [backdrop-filter:saturate(150%)] transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
            >
              View Live Prices
            </Link>
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Rate Fixed • WS Filer/Non-Filer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
