// Reference: Bellomo R, Ronco C, Kellum JA, Mehta RL, Palevsky P; Acute Dialysis Quality Initiative workgroup. Crit Care. 2004;8(4):R204–12.

export interface RifleInputs {
  creatinineIncrease: 'none' | 'x1.5' | 'x2' | 'x3';
  gfrDecrease: 'none' | '25' | '50' | '75';
  urineOutput: 'normal' | 'low_6h' | 'low_12h' | 'anuria_12h';
}
export function calculateRifle(inputs: RifleInputs) {
  // RIFLE: Risk, Injury, Failure, Loss, End-stage
  // We calculate the first 3 stages based on clinical inputs

  let score = 'Normal';
  let severity = 0; // 0=Normal, 1=Risk, 2=Injury, 3=Failure

  // Check GFR/Creatinine criteria
  if (inputs.creatinineIncrease === 'x3' || inputs.gfrDecrease === '75') severity = 3;else if (inputs.creatinineIncrease === 'x2' || inputs.gfrDecrease === '50') severity = Math.max(severity, 2);else if (inputs.creatinineIncrease === 'x1.5' || inputs.gfrDecrease === '25') severity = Math.max(severity, 1);

  // Check Urine Output criteria (worst criteria rules)
  if (inputs.urineOutput === 'anuria_12h') severity = 3; // Failure
  else if (inputs.urineOutput === 'low_12h') severity = Math.max(severity, 2); // Injury
  else if (inputs.urineOutput === 'low_6h') severity = Math.max(severity, 1); // Risk

  switch (severity) {
    case 3:
      return {
        class: 'Failure',
        description: 'Falla renal aguda severa'
      };
    case 2:
      return {
        class: 'Injury',
        description: 'Injuria renal'
      };
    case 1:
      return {
        class: 'Risk',
        description: 'Riesgo de disfunción renal'
      };
    default:
      return {
        class: 'Normal',
        description: 'Sin criterios RIFLE actuales'
      };
  }
}