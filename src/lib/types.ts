/**
 * Type Definitions for ICU Workflow Assistant
 *
 * This file contains all TypeScript interfaces and types used throughout the application.
 * Organized by domain: General, Scores, Tools, and UI.
 */

// ============================================================================
// GENERAL TYPES
// ============================================================================

/**
 * Represents a clinical tool or score in the system
 */
export interface Tool {
  id: string;
  name: string;
  description: string;
  category: 'score' | 'tool' | 'checklist';
  system: SystemId;
  path: string;
}

/**
 * Valid system identifiers for organizing scores
 */
export type SystemId = 'respiratory' | 'cardiovascular' | 'renal' | 'neurological' | 'sepsis' | 'metabolic' | 'general';

/**
 * Generic result structure for score calculations
 */
export interface ScoreResult {
  score: number;
  interpretation: string;
  mortality?: string;
}

// ============================================================================
// SCORE INPUT TYPES
// ============================================================================

/**
 * SOFA Score Inputs
 * Reference: Vincent JL, et al. Intensive Care Med. 1996;22(7):707–10.
 */
export interface SofaInputs {
  pafi: number; // PaO2/FiO2 ratio (mmHg)
  platelets: number; // Platelets x10³/mm³
  bilirubin: number; // Total bilirubin (mg/dL)
  map: number; // Mean Arterial Pressure (mmHg)
  vasopressors: VasopressorType;
  gcs: number; // Glasgow Coma Scale (3-15)
  creatinine: number; // Serum creatinine (mg/dL)
  urineOutput?: number; // Urine output (mL/day), optional
}

/**
 * Valid vasopressor types for SOFA cardiovascular component
 */
export type VasopressorType = 'none' | 'dopamine_low' // ≤5 mcg/kg/min
| 'dopamine_med' // >5 mcg/kg/min
| 'dopamine_high' // >15 mcg/kg/min
| 'dobutamine' // Any dose
| 'epi_norepi_low' // ≤0.1 mcg/kg/min
| 'epi_norepi_high'; // >0.1 mcg/kg/min

/**
 * APACHE II Score Inputs (Legacy - kept for backward compatibility)
 * @deprecated Use ApacheIIInputs from lib/scores/apache/types instead
 */
export interface ApacheIIInputs {
  temp: number;
  map: number;
  heartRate: number;
  respRate: number;
  oxygenation: number;
  ph: number;
  sodium: number;
  potassium: number;
  creatinine: number;
  hematocrit: number;
  wbc: number;
  gcs: number;
  age: number;
  chronicHealth: boolean;
  admissionType: 'elective' | 'emergency';
}

/**
 * ROX Index Inputs
 * Reference: Roca O, et al. Predicting success of high-flow nasal cannula...
 */
export interface RoxInputs {
  spo2: number; // Oxygen saturation (%)
  fio2: number; // Fraction of inspired oxygen (0.21-1.0)
  respiratoryRate: number; // Respiratory rate (breaths/min)
  timePoint?: '2h' | '6h' | '12h'; // Time since HFNC initiation
}

/**
 * HACOR Score Inputs
 * Reference: Duan J, et al. HACOR score to predict failure of NIV...
 */
export interface HacorInputs {
  heartRate: number; // Heart rate (bpm)
  ph: number; // Arterial pH
  consciousness: ConsciousnessLevel;
  pao2: number; // Partial pressure of oxygen (mmHg)
  fio2: number; // Fraction of inspired oxygen (0.21-1.0)
  respiratoryRate: number; // Respiratory rate (breaths/min)
  timeSinceNIV?: number; // Time since NIV initiation (hours)
}

/**
 * Consciousness levels for HACOR score
 */
export type ConsciousnessLevel = 'normal' | 'mild' | 'moderate' | 'severe';

// ============================================================================
// SCORE RESULT TYPES
// ============================================================================

/**
 * SOFA Score Result
 */
export interface SofaResult {
  total: number;
  breakdown: {
    respiratory: number;
    coagulation: number;
    liver: number;
    cardiovascular: number;
    cns: number;
    renal: number;
  };
}

/**
 * ROX Index Result
 */
export interface RoxResult {
  roxValue: number;
  inputs: RoxInputs;
}

/**
 * HACOR Score Result
 */
export interface HacorResult {
  totalScore: number;
  breakdown: {
    H: number; // Heart rate
    A: number; // Acidosis
    C: number; // Consciousness
    O: number; // Oxygenation
    R: number; // Respiratory rate
  };
}

// ============================================================================
// UI TYPES
// ============================================================================

/**
 * Navigation item for bottom/side navigation
 */
export interface NavItem {
  id: string;
  name: string;
  icon: string;
  route: string;
}

/**
 * System configuration
 */
export interface System {
  id: string;
  name: string;
  icon: string;
  description: string;
  scores: string[]; // Array of score IDs
}

/**
 * Score configuration
 */
export interface ScoreConfig {
  id: string;
  name: string;
  systemId: string;
  route: string;
  type: 'score' | 'tool';
  shortDescription: string;
}

/**
 * User preferences stored in localStorage
 */
export interface UserPreferences {
  favorites: string[];
  recent: string[];
  theme: 'light' | 'dark';
}