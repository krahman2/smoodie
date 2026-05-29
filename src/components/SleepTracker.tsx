import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'
import type { SleepInfo } from '../utils/storage'

const QUALITIES: { id: string; label: string; icon: IconName }[] = [
  { id: 'bad', label: 'bad', icon: 'sleep-bad' },
  { id: 'okay', label: 'okay', icon: 'sleep-okay' },
  { id: 'good', label: 'good', icon: 'sleep-good' },
  { id: 'great', label: 'great', icon: 'sleep-great' },
]

interface SleepTrackerProps {
  value: SleepInfo
  onChange: (value: SleepInfo) => void
}

export default function SleepTracker({ value, onChange }: SleepTrackerProps) {
  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs text-[#9b8bab] mb-1 block">Hours slept (optional)</label>
        <input
          type="number"
          min={0}
          max={24}
          step={0.5}
          value={value.hours ?? ''}
          onChange={(e) =>
            onChange({
              ...value,
              hours: e.target.value === '' ? null : parseFloat(e.target.value),
            })
          }
          placeholder="e.g. 7"
          className="input-field w-24"
        />
      </div>
      <div>
        <p className="text-xs text-[#9b8bab] mb-2">Sleep quality</p>
        <div className="flex flex-wrap gap-2">
          {QUALITIES.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onChange({ ...value, quality: q.id })}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs ${
                value.quality === q.id
                  ? 'bg-blush-200 ring-2 ring-blush-300'
                  : 'bg-white/80 text-[#9b7b8a]'
              }`}
            >
              <CozyIcon name={q.icon} size={18} />
              <span>{q.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
