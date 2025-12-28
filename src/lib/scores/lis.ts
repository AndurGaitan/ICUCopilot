// Reference: Murray JF, Matthay MA, Luce JM, Flick MR. An expanded definition of the adult respiratory distress syndrome. Am Rev Respir Dis. 1988;138(3):720–3.

export interface LisInputs {
  chestXray: number; // 0-4 quadrants
  hypoxemia: number; // PaO2/FiO2 score (0-4)
  peep: number; // PEEP score (0-4)
  compliance: number; // Compliance score (0-4)
}
export function calculateLis(inputs: LisInputs) {
  // LIS = Sum of components / Number of components used
  // Assuming all 4 are typically available in ICU setting for this calculator

  const totalScore = (inputs.chestXray + inputs.hypoxemia + inputs.peep + inputs.compliance) / 4;
  return {
    total: totalScore,
    interpretation: totalScore === 0 ? 'Sin injuria pulmonar' : totalScore <= 2.5 ? 'Injuria pulmonar leve a moderada' : 'Injuria pulmonar severa (SDRA)'
  };
}