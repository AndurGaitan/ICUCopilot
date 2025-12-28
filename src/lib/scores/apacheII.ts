/**
 * APACHE II Score - Legacy Wrapper
 *
 * This file maintains backward compatibility with the old APACHE II implementation.
 * It wraps the new modular implementation to work with the existing UI.
 *
 * For new implementations, use the modular version from lib/scores/apache/
 *
 * @deprecated Use lib/scores/apache/ modules directly for new code
 */

import { ApacheIIInputs } from '../types';
import { calculateApacheII as calculateApacheIIModular } from './apache';
import type { ApacheIIInputs as NewApacheIIInputs } from './apache/types';

/**
 * Calculate APACHE II score (legacy interface)
 *
 * Converts old input format to new modular format and calculates score.
 */
export function calculateApacheII(inputs: ApacheIIInputs) {
  // Convert legacy inputs to new format
  const newInputs: NewApacheIIInputs = {
    temperature: inputs.temp,
    meanArterialPressure: inputs.map,
    heartRate: inputs.heartRate,
    respiratoryRate: inputs.respRate,
    // Simplified oxygenation handling
    // TODO: Update UI to properly handle FiO2 and separate PaO2/A-a gradient
    fio2: 0.21,
    // Assume room air for now
    pao2: inputs.oxygenation,
    arterialPH: inputs.ph,
    serumSodium: inputs.sodium,
    serumPotassium: inputs.potassium,
    serumCreatinine: inputs.creatinine,
    hasAcuteRenalFailure: false,
    // TODO: Add to UI
    hematocrit: inputs.hematocrit,
    whiteBloodCells: inputs.wbc,
    glasgowComaScale: inputs.gcs,
    age: inputs.age,
    hasSevereChronic: inputs.chronicHealth,
    admissionType: inputs.admissionType === 'emergency' ? 'medical' : 'postop_elective'
  };

  // Calculate using new modular implementation
  const result = calculateApacheIIModular(newInputs);

  // Convert result to legacy format
  return {
    aps: result.acutePhysiologyScore,
    agePoints: result.agePoints,
    chronicPoints: result.chronicHealthPoints,
    total: result.totalScore
  };
}