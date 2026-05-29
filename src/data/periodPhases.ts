import type { IconName } from '../icons/iconTypes'

export const PERIOD_PHASES: { id: string; label: string; icon: IconName }[] = [
  { id: 'period', label: 'Period', icon: 'phase-period' },
  { id: 'follicular', label: 'Follicular', icon: 'phase-follicular' },
  { id: 'ovulation', label: 'Ovulation', icon: 'phase-ovulation' },
  { id: 'luteal', label: 'Luteal', icon: 'phase-luteal' },
  { id: 'unsure', label: 'Not sure', icon: 'phase-unsure' },
]

export type PeriodPhaseId = (typeof PERIOD_PHASES)[number]['id']

export const FLOW_LEVELS = ['none', 'light', 'medium', 'heavy'] as const

export const PERIOD_SYMPTOMS = [
  'cramps',
  'headache',
  'tired',
  'emotional',
  'bloated',
  'back pain',
  'cravings',
  'acne',
  'nausea',
  'breast tenderness',
] as const
