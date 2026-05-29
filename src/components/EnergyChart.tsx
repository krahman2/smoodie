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
import { MOOD_BY_LABEL } from '../data/moods'
import { formatTime12, formatShortDate } from '../utils/date'
import type { CheckIn } from '../utils/storage'

type Range = 'today' | 'week' | 'month'

interface EnergyChartProps {
  checkIns: CheckIn[]
  range: Range
}

function buildChartData(checkIns: CheckIn[], range: Range) {
  const sorted = [...checkIns].sort((a, b) => a.timestamp.localeCompare(b.timestamp))

  if (range === 'today') {
    return sorted.map((c) => {
      const [h, m] = c.time.split(':').map(Number)
      return {
        ...c,
        xLabel: formatTime12(c.time),
        xValue: h + m / 60,
        energy: c.energy,
      }
    })
  }

  if (range === 'month') {
    const byDate: Record<string, CheckIn[]> = {}
    for (const c of sorted) {
      if (!byDate[c.date]) byDate[c.date] = []
      byDate[c.date].push(c)
    }
    return Object.entries(byDate).map(([date, list]) => ({
      date,
      xLabel: formatShortDate(date),
      xValue: date,
      energy: list.reduce((s, c) => s + c.energy, 0) / list.length,
      count: list.length,
    }))
  }

  return sorted.map((c) => ({
    ...c,
    xLabel: `${formatShortDate(c.date)} ${formatTime12(c.time)}`,
    xValue: c.timestamp,
    energy: c.energy,
  }))
}

export default function EnergyChart({ checkIns, range }: EnergyChartProps) {
  const data = buildChartData(checkIns, range)
  if (data.length === 0) return null

  return (
    <div className="rounded-3xl bg-white/70 p-4 shadow-sm">
      <p className="text-xs text-[#b08ba0] mb-2 text-center">Energy (how activated you felt)</p>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data as Record<string, unknown>[]} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#c4b5fd40" />
          <XAxis
            dataKey="xLabel"
            tick={{ fontSize: 9, fill: '#b08ba0' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 9, fill: '#b08ba0' }} tickLine={false} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const p = payload[0].payload as CheckIn & { xLabel: string }
              const mood = MOOD_BY_LABEL[p.moodLabel]
              return (
                <div className="rounded-xl bg-white px-3 py-2 shadow-lg text-xs border border-lavender/30">
                  <p>{p.xLabel}</p>
                  {mood && (
                    <div className="flex items-center gap-1.5">
                      <MoodIcon mood={mood} size={20} />
                      <span className="capitalize">{p.moodLabel} · energy {p.energy}</span>
                    </div>
                  )}
                </div>
              )
            }}
          />
          <Line type="monotone" dataKey="energy" stroke="#a78bfa" strokeWidth={2} dot={{ fill: '#c4b5fd', r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
