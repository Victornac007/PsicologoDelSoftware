import { motion } from 'motion/react';
import { METHOD_STEPS } from '../data/solutions';

export function MethodSection() {
  return (
    <section
      id="metodo"
      aria-labelledby="method-heading"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-[#2563EB] font-medium mb-3">
              03 · Método de Trabajo
            </p>
            <h2
              id="method-heading"
              className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[#0A0A0A]"
            >
              Primero escuchamos el síntoma. Después escribimos código.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#52525B]">
              La mayoría de los sistemas fallan porque se diseñan lejos de la
              bodega, el mesón de ventas o la ruta diaria. Nuestro método parte
              siempre desde el cuello de botella real del emprendedor.
            </p>
          </div>

          <div className="lg:col-span-8 border-t lg:border-t-0 lg:border-l border-[#E4E4E7] pt-8 lg:pt-0 lg:pl-10">
            <ol className="divide-y divide-[#E4E4E7]">
              {METHOD_STEPS.map((step, idx) => (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-7 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                >
                  <div className="sm:col-span-2 font-mono tabular-nums text-2xl font-semibold text-[#2563EB]">
                    {step.number}.
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#52525B] max-w-2xl">
                      {step.summary}
                    </p>
                    <p className="mt-3 text-xs font-mono text-[#0A0A0A]">
                      Entregable · {step.deliverable}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
