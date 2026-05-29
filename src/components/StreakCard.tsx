import CozyIcon from '../icons/CozyIcon'
import { calculateStreak } from '../utils/storage'

export default function StreakCard() {
  const streak = calculateStreak()

  let message: string
  if (streak === 0) {
    message = "Welcome back. No pressure, just glad you're here."
  } else if (streak === 1) {
    message = 'You checked in at least once today.'
  } else {
    message = `You checked in at least once for ${streak} days in a row.`
  }

  return (
    <div className="rounded-2xl bg-gradient-to-r from-blush-100 to-lavender/60 px-4 py-3 shadow-sm flex items-center justify-center gap-2">
      <CozyIcon name={streak > 0 ? 'leaf' : 'heart'} size={20} />
      <p className="text-sm text-[#8b6b7a] text-center">{message}</p>
    </div>
  )
}
