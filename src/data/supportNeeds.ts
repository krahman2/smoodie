import type { IconName } from '../icons/iconTypes'

export interface SupportNeed {
  id: string
  icon: IconName
  label: string
}

export const SUPPORT_NEEDS: SupportNeed[] = [
  { id: 'comfort', icon: 'support-comfort', label: 'comfort' },
  { id: 'advice', icon: 'support-advice', label: 'advice' },
  { id: 'distraction', icon: 'support-distraction', label: 'distraction' },
  { id: 'space', icon: 'support-space', label: 'space' },
  { id: 'food', icon: 'support-food', label: 'food' },
  { id: 'call', icon: 'support-call', label: 'call' },
  { id: 'hug', icon: 'support-hug', label: 'hug' },
  { id: 'reassurance', icon: 'support-reassurance', label: 'reassurance' },
  { id: 'listen', icon: 'support-listen', label: 'just listen' },
]
