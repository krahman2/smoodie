import { motion } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import { SUPPORT_NEEDS } from '../data/supportNeeds'

interface SupportNeedPickerProps {
  selected: string
  onChange: (id: string) => void
}

export default function SupportNeedPicker({ selected, onChange }: SupportNeedPickerProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {SUPPORT_NEEDS.map((need) => {
        const isSelected = selected === need.id
        return (
          <motion.button
            key={need.id}
            type="button"
            onClick={() => onChange(need.id)}
            className={`flex flex-col items-center gap-1 rounded-2xl p-2.5 text-center transition-all ${
              isSelected
                ? 'bg-blush-200 shadow-md ring-2 ring-blush-300'
                : 'bg-white/70 shadow-sm hover:bg-blush-50'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <CozyIcon name={need.icon} size={28} />
            <span className="text-[10px] font-medium text-[#8b6b7a]">{need.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
