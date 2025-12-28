/**
 * Score Registry Configuration
 *
 * This file serves as the central registry for all clinical scores in the application.
 * Each score entry defines its metadata and routing information.
 *
 * To add a new score:
 * 1. Add entry to this array
 * 2. Create calculation logic in lib/scores/[scoreId].ts
 * 3. Create UI component in pages/scores/[ScoreId].tsx
 * 4. Add route in App.tsx
 *
 * @see ARCHITECTURE.md for detailed instructions
 */

import { ScoreConfig } from '../types';
export const scores: ScoreConfig[] = [
// ========================================================================
// GLOBAL ICU SCORES
// ========================================================================
{
  id: 'apache-ii',
  name: 'APACHE II',
  systemId: 'global',
  route: '/scores/apache-ii',
  type: 'score',
  shortDescription: 'Severidad al ingreso'
}, {
  id: 'sofa',
  name: 'SOFA',
  systemId: 'global',
  route: '/scores/sofa',
  type: 'score',
  shortDescription: 'Falla orgánica secuencial'
},
// ========================================================================
// RESPIRATORY SYSTEM
// ========================================================================
{
  id: 'lis',
  name: 'LIS (Murray)',
  systemId: 'respiratory',
  route: '/scores/lis',
  type: 'score',
  shortDescription: 'Injuria pulmonar aguda'
}, {
  id: 'rox',
  name: 'ROX Index',
  systemId: 'respiratory',
  route: '/scores/rox',
  type: 'score',
  shortDescription: 'Éxito de Cánula Nasal Alto Flujo'
}, {
  id: 'hacor',
  name: 'HACOR Score',
  systemId: 'respiratory',
  route: '/scores/hacor',
  type: 'score',
  shortDescription: 'Falla de VNI'
},
// ========================================================================
// RENAL SYSTEM
// ========================================================================
{
  id: 'rifle',
  name: 'RIFLE',
  systemId: 'renal',
  route: '/scores/rifle',
  type: 'score',
  shortDescription: 'Injuria renal aguda'
},
// ========================================================================
// NEUROLOGICAL SYSTEM
// ========================================================================
{
  id: 'gcs',
  name: 'Glasgow (GCS)',
  systemId: 'neurological',
  route: '/scores/gcs',
  type: 'score',
  shortDescription: 'Nivel de consciencia'
},
// ========================================================================
// SEPSIS / INFECTION
// ========================================================================
{
  id: 'qsofa',
  name: 'qSOFA',
  systemId: 'sepsis',
  route: '/scores/qsofa',
  type: 'score',
  shortDescription: 'Screening de sepsis'
},
// ========================================================================
// METABOLIC / NUTRITION
// ========================================================================
{
  id: 'nutric',
  name: 'NUTRIC',
  systemId: 'metabolic',
  route: '/scores/nutric',
  type: 'score',
  shortDescription: 'Riesgo nutricional'
}];

/**
 * Helper function to get a score by ID
 */
export function getScoreById(id: string): ScoreConfig | undefined {
  return scores.find(score => score.id === id);
}

/**
 * Helper function to get scores by system
 */
export function getScoresBySystem(systemId: string): ScoreConfig[] {
  return scores.filter(score => score.systemId === systemId);
}

/**
 * Helper function to search scores by name or description
 */
export function searchScores(query: string): ScoreConfig[] {
  const lowerQuery = query.toLowerCase();
  return scores.filter(score => score.name.toLowerCase().includes(lowerQuery) || score.shortDescription.toLowerCase().includes(lowerQuery));
}