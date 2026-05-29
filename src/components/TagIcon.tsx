import CozyIcon from '../icons/CozyIcon'
import { getTagById } from '../data/tagCategories'
import { tagIconName } from '../icons/iconTypes'

interface TagIconProps {
  tagId: string
  size?: number
}

export default function TagIcon({ tagId, size = 16 }: TagIconProps) {
  const tag = getTagById(tagId)
  const icon = tag?.icon ?? tagIconName(tagId)
  return <CozyIcon name={icon} size={size} />
}
