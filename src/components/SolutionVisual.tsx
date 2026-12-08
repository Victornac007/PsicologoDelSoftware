import { useState } from 'react';
import type { SolutionCase } from '../data/solutions';

interface SolutionVisualProps {
  solution: SolutionCase;
  aspectClass?: string;
}

function CocoNovaArchitecturalVisual() {
  return (
    <div className="w-full h-full bg-[#F8F8F7] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
      <svg
        viewBox="0 0 420 260"
        className="w-full h-full"
        role="img"
        aria-label="Esquema arquitectónico de reservas, delivery en tiempo real y barra móvil CocoNova43"
      >
        <defs>
          <pattern id="coconova-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#E4E4E7" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="260" fill="url(#coconova-grid)" />

        {/* Architectural Route & Timing Schematic */}
        <rect x="28" y="34" width="112" height="72" rx="8" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
        <text x="42" y="60" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">01 · LOCAL</text>
        <text x="42" y="84" fill="#0A0A0A" fontSize="13" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Retiro Express</text>

        <rect x="28" y="148" width="112" height="72" rx="8" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
        <text x="42" y="174" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">02 · EVENTOS</text>
        <text x="42" y="198" fill="#0A0A0A" fontSize="13" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Barra Móvil</text>

        {/* Precision connector paths */}
        <path d="M 140 70 H 204 V 126 H 254" fill="none" stroke="#2563EB" strokeWidth="2" />
        <path d="M 140 184 H 204 V 126" fill="none" stroke="#0A0A0A" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="204" cy="126" r="5" fill="#2563EB" />

        {/* Real-time core node */}
        <rect x="246" y="64" width="150" height="126" rx="10" fill="#0A0A0A" />
        <text x="262" y="94" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CONTROL EN VIVO</text>
        <text x="262" y="120" fill="#FFFFFF" fontSize="14.5" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">CocoNova43</text>
        <line x1="262" y1="136" x2="380" y2="136" stroke="#27272A" strokeWidth="1" />
        <text x="262" y="156" fill="#E4E4E7" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Delivery rastreable</text>
        <text x="262" y="174" fill="#A1A1AA" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Agenda y stock central</text>
      </svg>
    </div>
  );
}

function FioStyleArchitecturalVisual() {
  return (
    <div className="w-full h-full bg-[#F8F8F7] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
      <svg
        viewBox="0 0 420 260"
        className="w-full h-full"
        role="img"
        aria-label="Arquitectura minimalista de catálogo dinámico y conversión directa a WhatsApp FioStyle.cl"
      >
        <defs>
          <pattern id="fiostyle-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#E4E4E7" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="260" fill="url(#fiostyle-grid)" />

        {/* Editorial fashion lookbook frame */}
        <rect x="24" y="30" width="154" height="198" rx="10" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
        <rect x="38" y="46" width="126" height="94" rx="4" fill="#0A0A0A" />
        <line x1="54" y1="76" x2="148" y2="76" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="54" y1="94" x2="122" y2="94" stroke="#52525B" strokeWidth="1.5" />
        <line x1="54" y1="110" x2="134" y2="110" stroke="#52525B" strokeWidth="1.5" />
        <text x="38" y="166" fill="#0A0A0A" fontSize="13" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">FioStyle.cl</text>
        <text x="38" y="185" fill="#52525B" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Tops · Blusas · Vestidos</text>
        <text x="38" y="209" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">IG LIVE SYNC</text>

        {/* Conversion bridge */}
        <path d="M 178 128 H 228" stroke="#2563EB" strokeWidth="2" />
        <polygon points="228,123 238,128 228,133" fill="#2563EB" />

        {/* Direct WhatsApp Checkout card */}
        <rect x="244" y="52" width="152" height="152" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.75" />
        <text x="258" y="80" fill="#2563EB" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">CIERRE DIRECTO</text>
        <text x="258" y="106" fill="#0A0A0A" fontSize="12.5" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">Pedido WhatsApp</text>
        <line x1="258" y1="120" x2="382" y2="120" stroke="#E4E4E7" strokeWidth="1" />
        <text x="258" y="142" fill="#52525B" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Prenda + talla listas</text>
        <text x="258" y="162" fill="#52525B" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Sin carrito abandonado</text>
        <text x="258" y="184" fill="#0A0A0A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SANTIAGO · CL</text>
      </svg>
    </div>
  );
}

export function SolutionVisual({
  solution,
  aspectClass = 'aspect-[16/10]',
}: SolutionVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (solution.visualVariant === 'coconova') {
    return (
      <div
        className={`relative overflow-hidden bg-[#F8F8F7] border-b border-[#E4E4E7] ${aspectClass}`}
      >
        <CocoNovaArchitecturalVisual />
      </div>
    );
  }

  if (solution.visualVariant === 'fiostyle') {
    return (
      <div
        className={`relative overflow-hidden bg-[#F8F8F7] border-b border-[#E4E4E7] ${aspectClass}`}
      >
        <FioStyleArchitecturalVisual />
      </div>
    );
  }

  if (!solution.imageUrl || imageError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F4F4F5] border-b border-[#E4E4E7] flex flex-col justify-between p-6 ${aspectClass}`}
      >
        <span className="font-mono text-xs text-[#52525B]">
          0{solution.rank} · {solution.industry}
        </span>
        <span className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
          {solution.name}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F4F5] border-b border-[#E4E4E7] ${aspectClass}`}
    >
      <img
        src={solution.imageUrl}
        alt={solution.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
