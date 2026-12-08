import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SolutionCase } from '../data/solutions';
import { SolutionVisual } from './SolutionVisual';

interface CaseStudyModalProps {
  solution: SolutionCase | null;
  onClose: () => void;
  onNavigatePrevious: () => void;
  onNavigateNext: () => void;
  onJumpToDiagnostic: (symptomIds: string[]) => void;
}

export function CaseStudyModal({
  solution,
  onClose,
  onNavigatePrevious,
  onNavigateNext,
  onJumpToDiagnostic,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!solution) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigatePrevious();
      } else if (event.key === 'ArrowRight') {
        onNavigateNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [solution, onClose, onNavigatePrevious, onNavigateNext]);

  return (
    <AnimatePresence>
      {solution && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-case-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/65 backdrop-blur-xs"
          />

          {/* Modal Surface */}
          <motion.div
            key={solution.id}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#E4E4E7] rounded-2xl shadow-2xl"
          >
            {/* Top Bar inside Modal */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2 text-xs text-[#52525B] truncate">
                <span className="font-mono font-semibold text-[#2563EB]">
                  Caso 0{solution.rank}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{solution.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">{solution.industry}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ficha de diagnóstico"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E4E7] text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#FAFAFA] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Header */}
            <SolutionVisual solution={solution} aspectClass="aspect-[16/7]" />

            {/* Case Content */}
            <div className="p-6 sm:p-8 lg:p-10">
              {solution.featuredNote && (
                <p className="text-xs font-mono font-semibold text-[#2563EB] mb-2">
                  {solution.featuredNote}
                </p>
              )}

              <h2
                id="modal-case-title"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A0A0A]"
              >
                {solution.name}
              </h2>

              <p className="mt-3 text-base sm:text-lg text-[#52525B] leading-relaxed">
                {solution.diagnosticSummary}
              </p>

              {/* Metrics Strip */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7]">
                {solution.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-mono tabular-nums text-2xl font-semibold text-[#0A0A0A]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-xs text-[#52525B] leading-snug">
                      {metric.timeframe}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pain vs Solution Columns */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-7 border-t border-[#E4E4E7]">
                <div>
                  <h3 className="font-mono text-xs font-semibold text-[#0A0A0A]">
                    Síntoma del emprendedor
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52525B]">
                    {solution.entrepreneurPain}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold text-[#2563EB]">
                    Tratamiento de software
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52525B]">
                    {solution.softwareSolution}
                  </p>
                </div>
              </div>

              {/* Key Resolved Flows */}
              <div className="mt-8 pt-7 border-t border-[#E4E4E7]">
                <h3 className="font-mono text-xs font-semibold text-[#0A0A0A] mb-4">
                  Flujos críticos resueltos en producción
                </h3>
                <ul className="space-y-3">
                  {solution.keyFlows.map((flow) => (
                    <li
                      key={flow}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#0A0A0A]"
                    >
                      <Check className="w-4 h-4 text-[#2563EB] mt-1 shrink-0" />
                      <span className="leading-relaxed text-[#52525B]">
                        {flow}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Row & Case Navigation */}
              <div className="mt-9 pt-6 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={solution.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Probar aplicación en vivo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onJumpToDiagnostic(solution.symptomIds)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-[#FAFAFA] hover:bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Quiero algo similar</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onNavigatePrevious}
                    aria-label="Ver caso anterior"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] border border-[#E4E4E7] hover:border-[#0A0A0A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Anterior</span>
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateNext}
                    aria-label="Ver siguiente caso"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] border border-[#E4E4E7] hover:border-[#0A0A0A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Siguiente caso</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
