// Reference: Teasdale G, Jennett B. Assessment of coma and impaired consciousness. A practical scale. Lancet. 1974;2(7872):81–4.

export interface GcsInputs {
  eye: number; // 1-4
  verbal: number; // 1-5
  motor: number; // 1-6
}
export function calculateGcs(inputs: GcsInputs) {
  const total = inputs.eye + inputs.verbal + inputs.motor;
  let severity = 'Leve';
  if (total <= 8) severity = 'Grave (Coma)';else if (total <= 12) severity = 'Moderado';
  return {
    total,
    severity,
    breakdown: `O${inputs.eye} V${inputs.verbal} M${inputs.motor}`
  };
}