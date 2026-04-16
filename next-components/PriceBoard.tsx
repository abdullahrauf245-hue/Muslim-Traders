"use client";

import { useMemo, useState } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export type PriceCategory = "Cigarettes" | "Cigarretes" | "Velo";

type NormalizedCategory = "Cigarettes" | "Velo";
type FilterCategory = "all" | NormalizedCategory;

export type PriceRow = {
  brand: string;
  category: PriceCategory;
  rate: number | null;
  wsFiler: number | null;
  wsNonFiler: number | null;
};

type PriceBoardProps = {
  rows: PriceRow[];
};

const categoryStyles: Record<NormalizedCategory, string> = {
  Cigarettes:
    "border-sky-300/35 bg-gradient-to-r from-sky-400/15 to-emerald-400/15 text-emerald-100 shadow-[0_0_24px_rgba(56,189,248,0.24),0_0_28px_rgba(16,185,129,0.2)]",
  Velo: "border-violet-300/35 bg-indigo-400/10 text-indigo-200 shadow-[0_0_24px_rgba(129,140,248,0.32)]"
};

const scrollClasses =
  "max-h-[560px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800 [scrollbar-width:thin] [scrollbar-color:rgb(30_41_59)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-800 [&::-webkit-scrollbar-track]:bg-transparent";

function normalizeCategory(category: PriceCategory): NormalizedCategory {
  return category === "Velo" ? "Velo" : "Cigarettes";
}

function formatPrice(value: number | null) {
  if (value === null) {
    return "n/a";
  }

  return new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 2
  }).format(value);
}

function TaxHint({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="group relative inline-flex items-center gap-1 text-slate-400">
      <span>{title}</span>
      <span className="inline-grid h-4 w-4 place-items-center rounded-full border border-white/20 text-[10px] text-slate-300">i</span>
      <div className="pointer-events-none absolute left-1/2 top-[120%] z-20 w-56 -translate-x-1/2 rounded-lg border border-white/10 bg-slate-900/90 p-2 text-xs text-slate-300 opacity-0 backdrop-blur-xl [backdrop-filter:saturate(150%)] shadow-xl transition group-hover:opacity-100">
        {hint}
      </div>
    </div>
  );
}

export function PriceBoard({ rows }: PriceBoardProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("all");

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const normalizedCategory = normalizeCategory(row.category);
      const categoryMatch = category === "all" || normalizedCategory === category;
      const queryMatch = row.brand.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && queryMatch;
    });
  }, [rows, query, category]);

  return (
    <section
      id="price-board"
      className={`${inter.className} relative rounded-[30px] border border-white/10 bg-[#050505] px-4 pb-8 pt-6 text-slate-50 sm:px-8`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(at_top_right,_var(--tw-gradient-stops))] from-indigo-950/20 via-indigo-900/10 to-transparent opacity-90 animate-[pulse_16s_ease-in-out_infinite]"
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 h-60 w-60 rounded-full bg-emerald-950/20 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Price Catalog</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tighter text-slate-50 sm:text-3xl">Modern Live Price Board</h2>
          <p className="mt-2 max-w-3xl text-sm tracking-tight text-slate-400">
            Rate is fixed. WS means wholesale. Filer is FBR-registered; Non-Filer is not registered.
          </p>
        </div>

        <div className="sticky top-3 z-30 mb-5 rounded-2xl border border-white/10 bg-slate-900/40 p-3 backdrop-blur-xl [backdrop-filter:saturate(150%)] transition hover:border-white/25">
          <div className="grid gap-3 md:grid-cols-[1fr_220px]">
            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Search brand
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Dunhill, Capstan, Velo..."
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#070707] px-3 py-2 text-sm tracking-tight text-slate-50 outline-none transition placeholder:text-slate-500 focus:border-white/25"
              />
            </label>

            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Filter category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FilterCategory)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#070707] px-3 py-2 text-sm tracking-tight text-slate-50 outline-none transition focus:border-white/25"
              >
                <option value="all">All categories</option>
                <option value="Cigarettes">Cigarettes</option>
                <option value="Velo">Velo</option>
              </select>
            </label>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="grid grid-cols-[2.2fr_1fr_1fr_1fr_1fr] gap-3 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            <span>Brand</span>
            <span>Category</span>
            <span>Rate</span>
            <TaxHint title="Filer" hint="Wholesale rate for FBR-registered buyers." />
            <TaxHint title="Non-Filer" hint="Wholesale rate for buyers not registered with FBR." />
          </div>

          <div className={`mt-2 space-y-2 ${scrollClasses}`}>
            {filteredRows.map((row) => (
              <article
                key={`${row.category}-${row.brand}`}
                className="grid grid-cols-[2.2fr_1fr_1fr_1fr_1fr] items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 px-3 py-3 text-sm backdrop-blur-xl [backdrop-filter:saturate(150%)] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-slate-800/55 hover:backdrop-blur-2xl"
              >
                <p className="font-medium tracking-tighter text-slate-50">{row.brand}</p>
                <span className={`inline-flex w-fit rounded-full border px-2 py-1 text-xs font-semibold tracking-tight ${categoryStyles[normalizeCategory(row.category)]}`}>
                  {normalizeCategory(row.category)}
                </span>
                <p className="font-semibold tracking-tight text-slate-50">{formatPrice(row.rate)}</p>
                <p className="tracking-tight text-slate-300">{formatPrice(row.wsFiler)}</p>
                <p className="tracking-tight text-slate-300">{formatPrice(row.wsNonFiler)}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={`space-y-3 md:hidden ${scrollClasses}`}>
          {filteredRows.map((row) => (
            <article
              key={`mobile-${row.category}-${row.brand}`}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-4 backdrop-blur-xl [backdrop-filter:saturate(150%)] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-slate-800/55 hover:backdrop-blur-2xl"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold tracking-tighter text-slate-50">{row.brand}</h3>
                <span
                  className={`inline-flex rounded-full border px-2 py-1 text-[11px] font-semibold tracking-tight ${categoryStyles[normalizeCategory(row.category)]}`}
                >
                  {normalizeCategory(row.category)}
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">Rate</dt>
                  <dd className="mt-1 font-semibold tracking-tight text-slate-50">{formatPrice(row.rate)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">WS Filer</dt>
                  <dd className="mt-1 tracking-tight text-slate-300">{formatPrice(row.wsFiler)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">WS Non-Filer</dt>
                  <dd className="mt-1 tracking-tight text-slate-300">{formatPrice(row.wsNonFiler)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {filteredRows.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-300 backdrop-blur-xl [backdrop-filter:saturate(150%)]">
            No rows matched your search or category.
          </div>
        ) : null}
      </div>
    </section>
  );
}
