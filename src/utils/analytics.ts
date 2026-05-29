import { getTagById } from '../data/tagCategories'
import type { CheckIn } from './storage'
import { formatTime12 } from './date'

export interface DailySummary {
  date: string
  checkInCount: number
  averageValence: number
  averageEnergy: number
  dominantCategory: string
  lowest: CheckIn | null
  highest: CheckIn | null
  topTags: string[]
  valenceLabel: string
}

export function describeValence(valence: number): string {
  if (valence <= -4) return 'very low'
  if (valence <= -2) return 'low'
  if (valence <= -0.5) return 'slightly negative'
  if (valence <= 0.5) return 'neutral'
  if (valence <= 2) return 'slightly positive'
  if (valence <= 4) return 'positive'
  return 'very positive'
}

export function describeAverageValence(valence: number): string {
  const v = describeValence(valence)
  if (v === 'neutral') return 'neutral'
  return v
}

export function calculateDailySummary(date: string, checkIns: CheckIn[]): DailySummary | null {
  const day = checkIns.filter((c) => c.date === date)
  if (day.length === 0) return null

  const avgValence = day.reduce((s, c) => s + c.valence, 0) / day.length
  const avgEnergy = day.reduce((s, c) => s + c.energy, 0) / day.length

  const categoryCount: Record<string, number> = {}
  for (const c of day) {
    categoryCount[c.moodCategory] = (categoryCount[c.moodCategory] ?? 0) + 1
  }
  const dominantCategory = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''

  const lowest = [...day].sort((a, b) => a.valence - b.valence)[0] ?? null
  const highest = [...day].sort((a, b) => b.valence - a.valence)[0] ?? null

  const tagCount: Record<string, number> = {}
  for (const c of day) {
    for (const t of c.tags) tagCount[t] = (tagCount[t] ?? 0) + 1
  }
  const topTags = Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id]) => id)

  return {
    date,
    checkInCount: day.length,
    averageValence: Math.round(avgValence * 10) / 10,
    averageEnergy: Math.round(avgEnergy * 10) / 10,
    dominantCategory,
    lowest,
    highest,
    topTags,
    valenceLabel: describeAverageValence(avgValence),
  }
}

export function formatCheckInHighlight(c: CheckIn): string {
  return `${c.moodLabel} at ${formatTime12(c.time)}`
}

export function formatTagList(tagIds: string[]): string {
  return tagIds
    .map((id) => {
      const t = getTagById(id)
      return t ? t.label : id
    })
    .join(', ')
}

export function getDailyAveragesByDate(checkIns: CheckIn[]): { date: string; valence: number; energy: number; count: number }[] {
  const byDate: Record<string, CheckIn[]> = {}
  for (const c of checkIns) {
    if (!byDate[c.date]) byDate[c.date] = []
    byDate[c.date].push(c)
  }
  return Object.entries(byDate)
    .map(([date, list]) => ({
      date,
      valence: list.reduce((s, c) => s + c.valence, 0) / list.length,
      energy: list.reduce((s, c) => s + c.energy, 0) / list.length,
      count: list.length,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
}
