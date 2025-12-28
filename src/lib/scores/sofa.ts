import { SofaInputs } from '../types';

// Reference: Vincent JL, et al. Intensive Care Med. 1996;22(7):707–10.

export function calculateSofa(inputs: SofaInputs) {
  let score = 0;
  const breakdown = {
    respiratory: 0,
    coagulation: 0,
    liver: 0,
    cardiovascular: 0,
    cns: 0,
    renal: 0
  };

  // 1. Respiratory (PaO2/FiO2 mmHg)
  // TODO: Validar si el paciente está en ventilación mecánica para scores 3 y 4
  if (inputs.pafi < 100) breakdown.respiratory = 4;else if (inputs.pafi < 200) breakdown.respiratory = 3;else if (inputs.pafi < 300) breakdown.respiratory = 2;else if (inputs.pafi < 400) breakdown.respiratory = 1;else breakdown.respiratory = 0;

  // 2. Coagulation (Platelets x10^3/mm3)
  if (inputs.platelets < 20) breakdown.coagulation = 4;else if (inputs.platelets < 50) breakdown.coagulation = 3;else if (inputs.platelets < 100) breakdown.coagulation = 2;else if (inputs.platelets < 150) breakdown.coagulation = 1;else breakdown.coagulation = 0;

  // 3. Liver (Bilirubin mg/dL)
  if (inputs.bilirubin > 12.0) breakdown.liver = 4;else if (inputs.bilirubin >= 6.0) breakdown.liver = 3;else if (inputs.bilirubin >= 2.0) breakdown.liver = 2;else if (inputs.bilirubin >= 1.2) breakdown.liver = 1;else breakdown.liver = 0;

  // 4. Cardiovascular (Hypotension)
  // Simplified logic based on vasopressor selection or MAP
  // inputs.vasopressors values: 'none', 'dopamine_low', 'dopamine_med', 'dopamine_high', 'dobutamine', 'epi_norepi_low', 'epi_norepi_high'

  switch (inputs.vasopressors) {
    case 'epi_norepi_high': // > 0.1 mcg/kg/min
    case 'dopamine_high':
      // > 15 mcg/kg/min
      breakdown.cardiovascular = 4;
      break;
    case 'epi_norepi_low': // <= 0.1 mcg/kg/min
    case 'dopamine_med':
      // > 5 mcg/kg/min
      breakdown.cardiovascular = 3;
      break;
    case 'dopamine_low': // <= 5 mcg/kg/min
    case 'dobutamine':
      // any dose
      breakdown.cardiovascular = 2;
      break;
    default:
      if (inputs.map < 70) breakdown.cardiovascular = 1;else breakdown.cardiovascular = 0;
  }

  // 5. CNS (Glasgow Coma Scale)
  if (inputs.gcs < 6) breakdown.cns = 4;else if (inputs.gcs <= 9) breakdown.cns = 3;else if (inputs.gcs <= 12) breakdown.cns = 2;else if (inputs.gcs <= 14) breakdown.cns = 1;else breakdown.cns = 0;

  // 6. Renal (Creatinine mg/dL or Urine Output)
  // Using Creatinine primarily, UO as secondary check if provided
  if (inputs.creatinine > 5.0 || inputs.urineOutput !== undefined && inputs.urineOutput < 200) breakdown.renal = 4;else if (inputs.creatinine >= 3.5 || inputs.urineOutput !== undefined && inputs.urineOutput < 500) breakdown.renal = 3;else if (inputs.creatinine >= 2.0) breakdown.renal = 2;else if (inputs.creatinine >= 1.2) breakdown.renal = 1;else breakdown.renal = 0;
  score = Object.values(breakdown).reduce((a, b) => a + b, 0);
  return {
    total: score,
    breakdown
  };
}