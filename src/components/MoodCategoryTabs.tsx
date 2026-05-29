import { MOOD_CATEGORIES, type MoodCategoryId } from '../data/moods'
import { CategoryPillStrip } from './CategoryCarousel'

interface MoodCategoryTabsProps {
  active: MoodCategoryId
  onChange: (id: MoodCategoryId) => void
}

export default function MoodCategoryTabs({ active, onChange }: MoodCategoryTabsProps) {
  const activeIndex = MOOD_CATEGORIES.findIndex((c) => c.id === active)
  const current = MOOD_CATEGORIES[activeIndex]

  return (
    <div className="space-y-1.5">
      <CategoryPillStrip
        categories={MOOD_CATEGORIES.map((c) => ({
          id: c.id,
          label: c.label,
          description: c.description,
        }))}
        index={activeIndex}
        onChange={(i) => onChange(MOOD_CATEGORIES[i].id)}
      />
      <p className="text-[10px] text-[#c4a8b5] text-center">{current.description}</p>
    </div>
  )
}
