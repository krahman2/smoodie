import { motion } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'
import type { AppSettings } from '../utils/storage'

const MASCOT_ICONS: Record<AppSettings['mascotStyle'], IconName[]> = {
  cats: ['mascot-cat', 'mascot-cat', 'mascot-cat'],
  bunny: ['mascot-bunny', 'mascot-bunny', 'heart'],
  bear: ['mascot-bear', 'mascot-bear', 'heart'],
  cloud: ['mascot-cloud', 'mascot-cloud', 'moon'],
  flowers: ['mascot-flower', 'flower', 'mascot-flower'],
  stars: ['mascot-star', 'moon', 'sparkle'],
  mixed: ['mascot-cat', 'mascot-bunny', 'mascot-cloud', 'flower', 'mascot-star'],
}

interface CuteMascotProps {
  mascotStyle: AppSettings['mascotStyle']
  valence?: number
  size?: 'sm' | 'md' | 'lg'
}

export default function CuteMascot({ mascotStyle, valence = 0, size = 'md' }: CuteMascotProps) {
  const icons = MASCOT_ICONS[mascotStyle]
  const icon = icons[Math.abs(Math.round(valence)) % icons.length]
  const iconSize = size === 'sm' ? 48 : size === 'lg' ? 72 : 56

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.div
        animate={valence >= 3 ? { scale: [1, 1.08, 1] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <CozyIcon name={icon} size={iconSize} />
      </motion.div>
      {valence >= 3 && (
        <motion.div
          className="absolute -top-1 -right-2"
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <CozyIcon name="sparkle" size={20} />
        </motion.div>
      )}
    </motion.div>
  )
}
