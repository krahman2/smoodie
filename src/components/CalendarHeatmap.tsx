import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { valenceToColor } from '../data/moods'
import { getDaysInMonth, getMonthName } from '../utils/date'
import { calculateDailySummaryForDate } from '../utils/storage'
import type { CheckIn } from '../utils/storage'
import DaySummaryPanel from './DaySummaryPanel'
import EmptyState from './EmptyState'

interface CalendarHeatmapProps {
  checkIns: CheckIn[]
  onGoToCheckIn?: () => void
}

export default function CalendarHeatmap({ checkIns, onGoToCheckIn }: CalendarHeatmapProps) {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const byDate = useMemo(() => {
    const map: Record<string, CheckIn[]> = {}
    for (const c of checkIns) {
      if (!map[c.date]) map[c.date] = []
      map[c.date].push(c)
    }
    return map
  }, [checkIns])

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = new Date(year, month, 1).getDay()
  const selectedSummary = selectedDate ? calculateDailySummaryForDate(selectedDate) : null
  const selectedCheckIns = selectedDate ? (byDate[selectedDate] ?? []) : []

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear(year - 1)
    } else setMonth(month - 1)
    setSelectedDate(null)
  }

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear(year + 1)
    } else setMonth(month + 1)
    setSelectedDate(null)
  }

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  if (checkIns.length === 0) {
    return (
      <EmptyState
        icon="empty-calendar"
        title="Your calendar is waiting"
        description="Each day you check in gets a color based on average valence. More check-ins = richer detail when you tap a day."
        actionLabel="Check in now"
        onAction={onGoToCheckIn}
      />
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-center text-[#b08ba0] px-2">
        Square color = average valence · dot size = number of check-ins
      </p>

      <div className="rounded-3xl bg-white/70 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button type="button" onClick={prevMonth} className="rounded-full w-8 h-8 bg-blush-100 text-[#8b6b7a]">←</button>
          <h3 className="text-sm font-medium text-[#6b4f5a]">{getMonthName(month)} {year}</h3>
          <button type="button" onClick={nextMonth} className="rounded-full w-8 h-8 bg-blush-100 text-[#8b6b7a]">→</button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-1">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div key={d} className="text-center text-[10px] text-[#b08ba0] font-medium py-1">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <div key={`e-${i}`} />
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            const dayList = byDate[dateStr]
            const summary = dayList ? calculateDailySummaryForDate(dateStr) : null
            const bg = summary ? valenceToColor(summary.averageValence) : '#f5f0f2'
            const count = dayList?.length ?? 0
            const isSelected = selectedDate === dateStr
            const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`

            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setSelectedDate(dateStr)}
                className={`aspect-square rounded-lg text-[10px] font-medium relative flex items-center justify-center transition-all ${
                  isSelected ? 'ring-2 ring-blush-400 scale-110' : 'hover:scale-105'
                } ${dateStr === todayStr ? 'ring-1 ring-blush-300' : ''}`}
                style={{
                  backgroundColor: bg,
                  color: summary ? '#6b4f5a' : '#c4b0ba',
                  boxShadow: summary && summary.averageEnergy >= 4 ? `inset 0 0 0 2px ${valenceToColor(summary.averageValence)}88` : undefined,
                }}
              >
                {day}
                {count > 0 && (
                  <span
                    className="absolute bottom-0.5 right-0.5 rounded-full bg-white/90 text-[8px] min-w-[12px] h-3 flex items-center justify-center text-[#8b6b7a] px-0.5"
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-4 pt-3 border-t border-blush-50 text-[9px] text-[#b08ba0]">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: valenceToColor(-4) }} /> heavy</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: valenceToColor(0) }} /> neutral</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm" style={{ background: valenceToColor(4) }} /> positive</span>
        </div>
      </div>

      <AnimatePresence>
        {selectedDate && selectedSummary && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <DaySummaryPanel summary={selectedSummary} checkIns={selectedCheckIns} />
          </motion.div>
        )}
        {selectedDate && !selectedSummary && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-3xl bg-white/60 p-4 text-center">
            <p className="text-sm text-[#9b8bab]">No check-ins this day — that&apos;s okay.</p>
            {onGoToCheckIn && selectedDate === `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}` && (
              <button type="button" onClick={onGoToCheckIn} className="mt-2 text-xs text-blush-400">Check in for today</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
