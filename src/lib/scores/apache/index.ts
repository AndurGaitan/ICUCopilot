/**
 * APACHE II Score Module
 *
 * Complete implementation of APACHE II (Acute Physiology And Chronic Health Evaluation II)
 * severity of disease classification system.
 *
 * Main exports:
 * - calculateApacheII: Main score calculation function
 * - calculateApacheIIMortality: Optional mortality risk estimation
 * - diagnosticCategories: Diagnostic category weights for mortality calculation
 *
 * Reference:
 * Knaus WA, Draper EA, Wagner DP, Zimmerman JE.
 * APACHE II: a severity of disease classification system.
 * Crit Care Med. 1985 Oct;13(10):818-29. PMID: 3928249.
 *
 * @module apache
 */

// Main calculation functions
export { calculateApacheII } from './apache';
export { calculateApacheIIMortality, interpretMortalityRisk } from './mortality';

// Component calculations (for testing or detailed breakdowns)
export { calculateAPS } from './aps';
export { calculateAgePoints } from './age';
export { calculateChronicHealthPoints } from './chronic';

// Diagnostic categories
export { diagnosticCategories, getDiagnosticCategory, getDiagnosticCategoriesBySystem, getDiagnosticSystems, DEFAULT_DIAGNOSTIC_WEIGHT } from './diagnosis-table';

// Types
export type { ApacheIIInputs, ApacheIIResult, MortalityInputs, MortalityResult, DiagnosticCategory, AdmissionType } from './types';