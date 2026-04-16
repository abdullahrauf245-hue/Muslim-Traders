"use client";

import { useMemo, useState } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export type PriceCategory = "Cigarretes" | "Velo";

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

const categoryStyles: Record<PriceCategory, string> = {
  Cigarretes: "border-sky-300/40 bg-sky-400/15 text-sky-200",
  Velo: "border-violet-300/40 bg-violet-400/15 text-violet-200"
};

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
    <div className="group relative inline-flex items-center gap-1 text-slate-300">
      <span>{title}</span>
      <span className="inline-grid h-4 w-4 place-items-center rounded-full border border-white/30 text-[10px] text-slate-200">i</span>
      <div className="pointer-events-none absolute left-1/2 top-[120%] z-20 w-52 -translate-x-1/2 rounded-lg border border-white/15 bg-slate-900/95 p-2 text-xs text-slate-200 opacity-0 shadow-xl transition group-hover:opacity-100">
        {hint}
      </div>
    </div>
  );
}

export function PriceBoard({ rows }: PriceBoardProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | PriceCategory>("all");

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const categoryMatch = category === "all" || row.category === category;
      const queryMatch = row.brand.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && queryMatch;
    });
  }, [rows, query, category]);

  return (
    <section
      id="price-board"
      className={`${inter.className} relative rounded-3xl border border-white/10 bg-slate-950 px-4 pb-8 pt-6 text-slate-100 sm:px-8`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 18%, rgba(56,189,248,0.12), transparent 38%), radial-gradient(circle at 10% 88%, rgba(168,85,247,0.14), transparent 35%)"
        }}
      />

      <div className="relative z-10">
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/80">Price Catalog</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Modern Live Price Board</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Rate is fixed. WS means wholesale. Filer is FBR-registered; Non-Filer is not registered.
          </p>
        </div>

        <div className="sticky top-4 z-30 mb-5 rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur-xl">
          <div className="grid gap-3 md:grid-cols-[1fr_220px]">
            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-300">
              Search brand
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Dunhill, Capstan, Velo..."
                className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/65 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-300/30 placeholder:text-slate-500 focus:ring"
              />
            </label>

            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-300">
              Filter category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as "all" | PriceCategory)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/65 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-300/30 focus:ring"
              >
                <option value="all">All categories</option>
                <option value="Cigarretes">Cigarretes</option>
                <option value="Velo">Velo</option>
              </select>
            </label>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="grid grid-cols-[2.2fr_1fr_1fr_1fr_1fr] gap-3 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
            <span>Brand</span>
            <span>Category</span>
            <span>Rate</span>
            <TaxHint title="Filer" hint="Wholesale rate for FBR-registered buyers." />
            <TaxHint title="Non-Filer" hint="Wholesale rate for buyers not registered with FBR." />
          </div>

          <div className="mt-2 space-y-2">
            {filteredRows.map((row) => (
              <article
                key={`${row.category}-${row.brand}`}
                className="grid grid-cols-[2.2fr_1fr_1fr_1fr_1fr] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm backdrop-blur-md transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                <p className="font-medium tracking-tight text-white">{row.brand}</p>
                <span className={`inline-flex w-fit rounded-full border px-2 py-1 text-xs font-semibold ${categoryStyles[row.category]}`}>
                  {row.category}
                </span>
                <p className="font-semibold text-slate-100">{formatPrice(row.rate)}</p>
                <p className="text-slate-300">{formatPrice(row.wsFiler)}</p>
                <p className="text-slate-300">{formatPrice(row.wsNonFiler)}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-3 md:hidden">
          {filteredRows.map((row) => (
            <article
              key={`mobile-${row.category}-${row.brand}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold tracking-tight text-white">{row.brand}</h3>
                <span className={`inline-flex rounded-full border px-2 py-1 text-[11px] font-semibold ${categoryStyles[row.category]}`}>
                  {row.category}
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">Rate</dt>
                  <dd className="mt-1 font-semibold text-slate-100">{formatPrice(row.rate)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">WS Filer</dt>
                  <dd className="mt-1 text-slate-200">{formatPrice(row.wsFiler)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">WS Non-Filer</dt>
                  <dd className="mt-1 text-slate-200">{formatPrice(row.wsNonFiler)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {filteredRows.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            No rows matched your search or category.
          </div>
        ) : null}
      </div>
    </section>
  );
}
