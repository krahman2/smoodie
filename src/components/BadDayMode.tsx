import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'
import type { Memory } from '../utils/storage'

interface BadDayModeProps {
  memories: Memory[]
  onFocusNote?: () => void
  onGoToMemories?: () => void
}

const ACTIONS: { id: string; icon: IconName; label: string; content: string }[] = [
  {
    id: 'breathe',
    icon: 'breathe',
    label: 'breathe with me',
    content: 'Breathe in slowly for 4… hold for 4… breathe out for 6. You do not have to be okay right away.',
  },
  {
    id: 'write',
    icon: 'write',
    label: 'write it out',
    content: 'focus-note',
  },
  {
    id: 'memories',
    icon: 'heart',
    label: 'show happy memories',
    content: 'memory-list',
  },
  {
    id: 'kind',
    icon: 'letter',
    label: 'send myself a kind message',
    content: 'You are loved, even on the hard days. This feeling is temporary. You are not too much. You are enough.',
  },
  {
    id: 'cozy',
    icon: 'cloud',
    label: 'cozy animation',
    content: 'cozy',
  },
]

export default function BadDayMode({ memories, onFocusNote, onGoToMemories }: BadDayModeProps) {
  const [active, setActive] = useState<string | null>(null)
  const action = ACTIONS.find((a) => a.id === active)

  const handleAction = (id: string, content: string) => {
    if (content === 'focus-note') {
      onFocusNote?.()
      setActive(id)
      return
    }
    if (content === 'memory-list' && memories.length === 0) {
      onGoToMemories?.()
    }
    setActive(id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-gradient-to-br from-baby-blue/60 to-lavender/50 p-5 shadow-sm border border-white/60"
    >
      <div className="text-center mb-4">
        <CozyIcon name="cloud" size={40} className="mx-auto" />
        <h3 className="text-base font-medium text-[#6b5b7a] mt-2">Today is a soft day.</h3>
        <p className="text-xs text-[#9b8bab] mt-1">No pressure. Just gentle options.</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {ACTIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => handleAction(a.id, a.content)}
            className="rounded-2xl bg-white/70 px-3 py-3 text-left shadow-sm hover:bg-white/90 transition-all flex flex-col gap-1"
          >
            <CozyIcon name={a.icon} size={24} />
            <p className="text-[11px] font-medium text-[#7c6b8a]">{a.label}</p>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {action && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 rounded-2xl bg-white/80 p-4"
          >
            {action.content === 'memory-list' ? (
              memories.length > 0 ? (
                <ul className="space-y-2">
                  {memories.slice(0, 5).map((m) => (
                    <li key={m.id} className="text-sm text-[#7c6b8a] flex gap-2 items-start">
                      <CozyIcon name="heart" size={16} />
                      <span>{m.text}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#9b8bab]">
                  No memories yet — tap Memory Jar to save happy moments for hard days.
                </p>
              )
            ) : action.content === 'cozy' ? (
              <div className="flex justify-center gap-4 py-4">
                {(['cloud', 'moon', 'sparkle', 'heart', 'mascot-cat'] as IconName[]).map((icon, i) => (
                  <motion.div
                    key={icon}
                    animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                    <CozyIcon name={icon} size={28} />
                  </motion.div>
                ))}
              </div>
            ) : action.content === 'focus-note' ? (
              <p className="text-sm text-[#7c6b8a] leading-relaxed">
                Scroll down to the note box — write whatever you need. No one has to read it but you.
              </p>
            ) : (
              <p className="text-sm text-[#7c6b8a] leading-relaxed">{action.content}</p>
            )}
            <button
              type="button"
              onClick={() => setActive(null)}
              className="mt-3 flex items-center gap-1 text-xs text-blush-400 hover:text-blush-500"
            >
              <CozyIcon name="close" size={14} /> close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
