import { ArrowUpRight } from 'lucide-react';
import type { SolutionCase } from '../data/solutions';

interface FooterProps {
  solutions: SolutionCase[];
}

export function Footer({ solutions }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#27272A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#27272A]">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              El Psicólogo del Software
            </a>
            <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              Ingeniería práctica y diseño minimalista para empresas que
              necesitan eliminar fricción operativa y escalar con control real.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs text-[#A1A1AA] mb-4">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E4E4E7]">
              <li>
                <a href="#destacados" className="hover:text-white transition-colors">
                  Soluciones protagonistas
                </a>
              </li>
              <li>
                <a href="#soluciones" className="hover:text-white transition-colors">
                  Catálogo de 7 apps
                </a>
              </li>
              <li>
                <a href="#metodo" className="hover:text-white transition-colors">
                  Método de trabajo
                </a>
              </li>
              <li>
                <a href="#diagnostico" className="hover:text-white transition-colors">
                  Diagnóstico operativo
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs text-[#A1A1AA] mb-4">
              Aplicaciones en vivo
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#E4E4E7]">
              {solutions.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#93C5FD] transition-colors"
                  >
                    <span className="truncate">{item.shortName}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} El Psicólogo del Software. Todos los derechos reservados.</p>
          <p>Soluciones reales en producción para emprendedores y empresas.</p>
        </div>
      </div>
    </footer>
  );
}
