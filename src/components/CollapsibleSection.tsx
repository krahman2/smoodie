import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface CollapsibleSectionProps {
  title: string
  subtitle?: string
  defaultOpen?: boolean
  variant?: 'card' | 'soft'
  children: React.ReactNode
}

export default function CollapsibleSection({
  title,
  subtitle,
  defaultOpen = false,
  variant = 'card',
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  const shell =
    variant === 'card'
      ? 'rounded-2xl bg-white/70 border border-blush-100/60 shadow-sm'
      : 'rounded-xl bg-blush-50/40 border border-blush-100/40'

  return (
    <div className={`${shell} overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left active:bg-blush-50/50 transition-colors"
      >
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#7c6b8a]">{title}</p>
          {subtitle && <p className="text-[11px] text-[#b08ba0] mt-0.5 leading-snug">{subtitle}</p>}
        </div>
        <span
          className={`text-[#c4a8b5] text-xs shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
