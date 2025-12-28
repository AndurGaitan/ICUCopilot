/**
 * APACHE II Diagnostic Category Weights
 *
 * Coefficients for the logistic regression equation to predict hospital mortality.
 * These weights adjust the baseline mortality risk based on the primary diagnosis.
 *
 * Reference: Knaus WA, et al. Crit Care Med. 1985;13(10):818–29.
 * Appendix: Principal ICU admission diagnoses and their weights
 *
 * Note: This is a simplified subset of the original 50 diagnostic categories.
 * The full table should be implemented based on institutional needs.
 *
 * @module diagnosis-table
 */

import { DiagnosticCategory } from './types';

/**
 * Diagnostic categories with mortality weights
 *
 * Organized by organ system for easier clinical use.
 * Negative weights indicate lower mortality risk than baseline.
 * Positive weights indicate higher mortality risk than baseline.
 */
export const diagnosticCategories: DiagnosticCategory[] = [
// CARDIOVASCULAR
{
  id: 'cv_arrest',
  name: 'Paro cardíaco (post-resucitación)',
  weight: 0.393,
  system: 'cardiovascular'
}, {
  id: 'cv_chf',
  name: 'Insuficiencia cardíaca congestiva',
  weight: -0.699,
  system: 'cardiovascular'
}, {
  id: 'cv_shock_hemorrhagic',
  name: 'Shock hemorrágico',
  weight: -0.259,
  system: 'cardiovascular'
}, {
  id: 'cv_shock_cardiogenic',
  name: 'Shock cardiogénico',
  weight: 0.211,
  system: 'cardiovascular'
},
// RESPIRATORY
{
  id: 'resp_aspiration',
  name: 'Neumonía por aspiración',
  weight: -0.168,
  system: 'respiratory'
}, {
  id: 'resp_copd',
  name: 'EPOC',
  weight: -0.797,
  system: 'respiratory'
}, {
  id: 'resp_pneumonia',
  name: 'Neumonía bacteriana',
  weight: -0.329,
  system: 'respiratory'
}, {
  id: 'resp_embolism',
  name: 'Embolia pulmonar',
  weight: -0.476,
  system: 'respiratory'
},
// NEUROLOGICAL
{
  id: 'neuro_seizure',
  name: 'Convulsiones',
  weight: -0.584,
  system: 'neurological'
}, {
  id: 'neuro_ich',
  name: 'Hemorragia intracraneal',
  weight: 0.723,
  system: 'neurological'
}, {
  id: 'neuro_subdural',
  name: 'Hematoma subdural',
  weight: 0.426,
  system: 'neurological'
},
// GASTROINTESTINAL
{
  id: 'gi_bleeding',
  name: 'Sangrado gastrointestinal',
  weight: -0.314,
  system: 'gastrointestinal'
}, {
  id: 'gi_perforation',
  name: 'Perforación intestinal',
  weight: 0.19,
  system: 'gastrointestinal'
},
// SEPSIS
{
  id: 'sepsis',
  name: 'Sepsis',
  weight: -0.395,
  system: 'infectious'
},
// TRAUMA
{
  id: 'trauma_multiple',
  name: 'Trauma múltiple',
  weight: -1.228,
  system: 'trauma'
}, {
  id: 'trauma_head',
  name: 'Trauma craneoencefálico',
  weight: -0.517,
  system: 'trauma'
},
// METABOLIC
{
  id: 'metabolic_acidosis',
  name: 'Acidosis metabólica',
  weight: -0.885,
  system: 'metabolic'
}, {
  id: 'metabolic_dka',
  name: 'Cetoacidosis diabética',
  weight: -1.245,
  system: 'metabolic'
},
// RENAL
{
  id: 'renal_failure',
  name: 'Insuficiencia renal aguda',
  weight: -0.885,
  system: 'renal'
},
// POSTOPERATIVE (examples)
{
  id: 'postop_gi',
  name: 'Post-operatorio gastrointestinal',
  weight: -0.237,
  system: 'postoperative'
}, {
  id: 'postop_cardiovascular',
  name: 'Post-operatorio cardiovascular',
  weight: -0.45,
  system: 'postoperative'
}];

/**
 * Get diagnostic category by ID
 */
export function getDiagnosticCategory(id: string): DiagnosticCategory | undefined {
  return diagnosticCategories.find(cat => cat.id === id);
}

/**
 * Get diagnostic categories by system
 */
export function getDiagnosticCategoriesBySystem(system: string): DiagnosticCategory[] {
  return diagnosticCategories.filter(cat => cat.system === system);
}

/**
 * Get all unique systems
 */
export function getDiagnosticSystems(): string[] {
  return Array.from(new Set(diagnosticCategories.map(cat => cat.system)));
}

/**
 * Default diagnostic weight when no specific diagnosis is selected
 * Uses a neutral weight (0) which doesn't adjust the baseline mortality
 */
export const DEFAULT_DIAGNOSTIC_WEIGHT = 0;