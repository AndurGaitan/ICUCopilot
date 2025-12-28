/**
 * Acute Physiology Score (APS) Calculation
 *
 * Implements the 12-variable physiological assessment from APACHE II.
 * Each variable is scored 0-4 points based on deviation from normal.
 *
 * Reference: Knaus WA, et al. Crit Care Med. 1985;13(10):818–29.
 * Table 2: Acute Physiology Score (APS) point assignments
 */

import { ApacheIIInputs } from './types';

/**
 * Calculate temperature points
 * Rectal temperature in °C
 */
export function calculateTemperaturePoints(temp: number): number {
  if (temp >= 41.0) return 4;
  if (temp >= 39.0) return 3;
  if (temp >= 38.5) return 1;
  if (temp >= 36.0) return 0;
  if (temp >= 34.0) return 1;
  if (temp >= 32.0) return 2;
  if (temp >= 30.0) return 3;
  return 4; // < 30.0
}

/**
 * Calculate mean arterial pressure points
 * MAP in mmHg
 */
export function calculateMAPPoints(map: number): number {
  if (map >= 160) return 4;
  if (map >= 130) return 3;
  if (map >= 110) return 2;
  if (map >= 70) return 0;
  if (map >= 50) return 2;
  return 4; // < 50
}

/**
 * Calculate heart rate points
 * Heart rate in bpm
 */
export function calculateHeartRatePoints(hr: number): number {
  if (hr >= 180) return 4;
  if (hr >= 140) return 3;
  if (hr >= 110) return 2;
  if (hr >= 70) return 0;
  if (hr >= 55) return 2;
  if (hr >= 40) return 3;
  return 4; // < 40
}

/**
 * Calculate respiratory rate points
 * Respiratory rate in breaths/min
 */
export function calculateRespiratoryRatePoints(rr: number): number {
  if (rr >= 50) return 4;
  if (rr >= 35) return 3;
  if (rr >= 25) return 1;
  if (rr >= 12) return 0;
  if (rr >= 10) return 1;
  if (rr >= 6) return 2;
  return 4; // < 6
}

/**
 * Calculate oxygenation points
 * Uses PaO2 if FiO2 < 0.5, or A-a gradient if FiO2 >= 0.5
 *
 * @param fio2 - Fraction of inspired oxygen (0.21-1.0)
 * @param pao2 - Partial pressure of oxygen (mmHg), optional
 * @param aaDO2 - Alveolar-arterial oxygen gradient (mmHg), optional
 */
export function calculateOxygenationPoints(fio2: number, pao2?: number, aaDO2?: number): number {
  if (fio2 >= 0.5) {
    // Use A-a gradient
    if (aaDO2 === undefined) {
      throw new Error('A-a gradient required when FiO2 >= 0.5');
    }
    if (aaDO2 >= 500) return 4;
    if (aaDO2 >= 350) return 3;
    if (aaDO2 >= 200) return 2;
    return 0; // < 200
  } else {
    // Use PaO2
    if (pao2 === undefined) {
      throw new Error('PaO2 required when FiO2 < 0.5');
    }
    if (pao2 >= 70) return 0;
    if (pao2 >= 61) return 1;
    if (pao2 >= 55) return 3;
    return 4; // < 55
  }
}

/**
 * Calculate arterial pH points
 */
export function calculateArterialPHPoints(ph: number): number {
  if (ph >= 7.7) return 4;
  if (ph >= 7.6) return 3;
  if (ph >= 7.5) return 1;
  if (ph >= 7.33) return 0;
  if (ph >= 7.25) return 2;
  if (ph >= 7.15) return 3;
  return 4; // < 7.15
}

/**
 * Calculate serum sodium points
 * Sodium in mEq/L
 */
export function calculateSodiumPoints(sodium: number): number {
  if (sodium >= 180) return 4;
  if (sodium >= 160) return 3;
  if (sodium >= 155) return 2;
  if (sodium >= 150) return 1;
  if (sodium >= 130) return 0;
  if (sodium >= 120) return 2;
  if (sodium >= 111) return 3;
  return 4; // < 111
}

/**
 * Calculate serum potassium points
 * Potassium in mEq/L
 */
export function calculatePotassiumPoints(potassium: number): number {
  if (potassium >= 7.0) return 4;
  if (potassium >= 6.0) return 3;
  if (potassium >= 5.5) return 1;
  if (potassium >= 3.5) return 0;
  if (potassium >= 3.0) return 1;
  if (potassium >= 2.5) return 2;
  return 4; // < 2.5
}

/**
 * Calculate serum creatinine points
 * Creatinine in mg/dL
 * Note: Points are DOUBLED if acute renal failure is present
 *
 * @param creatinine - Serum creatinine (mg/dL)
 * @param hasAcuteRenalFailure - Whether patient has acute renal failure
 */
export function calculateCreatininePoints(creatinine: number, hasAcuteRenalFailure: boolean): number {
  let points = 0;
  if (creatinine >= 3.5) points = 4;else if (creatinine >= 2.0) points = 3;else if (creatinine >= 1.5) points = 2;else if (creatinine >= 0.6) points = 0;else points = 2; // < 0.6

  // Double points if acute renal failure
  return hasAcuteRenalFailure ? points * 2 : points;
}

/**
 * Calculate hematocrit points
 * Hematocrit in %
 */
export function calculateHematocritPoints(hematocrit: number): number {
  if (hematocrit >= 60.0) return 4;
  if (hematocrit >= 50.0) return 2;
  if (hematocrit >= 46.0) return 1;
  if (hematocrit >= 30.0) return 0;
  if (hematocrit >= 20.0) return 2;
  return 4; // < 20.0
}

/**
 * Calculate white blood cell count points
 * WBC in x10³/mm³
 */
export function calculateWBCPoints(wbc: number): number {
  if (wbc >= 40.0) return 4;
  if (wbc >= 20.0) return 2;
  if (wbc >= 15.0) return 1;
  if (wbc >= 3.0) return 0;
  if (wbc >= 1.0) return 2;
  return 4; // < 1.0
}

/**
 * Calculate Glasgow Coma Scale points
 * GCS points = 15 - actual GCS
 *
 * @param gcs - Glasgow Coma Scale (3-15)
 */
export function calculateGCSPoints(gcs: number): number {
  if (gcs < 3 || gcs > 15) {
    throw new Error('GCS must be between 3 and 15');
  }
  return 15 - gcs;
}

/**
 * Calculate complete Acute Physiology Score (APS)
 * Sum of all 12 physiological variables
 *
 * @param inputs - APACHE II input parameters
 * @returns APS score (0-60) and detailed breakdown
 */
export function calculateAPS(inputs: ApacheIIInputs): {
  total: number;
  breakdown: Record<string, number>;
} {
  const breakdown = {
    temperature: calculateTemperaturePoints(inputs.temperature),
    meanArterialPressure: calculateMAPPoints(inputs.meanArterialPressure),
    heartRate: calculateHeartRatePoints(inputs.heartRate),
    respiratoryRate: calculateRespiratoryRatePoints(inputs.respiratoryRate),
    oxygenation: calculateOxygenationPoints(inputs.fio2, inputs.pao2, inputs.aaDO2),
    arterialPH: calculateArterialPHPoints(inputs.arterialPH),
    serumSodium: calculateSodiumPoints(inputs.serumSodium),
    serumPotassium: calculatePotassiumPoints(inputs.serumPotassium),
    serumCreatinine: calculateCreatininePoints(inputs.serumCreatinine, inputs.hasAcuteRenalFailure),
    hematocrit: calculateHematocritPoints(inputs.hematocrit),
    whiteBloodCells: calculateWBCPoints(inputs.whiteBloodCells),
    glasgowComaScale: calculateGCSPoints(inputs.glasgowComaScale)
  };
  const total = Object.values(breakdown).reduce((sum, points) => sum + points, 0);
  return {
    total,
    breakdown
  };
}