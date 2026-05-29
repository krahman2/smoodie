import { useState, useEffect, useCallback } from 'react'
import FloatingDecorations from './components/FloatingDecorations'
import DailyCheckIn from './components/DailyCheckIn'
import MoodChart from './components/MoodChart'
import CalendarHeatmap from './components/CalendarHeatmap'
import CheckInHistory from './components/CheckInHistory'
import MemoryJar from './components/MemoryJar'
import SettingsPanel from './components/SettingsPanel'
import CozyIcon from './icons/CozyIcon'
import type { IconName } from './icons/iconTypes'
import {
  getCheckIns,
  getTodayCheckIns,
  getMemories,
  getSettings,
  runStorageMigration,
  type AppSettings,
  type CheckIn,
  type Memory,
} from './utils/storage'

type Tab = 'home' | 'graph' | 'calendar' | 'history' | 'memories' | 'settings'

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Check-in', icon: 'nav-home' },
  { id: 'graph', label: 'Graph', icon: 'nav-graph' },
  { id: 'calendar', label: 'Calendar', icon: 'nav-calendar' },
  { id: 'history', label: 'History', icon: 'note' },
  { id: 'memories', label: 'Jar', icon: 'nav-jar' },
  { id: 'settings', label: 'Settings', icon: 'nav-settings' },
]

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [checkIns, setCheckIns] = useState<CheckIn[]>([])
  const [todayCheckIns, setTodayCheckIns] = useState<CheckIn[]>([])
  const [memories, setMemories] = useState<Memory[]>([])
  const [settings, setSettings] = useState<AppSettings>(getSettings())

  const refresh = useCallback(() => {
    setCheckIns(getCheckIns())
    setTodayCheckIns(getTodayCheckIns())
    setMemories(getMemories())
    setSettings(getSettings())
  }, [])

  useEffect(() => {
    runStorageMigration()
    refresh()
  }, [refresh])

  useEffect(() => {
    if (tab === 'memories' && !settings.enableMemoryJar) setTab('home')
  }, [settings.enableMemoryJar, tab])

  const goHome = () => setTab('home')

  const pageTitles: Record<Tab, string> = {
    home: 'Smoodie',
    graph: 'Mood over time',
    calendar: 'Your month in colors',
    history: 'Check-in history',
    memories: 'Memory Jar',
    settings: 'Settings',
  }

  const visibleTabs = TABS.filter((t) => t.id !== 'memories' || settings.enableMemoryJar)

  return (
    <div className="relative min-h-dvh pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <FloatingDecorations />

      <div className="relative z-10 max-w-md mx-auto px-4 pt-5 pb-3">
        <header className="text-center mb-4">
          <h1 className="text-lg font-semibold text-[#6b4f5a] tracking-tight">
            {pageTitles[tab]}
          </h1>
          {tab === 'home' && (
            <p className="text-[11px] text-[#b08ba0] mt-0.5">
              a cozy little place to check in with yourself
            </p>
          )}
        </header>

        {tab === 'home' && (
          <DailyCheckIn
            settings={settings}
            todayCheckIns={todayCheckIns}
            memories={memories}
            onSave={refresh}
            onGoToMemories={() => setTab('memories')}
          />
        )}

        {tab === 'graph' && <MoodChart checkIns={checkIns} onGoToCheckIn={goHome} />}

        {tab === 'calendar' && (
          <CalendarHeatmap checkIns={checkIns} onGoToCheckIn={goHome} />
        )}

        {tab === 'history' && (
          <CheckInHistory checkIns={checkIns} onUpdate={refresh} onGoToCheckIn={goHome} />
        )}

        {tab === 'memories' && settings.enableMemoryJar && (
          <MemoryJar memories={memories} onUpdate={refresh} />
        )}

        {tab === 'settings' && (
          <SettingsPanel
            settings={settings}
            onUpdate={(s) => {
              setSettings(s)
              refresh()
            }}
            onDataCleared={refresh}
          />
        )}
      </div>

      <nav className="fixed bottom-0 inset-x-0 z-20 bg-white/90 backdrop-blur-lg border-t border-blush-100 safe-area-bottom">
        <div className="max-w-md mx-auto flex justify-around px-1 pt-1.5 pb-1">
          {visibleTabs.map((t) => {
            const isActive = tab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex flex-col items-center gap-0.5 min-w-[52px] px-1.5 py-1.5 rounded-2xl transition-all ${
                  isActive ? 'bg-blush-100' : 'opacity-55 active:opacity-90'
                }`}
              >
                <CozyIcon name={t.icon} size={22} />
                <span className="text-[9px] font-medium text-[#8b6b7a]">{t.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
