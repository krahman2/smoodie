import { MOOD_CATEGORIES } from '../data/moods'
import { formatCheckInHighlight, formatTagList, type DailySummary } from '../utils/analytics'
import { formatDisplayDate } from '../utils/date'
import type { CheckIn } from '../utils/storage'
import CheckInCard from './CheckInCard'

interface DaySummaryPanelProps {
  summary: DailySummary
  checkIns: CheckIn[]
}

export default function DaySummaryPanel({ summary, checkIns }: DaySummaryPanelProps) {
  const catLabel = MOOD_CATEGORIES.find((c) => c.id === summary.dominantCategory)?.description ?? summary.dominantCategory

  return (
    <div className="rounded-3xl bg-white/85 p-4 shadow-sm space-y-4 border border-blush-100">
      <div>
        <h4 className="text-sm font-medium text-[#6b4f5a]">{formatDisplayDate(summary.date)}</h4>
        <p className="text-xs text-[#9b8bab] mt-1">{summary.checkInCount} check-in{summary.checkInCount !== 1 ? 's' : ''}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-blush-50 p-2.5">
          <p className="text-[#b08ba0]">Average mood</p>
          <p className="font-medium text-[#6b4f5a] capitalize">{summary.valenceLabel}</p>
          <p className="text-[10px] text-[#c4a8b5]">valence {summary.averageValence}</p>
        </div>
        <div className="rounded-xl bg-lavender/30 p-2.5">
          <p className="text-[#b08ba0]">Energy</p>
          <p className="font-medium text-[#6b4f5a]">{summary.averageEnergy}/5 avg</p>
        </div>
      </div>

      {summary.lowest && (
        <p className="text-xs text-[#9b8bab]">
          <span className="text-[#b08ba0]">Lowest: </span>
          {formatCheckInHighlight(summary.lowest)}
        </p>
      )}
      {summary.highest && (
        <p className="text-xs text-[#9b8bab]">
          <span className="text-[#b08ba0]">Highest: </span>
          {formatCheckInHighlight(summary.highest)}
        </p>
      )}
      <p className="text-xs text-[#9b8bab]">
        <span className="text-[#b08ba0]">Dominant: </span>
        {catLabel}
      </p>
      {summary.topTags.length > 0 && (
        <p className="text-xs text-[#9b8bab]">
          <span className="text-[#b08ba0]">Common tags: </span>
          {formatTagList(summary.topTags)}
        </p>
      )}

      <div className="space-y-2 pt-2 border-t border-blush-50">
        <p className="text-[10px] font-medium text-[#b08ba0] uppercase">All check-ins</p>
        {checkIns.map((c) => (
          <CheckInCard key={c.id} checkIn={c} compact />
        ))}
      </div>
    </div>
  )
}
