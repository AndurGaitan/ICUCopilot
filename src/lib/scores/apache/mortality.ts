/**
 * APACHE II Mortality Risk Calculation
 *
 * Estimates hospital mortality risk using the logistic regression equation
 * from the original APACHE II study.
 *
 * Equation:
 * ln(R/(1-R)) = -3.517 + (APACHE II Score × 0.146) + (0.603 × emergency_surgery) + diagnostic_weight
 *
 * Where:
 * - R = risk of hospital death
 * - emergency_surgery = 1 if emergency postoperative, 0 otherwise
 * - diagnostic_weight = coefficient from diagnostic category table
 *
 * Reference: Knaus WA, et al. Crit Care Med. 1985;13(10):818–29.
 * Table 6: Logistic regression equation for hospital mortality
 *
 * IMPORTANT: This equation was derived from 1980s data and may not accurately
 * reflect current ICU mortality rates. Use for research and comparison only.
 *
 * @module mortality
 */

import { MortalityInputs, MortalityResult } from './types';

/**
 * Calculate predicted hospital mortality risk
 *
 * Uses the original APACHE II logistic regression equation.
 *
 * @param inputs - Mortality calculation inputs
 * @returns Mortality risk as probability (0-1) and percentage (0-100)
 *
 * @example
 * ```typescript
 * const mortality = calculateApacheIIMortality({
 *   apacheIIScore: 25,
 *   isPostOpEmergency: false,
 *   diagnosticCategoryWeight: -0.395 // e.g., sepsis
 * })
 *
 * console.log(mortality.riskPercentage) // e.g., 42.3%
 * ```
 */
export function calculateApacheIIMortality(inputs: MortalityInputs): MortalityResult {
  // Validate inputs
  if (inputs.apacheIIScore < 0 || inputs.apacheIIScore > 71) {
    throw new Error('APACHE II score must be between 0-71');
  }

  // Logistic regression equation coefficients
  const INTERCEPT = -3.517;
  const SCORE_COEFFICIENT = 0.146;
  const EMERGENCY_SURGERY_COEFFICIENT = 0.603;

  // Calculate logit
  const logit = INTERCEPT + inputs.apacheIIScore * SCORE_COEFFICIENT + (inputs.isPostOpEmergency ? EMERGENCY_SURGERY_COEFFICIENT : 0) + inputs.diagnosticCategoryWeight;

  // Convert logit to probability using logistic function
  // R = e^logit / (1 + e^logit) = 1 / (1 + e^(-logit))
  const riskOfDeath = 1 / (1 + Math.exp(-logit));
  return {
    riskOfDeath,
    riskPercentage: Number((riskOfDeath * 100).toFixed(1))
  };
}

/**
 * Interpret mortality risk percentage
 *
 * Provides qualitative interpretation of mortality risk.
 * Note: These are general guidelines and should not replace clinical judgment.
 *
 * @param riskPercentage - Mortality risk percentage (0-100)
 * @returns Qualitative risk interpretation
 */
export function interpretMortalityRisk(riskPercentage: number): string {
  if (riskPercentage < 10) return 'Bajo riesgo';
  if (riskPercentage < 25) return 'Riesgo moderado-bajo';
  if (riskPercentage < 50) return 'Riesgo moderado';
  if (riskPercentage < 75) return 'Riesgo alto';
  return 'Riesgo muy alto';
}