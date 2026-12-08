import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_PROOF_METRICS } from '../data/solutions';

interface HeroSectionProps {
  onOpenFlagship: () => void;
  onExploreCatalog: () => void;
}

const MARQUEE_ITEMS = [
  'Diagnóstico operativo',
  'Replicación multicuenta MLC',
  'POS internacional unificado',
  'Consolidación de picking',
  'Inventario predictivo por WhatsApp',
  'Logística QR y Google Maps',
  'Reservas y social commerce',
];

export function HeroSection({
  onOpenFlagship,
  onExploreCatalog,
}: HeroSectionProps) {
  return (
    <section id="inicio" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Balanced 2-Column Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#E4E4E7] rounded-2xl p-7 sm:p-10 lg:p-12"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B] mb-6">
                <span>Ingeniería de eficiencia operativa</span>
                <span aria-hidden="true">·</span>
                <span>Chile y Latinoamérica</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#2563EB] font-semibold">7 sistemas en producción</span>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,4.3vw,4.1rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#0A0A0A] max-w-2xl">
                Diagnosticamos el caos operativo y lo curamos con software exacto.
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#52525B] max-w-[58ch]">
                Diseñamos aplicaciones reales que atacan los dolores diarios de
                emprendedores y empresas: publicación multicuenta en Mercado Libre,
                puntos de venta unificados, bodega sin errores, inventario
                predictivo y equipos en terreno.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#E4E4E7] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Explorar las 7 soluciones</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenFlagship}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0A0A] bg-[#FAFAFA] hover:bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Ver Replicador MLC</span>
                <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] min-h-[300px] lg:min-h-full group"
          >
            <img
              src="/src/assets/images/hero_architectural_studio_1796746182778.jpg"
              alt="Arquitectura minimalista en concreto blanco, estructura negra de precisión y prisma óptico azul cobalto"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-6 sm:p-7 text-white">
              <p className="text-xs font-mono tracking-tight text-white/80">
                01 · Enfoque Clínico
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-snug">
                Menos fricción manual. Más margen y control real por operación.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E4E4E7] rounded-2xl bg-white overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#E4E4E7]"
        >
          {HERO_PROOF_METRICS.map((item) => (
            <div key={item.unit} className="p-6 flex flex-col justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono tabular-nums text-3xl font-semibold tracking-tight text-[#0A0A0A]">
                  {item.value}
                </span>
                <span className="text-sm font-semibold text-[#2563EB]">
                  {item.unit}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                {item.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="border-t border-[#E4E4E7] bg-white py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-editorial-marquee">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((text) => (
                <span
                  key={`${loopIndex}-${text}`}
                  className="flex items-center gap-8 text-xs sm:text-sm font-medium text-[#52525B] whitespace-nowrap"
                >
                  <span>{text}</span>
                  <span className="text-[#D4D4D8]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
