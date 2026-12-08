import test from 'node:test';
import assert from 'node:assert/strict';
import { SOLUTIONS_CATALOG } from '../data/solutions';
import {
  filterSolutionsByCategory,
  getAdjacentSolutionIds,
  getCategoryCounts,
  recommendSolutionsForSymptoms,
  validateDiagnosticForm,
} from './portfolioLogic';

test('catalog prioritizes Replicador Multicuenta MLC first and POS Internacional Unificado second', () => {
  const all = filterSolutionsByCategory(SOLUTIONS_CATALOG, 'all');
  assert.equal(all.length, 7);
  assert.equal(all[0].id, 'replicador-meli');
  assert.equal(all[1].id, 'pos-internacional-unificado');
});

test('category filters return accurate subsets and counts', () => {
  const counts = getCategoryCounts(SOLUTIONS_CATALOG);
  assert.equal(counts.all, 7);
  assert.equal(counts.mercadolibre, 1);
  assert.equal(counts['pos-ventas'], 1);
  assert.equal(counts['inventario-bodega'], 2);
  assert.equal(counts['logistica-terreno'], 1);
  assert.equal(counts['reservas-comercio'], 2);

  const bodega = filterSolutionsByCategory(
    SOLUTIONS_CATALOG,
    'inventario-bodega'
  );
  assert.deepEqual(
    bodega.map((item) => item.id),
    ['picking-ferrehouse', 'si360-smart-inventory']
  );
});

test('symptom matcher recommends exact matching solutions ordered by match strength then priority rank', () => {
  const recommended = recommendSolutionsForSymptoms(SOLUTIONS_CATALOG, [
    'multi-meli',
    'pos-desorden',
  ]);
  assert.equal(recommended[0].solution.id, 'replicador-meli');
  assert.equal(recommended[1].solution.id, 'pos-internacional-unificado');
  assert.ok(
    recommended.some((entry) => entry.solution.id === 'picking-ferrehouse')
  );
});

test('diagnostic form validation rejects empty or invalid submissions and accepts valid email or WhatsApp', () => {
  const invalid = validateDiagnosticForm({
    name: '',
    company: 'A',
    contact: 'no-valido',
    notes: 'corto',
    selectedSymptoms: [],
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.notes);

  const validWithEmail = validateDiagnosticForm({
    name: 'Camila Rojas',
    company: 'Ferretería Norte',
    contact: 'camila@ferrenorte.cl',
    notes: '',
    selectedSymptoms: ['multi-meli'],
  });
  assert.equal(validWithEmail.isValid, true);

  const validWithWhatsApp = validateDiagnosticForm({
    name: 'Diego Morales',
    company: 'Distribuidora Sur',
    contact: '+56 9 8451 2233',
    notes: 'Necesitamos ordenar el control de caja en tres locales.',
    selectedSymptoms: [],
  });
  assert.equal(validWithWhatsApp.isValid, true);
});

test('adjacent solution lookup wraps cleanly around the catalog', () => {
  const firstAdj = getAdjacentSolutionIds(SOLUTIONS_CATALOG, 'replicador-meli');
  assert.deepEqual(firstAdj, {
    previousId: 'fiostyle',
    nextId: 'pos-internacional-unificado',
  });
});
