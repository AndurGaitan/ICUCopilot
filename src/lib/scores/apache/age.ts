/**
 * Age Points Calculation for APACHE II
 *
 * Reference: Knaus WA, et al. Crit Care Med. 1985;13(10):818–29.
 * Table 3: Age points
 */

/**
 * Calculate age points based on patient age
 *
 * Age ranges and points:
 * - ≤ 44 years: 0 points
 * - 45-54 years: 2 points
 * - 55-64 years: 3 points
 * - 65-74 years: 5 points
 * - ≥ 75 years: 6 points
 *
 * @param age - Patient age in years
 * @returns Age points (0-6)
 */
export function calculateAgePoints(age: number): number {
  if (age < 0) {
    throw new Error('Age cannot be negative');
  }
  if (age >= 75) return 6;
  if (age >= 65) return 5;
  if (age >= 55) return 3;
  if (age >= 45) return 2;
  return 0; // ≤ 44
}