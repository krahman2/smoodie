import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MoodIcon from './MoodIcon'
import TagIcon from './TagIcon'
import { getTagById } from '../data/tagCategories'
import { formatTime12, getTimeOfDayLabel } from '../utils/date'
import type { CheckIn } from '../utils/storage'

interface CheckInCardProps {
  checkIn: CheckIn
  compact?: boolean
  onDelete?: (id: string) => void
}

export default function CheckInCard({ checkIn, compact = false, onDelete }: CheckInCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="rounded-2xl bg-white/85 shadow-sm border border-blush-50 overflow-hidden">
      <button
        type="button"
        onClick={() => !compact && setExpanded(!expanded)}
        className="w-full text-left px-4 py-3 flex gap-3 items-start"
      >
        <div className="shrink-0">
          <MoodIcon mood={checkIn.moodLabel} size={36} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-medium text-[#6b4f5a] capitalize">{checkIn.moodLabel}</p>
            <span className="text-xs text-[#b08ba0] shrink-0">{formatTime12(checkIn.time)}</span>
          </div>
          <p className="text-[10px] text-[#c4a8b5] capitalize">{checkIn.moodCategory.replace('-', ' ')}</p>
          {checkIn.note && (
            <p className={`text-xs text-[#9b8bab] mt-1 ${compact ? 'line-clamp-1' : ''}`}>
              {checkIn.note}
            </p>
          )}
          {!compact && checkIn.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {checkIn.tags.slice(0, 4).map((id) => {
                const t = getTagById(id)
                return t ? (
                  <span key={id} className="inline-flex items-center gap-0.5 text-[10px] bg-blush-50 rounded-full px-1.5 py-0.5">
                    <TagIcon tagId={id} size={12} /> {t.label}
                  </span>
                ) : null
              })}
            </div>
          )}
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-3 border-t border-blush-50 text-xs text-[#9b8bab] space-y-2"
          >
            <p>{getTimeOfDayLabel(checkIn.time)}</p>
            <p>Valence: {checkIn.valence} · Energy: {checkIn.energy}</p>
            {checkIn.plannedTags.length > 0 && (
              <p>Planned: {checkIn.plannedTags.map((id) => getTagById(id)?.label ?? id).join(', ')}</p>
            )}
            {checkIn.sleep.quality && (
              <p>Sleep: {checkIn.sleep.hours ?? '?'}h · {checkIn.sleep.quality}</p>
            )}
            {checkIn.supportNeed && <p className="capitalize">Support: {checkIn.supportNeed}</p>}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(checkIn.id)}
                className="text-[10px] text-[#d4a8b8] hover:text-red-400"
              >
                Remove this check-in
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
