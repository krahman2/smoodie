import { useState } from 'react'
import { motion } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import MoodCategoryTabs from './MoodCategoryTabs'
import {
  getMoodsByCategory,
  type Mood,
  type MoodCategoryId,
} from '../data/moods'

interface NuancedMoodPickerProps {
  selected: string | null
  onSelect: (mood: Mood) => void
}

export default function NuancedMoodPicker({ selected, onSelect }: NuancedMoodPickerProps) {
  const [category, setCategory] = useState<MoodCategoryId>('neutral')
  const moods = getMoodsByCategory(category)

  return (
    <div className="space-y-3">
      <MoodCategoryTabs active={category} onChange={setCategory} />
      <div className="grid grid-cols-3 gap-2">
        {moods.map((mood) => {
          const isSelected = selected === mood.label
          return (
            <motion.button
              key={mood.label}
              type="button"
              onClick={() => onSelect(mood)}
              className="flex flex-col items-center gap-1 rounded-2xl p-2 transition-all"
              style={{
                backgroundColor: isSelected ? mood.bgColor : 'rgba(255,255,255,0.75)',
                border: isSelected ? `2px solid ${mood.color}` : '2px solid transparent',
                boxShadow: isSelected ? `0 4px 16px ${mood.color}35` : 'none',
              }}
              whileTap={{ scale: 0.94 }}
            >
              <CozyIcon name={mood.icon} size={36} fill={mood.bgColor} />
              <span className="text-[10px] font-medium capitalize text-[#8b6b7a] leading-tight text-center">
                {mood.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
