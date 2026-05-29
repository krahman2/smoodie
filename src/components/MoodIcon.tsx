import CozyIcon from '../icons/CozyIcon'
import { MOOD_BY_LABEL, type Mood } from '../data/moods'

interface MoodIconProps {
  mood: Mood | string
  size?: number
}

export default function MoodIcon({ mood, size = 32 }: MoodIconProps) {
  const data = typeof mood === 'string' ? MOOD_BY_LABEL[mood] : mood
  if (!data) return null
  return <CozyIcon name={data.icon} size={size} fill={data.bgColor} />
}
