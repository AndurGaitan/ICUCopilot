/**
 * Chronic Health Points Calculation for APACHE II
 *
 * Evaluates severe organ system insufficiency or immunocompromised state
 * prior to current hospitalization.
 *
 * Reference: Knaus WA, et al. Crit Care Med. 1985;13(10):818–29.
 * Table 4: Chronic health evaluation
 */

import { AdmissionType } from './types';

/**
 * Criteria for severe chronic health conditions:
 *
 * - Liver: Biopsy-proven cirrhosis with portal hypertension,
 *   episodes of past upper GI bleeding, or prior hepatic encephalopathy/coma
 *
 * - Cardiovascular: NYHA Class IV heart failure
 *
 * - Respiratory: Chronic restrictive, obstructive, or vascular disease
 *   resulting in severe exercise restriction, documented chronic hypoxia,
 *   hypercapnia, secondary polycythemia, severe pulmonary hypertension,
 *   or respirator dependency
 *
 * - Renal: Receiving chronic dialysis
 *
 * - Immunocompromised: Receiving therapy that suppresses resistance to infection
 *   (immunosuppression, chemotherapy, radiation, long-term or recent high-dose
 *   steroids, or has a disease sufficiently advanced to suppress resistance
 *   to infection, e.g., leukemia, lymphoma, AIDS)
 */

/**
 * Calculate chronic health points based on admission type
 *
 * Points assignment:
 * - No severe chronic health: 0 points
 * - Elective postoperative with severe chronic health: 2 points
 * - Emergency postoperative OR medical admission with severe chronic health: 5 points
 *
 * @param hasSevereChronic - Whether patient has severe organ insufficiency or immunocompromised
 * @param admissionType - Type of admission (medical, postop_emergency, postop_elective)
 * @returns Chronic health points (0, 2, or 5)
 */
export function calculateChronicHealthPoints(hasSevereChronic: boolean, admissionType: AdmissionType): number {
  if (!hasSevereChronic) {
    return 0;
  }
  switch (admissionType) {
    case 'postop_elective':
      return 2;
    case 'postop_emergency':
    case 'medical':
      return 5;
    default:
      throw new Error(`Invalid admission type: ${admissionType}`);
  }
}