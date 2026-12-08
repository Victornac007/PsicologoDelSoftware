import { ArrowUpRight, FileSearch } from 'lucide-react';
import { motion } from 'motion/react';
import type { SolutionCase } from '../data/solutions';
import { SolutionVisual } from './SolutionVisual';

interface FlagshipShowcaseProps {
  primarySolution: SolutionCase;
  secondarySolution: SolutionCase;
  onSelectSolution: (id: string) => void;
}

export function FlagshipShowcase({
  primarySolution,
  secondarySolution,
  onSelectSolution,
}: FlagshipShowcaseProps) {
  return (
    <section
      id="destacados"
      aria-labelledby="flagship-heading"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4E4E7]">
          <div>
            <p className="text-xs font-mono text-[#2563EB] font-medium mb-3">
              01 · Soluciones Protagonistas
            </p>
            <h2
              id="flagship-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.025em] text-[#0A0A0A] max-w-2xl"
            >
              Dos sistemas insignia con retorno operativo inmediato.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52525B] max-w-md leading-relaxed">
            Encabezados por nuestro producto estrella para operación multicuenta
            en Mercado Libre y nuestro punto de venta internacional unificado.
          </p>
        </div>

        {/* #1 Primary Flagship — Replicador Multicuenta MLC */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 group bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <SolutionVisual
                solution={primarySolution}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r border-[#E4E4E7]"
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B]">
                  <span className="font-mono font-semibold text-[#2563EB]">
                    01 · Producto Principal
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{primarySolution.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Baja competencia, alto potencial</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#0A0A0A]">
                  {primarySolution.name}
                </h3>

                <p className="mt-3 text-base text-[#52525B] leading-relaxed">
                  {primarySolution.tagline}
                </p>

                {/* Explicit Dolor vs Solución Grid */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#E4E4E7]">
                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[#0A0A0A]">
                      El dolor del emprendedor
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      {primarySolution.entrepreneurPain}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[#2563EB]">
                      Cómo lo resolvemos
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      {primarySolution.softwareSolution}
                    </p>
                  </div>
                </div>

                {/* Tabular Metrics Strip */}
                <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-[#E4E4E7]">
                  {primarySolution.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#0A0A0A]">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 text-xs text-[#52525B] leading-snug">
                        {metric.timeframe}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4E4E7] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSolution(primarySolution.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileSearch className="w-4 h-4" />
                  <span>Ver diagnóstico completo</span>
                </button>

                <a
                  href={primarySolution.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:text-[#2563EB] border border-[#E4E4E7] hover:border-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Abrir aplicación en vivo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        {/* #2 Secondary Spotlight — POS Internacional Unificado */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 group bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B]">
                  <span className="font-mono font-semibold text-[#0A0A0A]">
                    02 · Segundo Destacado
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{secondarySolution.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{secondarySolution.industry}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#0A0A0A]">
                  {secondarySolution.name}
                </h3>

                <p className="mt-3 text-base text-[#52525B] leading-relaxed">
                  {secondarySolution.tagline}
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#E4E4E7]">
                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[#0A0A0A]">
                      El dolor del emprendedor
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      {secondarySolution.entrepreneurPain}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[#2563EB]">
                      Cómo lo resolvemos
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      {secondarySolution.softwareSolution}
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-[#E4E4E7]">
                  {secondarySolution.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#0A0A0A]">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 text-xs text-[#52525B] leading-snug">
                        {metric.timeframe}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4E4E7] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSolution(secondarySolution.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileSearch className="w-4 h-4" />
                  <span>Ver diagnóstico completo</span>
                </button>

                <a
                  href={secondarySolution.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:text-[#2563EB] border border-[#E4E4E7] hover:border-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Abrir aplicación en vivo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col">
              <SolutionVisual
                solution={secondarySolution}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:border-b-0 lg:border-l border-[#E4E4E7]"
              />
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
