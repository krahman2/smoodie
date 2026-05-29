import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import NuancedMoodPicker from './NuancedMoodPicker'
import CategorizedTagPicker from './CategorizedTagPicker'
import PlannedTagPicker from './PlannedTagPicker'
import PeriodPhaseTracker from './PeriodPhaseTracker'
import SleepTracker from './SleepTracker'
import SupportNeedPicker from './SupportNeedPicker'
import CollapsibleSection from './CollapsibleSection'
import CuteMascot from './CuteMascot'
import BadDayMode from './BadDayMode'
import StreakCard from './StreakCard'
import TodayTimeline from './TodayTimeline'
import CozyIcon from '../icons/CozyIcon'
import { MoodReaction } from './FloatingDecorations'
import { type Mood } from '../data/moods'
import { formatTimestampDisplay, getTimeOfDayLabel } from '../utils/date'
import {
  createCheckInFromMood,
  saveCheckIn,
  emptyPeriod,
  emptySleep,
  type AppSettings,
  type Memory,
  type CheckIn,
} from '../utils/storage'

const NOTE_PLACEHOLDERS = [
  'Want to tell me why?',
  'Anything on your mind right now?',
  'Write a tiny note if you want.',
  'This moment feels like…',
]

interface DailyCheckInProps {
  settings: AppSettings
  todayCheckIns: CheckIn[]
  memories: Memory[]
  onSave: () => void
  onGoToMemories?: () => void
}

export default function DailyCheckIn({
  settings,
  todayCheckIns,
  memories,
  onSave,
  onGoToMemories,
}: DailyCheckInProps) {
  const [mood, setMood] = useState<Mood | null>(null)
  const [note, setNote] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [plannedTags, setPlannedTags] = useState<string[]>([])
  const [supportNeed, setSupportNeed] = useState('')
  const [period, setPeriod] = useState(emptyPeriod)
  const [sleep, setSleep] = useState(emptySleep)
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState('')
  const [showReaction, setShowReaction] = useState(false)
  const noteRef = useRef<HTMLTextAreaElement>(null)

  const [placeholder] = useState(
    () => NOTE_PLACEHOLDERS[Math.floor(Math.random() * NOTE_PLACEHOLDERS.length)],
  )

  const handleMoodSelect = (selected: Mood) => {
    setMood(selected)
    setShowReaction(true)
    setTimeout(() => setShowReaction(false), 2500)
  }

  const resetForm = () => {
    setMood(null)
    setNote('')
    setTags([])
    setPlannedTags([])
    setSupportNeed('')
    setPeriod(emptyPeriod)
    setSleep(emptySleep)
  }

  const handleSave = () => {
    if (!mood) return

    const checkIn = createCheckInFromMood(mood, {
      note,
      tags,
      plannedTags,
      supportNeed: settings.enableSupportNeed ? supportNeed : '',
      period: settings.enablePeriodTracker
        ? { ...period, enabled: !!period.phase }
        : emptyPeriod,
      sleep: settings.enableSleepTracker ? sleep : emptySleep,
    })

    if (sleep.quality === 'bad' && !tags.includes('slept-badly')) {
      checkIn.tags = [...checkIn.tags, 'slept-badly']
    }

    saveCheckIn(checkIn)
    setSavedAt(checkIn.timestamp)
    setSaveMessage(mood.afterSaveMessage)
    resetForm()
    onSave()
  }

  const focusNote = () => {
    noteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    noteRef.current?.focus()
  }

  const displayValence = mood?.valence ?? 0
  const hasAdvanced =
    settings.enablePeriodTracker ||
    settings.enableSupportNeed ||
    settings.enableSleepTracker

  return (
    <div className="space-y-3">
      <StreakCard />

      {savedAt && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-blush-50 px-4 py-3 text-center border border-blush-100"
        >
          <p className="text-xs text-[#b08ba0]">
            Checked in at {formatTimestampDisplay(savedAt)}
          </p>
          <p className="text-sm text-[#8b6b7a] mt-1">{saveMessage}</p>
          <p className="text-[10px] text-[#c4a8b5] mt-1">
            {getTimeOfDayLabel(new Date(savedAt).toTimeString().slice(0, 5))}
          </p>
        </motion.div>
      )}

      {/* Step 1: Mood */}
      <div className="rounded-3xl bg-white/80 backdrop-blur-sm p-4 shadow-sm border border-white/90">
        <div className="text-center mb-3">
          <CuteMascot mascotStyle={settings.mascotStyle} valence={displayValence} size="sm" />
          <h2 className="text-base font-medium text-[#6b4f5a] mt-2 flex items-center justify-center gap-1.5">
            Hi {settings.herName}
            <CozyIcon name="heart" size={18} />
          </h2>
          <p className="text-sm text-[#9b8bab] mt-0.5">How are you feeling right now?</p>
          {todayCheckIns.length > 0 && (
            <p className="text-[10px] text-[#c4a8b5] mt-1">
              {todayCheckIns.length} today — add more anytime
            </p>
          )}
        </div>
        <NuancedMoodPicker selected={mood?.label ?? null} onSelect={handleMoodSelect} />
        <AnimatePresence>
          {mood && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-xs text-[#b08ba0] mt-3 italic px-2"
            >
              {mood.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {mood && mood.valence <= -4 && (
        <BadDayMode memories={memories} onFocusNote={focusNote} onGoToMemories={onGoToMemories} />
      )}

      {/* Steps 2–4: Quick check-in */}
      {mood && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white/80 p-4 shadow-sm border border-white/90 space-y-4"
        >
          <div>
            <label className="text-xs font-medium text-[#8b6b7a] mb-1.5 block">
              Optional note
            </label>
            <textarea
              ref={noteRef}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={placeholder}
              rows={2}
              className="w-full rounded-2xl bg-blush-50/60 border border-blush-100/80 px-3 py-2.5 text-sm text-[#6b4f5a] placeholder:text-[#c4a8b5] resize-none focus:outline-none focus:ring-2 focus:ring-blush-200"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#8b6b7a] mb-2 block">
              What happened? <span className="font-normal text-[#c4a8b5]">optional</span>
            </label>
            <CategorizedTagPicker selected={tags} onChange={setTags} />
          </div>

          {hasAdvanced && (
            <CollapsibleSection
              title="More details"
              subtitle="Plans, sleep, cycle, support — all optional"
              defaultOpen={false}
            >
              <div className="space-y-5 pt-1">
                <div>
                  <p className="text-xs font-medium text-[#8b6b7a] mb-2">What&apos;s coming up?</p>
                  <PlannedTagPicker selected={plannedTags} onChange={setPlannedTags} />
                </div>
                {settings.enableSleepTracker && (
                  <div>
                    <p className="text-xs font-medium text-[#8b6b7a] mb-2">Sleep</p>
                    <SleepTracker value={sleep} onChange={setSleep} />
                  </div>
                )}
                {settings.enableSupportNeed && (
                  <div>
                    <p className="text-xs font-medium text-[#8b6b7a] mb-2">What would help?</p>
                    <SupportNeedPicker selected={supportNeed} onChange={setSupportNeed} />
                  </div>
                )}
                {settings.enablePeriodTracker && (
                  <div>
                    <p className="text-xs font-medium text-[#8b6b7a] mb-2">Cycle log</p>
                    <PeriodPhaseTracker value={period} onChange={setPeriod} />
                  </div>
                )}
              </div>
            </CollapsibleSection>
          )}

          <button
            type="button"
            onClick={handleSave}
            className="w-full rounded-2xl bg-gradient-to-r from-blush-300 to-blush-400 text-white py-3.5 text-sm font-semibold shadow-md active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <CozyIcon name="heart" size={18} />
            Save check-in
          </button>
        </motion.div>
      )}

      {todayCheckIns.length > 0 && (
        <TodayTimeline checkIns={todayCheckIns} lastSavedAt={savedAt} />
      )}

      {showReaction && mood && <MoodReaction valence={mood.valence} energy={mood.energy} />}
    </div>
  )
}
