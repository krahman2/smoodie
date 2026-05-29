import { useState } from 'react'
import type { ReminderSlot } from '../data/reminderMessages'
import { enableReminders, sendTestNotification, startReminderScheduler, stopReminderScheduler } from '../utils/notifications'
import { getSettings, saveSettings } from '../utils/storage'

interface ReminderSettingsProps {
  onUpdate: () => void
}

export default function ReminderSettings({ onUpdate }: ReminderSettingsProps) {
  const settings = getSettings()
  const [reminders, setReminders] = useState<ReminderSlot[]>(settings.reminders)
  const [enabled, setEnabled] = useState(settings.remindersEnabled)
  const [status, setStatus] = useState<string | null>(null)

  const updateSlot = (id: string, patch: Partial<ReminderSlot>) => {
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  const save = async () => {
    const next = { ...settings, reminders, remindersEnabled: enabled }
    saveSettings(next)
    if (enabled) {
      const ok = await enableReminders(reminders)
      setStatus(ok ? 'Reminders enabled with gentle nudges.' : 'Allow notifications in your browser to enable reminders.')
      if (ok) startReminderScheduler()
    } else {
      stopReminderScheduler()
      setStatus('Reminders turned off.')
    }
    onUpdate()
  }

  const testNotification = async () => {
    const ok = await sendTestNotification()
    setStatus(ok ? 'Test notification sent!' : 'Allow notifications in your browser first.')
  }

  return (
    <div className="rounded-3xl bg-white/70 p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-[#6b4f5a]">Soft reminders</h3>
          <p className="text-[10px] text-[#b08ba0]">Never guilt-based — just gentle check-in nudges</p>
        </div>
        <button
          type="button"
          onClick={() => setEnabled(!enabled)}
          className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-blush-300' : 'bg-[#e8dde3]'}`}
        >
          <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${enabled ? 'translate-x-5' : ''}`} />
        </button>
      </div>

      {enabled && (
        <div className="space-y-2">
          {reminders.map((slot) => (
            <div key={slot.id} className="flex items-center gap-2 rounded-xl bg-blush-50/50 px-3 py-2">
              <input
                type="checkbox"
                checked={slot.enabled}
                onChange={(e) => updateSlot(slot.id, { enabled: e.target.checked })}
                className="rounded accent-pink-400"
              />
              <span className="text-xs text-[#7c6b8a] flex-1">{slot.label}</span>
              <input
                type="time"
                value={slot.time}
                onChange={(e) => updateSlot(slot.id, { time: e.target.value })}
                className="text-xs rounded-lg border border-blush-100 px-2 py-1 bg-white"
              />
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={save}
        className="w-full rounded-xl bg-blush-200 text-[#8b4a6b] py-2 text-xs font-medium"
      >
        Save reminder settings
      </button>
      <button
        type="button"
        onClick={testNotification}
        className="w-full rounded-xl bg-blush-50 text-[#9b8bab] py-2 text-xs font-medium"
      >
        Send test notification
      </button>
      {status && <p className="text-[10px] text-center text-[#9b8bab]">{status}</p>}
    </div>
  )
}
