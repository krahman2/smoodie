import { useMemo, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import MoodIcon from './MoodIcon'
import TagIcon from './TagIcon'
import { MOOD_BY_LABEL } from '../data/moods'
import { getTagById } from '../data/tagCategories'
import {
  formatDateKey,
  formatTime12,
  formatShortDate,
  getWeekStart,
  getWeekEnd,
  getMonthStart,
  getMonthEnd,
} from '../utils/date'
import type { CheckIn } from '../utils/storage'
import EmptyState from './EmptyState'
import EnergyChart from './EnergyChart'

type Range = 'today' | 'week' | 'month'

interface MoodChartProps {
  checkIns: CheckIn[]
  onGoToCheckIn?: () => void
}

function filterByRange(checkIns: CheckIn[], range: Range): CheckIn[] {
  const today = formatDateKey()
  if (range === 'today') return checkIns.filter((c) => c.date === today)
  if (range === 'week') {
    const start = getWeekStart()
    const end = getWeekEnd()
    return checkIns.filter((c) => c.date >= start && c.date <= end)
  }
  const start = getMonthStart()
  const end = getMonthEnd()
  return checkIns.filter((c) => c.date >= start && c.date <= end)
}

function buildValenceData(checkIns: CheckIn[], range: Range) {
  const sorted = [...checkIns].sort((a, b) => a.timestamp.localeCompare(b.timestamp))

  if (range === 'today') {
    return sorted.map((c) => {
      const [h, m] = c.time.split(':').map(Number)
      return {
        ...c,
        xLabel: formatTime12(c.time),
        valence: c.valence,
        plotX: h + m / 60,
      }
    })
  }

  if (range === 'month') {
    const byDate: Record<string, CheckIn[]> = {}
    for (const c of sorted) {
      if (!byDate[c.date]) byDate[c.date] = []
      byDate[c.date].push(c)
    }
    return Object.entries(byDate)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, list]) => ({
        date,
        xLabel: formatShortDate(date),
        valence: list.reduce((s, c) => s + c.valence, 0) / list.length,
        count: list.length,
        moodLabel: 'daily avg',
        note: '',
        tags: [] as string[],
        energy: list.reduce((s, c) => s + c.energy, 0) / list.length,
        time: '',
      }))
  }

  return sorted.map((c) => ({
    ...c,
    xLabel: `${formatShortDate(c.date)} ${formatTime12(c.time)}`,
    valence: c.valence,
  }))
}

function ValenceTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: CheckIn & { xLabel: string } }> }) {
  if (!active || !payload?.length) return null
  const p = payload[0].payload
  const mood = MOOD_BY_LABEL[p.moodLabel]
  const tags = (p.tags ?? []).map((id) => getTagById(id)).filter(Boolean)

  return (
    <div className="rounded-2xl bg-white/95 px-3 py-2 shadow-lg border border-blush-100 text-left max-w-[200px]">
      <p className="text-[10px] text-[#b08ba0]">{p.xLabel}</p>
      {mood && (
        <div className="flex items-center gap-2 mt-0.5">
          <MoodIcon mood={mood} size={24} />
          <span className="text-sm font-medium text-[#6b4f5a] capitalize">{p.moodLabel}</span>
        </div>
      )}
      <p className="text-[10px] text-[#c4a8b5]">valence {p.valence} · energy {p.energy}</p>
      {p.note && <p className="text-xs text-[#9b8bab] mt-1 line-clamp-2">{p.note}</p>}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {tags.map((t) => (
            <span key={t!.id} className="inline-flex items-center gap-0.5 text-[10px] text-[#b08ba0]">
              <TagIcon tagId={t!.id} size={12} /> {t!.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function MoodChart({ checkIns, onGoToCheckIn }: MoodChartProps) {
  const [range, setRange] = useState<Range>('week')
  const filtered = useMemo(() => filterByRange(checkIns, range), [checkIns, range])
  const data = useMemo(() => buildValenceData(filtered, range), [filtered, range])

  if (checkIns.length === 0) {
    return (
      <EmptyState
        icon="empty-chart"
        title="No moods logged yet"
        description="Check in whenever you want — your graph will show how valence and energy shift across the day, week, and month."
        actionLabel="Go to check-in"
        onAction={onGoToCheckIn}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-2">
        {(['today', 'week', 'month'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition-all ${
              range === r ? 'bg-blush-300 text-white' : 'bg-white/70 text-[#9b7b8a]'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <p className="text-xs text-center text-[#b08ba0]">
        {filtered.length} check-in{filtered.length !== 1 ? 's' : ''} · valence from -5 to +5
      </p>

      {data.length === 0 ? (
        <div className="rounded-3xl bg-white/70 p-8 text-center text-sm text-[#9b8bab]">
          No check-ins for this period yet.
        </div>
      ) : (
        <>
          <div className="rounded-3xl bg-white/70 p-4 shadow-sm">
            <p className="text-xs text-[#b08ba0] mb-2 text-center">Valence (how good or heavy it felt)</p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={data as Record<string, unknown>[]} margin={{ top: 10, right: 10, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#fecdd940" />
                <XAxis
                  dataKey="xLabel"
                  tick={{ fontSize: 9, fill: '#b08ba0' }}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  domain={[-5, 5]}
                  ticks={[-5, -3, 0, 3, 5]}
                  tick={{ fontSize: 9, fill: '#b08ba0' }}
                  tickLine={false}
                />
                <Tooltip content={<ValenceTooltip />} />
                <Line
                  type="monotone"
                  dataKey="valence"
                  stroke="#f472b6"
                  strokeWidth={2.5}
                  dot={{ fill: '#fb7185', stroke: '#fff', strokeWidth: 2, r: range === 'today' ? 6 : 4 }}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <EnergyChart checkIns={filtered} range={range} />
        </>
      )}
    </div>
  )
}
