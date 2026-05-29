import { useState } from 'react'
import { motion } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'
import { deleteMemory, saveMemory, type Memory } from '../utils/storage'

interface MemoryJarProps {
  memories: Memory[]
  onUpdate: () => void
}

const PLACEHOLDER_EXAMPLES = [
  'Went on a date',
  'Had boba',
  'Cats cuddled with me',
  'Felt pretty today',
  'Had a peaceful walk',
  'Got flowers',
  'Laughed really hard',
]

const DECOR_ICONS: IconName[] = ['sparkle', 'heart', 'star', 'flower', 'sparkle']

export default function MemoryJar({ memories, onUpdate }: MemoryJarProps) {
  const [text, setText] = useState('')
  const [placeholder] = useState(
    () => PLACEHOLDER_EXAMPLES[Math.floor(Math.random() * PLACEHOLDER_EXAMPLES.length)],
  )

  const handleAdd = () => {
    if (!text.trim()) return
    saveMemory({
      id: crypto.randomUUID(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    })
    setText('')
    onUpdate()
  }

  const handleDelete = (id: string) => {
    deleteMemory(id)
    onUpdate()
  }

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-gradient-to-b from-blush-100 to-blush-50 p-5 shadow-sm border border-blush-200/50 relative overflow-hidden min-h-[280px]">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          {DECOR_ICONS.map((icon, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ top: `${15 + i * 15}%`, left: `${10 + i * 18}%` }}
              animate={{ y: [0, -8, 0], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
            >
              <CozyIcon name={icon} size={20} />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 text-center mb-4">
          <CozyIcon name="jar" size={48} className="mx-auto" />
          <h3 className="text-sm font-medium text-[#8b6b7a] mt-2">Memory Jar</h3>
          <p className="text-xs text-[#b08ba0]">Tiny happy moments, kept safe</p>
        </div>

        {memories.length === 0 ? (
          <p className="relative z-10 text-center text-xs text-[#b08ba0] py-8">
            Your jar is waiting for its first sparkle
          </p>
        ) : (
          <div className="relative z-10 flex flex-wrap gap-2 justify-center">
            {memories.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-2xl bg-white/80 px-3 py-2 pr-8 shadow-sm max-w-[180px]"
                style={{ rotate: `${(i % 5) - 2}deg` }}
              >
                <p className="text-xs text-[#7c6b8a]">{m.text}</p>
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
                  className="absolute top-1.5 right-1.5 p-0.5 rounded-full hover:bg-blush-50 transition-colors"
                  aria-label="Remove memory"
                >
                  <CozyIcon name="trash" size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-white/70 p-4 shadow-sm space-y-3">
        <label className="text-sm font-medium text-[#8b6b7a]">Add a tiny happy memory</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className="w-full rounded-xl bg-blush-50/50 border border-blush-100 px-3 py-2 text-sm text-[#6b4f5a] placeholder:text-[#c4a8b5] resize-none focus:outline-none focus:ring-2 focus:ring-blush-200"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!text.trim()}
          className="w-full rounded-2xl bg-blush-300 text-white py-2.5 text-sm font-medium shadow-sm hover:bg-blush-400 transition-colors disabled:opacity-40 flex items-center justify-center gap-2"
        >
          <CozyIcon name="sparkle" size={18} />
          Save to jar
        </button>
      </div>
    </div>
  )
}
