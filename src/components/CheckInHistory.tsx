import { useMemo, useState } from 'react'
import { MOOD_CATEGORIES } from '../data/moods'
import { TAG_CATEGORIES } from '../data/tagCategories'
import { PERIOD_PHASES } from '../data/periodPhases'
import { formatDisplayDate, groupByDate } from '../utils/date'
import { deleteCheckIn, type CheckIn } from '../utils/storage'
import CheckInCard from './CheckInCard'
import EmptyState from './EmptyState'

interface CheckInHistoryProps {
  checkIns: CheckIn[]
  onUpdate: () => void
  onGoToCheckIn?: () => void
}

export default function CheckInHistory({ checkIns, onUpdate, onGoToCheckIn }: CheckInHistoryProps) {
  const [categoryFilter, setCategoryFilter] = useState('')
  const [tagFilter, setTagFilter] = useState('')
  const [phaseFilter, setPhaseFilter] = useState('')
  const [rangeFilter, setRangeFilter] = useState<'all' | 'week' | 'month'>('all')

  const filtered = useMemo(() => {
    let list = [...checkIns].sort((a, b) => b.timestamp.localeCompare(a.timestamp))

    if (categoryFilter) list = list.filter((c) => c.moodCategory === categoryFilter)
    if (tagFilter) list = list.filter((c) => c.tags.includes(tagFilter) || c.plannedTags.includes(tagFilter))
    if (phaseFilter) list = list.filter((c) => c.period.phase === phaseFilter)

    if (rangeFilter === 'week') {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      const key = weekAgo.toISOString().split('T')[0]
      list = list.filter((c) => c.date >= key)
    } else if (rangeFilter === 'month') {
      const monthAgo = new Date()
      monthAgo.setDate(monthAgo.getDate() - 30)
      const key = monthAgo.toISOString().split('T')[0]
      list = list.filter((c) => c.date >= key)
    }

    return list
  }, [checkIns, categoryFilter, tagFilter, phaseFilter, rangeFilter])

  const grouped = useMemo(() => {
    const g = groupByDate(filtered)
    return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0]))
  }, [filtered])

  const handleDelete = (id: string) => {
    if (confirm('Remove this check-in?')) {
      deleteCheckIn(id)
      onUpdate()
    }
  }

  if (checkIns.length === 0) {
    return (
      <EmptyState
        icon="nav-home"
        title="No history yet"
        description="Every check-in will appear here, newest first."
        actionLabel="Start a check-in"
        onAction={onGoToCheckIn}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white/70 p-3 shadow-sm space-y-2">
        <p className="text-xs font-medium text-[#8b6b7a]">Filters</p>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'week', 'month'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRangeFilter(r)}
              className={`rounded-full px-2.5 py-1 text-[10px] capitalize ${
                rangeFilter === r ? 'bg-blush-200' : 'bg-blush-50 text-[#9b8bab]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="input-field text-xs w-full"
        >
          <option value="">All mood categories</option>
          {MOOD_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.description}</option>
          ))}
        </select>
        <select
          value={tagFilter}
          onChange={(e) => setTagFilter(e.target.value)}
          className="input-field text-xs w-full"
        >
          <option value="">All tags</option>
          {TAG_CATEGORIES.flatMap((cat) =>
            cat.tags.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            )),
          )}
        </select>
        <select
          value={phaseFilter}
          onChange={(e) => setPhaseFilter(e.target.value)}
          className="input-field text-xs w-full"
        >
          <option value="">All period phases</option>
          {PERIOD_PHASES.map((p) => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-center text-[#b08ba0]">{filtered.length} check-ins</p>

      <div className="space-y-5">
        {grouped.map(([date, items]) => (
          <section key={date}>
            <h4 className="text-xs font-semibold text-[#b08ba0] uppercase tracking-wide mb-2 px-1 sticky top-0 bg-blush-50/90 py-1 rounded-lg backdrop-blur-sm">
              {formatDisplayDate(date)}
            </h4>
            <div className="space-y-2">
              {[...items]
                .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
                .map((c) => (
                  <CheckInCard key={c.id} checkIn={c} onDelete={handleDelete} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
