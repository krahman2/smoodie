import MoodIcon from './MoodIcon'
import { getTagById } from '../data/tagCategories'
import { formatTime12, formatTimestampDisplay } from '../utils/date'
import type { CheckIn } from '../utils/storage'

interface TodayTimelineProps {
  checkIns: CheckIn[]
  lastSavedAt?: string | null
}

export default function TodayTimeline({ checkIns, lastSavedAt }: TodayTimelineProps) {
  if (checkIns.length === 0) {
    return (
      <div className="rounded-3xl bg-white/60 p-6 text-center shadow-sm">
        <p className="text-sm text-[#9b8bab]">No check-ins yet today.</p>
        <p className="text-xs text-[#c4a8b5] mt-1">Your timeline will grow as you check in.</p>
      </div>
    )
  }

  const sorted = [...checkIns].sort((a, b) => a.timestamp.localeCompare(b.timestamp))
  const last = sorted[sorted.length - 1]

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-medium text-[#8b6b7a]">Today&apos;s timeline</h3>
        <span className="text-[10px] text-[#b08ba0]">
          {sorted.length} check-in{sorted.length !== 1 ? 's' : ''}
          {lastSavedAt ? ` · saved ${formatTimestampDisplay(lastSavedAt)}` : last ? ` · last ${formatTime12(last.time)}` : ''}
        </span>
      </div>

      <div className="relative pl-4 space-y-3">
        <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-blush-200 rounded-full" />
        {sorted.map((c) => {
          return (
            <div key={c.id} className="relative flex gap-3">
              <div className="absolute -left-2.5 top-3 w-3 h-3 rounded-full bg-blush-300 border-2 border-white shadow-sm z-10" />
              <div className="flex-1 ml-2">
                <div className="rounded-2xl bg-white/85 px-3 py-2.5 shadow-sm border border-blush-50">
                  <div className="flex items-start gap-2">
                    <MoodIcon mood={c.moodLabel} size={28} />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <span className="text-xs font-medium text-[#6b4f5a] capitalize">{c.moodLabel}</span>
                        <span className="text-[10px] text-[#b08ba0]">{formatTime12(c.time)}</span>
                      </div>
                      {c.note && (
                        <p className="text-xs text-[#9b8bab] mt-0.5 line-clamp-2">{c.note}</p>
                      )}
                      {c.tags.length > 0 && (
                        <p className="text-[10px] text-[#c4a8b5] mt-1 truncate">
                          {c.tags.map((id) => getTagById(id)?.label).filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
