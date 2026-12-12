import { useState, useEffect } from "react";
import { ALGORITHMS } from "../data/algorithms";
import type { AlgStatus, Category } from "../types/cube";
import { CubeDiagram } from "./CubeDiagram";

const STORAGE_KEY = "cfop-treiner:alg-status";

const STATUS_LABELS: Record<AlgStatus, { label: string; badgeClass: string }> =
  {
    not_started: {
      label: "Não iniciado",
      badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    },
    learning: {
      label: "Aprendendo",
      badgeClass: "bg-amber-100 text-amber-700 border-amber-200",
    },
    learned: {
      label: "Aprendido",
      badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200",
    },
  };

export function AlgorithmLibrary() {
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | Category>(
    "ALL",
  );
  const [search, setSearch] = useState("");
  const [showVariations, setShowVariations] = useState(false);
  const [statusMap, setStatusMap] = useState<Record<string, AlgStatus>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statusMap));
  }, [statusMap]);

  function handleStatusChange(id: string, nextStatus: AlgStatus) {
    setStatusMap((prev) => ({
      ...prev,
      [id]: nextStatus,
    }));
  }

  const filteredAlgorithms = ALGORITHMS.filter((alg) => {
    const matchesCategory =
      selectedCategory === "ALL" || alg.category === selectedCategory;
    const matchesVariation = showVariations || !alg.isVariation;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      alg.name.toLowerCase().includes(term) ||
      alg.notation.toLowerCase().includes(term);

    return matchesCategory && matchesVariation && matchesSearch;
  });

  const hiddenVariationsCount = showVariations
    ? 0
    : ALGORITHMS.filter((alg) => {
        const matchesCategory =
          selectedCategory === "ALL" || alg.category === selectedCategory;
        const term = search.trim().toLowerCase();
        const matchesSearch =
          !term ||
          alg.name.toLowerCase().includes(term) ||
          alg.notation.toLowerCase().includes(term);
        return matchesCategory && matchesSearch && Boolean(alg.isVariation);
      }).length;

  return (
    <section className="mx-auto max-w-6xl space-y-6 p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Biblioteca de Algoritmos
          </h1>
          <p className="text-sm text-slate-500">
            {filteredAlgorithms.length} caso(s) exibido(s)
            {hiddenVariationsCount > 0 &&
              ` · ${hiddenVariationsCount} variação(ões) oculta(s)`}
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome ou movimento..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 shadow-xs focus:border-sky-400 focus:outline-none sm:w-64"
        />
      </header>

      {/* categoria e variações */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["ALL", "F2L", "OLL", "PLL"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition ${
                selectedCategory === cat
                  ? "bg-sky-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat === "ALL" ? "Todos" : cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowVariations((prev) => !prev)}
          aria-pressed={showVariations}
          className={`rounded-xl border px-3.5 py-1.5 text-sm font-medium transition ${
            showVariations
              ? "border-amber-300 bg-amber-50 text-amber-800"
              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          {showVariations ? "Ocultar variações" : "Mostrar variações"}
        </button>
      </div>

      {/* cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAlgorithms.map((alg) => {
          const currentStatus: AlgStatus = statusMap[alg.id] ?? "not_started";
          const statusInfo = STATUS_LABELS[currentStatus];

          return (
            <article
              key={alg.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold tracking-wider text-sky-600">
                    {alg.category}
                  </span>

                  {alg.isVariation && (
                    <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-700">
                      Variação
                    </span>
                  )}
                </div>

                <h2 className="text-center text-lg font-semibold text-slate-800">
                  {alg.name}
                </h2>

                <CubeDiagram
                  notation={alg.notation}
                  category={alg.category}
                  size={190}
                />
              </div>

              <code className="block rounded-xl border border-slate-200/80 bg-stone-100 px-3 py-4 text-center font-mono text-lg text-slate-800">
                {alg.notation}
              </code>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${statusInfo.badgeClass}`}
                >
                  {statusInfo.label}
                </span>

                <select
                  aria-label={`Status de ${alg.name}`}
                  value={currentStatus}
                  onChange={(e) =>
                    handleStatusChange(alg.id, e.target.value as AlgStatus)
                  }
                  className="rounded-lg border border-slate-200 bg-stone-50 px-2.5 py-1.5 text-xs text-slate-700 focus:border-sky-400 focus:outline-none"
                >
                  <option value="not_started">Não iniciado</option>
                  <option value="learning">Aprendendo</option>
                  <option value="learned">Aprendido</option>
                </select>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
