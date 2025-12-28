export const systems = [{
  id: 'respiratory',
  name: 'Respiratorio',
  icon: '🫁',
  description: 'Función pulmonar',
  scores: ['lis', 'pafi']
}, {
  id: 'cardiovascular',
  name: 'Cardiovascular',
  icon: '❤️',
  description: 'Función cardíaca',
  scores: ['sofa-cv']
}, {
  id: 'renal',
  name: 'Renal',
  icon: '💧',
  description: 'Función renal',
  scores: ['rifle']
}, {
  id: 'neurological',
  name: 'Neurológico',
  icon: '🧠',
  description: 'Estado neurológico',
  scores: ['gcs']
}, {
  id: 'sepsis',
  name: 'Sepsis',
  icon: '🦠',
  description: 'Infección sistémica',
  scores: ['qsofa', 'sofa']
}, {
  id: 'metabolic',
  name: 'Metabólico',
  icon: '🧪',
  description: 'Nutrición y metabolismo',
  scores: ['nutric']
}, {
  id: 'global',
  name: 'Global UCI',
  icon: '🏥',
  description: 'Scores generales',
  scores: ['apache-ii', 'sofa']
}];