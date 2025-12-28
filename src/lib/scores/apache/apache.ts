/**
 * APACHE II Score Calculation - Main Module
 *
 * APACHE II (Acute Physiology And Chronic Health Evaluation II) is a severity
 * of disease classification system used to predict hospital mortality in ICU patients.
 *
 * Score Components:
 * 1. Acute Physiology Score (APS): 0-60 points (12 physiological variables)
 * 2. Age Points: 0-6 points
 * 3. Chronic Health Points: 0, 2, or 5 points
 *
 * Total Score Range: 0-71 points
 *
 * Reference:
 * Knaus WA, Draper EA, Wagner DP, Zimmerman JE.
 * APACHE II: a severity of disease classification system.
 * Crit Care Med. 1985 Oct;13(10):818-29. PMID: 3928249.
 *
 * @module apache
 */

import { ApacheIIInputs, ApacheIIResult } from './types';
import { calculateAPS } from './aps';
import { calculateAgePoints } from './age';
import { calculateChronicHealthPoints } from './chronic';

/**
 * Calculate complete APACHE II score
 *
 * This is the main entry point for APACHE II calculation.
 * Returns the total score and detailed breakdown of all components.
 *
 * @param inputs - Complete APACHE II input parameters
 * @returns APACHE II result with total score and breakdown
 *
 * @example
 * ```typescript
 * const result = calculateApacheII({
 *   temperature: 38.5,
 *   meanArterialPressure: 85,
 *   heartRate: 95,
 *   respiratoryRate: 18,
 *   fio2: 0.21,
 *   pao2: 80,
 *   arterialPH: 7.38,
 *   serumSodium: 138,
 *   serumPotassium: 4.2,
 *   serumCreatinine: 1.1,
 *   hasAcuteRenalFailure: false,
 *   hematocrit: 38,
 *   whiteBloodCells: 9.5,
 *   glasgowComaScale: 15,
 *   age: 62,
 *   hasSevereChronic: false,
 *   admissionType: 'medical'
 * })
 *
 * console.log(result.totalScore) // e.g., 12
 * ```
 */
export function calculateApacheII(inputs: ApacheIIInputs): ApacheIIResult {
  // Validate inputs
  validateInputs(inputs);

  // Calculate APS (Acute Physiology Score)
  const aps = calculateAPS(inputs);

  // Calculate age points
  const agePoints = calculateAgePoints(inputs.age);

  // Calculate chronic health points
  const chronicHealthPoints = calculateChronicHealthPoints(inputs.hasSevereChronic, inputs.admissionType);

  // Calculate total score
  const totalScore = aps.total + agePoints + chronicHealthPoints;
  return {
    acutePhysiologyScore: aps.total,
    agePoints,
    chronicHealthPoints,
    totalScore,
    apsBreakdown: aps.breakdown as any // Type assertion for breakdown structure
  };
}

/**
 * Validate APACHE II inputs
 * Throws error if any input is invalid
 */
function validateInputs(inputs: ApacheIIInputs): void {
  // Temperature validation
  if (inputs.temperature < 25 || inputs.temperature > 45) {
    throw new Error('Temperature must be between 25-45°C');
  }

  // MAP validation
  if (inputs.meanArterialPressure < 0 || inputs.meanArterialPressure > 250) {
    throw new Error('Mean arterial pressure must be between 0-250 mmHg');
  }

  // Heart rate validation
  if (inputs.heartRate < 0 || inputs.heartRate > 250) {
    throw new Error('Heart rate must be between 0-250 bpm');
  }

  // Respiratory rate validation
  if (inputs.respiratoryRate < 0 || inputs.respiratoryRate > 100) {
    throw new Error('Respiratory rate must be between 0-100 breaths/min');
  }

  // FiO2 validation
  if (inputs.fio2 < 0.21 || inputs.fio2 > 1.0) {
    throw new Error('FiO2 must be between 0.21-1.0');
  }

  // Oxygenation validation
  if (inputs.fio2 >= 0.5 && inputs.aaDO2 === undefined) {
    throw new Error('A-a gradient required when FiO2 >= 0.5');
  }
  if (inputs.fio2 < 0.5 && inputs.pao2 === undefined) {
    throw new Error('PaO2 required when FiO2 < 0.5');
  }

  // pH validation
  if (inputs.arterialPH < 6.8 || inputs.arterialPH > 8.0) {
    throw new Error('Arterial pH must be between 6.8-8.0');
  }

  // Electrolyte validation
  if (inputs.serumSodium < 100 || inputs.serumSodium > 200) {
    throw new Error('Serum sodium must be between 100-200 mEq/L');
  }
  if (inputs.serumPotassium < 1.5 || inputs.serumPotassium > 10) {
    throw new Error('Serum potassium must be between 1.5-10 mEq/L');
  }

  // Creatinine validation
  if (inputs.serumCreatinine < 0 || inputs.serumCreatinine > 15) {
    throw new Error('Serum creatinine must be between 0-15 mg/dL');
  }

  // Hematocrit validation
  if (inputs.hematocrit < 10 || inputs.hematocrit > 70) {
    throw new Error('Hematocrit must be between 10-70%');
  }

  // WBC validation
  if (inputs.whiteBloodCells < 0 || inputs.whiteBloodCells > 100) {
    throw new Error('White blood cells must be between 0-100 x10³/mm³');
  }

  // GCS validation
  if (inputs.glasgowComaScale < 3 || inputs.glasgowComaScale > 15) {
    throw new Error('Glasgow Coma Scale must be between 3-15');
  }

  // Age validation
  if (inputs.age < 0 || inputs.age > 120) {
    throw new Error('Age must be between 0-120 years');
  }
}