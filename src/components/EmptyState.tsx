import CozyIcon from '../icons/CozyIcon'
import type { IconName } from '../icons/iconTypes'

interface EmptyStateProps {
  icon: IconName
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export default function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-3xl bg-white/70 p-8 text-center shadow-sm">
      <CozyIcon name={icon} size={56} className="mx-auto opacity-80" />
      <h3 className="text-sm font-medium text-[#6b4f5a] mt-4">{title}</h3>
      <p className="text-xs text-[#9b8bab] mt-2 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 rounded-2xl bg-blush-200 text-[#8b4a6b] px-5 py-2.5 text-sm font-medium hover:bg-blush-300 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
