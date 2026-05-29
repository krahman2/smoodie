import { motion } from 'framer-motion'
import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'

const DECORATIONS: { icon: IconName; top?: string; left?: string; right?: string; delay: number }[] = [
  { icon: 'heart', top: '6%', right: '6%', delay: 0 },
  { icon: 'sparkle', top: '18%', left: '4%', delay: 0.6 },
  { icon: 'flower', top: '42%', right: '4%', delay: 1.1 },
]

export default function FloatingDecorations() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {DECORATIONS.map((d, i) => (
        <motion.div
          key={i}
          className="absolute opacity-35 select-none"
          style={{ top: d.top, left: d.left, right: d.right }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
            opacity: [0.25, 0.55, 0.25],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: d.delay,
            ease: 'easeInOut',
          }}
        >
          <CozyIcon name={d.icon} size={18} />
        </motion.div>
      ))}
    </div>
  )
}

const REACTION_ICONS: Record<string, IconName[]> = {
  low: ['heart', 'cloud', 'flower'],
  mid: ['flower', 'sparkle', 'star'],
  high: ['heart', 'heart', 'sparkle', 'flower', 'star'],
}

export function MoodReaction({ valence, energy = 3 }: { valence: number; energy?: number }) {
  const key = valence <= -3 ? 'low' : valence <= 1 ? 'mid' : 'high'
  const reactions: IconName[] = energy >= 4 && valence < 0
    ? ['sparkle', 'cloud', 'flower']
    : REACTION_ICONS[key]

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {reactions.map((icon, i) => (
        <motion.div
          key={`${icon}-${i}`}
          className="absolute"
          initial={{
            x: `${30 + i * 15}vw`,
            y: '70vh',
            opacity: 1,
            scale: 0,
          }}
          animate={{
            y: '-10vh',
            opacity: [1, 1, 0],
            scale: [0, 1.2, 0.8],
            rotate: [0, 15, -15],
          }}
          transition={{ duration: 2.5, delay: i * 0.2, ease: 'easeOut' }}
        >
          <CozyIcon name={icon} size={28} />
        </motion.div>
      ))}
    </div>
  )
}
