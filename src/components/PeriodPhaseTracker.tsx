import { motion } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import { PERIOD_PHASES, PERIOD_SYMPTOMS, FLOW_LEVELS } from '../data/periodPhases'
import type { PeriodInfo } from '../utils/storage'

interface PeriodPhaseTrackerProps {
  value: PeriodInfo
  onChange: (value: PeriodInfo) => void
}

export default function PeriodPhaseTracker({ value, onChange }: PeriodPhaseTrackerProps) {
  const toggleSymptom = (symptom: string) => {
    const symptoms = value.symptoms.includes(symptom)
      ? value.symptoms.filter((s) => s !== symptom)
      : [...value.symptoms, symptom]
    onChange({ ...value, symptoms, enabled: true })
  }

  return (
    <div className="rounded-2xl bg-lavender/30 p-4 space-y-3">
      <p className="text-xs text-[#9b8bab]">Cycle phase (optional, gentle)</p>
      <div className="flex flex-wrap gap-1.5">
        {PERIOD_PHASES.map((phase) => (
          <button
            key={phase.id}
            type="button"
            onClick={() =>
              onChange({
                ...value,
                enabled: phase.id !== 'unsure',
                phase: phase.id,
              })
            }
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] transition-all ${
              value.phase === phase.id
                ? 'bg-lavender-dark/40 text-[#5b4d6a] ring-2 ring-lavender-dark/50'
                : 'bg-white/70 text-[#9b8bab]'
            }`}
          >
            <CozyIcon name={phase.icon} size={16} />
            <span>{phase.label}</span>
          </button>
        ))}
      </div>

      {value.phase && value.phase !== 'unsure' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          <div>
            <p className="text-xs text-[#9b8bab] mb-2">Flow</p>
            <div className="flex flex-wrap gap-1.5">
              {FLOW_LEVELS.map((flow) => (
                <button
                  key={flow}
                  type="button"
                  onClick={() => onChange({ ...value, flow: flow === 'none' ? null : flow })}
                  className={`rounded-full px-2.5 py-1 text-[11px] capitalize ${
                    (flow === 'none' && !value.flow) || value.flow === flow
                      ? 'bg-blush-200 text-[#8b4a6b]'
                      : 'bg-white/70 text-[#9b8bab]'
                  }`}
                >
                  {flow}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#9b8bab] mb-2">Symptoms</p>
            <div className="flex flex-wrap gap-1.5">
              {PERIOD_SYMPTOMS.map((symptom) => (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => toggleSymptom(symptom)}
                  className={`rounded-full px-2 py-1 text-[10px] capitalize ${
                    value.symptoms.includes(symptom)
                      ? 'bg-blush-200 text-[#8b4a6b]'
                      : 'bg-white/70 text-[#9b8bab]'
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={value.note}
            onChange={(e) => onChange({ ...value, note: e.target.value })}
            placeholder="Gentle note if you want..."
            rows={2}
            className="w-full rounded-xl bg-white/70 border border-blush-100 px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blush-200"
          />
        </motion.div>
      )}
    </div>
  )
}
