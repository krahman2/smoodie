import { useState } from 'react'
import CozyIcon from '../icons/CozyIcon'
import CategoryCarousel from './CategoryCarousel'
import { PLANNED_TAG_CATEGORIES } from '../data/tagCategories'

interface PlannedTagPickerProps {
  selected: string[]
  onChange: (tags: string[]) => void
}

export default function PlannedTagPicker({ selected, onChange }: PlannedTagPickerProps) {
  const [index, setIndex] = useState(0)
  const category = PLANNED_TAG_CATEGORIES[index]

  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter((t) => t !== id) : [...selected, id])
  }

  return (
    <CategoryCarousel
      categories={PLANNED_TAG_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))}
      index={index}
      onChange={setIndex}
    >
      {category.tags.map((tag) => {
        const isSelected = selected.includes(tag.id)
        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => toggle(tag.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-all active:scale-95 ${
              isSelected
                ? 'bg-lavender/50 text-[#6b5b8a] ring-2 ring-lavender-dark/30'
                : 'bg-white text-[#9b7b8a] shadow-sm border border-blush-50'
            }`}
          >
            <CozyIcon name={tag.icon} size={16} />
            <span>{tag.label}</span>
          </button>
        )
      })}
    </CategoryCarousel>
  )
}
