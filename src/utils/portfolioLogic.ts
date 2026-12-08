import type { PainCategoryId, SolutionCase } from '../data/solutions';

export interface DiagnosticFormInput {
  name: string;
  company: string;
  contact: string;
  notes: string;
  selectedSymptoms: string[];
}

export interface DiagnosticValidationResult {
  isValid: boolean;
  errors: Partial<Record<'name' | 'company' | 'contact' | 'notes', string>>;
}

export interface RecommendedSolution {
  solution: SolutionCase;
  matchedCount: number;
}

export function filterSolutionsByCategory(
  solutions: SolutionCase[],
  categoryId: PainCategoryId
): SolutionCase[] {
  const sorted = [...solutions].sort((a, b) => a.rank - b.rank);
  if (categoryId === 'all') {
    return sorted;
  }
  return sorted.filter((item) => item.category === categoryId);
}

export function getCategoryCounts(
  solutions: SolutionCase[]
): Record<PainCategoryId, number> {
  const counts: Record<PainCategoryId, number> = {
    all: solutions.length,
    mercadolibre: 0,
    'pos-ventas': 0,
    'inventario-bodega': 0,
    'logistica-terreno': 0,
    'reservas-comercio': 0,
  };

  for (const item of solutions) {
    counts[item.category] += 1;
  }

  return counts;
}

export function recommendSolutionsForSymptoms(
  solutions: SolutionCase[],
  selectedSymptomIds: string[]
): RecommendedSolution[] {
  if (selectedSymptomIds.length === 0) {
    return [];
  }

  const symptomSet = new Set(selectedSymptomIds);

  return solutions
    .map((solution) => {
      const matchedCount = solution.symptomIds.filter((id) =>
        symptomSet.has(id)
      ).length;
      return { solution, matchedCount };
    })
    .filter((entry) => entry.matchedCount > 0)
    .sort((a, b) => {
      if (b.matchedCount !== a.matchedCount) {
        return b.matchedCount - a.matchedCount;
      }
      return a.solution.rank - b.solution.rank;
    });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{8,20}$/;

export function isValidContactChannel(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  return EMAIL_PATTERN.test(trimmed) || PHONE_PATTERN.test(trimmed);
}

export function validateDiagnosticForm(
  input: DiagnosticFormInput
): DiagnosticValidationResult {
  const errors: Partial<Record<'name' | 'company' | 'contact' | 'notes', string>> =
    {};

  if (input.name.trim().length < 2) {
    errors.name = 'Ingresa tu nombre para dirigir el diagnóstico.';
  }

  if (input.company.trim().length < 2) {
    errors.company = 'Indica el nombre de tu empresa o proyecto.';
  }

  if (!isValidContactChannel(input.contact)) {
    errors.contact = 'Ingresa un correo electrónico válido o un número de WhatsApp.';
  }

  if (
    input.selectedSymptoms.length === 0 &&
    input.notes.trim().length < 10
  ) {
    errors.notes =
      'Selecciona al menos un dolor operativo o describe brevemente tu cuello de botella (mín. 10 caracteres).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getAdjacentSolutionIds(
  solutions: SolutionCase[],
  currentId: string
): { previousId: string; nextId: string } | null {
  if (solutions.length === 0) {
    return null;
  }
  const ordered = [...solutions].sort((a, b) => a.rank - b.rank);
  const currentIndex = ordered.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) {
    return null;
  }
  const previousIndex = (currentIndex - 1 + ordered.length) % ordered.length;
  const nextIndex = (currentIndex + 1) % ordered.length;
  return {
    previousId: ordered[previousIndex].id,
    nextId: ordered[nextIndex].id,
  };
}
