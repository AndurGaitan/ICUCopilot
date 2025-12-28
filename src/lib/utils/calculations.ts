export function calculatePaFi(paO2: number, fiO2: number): number {
  if (fiO2 <= 0) return 0;
  // FiO2 can be entered as percentage (21-100) or decimal (0.21-1.0)
  // We normalize to decimal
  const normalizedFiO2 = fiO2 > 1 ? fiO2 / 100 : fiO2;
  return Math.round(paO2 / normalizedFiO2);
}
export function getPaFiInterpretation(pafi: number): string {
  if (pafi > 300) return 'Normal (>300 mmHg)';
  if (pafi > 200) return 'Injuria Pulmonar Aguda / SDRA Leve (200-300 mmHg)';
  if (pafi > 100) return 'SDRA Moderado (100-200 mmHg)';
  return 'SDRA Severo (<100 mmHg)';
}