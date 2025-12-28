/**
 * APACHE II Type Definitions
 *
 * Based on: Knaus WA, Draper EA, Wagner DP, Zimmerman JE.
 * APACHE II: a severity of disease classification system.
 * Crit Care Med. 1985;13(10):818–29.
 */

/**
 * Admission type for chronic health evaluation
 */
export type AdmissionType = 'medical' | 'postop_emergency' | 'postop_elective';

/**
 * Complete APACHE II input parameters
 */
export interface ApacheIIInputs {
  // Acute Physiology Score (APS) variables
  temperature: number; // Rectal temperature (°C)
  meanArterialPressure: number; // MAP (mmHg)
  heartRate: number; // Heart rate (bpm)
  respiratoryRate: number; // Respiratory rate (breaths/min)

  // Oxygenation (context-dependent)
  fio2: number; // FiO2 (0.21-1.0) to determine which oxygenation metric to use
  pao2?: number; // PaO2 (mmHg) - used if FiO2 < 0.5
  aaDO2?: number; // A-a gradient (mmHg) - used if FiO2 >= 0.5

  // Acid-base
  arterialPH: number; // Arterial pH

  // Electrolytes
  serumSodium: number; // Serum sodium (mEq/L)
  serumPotassium: number; // Serum potassium (mEq/L)

  // Renal
  serumCreatinine: number; // Serum creatinine (mg/dL)
  hasAcuteRenalFailure: boolean; // Doubles creatinine points

  // Hematology
  hematocrit: number; // Hematocrit (%)
  whiteBloodCells: number; // WBC count (x10³/mm³)

  // Neurological
  glasgowComaScale: number; // GCS (3-15)

  // Age and chronic health
  age: number; // Age in years
  hasSevereChronic: boolean; // Severe organ insufficiency or immunocompromised
  admissionType: AdmissionType; // Type of admission
}

/**
 * APACHE II calculation result with breakdown
 */
export interface ApacheIIResult {
  acutePhysiologyScore: number; // APS (0-60)
  agePoints: number; // Age points (0-6)
  chronicHealthPoints: number; // Chronic health points (0, 2, or 5)
  totalScore: number; // Total APACHE II score (0-71)

  // Detailed APS breakdown for transparency
  apsBreakdown: {
    temperature: number;
    meanArterialPressure: number;
    heartRate: number;
    respiratoryRate: number;
    oxygenation: number;
    arterialPH: number;
    serumSodium: number;
    serumPotassium: number;
    serumCreatinine: number;
    hematocrit: number;
    whiteBloodCells: number;
    glasgowComaScale: number;
  };
}

/**
 * Mortality risk calculation inputs
 */
export interface MortalityInputs {
  apacheIIScore: number;
  isPostOpEmergency: boolean;
  diagnosticCategoryWeight: number; // From diagnosis table
}

/**
 * Mortality risk result
 */
export interface MortalityResult {
  riskOfDeath: number; // Probability (0-1)
  riskPercentage: number; // Percentage (0-100)
}

/**
 * Diagnostic category for mortality calculation
 */
export interface DiagnosticCategory {
  id: string;
  name: string;
  weight: number; // Coefficient for logistic regression
  system: string; // Organ system
}