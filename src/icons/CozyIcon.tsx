import type { IconName } from './iconTypes'
import { NUANCED_MOOD_ICON_COMPONENTS } from './nuancedMoodIcons'
import { TAG_ICON_COMPONENTS } from './miscIcons'

interface CozyIconProps {
  name: IconName
  size?: number
  className?: string
  fill?: string
}

const TAG_ALIASES: Record<string, keyof typeof TAG_ICON_COMPONENTS | string> = {
  'tag-shower': 'tag-self-care',
  'tag-skincare': 'tag-self-care',
  'tag-cleaned': 'tag-small-win',
  'tag-water': 'tag-treat',
  'tag-rested': 'tag-slept-well',
  'tag-class': 'tag-studied',
  'tag-assignment': 'tag-studied',
  'tag-productive': 'tag-small-win',
  'tag-overwhelmed': 'tag-anxious',
  'tag-deadline': 'tag-work',
  'tag-texted': 'tag-called',
  'tag-friends': 'tag-comfort',
  'tag-family': 'tag-comfort',
  'tag-argument': 'tag-anxious',
  'tag-movie': 'tag-watched',
  'tag-show': 'tag-watched',
  'tag-boba': 'tag-treat',
  'tag-cute-outfit': 'tag-pretty',
  'tag-cried': 'tag-calm',
  'tag-overthinking': 'tag-anxious',
  'tag-lonely': 'tag-comfort',
  'tag-proud': 'tag-small-win',
  'tag-grateful': 'tag-felt-loved',
  'tag-angry': 'tag-anxious',
  'tag-hungry': 'tag-ate-well',
  'tag-bloated': 'tag-period',
  'tag-sick': 'tag-calm',
  'tag-tired': 'tag-slept-badly',
  'tag-headache': 'tag-headache',
  'tag-cramps': 'tag-cramps',
  'tag-period': 'tag-period',
  'tag-slept-well': 'tag-slept-well',
  'tag-slept-badly': 'tag-slept-badly',
  'tag-workout': 'tag-workout',
  'tag-laundry': 'tag-laundry',
  'tag-ate-well': 'tag-ate-well',
  'tag-studied': 'tag-studied',
  'tag-work': 'tag-work',
  'tag-date': 'tag-date',
  'tag-called': 'tag-called',
  'tag-comfort': 'tag-comfort',
  'tag-felt-loved': 'tag-felt-loved',
  'tag-music': 'tag-music',
  'tag-shopping': 'tag-shopping',
  'tag-dessert': 'tag-dessert',
  'tag-coffee': 'tag-coffee',
  'tag-small-win': 'tag-small-win',
  'tag-cat-cuddles': 'tag-cat-cuddles',
  'tag-anxious': 'tag-anxious',
  'tag-calm': 'tag-calm',
  'phase-period': 'tag-period',
  'phase-follicular': 'leaf',
  'phase-ovulation': 'sparkle',
  'phase-luteal': 'moon',
  'phase-unsure': 'cloud',
  'sleep-bad': 'tag-slept-badly',
  'sleep-okay': 'tag-calm',
  'sleep-good': 'tag-slept-well',
  'sleep-great': 'tag-felt-loved',
  'plan-work': 'tag-work',
  'plan-class': 'tag-studied',
  'plan-date': 'tag-date',
  'plan-workout': 'tag-workout',
  'plan-appointment': 'tag-work',
  'plan-studying': 'tag-studied',
  'plan-errands': 'tag-shopping',
  'plan-period': 'tag-period',
  'plan-social': 'tag-friends',
  'plan-rest': 'tag-rested',
}

function resolveTagIcon(name: string) {
  const key = TAG_ALIASES[name] ?? name
  return TAG_ICON_COMPONENTS[key]
}

export default function CozyIcon({ name, size = 24, className = '', fill }: CozyIconProps) {
  const key = String(name)

  const NuancedMood = NUANCED_MOOD_ICON_COMPONENTS[key]
  if (NuancedMood) {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center ${className}`} role="img" aria-hidden>
        <NuancedMood size={size} fill={fill} />
      </span>
    )
  }

  const Tag = resolveTagIcon(key)
  if (Tag) {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center ${className}`} role="img" aria-hidden>
        <Tag size={size} />
      </span>
    )
  }

  return null
}
