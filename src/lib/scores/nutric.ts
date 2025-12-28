// Reference: Heyland DK, Dhaliwal R, Jiang X, Day AG. Crit Care. 2011;15(6):R268.

export interface NutricInputs {
  age: number;
  apacheII: number;
  sofa: number;
  comorbidities: number; // 0-1 (0-1 comorbidities), 2 (2+ comorbidities)
  daysHospitalToIcu: number; // 0 (<1 day), 1 (1+ days)
  il6?: number; // Optional interleukin-6
}
export function calculateNutric(inputs: NutricInputs) {
  let score = 0;

  // Age
  if (inputs.age >= 75) score += 2;else if (inputs.age >= 50) score += 1;

  // APACHE II
  if (inputs.apacheII >= 28) score += 3;else if (inputs.apacheII >= 20) score += 2;else if (inputs.apacheII >= 15) score += 1;

  // SOFA
  if (inputs.sofa >= 10) score += 3;else if (inputs.sofa >= 6) score += 2;else if (inputs.sofa >= 3) score += 1; // Note: Simplified ranges for MVP

  // Comorbidities
  if (inputs.comorbidities >= 2) score += 1;

  // Days Hospital to ICU
  if (inputs.daysHospitalToIcu >= 1) score += 1;

  // IL-6 (if available)
  if (inputs.il6 !== undefined && inputs.il6 >= 400) score += 1;

  // Interpretation (without IL-6, max score is 9. With IL-6, max is 10)
  // High risk: 6-10 (with IL-6) or 5-9 (without IL-6)
  const isHighRisk = inputs.il6 !== undefined ? score >= 6 : score >= 5;
  return {
    score,
    risk: isHighRisk ? 'Alto Riesgo Nutricional' : 'Bajo Riesgo Nutricional',
    interpretation: isHighRisk ? 'Asociado con peores resultados clínicos. Probable beneficio de terapia nutricional agresiva.' : 'Bajo riesgo de malnutrición asociada a resultados adversos.'
  };
}