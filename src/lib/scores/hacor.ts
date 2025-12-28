import { HacorInputs } from '../types';
export function calculateHacor(inputs: HacorInputs) {
  let score = 0;
  const breakdown = {
    H: 0,
    A: 0,
    C: 0,
    O: 0,
    R: 0
  };

  // H - Heart Rate
  if (inputs.heartRate >= 121) breakdown.H = 1;else breakdown.H = 0;

  // A - Acidosis (pH)
  if (inputs.ph < 7.25) breakdown.A = 4;else if (inputs.ph < 7.3) breakdown.A = 3;else if (inputs.ph < 7.35) breakdown.A = 2;else breakdown.A = 0;

  // C - Consciousness (GCS based mapping)
  // Normal (15) = 0
  // Mild (13-14) = 2
  // Moderate (11-12) = 5
  // Severe (<=10) = 10
  switch (inputs.consciousness) {
    case 'severe':
      breakdown.C = 10;
      break;
    case 'moderate':
      breakdown.C = 5;
      break;
    case 'mild':
      breakdown.C = 2;
      break;
    case 'normal':
    default:
      breakdown.C = 0;
      break;
  }

  // O - Oxygenation (PaO2/FiO2)
  const pafi = inputs.pao2 / (inputs.fio2 <= 1 ? inputs.fio2 : inputs.fio2 / 100);
  if (pafi < 100) breakdown.O = 6;else if (pafi < 150) breakdown.O = 5;else if (pafi < 175) breakdown.O = 4;else if (pafi < 200) breakdown.O = 3;else if (pafi <= 200) breakdown.O = 2; // Overlap in original paper, simplified
  else breakdown.O = 0; // > 200

  // R - Respiratory Rate
  if (inputs.respiratoryRate >= 45) breakdown.R = 4;else if (inputs.respiratoryRate >= 40) breakdown.R = 3;else if (inputs.respiratoryRate >= 35) breakdown.R = 2;else if (inputs.respiratoryRate >= 30) breakdown.R = 1;else breakdown.R = 0;
  score = breakdown.H + breakdown.A + breakdown.C + breakdown.O + breakdown.R;
  return {
    totalScore: score,
    breakdown
  };
}