import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  DIAGNOSTIC_SYMPTOMS,
  type SolutionCase,
} from '../data/solutions';
import {
  recommendSolutionsForSymptoms,
  validateDiagnosticForm,
  type DiagnosticValidationResult,
} from '../utils/portfolioLogic';

interface SubmittedBrief {
  id: string;
  name: string;
  company: string;
  contact: string;
  notes: string;
  symptomLabels: string[];
  recommendedNames: string[];
  createdAt: string;
}

interface DiagnosticSectionProps {
  solutions: SolutionCase[];
  selectedSymptoms: string[];
  onToggleSymptom: (symptomId: string) => void;
  onSelectSolution: (solutionId: string) => void;
}

const STORAGE_KEY = 'psicologo_software_briefs_v1';

function loadStoredBriefs(): SubmittedBrief[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function DiagnosticSection({
  solutions,
  selectedSymptoms,
  onToggleSymptom,
  onSelectSolution,
}: DiagnosticSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<DiagnosticValidationResult['errors']>({});
  const [latestSubmission, setLatestSubmission] = useState<SubmittedBrief | null>(
    null
  );
  const [history, setHistory] = useState<SubmittedBrief[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setHistory(loadStoredBriefs());
  }, []);

  const recommendations = recommendSolutionsForSymptoms(
    solutions,
    selectedSymptoms
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateDiagnosticForm({
      name,
      company,
      contact,
      notes,
      selectedSymptoms,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const symptomLabels = DIAGNOSTIC_SYMPTOMS.filter((s) =>
      selectedSymptoms.includes(s.id)
    ).map((s) => s.label);

    const recommendedNames = recommendations.map((r) => r.solution.name);

    const brief: SubmittedBrief = {
      id: `diag-${Date.now()}`,
      name: name.trim(),
      company: company.trim(),
      contact: contact.trim(),
      notes: notes.trim(),
      symptomLabels,
      recommendedNames,
      createdAt: new Date().toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updatedHistory = [brief, ...history].slice(0, 5);
    setHistory(updatedHistory);
    setLatestSubmission(brief);
    setErrors({});

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleResetForm = () => {
    setName('');
    setCompany('');
    setContact('');
    setNotes('');
    setErrors({});
    setLatestSubmission(null);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!latestSubmission) {
      return;
    }
    const text = [
      `Diagnóstico — El Psicólogo del Software`,
      `Nombre: ${latestSubmission.name}`,
      `Empresa: ${latestSubmission.company}`,
      `Contacto: ${latestSubmission.contact}`,
      latestSubmission.symptomLabels.length > 0
        ? `Dolores detectados: ${latestSubmission.symptomLabels.join(' | ')}`
        : '',
      latestSubmission.recommendedNames.length > 0
        ? `Soluciones sugeridas: ${latestSubmission.recommendedNames.join(', ')}`
        : '',
      latestSubmission.notes ? `Detalle: ${latestSubmission.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="diagnostico"
      aria-labelledby="diagnostic-heading"
      className="scroll-mt-20 py-16 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-10 border-b border-[#E4E4E7] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#2563EB] font-medium mb-3">
              04 · Diagnóstico Operativo Express
            </p>
            <h2
              id="diagnostic-heading"
              className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[#0A0A0A] max-w-2xl"
            >
              Cuéntanos qué duele en tu operación y te mostramos la solución exacta.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52525B] max-w-md leading-relaxed">
            Marca los cuellos de botella que hoy frenan a tu equipo para ver en
            vivo qué herramientas de nuestro repertorio ya lo resuelven.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Symptom Matcher + Live Recommendations */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                1. Selecciona tus dolores actuales
              </h3>
              <p className="mt-1 text-sm text-[#52525B]">
                Puedes marcar uno o varios síntomas operativos.
              </p>

              <div
                role="group"
                aria-label="Síntomas operativos actuales"
                className="mt-4 grid grid-cols-1 gap-2.5"
              >
                {DIAGNOSTIC_SYMPTOMS.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom.id);
                  return (
                    <button
                      key={symptom.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleSymptom(symptom.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        active
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : 'bg-[#FAFAFA] text-[#0A0A0A] border-[#E4E4E7] hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div>
                        <span
                          className={`block font-mono text-[11px] font-medium ${
                            active ? 'text-[#93C5FD]' : 'text-[#52525B]'
                          }`}
                        >
                          {symptom.area}
                        </span>
                        <span className="mt-1 block text-sm font-medium leading-snug">
                          {symptom.label}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'border-[#D4D4D8] bg-white'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Recommendation Box */}
            <div
              data-testid="live-recommendations"
              className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7]"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                  Soluciones recomendadas para tu caso
                </h3>
                <span className="font-mono tabular-nums text-xs text-[#2563EB] font-semibold">
                  {recommendations.length} coincidencia
                  {recommendations.length === 1 ? '' : 's'}
                </span>
              </div>

              {recommendations.length === 0 ? (
                <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                  Marca al menos un síntoma arriba para ver en vivo qué
                  aplicaciones de nuestro catálogo atacan ese problema.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#E4E4E7]">
                  {recommendations.map(({ solution }) => (
                    <li
                      key={solution.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0A0A0A] truncate">
                          0{solution.rank}. {solution.name}
                        </p>
                        <p className="text-xs text-[#52525B] mt-0.5 truncate">
                          {solution.metrics[0]?.value} {solution.metrics[0]?.label} ·{' '}
                          {solution.categoryLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectSolution(solution.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Ver caso</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Validated Lead / Diagnosis Form */}
          <div className="lg:col-span-6 bg-[#FAFAFA] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 lg:p-10">
            {latestSubmission ? (
              <div data-testid="diagnostic-confirmation">
                <p className="font-mono text-xs font-semibold text-[#2563EB]">
                  Diagnóstico registrado · {latestSubmission.createdAt}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A]">
                  Listo, {latestSubmission.name}. Tu ficha operativa quedó guardada.
                </h3>
                <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                  Revisaremos el caso de <span className="font-semibold text-[#0A0A0A]">{latestSubmission.company}</span> y te contactaremos en <span className="font-semibold text-[#0A0A0A]">{latestSubmission.contact}</span> con una propuesta concreta.
                </p>

                <div className="mt-6 p-5 bg-white border border-[#E4E4E7] rounded-xl space-y-3 text-sm">
                  {latestSubmission.recommendedNames.length > 0 && (
                    <div>
                      <span className="font-mono text-xs text-[#52525B] block">
                        Sistemas de referencia detectados
                      </span>
                      <span className="font-semibold text-[#0A0A0A]">
                        {latestSubmission.recommendedNames.join(' · ')}
                      </span>
                    </div>
                  )}
                  {latestSubmission.symptomLabels.length > 0 && (
                    <div>
                      <span className="font-mono text-xs text-[#52525B] block">
                        Dolores marcados
                      </span>
                      <span className="text-[#0A0A0A]">
                        {latestSubmission.symptomLabels.join('; ')}
                      </span>
                    </div>
                  )}
                  {latestSubmission.notes && (
                    <div>
                      <span className="font-mono text-xs text-[#52525B] block">
                        Contexto adicional
                      </span>
                      <span className="text-[#52525B]">
                        {latestSubmission.notes}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Resumen copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar resumen</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-white border border-[#E4E4E7] hover:border-[#0A0A0A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Nuevo diagnóstico</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                    2. Solicita tu sesión de diagnóstico
                  </h3>
                  <p className="mt-1 text-sm text-[#52525B]">
                    Sin compromisos: analizamos tu operación y definimos el
                    camino más directo para automatizarla.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="diag-name"
                      className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="diag-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Ej. Andrés Silva"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4D8] focus:border-[#2563EB] rounded-lg text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diag-company"
                      className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
                    >
                      Empresa o marca
                    </label>
                    <input
                      id="diag-company"
                      name="company"
                      type="text"
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        if (errors.company) {
                          setErrors((prev) => ({ ...prev, company: undefined }));
                        }
                      }}
                      placeholder="Ej. Distribuidora Andes"
                      aria-invalid={Boolean(errors.company)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4D8] focus:border-[#2563EB] rounded-lg text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                    {errors.company && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="diag-contact"
                    className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
                  >
                    Correo electrónico o WhatsApp
                  </label>
                  <input
                    id="diag-contact"
                    name="contact"
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) {
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                    placeholder="nombre@empresa.cl o +56 9 1234 5678"
                    aria-invalid={Boolean(errors.contact)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4D8] focus:border-[#2563EB] rounded-lg text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  {errors.contact && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="diag-notes"
                    className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
                  >
                    Contexto breve de tu cuello de botella
                  </label>
                  <textarea
                    id="diag-notes"
                    name="notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (errors.notes) {
                        setErrors((prev) => ({ ...prev, notes: undefined }));
                      }
                    }}
                    placeholder="Ej. Manejamos 4 cuentas en Mercado Libre y perdemos toda la mañana replicando stock y preparando picking..."
                    aria-invalid={Boolean(errors.notes)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4D8] focus:border-[#2563EB] rounded-lg text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 resize-y"
                  />
                  {errors.notes && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                      {errors.notes}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar diagnóstico operativo</span>
                </button>
              </form>
            )}

            {/* Persisted Recent Submissions (local history) */}
            {history.length > 0 && (
              <div className="mt-7 pt-6 border-t border-[#E4E4E7]">
                <p className="font-mono text-xs text-[#52525B] mb-3">
                  Solicitudes guardadas en este navegador ({history.length})
                </p>
                <ul className="space-y-2">
                  {history.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-xs text-[#52525B] py-2 px-3 bg-white border border-[#E4E4E7] rounded-lg"
                    >
                      <span className="truncate font-medium text-[#0A0A0A]">
                        {item.company} · {item.name}
                      </span>
                      <span className="font-mono shrink-0">{item.createdAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
