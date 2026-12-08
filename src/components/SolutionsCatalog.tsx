import { ArrowUpRight, FileSearch } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATEGORY_FILTERS,
  type PainCategoryId,
  type SolutionCase,
} from '../data/solutions';
import {
  filterSolutionsByCategory,
  getCategoryCounts,
} from '../utils/portfolioLogic';
import { SolutionVisual } from './SolutionVisual';

interface SolutionsCatalogProps {
  solutions: SolutionCase[];
  activeCategory: PainCategoryId;
  onCategoryChange: (category: PainCategoryId) => void;
  onSelectSolution: (id: string) => void;
}

export function SolutionsCatalog({
  solutions,
  activeCategory,
  onCategoryChange,
  onSelectSolution,
}: SolutionsCatalogProps) {
  const filteredSolutions = filterSolutionsByCategory(solutions, activeCategory);
  const categoryCounts = getCategoryCounts(solutions);

  return (
    <section
      id="soluciones"
      aria-labelledby="catalog-heading"
      className="scroll-mt-20 py-16 lg:py-24 bg-white border-b border-[#E4E4E7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E7]">
          <div>
            <p className="text-xs font-mono text-[#2563EB] font-medium mb-3">
              02 · Catálogo Completo en Producción
            </p>
            <h2
              id="catalog-heading"
              className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[#0A0A0A] max-w-2xl"
            >
              7 aplicaciones reales ordenadas por dolor operativo.
            </h2>
          </div>

          <p className="font-mono tabular-nums text-sm text-[#52525B]">
            Mostrando <span className="font-semibold text-[#0A0A0A]">{filteredSolutions.length}</span> de{' '}
            <span className="font-semibold text-[#0A0A0A]">{solutions.length}</span> soluciones
          </p>
        </div>

        {/* Functional Interactive Filter Controls */}
        <div
          role="group"
          aria-label="Filtrar soluciones por dolor operativo o industria"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            const count = categoryCounts[filter.id];
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(filter.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                    : 'bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7] hover:text-[#0A0A0A] hover:border-[#0A0A0A]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono tabular-nums text-xs ${
                    isActive ? 'text-white/75' : 'text-[#71717A]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento Grid */}
        <motion.div
          layout
          data-testid="solutions-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSolutions.map((solution, index) => {
              // Balanced 2-3-2 architectural bento rhythm when showing all 7 solutions on desktop
              const isWideBento =
                filteredSolutions.length === 7 &&
                (index === 0 || index === 1 || index === 5 || index === 6);
              const spanClasses =
                filteredSolutions.length === 1
                  ? 'md:col-span-2 lg:col-span-6'
                  : isWideBento || filteredSolutions.length === 2
                  ? 'md:col-span-1 lg:col-span-3'
                  : 'md:col-span-1 lg:col-span-2';

              return (
                <motion.article
                  key={solution.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`${spanClasses} group flex flex-col justify-between bg-[#FAFAFA] border border-[#E4E4E7] hover:border-[#0A0A0A] rounded-2xl overflow-hidden transition-colors duration-200`}
                >
                  <div>
                    <SolutionVisual
                      solution={solution}
                      aspectClass={
                        isWideBento ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }
                    />

                    <div className="p-6 sm:p-7">
                      {/* Clean unboxed metadata with typographic separator */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                        <span className="font-mono font-semibold text-[#0A0A0A]">
                          0{solution.rank}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{solution.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{solution.industry}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A0A0A]">
                        {solution.name}
                      </h3>

                      {/* Concise Dolor vs Solución */}
                      <div className="mt-4 space-y-3 text-sm leading-relaxed">
                        <p className="text-[#52525B]">
                          <span className="font-semibold text-[#0A0A0A]">
                            Dolor:{' '}
                          </span>
                          {solution.entrepreneurPain}
                        </p>
                        <p className="text-[#52525B]">
                          <span className="font-semibold text-[#2563EB]">
                            Solución:{' '}
                          </span>
                          {solution.softwareSolution}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Metrics + Actions Footer */}
                  <div className="px-6 sm:px-7 pb-6 pt-5 border-t border-[#E4E4E7] bg-white">
                    <div className="grid grid-cols-2 gap-4 pb-5 border-b border-[#F4F4F5]">
                      {solution.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <div className="font-mono tabular-nums text-lg font-semibold text-[#0A0A0A]">
                            {metric.value}
                          </div>
                          <div className="text-xs font-medium text-[#52525B] mt-0.5">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectSolution(solution.id)}
                        aria-label={`Ver diagnóstico de ${solution.name}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <FileSearch className="w-4 h-4" />
                        <span>Ver diagnóstico</span>
                      </button>

                      <a
                        href={solution.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir aplicación en vivo ${solution.name}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <span>Abrir app</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
