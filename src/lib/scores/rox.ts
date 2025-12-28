import { RoxInputs } from '../types';
export function calculateRox(inputs: RoxInputs) {
  // Validate FiO2 (must be > 0 to avoid division by zero)
  const fio2 = inputs.fio2 <= 0 ? 0.21 : inputs.fio2 > 1 ? inputs.fio2 / 100 : inputs.fio2;

  // Validate RR (must be > 0)
  const rr = inputs.respiratoryRate <= 0 ? 1 : inputs.respiratoryRate;

  // ROX = (SpO2 / FiO2) / Respiratory Rate
  const rox = inputs.spo2 / fio2 / rr;
  return {
    roxValue: Number(rox.toFixed(2)),
    inputs: {
      ...inputs,
      fio2
    } // Return normalized inputs
  };
}