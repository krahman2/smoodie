import { useState } from 'react'
import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'
import { clearAllData, saveSettings, type AppSettings } from '../utils/storage'
import ReminderSettings from './ReminderSettings'

interface SettingsPanelProps {
  settings: AppSettings
  onUpdate: (settings: AppSettings) => void
  onDataCleared: () => void
}

const MASCOT_OPTIONS: { value: AppSettings['mascotStyle']; label: string; icon: IconName }[] = [
  { value: 'cats', label: 'Cute cats', icon: 'mascot-cat' },
  { value: 'bunny', label: 'Bunny', icon: 'mascot-bunny' },
  { value: 'bear', label: 'Teddy bear', icon: 'mascot-bear' },
  { value: 'cloud', label: 'Sleepy cloud', icon: 'mascot-cloud' },
  { value: 'flowers', label: 'Flowers', icon: 'mascot-flower' },
  { value: 'stars', label: 'Stars & moon', icon: 'mascot-star' },
  { value: 'mixed', label: 'Mixed cute things', icon: 'heart' },
]

export default function SettingsPanel({ settings, onUpdate, onDataCleared }: SettingsPanelProps) {
  const [confirmClear, setConfirmClear] = useState(false)

  const update = (partial: Partial<AppSettings>) => {
    const next = { ...settings, ...partial }
    saveSettings(next)
    onUpdate(next)
  }

  const handleClearData = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    clearAllData()
    setConfirmClear(false)
    onDataCleared()
  }

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white/70 p-4 shadow-sm space-y-3">
        <h3 className="text-sm font-medium text-[#6b4f5a] flex items-center gap-2">
          <CozyIcon name="heart" size={20} /> Personalization
        </h3>
        <Field label="Your name">
          <input
            type="text"
            value={settings.herName}
            onChange={(e) => update({ herName: e.target.value })}
            className="input-field"
            placeholder="love"
          />
        </Field>
      </div>

      <div className="rounded-3xl bg-white/70 p-4 shadow-sm space-y-3">
        <h3 className="text-sm font-medium text-[#6b4f5a]">Features</h3>
        <Toggle
          label="Period tracker"
          checked={settings.enablePeriodTracker}
          onChange={(v) => update({ enablePeriodTracker: v })}
        />
        <Toggle
          label="Memory jar"
          checked={settings.enableMemoryJar}
          onChange={(v) => update({ enableMemoryJar: v })}
        />
        <Toggle
          label="Support need section"
          checked={settings.enableSupportNeed}
          onChange={(v) => update({ enableSupportNeed: v })}
        />
        <Toggle
          label="Sleep tracking"
          checked={settings.enableSleepTracker}
          onChange={(v) => update({ enableSleepTracker: v })}
        />
      </div>

      <ReminderSettings onUpdate={onDataCleared} />

      <div className="rounded-3xl bg-white/70 p-4 shadow-sm space-y-3">
        <h3 className="text-sm font-medium text-[#6b4f5a]">Mascot style</h3>
        <div className="grid grid-cols-2 gap-2">
          {MASCOT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => update({ mascotStyle: opt.value })}
              className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-left text-xs transition-all ${
                settings.mascotStyle === opt.value
                  ? 'bg-blush-200 ring-2 ring-blush-300'
                  : 'bg-blush-50/50 hover:bg-blush-50'
              }`}
            >
              <CozyIcon name={opt.icon} size={28} />
              <span className="text-[#7c6b8a]">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/70 p-4 shadow-sm">
        <h3 className="text-sm font-medium text-[#6b4f5a] mb-2">Data</h3>
        <p className="text-xs text-[#9b8bab] mb-3">
          Everything stays on this device only.
        </p>
        <button
          type="button"
          onClick={handleClearData}
          className={`w-full rounded-2xl py-2.5 text-sm font-medium transition-colors ${
            confirmClear
              ? 'bg-red-100 text-red-600 ring-2 ring-red-200'
              : 'bg-blush-50 text-[#9b8bab] hover:bg-blush-100'
          }`}
        >
          {confirmClear ? 'Tap again to clear all data' : 'Clear all check-ins & memories'}
        </button>
        {confirmClear && (
          <button
            type="button"
            onClick={() => setConfirmClear(false)}
            className="w-full mt-2 text-xs text-[#b08ba0]"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs text-[#9b8bab] mb-1 block">{label}</label>
      {children}
    </div>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-[#7c6b8a]">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          checked ? 'bg-blush-300' : 'bg-[#e8dde3]'
        }`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : ''
          }`}
        />
      </button>
    </div>
  )
}
