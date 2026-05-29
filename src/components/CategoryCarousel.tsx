import { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export interface CarouselCategory {
  id: string
  label: string
  description?: string
}

interface CategoryCarouselProps {
  categories: CarouselCategory[]
  index: number
  onChange: (index: number) => void
  children: React.ReactNode
}

export function CategoryPillStrip({
  categories,
  index,
  onChange,
}: Pick<CategoryCarouselProps, 'categories' | 'index' | 'onChange'>) {
  const stripRef = useRef<HTMLDivElement>(null)

  const jumpTo = (i: number) => {
    onChange(i)
    const pill = stripRef.current?.children[i] as HTMLElement | undefined
    pill?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  return (
    <div
      ref={stripRef}
      className="flex gap-1.5 overflow-x-auto scrollbar-hide -mx-1 px-1 pb-0.5"
    >
      {categories.map((cat, i) => {
        const active = i === index
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => jumpTo(i)}
            aria-pressed={active}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all active:scale-95 ${
              active
                ? 'bg-blush-300 text-white shadow-sm'
                : 'bg-white/80 text-[#9b7b8a] border border-blush-100/80'
            }`}
          >
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}

export default function CategoryCarousel({
  categories,
  index,
  onChange,
  children,
}: CategoryCarouselProps) {
  const touchStart = useRef(0)
  const current = categories[index]

  const prev = () => onChange(index === 0 ? categories.length - 1 : index - 1)
  const next = () => onChange(index === categories.length - 1 ? 0 : index + 1)

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 48) {
      if (diff > 0) next()
      else prev()
    }
  }

  return (
    <div className="space-y-2.5" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <CategoryPillStrip categories={categories} index={index} onChange={onChange} />

      {current.description && (
        <p className="text-[10px] text-[#c4a8b5] text-center">{current.description}</p>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.18 }}
          className="flex flex-wrap gap-2 min-h-[52px]"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
