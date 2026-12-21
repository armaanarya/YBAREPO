// Storyboard illustration palette: ink, white and greys from styles/globals.css.
// The drawings sit on a light grey panel. `signal` (solid ink) marks the active or
// emphasized part of each drawing.
export const C = {
  ground: 'var(--g1)', // the panel itself, for shapes that mask art
  paper: 'var(--white)',
  ink: 'var(--ink)',
  graphite: '#50505b',
  slate: 'var(--g4)',
  rule: 'var(--g4)',
  line: 'var(--g3)',
  fog: 'var(--g2)',
  signal: 'var(--ink)',
  signalMid: '#50505b',
  signalSoft: 'var(--g3)',
  signalWash: 'var(--g2)',
  accent: 'var(--g4)',
  accentWash: 'var(--g3)',
  support: 'var(--g4)',
  supportWash: 'var(--g3)',
  marker: '#50505b',
} as const
