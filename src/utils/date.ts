export function formatDateKey(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function formatTimeKey(date: Date = new Date()): string {
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${h}:${min}`
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function formatTime12(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(m).padStart(2, '0')} ${period}`
}

export function formatTimestampDisplay(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export function getTimeOfDayLabel(time: string): string {
  const h = parseInt(time.split(':')[0], 10)
  if (h < 6) return 'Late night check-in'
  if (h < 12) return 'Morning check-in'
  if (h < 17) return 'Afternoon check-in'
  if (h < 21) return 'Evening check-in'
  return 'Night check-in'
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function getMonthName(month: number): string {
  return new Date(2000, month, 1).toLocaleDateString('en-US', { month: 'long' })
}

export function getDateRangeDays(start: string, end: string): string[] {
  const days: string[] = []
  const cur = new Date(start + 'T12:00:00')
  const last = new Date(end + 'T12:00:00')
  while (cur <= last) {
    days.push(formatDateKey(cur))
    cur.setDate(cur.getDate() + 1)
  }
  return days
}

export function getWeekStart(date: Date = new Date()): string {
  const d = new Date(date)
  const day = d.getDay()
  d.setDate(d.getDate() - day)
  return formatDateKey(d)
}

export function getWeekEnd(date: Date = new Date()): string {
  const d = new Date(date)
  const day = d.getDay()
  d.setDate(d.getDate() + (6 - day))
  return formatDateKey(d)
}

export function getMonthStart(date: Date = new Date()): string {
  return formatDateKey(new Date(date.getFullYear(), date.getMonth(), 1))
}

export function getMonthEnd(date: Date = new Date()): string {
  return formatDateKey(new Date(date.getFullYear(), date.getMonth() + 1, 0))
}

export function isToday(dateStr: string): boolean {
  return dateStr === formatDateKey()
}

export function groupByDate<T extends { date: string }>(items: T[]): Record<string, T[]> {
  const groups: Record<string, T[]> = {}
  for (const item of items) {
    if (!groups[item.date]) groups[item.date] = []
    groups[item.date].push(item)
  }
  return groups
}
