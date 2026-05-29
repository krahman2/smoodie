export const REMINDER_MESSAGES = [
  'Tiny check-in?',
  'How\'s your heart right now?',
  'Want to log a little mood moment?',
  'Soft reminder to check in',
  'A gentle moment just for you',
  'How are you feeling in this moment?',
]

export function randomReminderMessage(): string {
  return REMINDER_MESSAGES[Math.floor(Math.random() * REMINDER_MESSAGES.length)]
}

export type ReminderSlotId = 'morning' | 'afternoon' | 'evening' | 'bedtime' | 'custom'

export interface ReminderSlot {
  id: ReminderSlotId
  label: string
  enabled: boolean
  time: string
}

export const DEFAULT_REMINDERS: ReminderSlot[] = [
  { id: 'morning', label: 'Morning check-in', enabled: false, time: '09:00' },
  { id: 'afternoon', label: 'Afternoon check-in', enabled: false, time: '14:00' },
  { id: 'evening', label: 'Evening check-in', enabled: false, time: '19:00' },
  { id: 'bedtime', label: 'Bedtime check-in', enabled: false, time: '22:00' },
  { id: 'custom', label: 'Custom time', enabled: false, time: '12:00' },
]
