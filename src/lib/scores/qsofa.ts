// Reference: Singer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–10.

export interface QsofaInputs {
  respRate: number; // >= 22
  alteredMentation: boolean; // GCS < 15
  systolicBp: number; // <= 100
}
export function calculateQsofa(inputs: QsofaInputs) {
  let score = 0;
  if (inputs.respRate >= 22) score += 1;
  if (inputs.alteredMentation) score += 1;
  if (inputs.systolicBp <= 100) score += 1;
  return {
    score,
    interpretation: score >= 2 ? 'Alto riesgo de mala evolución clínica (mortalidad o estancia prolongada en UCI).' : 'Bajo riesgo (no descarta sepsis, evaluar clínica completa).'
  };
}