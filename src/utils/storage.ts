import { DEFAULT_REMINDERS, type ReminderSlot } from '../data/reminderMessages'
import { MOOD_BY_LABEL } from '../data/moods'
import { formatDateKey, formatTimeKey } from './date'
import { calculateDailySummary, type DailySummary } from './analytics'

export interface SleepInfo {
  hours: number | null
  quality: string | null
}

export interface PeriodInfo {
  enabled: boolean
  phase: string | null
  flow: string | null
  symptoms: string[]
  note: string
}

export interface CheckIn {
  id: string
  date: string
  time: string
  timestamp: string
  moodLabel: string
  moodCategory: string
  valence: number
  energy: number
  note: string
  tags: string[]
  plannedTags: string[]
  supportNeed: string
  sleep: SleepInfo
  period: PeriodInfo
  createdAt: string
}

export interface Memory {
  id: string
  text: string
  createdAt: string
}

export interface AppSettings {
  herName: string
  myName: string
  favoriteColors: string[]
  favoriteTheme: string
  enablePeriodTracker: boolean
  enableMemoryJar: boolean
  enableSupportNeed: boolean
  enableSleepTracker: boolean
  mascotStyle: 'cats' | 'bunny' | 'bear' | 'cloud' | 'flowers' | 'stars' | 'mixed'
  remindersEnabled: boolean
  reminders: ReminderSlot[]
}

const CHECKINS_KEY = 'cozy-mood-checkins'
const ENTRIES_KEY = 'cozy-mood-entries'
const MEMORIES_KEY = 'cozy-mood-memories'
const SETTINGS_KEY = 'cozy-mood-settings'
const MIGRATED_KEY = 'cozy-mood-migrated-v3'

const emptyPeriod: PeriodInfo = {
  enabled: false,
  phase: null,
  flow: null,
  symptoms: [],
  note: '',
}

const emptySleep: SleepInfo = { hours: null, quality: null }

export const DEFAULT_SETTINGS: AppSettings = {
  herName: 'love',
  myName: 'you know who',
  favoriteColors: ['#fecdd9', '#ede9fe', '#fef9c3'],
  favoriteTheme: 'soft pink',
  enablePeriodTracker: true,
  enableMemoryJar: true,
  enableSupportNeed: true,
  enableSleepTracker: true,
  mascotStyle: 'mixed',
  remindersEnabled: false,
  reminders: DEFAULT_REMINDERS,
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function save<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data))
}

/** Legacy daily entry shape */
interface LegacyEntry {
  id: string
  date: string
  moodLabel: string
  moodScore?: number
  note: string
  tags: string[]
  supportNeed: string
  period: { isOnPeriod?: boolean; flow: string | null; symptoms: string[]; note: string }
  createdAt: string
}

function legacyScoreToValence(score: number): number {
  const map: Record<number, number> = {
    1: -5, 2: -4, 3: -1, 4: -2, 5: 0, 6: 3, 7: 4, 8: 5,
  }
  return map[score] ?? 0
}

function migrateLegacyEntry(e: LegacyEntry): CheckIn {
  const mood = MOOD_BY_LABEL[e.moodLabel]
  const created = new Date(e.createdAt)
  return {
    id: e.id,
    date: e.date,
    time: formatTimeKey(created),
    timestamp: e.createdAt,
    moodLabel: e.moodLabel,
    moodCategory: mood?.category ?? 'neutral',
    valence: mood?.valence ?? legacyScoreToValence(e.moodScore ?? 5),
    energy: mood?.energy ?? 2,
    note: e.note ?? '',
    tags: e.tags ?? [],
    plannedTags: [],
    supportNeed: e.supportNeed ?? '',
    sleep: emptySleep,
    period: {
      enabled: e.period?.isOnPeriod ?? false,
      phase: e.period?.isOnPeriod ? 'period' : null,
      flow: e.period?.flow ?? null,
      symptoms: e.period?.symptoms ?? [],
      note: e.period?.note ?? '',
    },
    createdAt: e.createdAt,
  }
}

export function getCheckIns(): CheckIn[] {
  return load<CheckIn[]>(CHECKINS_KEY, []).sort((a, b) => a.timestamp.localeCompare(b.timestamp))
}

export function saveCheckIn(checkIn: CheckIn): void {
  const all = getCheckIns()
  all.push(checkIn)
  save(CHECKINS_KEY, all)
}

export function updateCheckIn(id: string, updated: CheckIn): void {
  const all = getCheckIns().map((c) => (c.id === id ? updated : c))
  save(CHECKINS_KEY, all)
}

export function deleteCheckIn(id: string): void {
  save(CHECKINS_KEY, getCheckIns().filter((c) => c.id !== id))
}

export function getCheckInsByDate(date: string): CheckIn[] {
  return getCheckIns()
    .filter((c) => c.date === date)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp))
}

export function getCheckInsByDateRange(start: string, end: string): CheckIn[] {
  return getCheckIns().filter((c) => c.date >= start && c.date <= end)
}

export function getTodayCheckIns(): CheckIn[] {
  return getCheckInsByDate(formatDateKey())
}

export function calculateDailySummaryForDate(date: string): DailySummary | null {
  return calculateDailySummary(date, getCheckIns())
}

export function calculateStreak(): number {
  const dates = new Set(getCheckIns().map((c) => c.date))
  if (dates.size === 0) return 0

  let streak = 0
  for (let i = 0; i < 365; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = formatDateKey(d)
    if (dates.has(key)) {
      streak++
    } else if (i === 0) {
      continue
    } else {
      break
    }
  }
  return streak
}

export function getMemories(): Memory[] {
  return load<Memory[]>(MEMORIES_KEY, [])
}

export function saveMemory(memory: Memory): void {
  const memories = getMemories()
  memories.unshift(memory)
  save(MEMORIES_KEY, memories)
}

export function deleteMemory(id: string): void {
  save(MEMORIES_KEY, getMemories().filter((m) => m.id !== id))
}

export function getSettings(): AppSettings {
  const partial = load<Partial<AppSettings>>(SETTINGS_KEY, {})
  return {
    ...DEFAULT_SETTINGS,
    ...partial,
    reminders: partial.reminders ?? DEFAULT_REMINDERS,
  }
}

export function saveSettings(settings: AppSettings): void {
  save(SETTINGS_KEY, settings)
}

export function runStorageMigration(): void {
  const existing = load<CheckIn[]>(CHECKINS_KEY, [])
  if (existing.length === 0) {
    const legacy = load<LegacyEntry[]>(ENTRIES_KEY, [])
    const migrated = legacy
      .filter((e) => !e.id.startsWith('demo-'))
      .map(migrateLegacyEntry)
    if (migrated.length > 0) {
      save(CHECKINS_KEY, migrated)
    }
  }
  localStorage.removeItem(ENTRIES_KEY)

  if (!localStorage.getItem(MIGRATED_KEY)) {
    const cleaned = getCheckIns().filter((c) => !c.id.startsWith('demo-'))
    if (cleaned.length !== getCheckIns().length) save(CHECKINS_KEY, cleaned)
    localStorage.setItem(MIGRATED_KEY, 'true')
  }
}

export function clearAllData(): void {
  localStorage.removeItem(CHECKINS_KEY)
  localStorage.removeItem(ENTRIES_KEY)
  localStorage.removeItem(MEMORIES_KEY)
}

export function createCheckInFromMood(
  mood: { label: string; category: string; valence: number; energy: number },
  data: Partial<CheckIn>,
): CheckIn {
  const now = new Date()
  return {
    id: crypto.randomUUID(),
    date: formatDateKey(now),
    time: formatTimeKey(now),
    timestamp: now.toISOString(),
    moodLabel: mood.label,
    moodCategory: mood.category,
    valence: mood.valence,
    energy: mood.energy,
    note: data.note ?? '',
    tags: data.tags ?? [],
    plannedTags: data.plannedTags ?? [],
    supportNeed: data.supportNeed ?? '',
    sleep: data.sleep ?? emptySleep,
    period: data.period ?? emptyPeriod,
    createdAt: now.toISOString(),
  }
}

export { emptyPeriod, emptySleep }
