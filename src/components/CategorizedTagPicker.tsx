import { useState } from 'react'
import CozyIcon from '../icons/CozyIcon'
import CategoryCarousel from './CategoryCarousel'
import { TAG_CATEGORIES } from '../data/tagCategories'

interface CategorizedTagPickerProps {
  selected: string[]
  onChange: (tags: string[]) => void
}

export default function CategorizedTagPicker({ selected, onChange }: CategorizedTagPickerProps) {
  const [index, setIndex] = useState(0)
  const category = TAG_CATEGORIES[index]

  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter((t) => t !== id) : [...selected, id])
  }

  return (
    <CategoryCarousel
      categories={TAG_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))}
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
                ? 'bg-blush-200 text-[#8b4a6b] ring-2 ring-blush-300/80'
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
