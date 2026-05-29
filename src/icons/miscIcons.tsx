/** Custom pastel icons for tags, support, nav, decorations */
import type { FC, ReactNode } from 'react'

type S = { size?: number }

function Svg({ size = 24, children, viewBox = '0 0 24 24' }: S & { children: ReactNode; viewBox?: string }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none" aria-hidden>
      {children}
    </svg>
  )
}

// —— Decorations ——
export function HeartIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <path d="M12 20 C6 14 2 10 6 6 C9 3 12 6 12 6 C12 6 15 3 18 6 C22 10 18 14 12 20Z" fill="#fb7185" stroke="#f472b6" strokeWidth="1" />
    </Svg>
  )
}

export function StarIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <path d="M12 3 L14 9 L20 9 L15 13 L17 20 L12 16 L7 20 L9 13 L4 9 L10 9 Z" fill="#fde68a" stroke="#fcd34d" strokeWidth="0.8" />
    </Svg>
  )
}

export function SparkleIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <path d="M12 2 L13 9 L20 10 L13 11 L12 18 L11 11 L4 10 L11 9 Z" fill="#c4b5fd" />
      <circle cx="18" cy="5" r="1.5" fill="#fda4b8" />
      <circle cx="5" cy="16" r="1" fill="#fda4b8" />
    </Svg>
  )
}

export function CloudIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <ellipse cx="14" cy="14" rx="8" ry="6" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1" />
      <ellipse cx="9" cy="15" rx="6" ry="5" fill="#eef2ff" stroke="#c7d2fe" strokeWidth="1" />
      <circle cx="10" cy="14" r="1" fill="#9ca3af" />
      <circle cx="14" cy="14" r="1" fill="#9ca3af" />
      <path d="M9 16 Q11 17 13 16" stroke="#9ca3af" strokeWidth="0.8" fill="none" />
    </Svg>
  )
}

export function FlowerIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="3" fill="#fde68a" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="12" cy="7" rx="3" ry="5" fill="#fda4b8" transform={`rotate(${a} 12 12)`} />
      ))}
    </Svg>
  )
}

export function MoonIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <path d="M16 4 C10 4 6 10 8 16 C10 20 16 20 18 16 C14 18 8 14 10 8 C11 5 14 4 16 4Z" fill="#c4b5fd" stroke="#a78bfa" strokeWidth="0.8" />
    </Svg>
  )
}

export function BowIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <ellipse cx="8" cy="12" rx="5" ry="4" fill="#fda4b8" />
      <ellipse cx="16" cy="12" rx="5" ry="4" fill="#fda4b8" />
      <circle cx="12" cy="12" r="2" fill="#fb7185" />
    </Svg>
  )
}

export function LeafIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <path d="M12 20 C6 16 4 8 12 4 C20 8 18 16 12 20Z" fill="#86efac" stroke="#4ade80" strokeWidth="0.8" />
      <line x1="12" y1="8" x2="12" y2="18" stroke="#22c55e" strokeWidth="1" />
    </Svg>
  )
}

// —— Mascots ——
export function MascotCatIcon({ size = 40 }: S) {
  return (
    <Svg size={size} viewBox="0 0 48 48">
      <circle cx="24" cy="26" r="16" fill="#fecdd9" stroke="#f9a8d4" strokeWidth="1.5" />
      <polygon points="10,14 14,22 6,20" fill="#fecdd9" stroke="#f9a8d4" strokeWidth="1" />
      <polygon points="38,14 34,22 42,20" fill="#fecdd9" stroke="#f9a8d4" strokeWidth="1" />
      <circle cx="18" cy="26" r="2" fill="#6b4f5a" />
      <circle cx="30" cy="26" r="2" fill="#6b4f5a" />
      <ellipse cx="24" cy="30" rx="2" ry="1.5" fill="#fda4b8" />
      <path d="M20 32 Q24 35 28 32" stroke="#6b4f5a" strokeWidth="1.5" fill="none" />
    </Svg>
  )
}

export function MascotBunnyIcon({ size = 40 }: S) {
  return (
    <Svg size={size} viewBox="0 0 48 48">
      <ellipse cx="16" cy="10" rx="4" ry="12" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1" />
      <ellipse cx="32" cy="10" rx="4" ry="12" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1" />
      <circle cx="24" cy="28" r="14" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <circle cx="19" cy="27" r="2" fill="#6b4f5a" />
      <circle cx="29" cy="27" r="2" fill="#6b4f5a" />
      <ellipse cx="24" cy="32" rx="2" ry="1" fill="#fda4b8" />
    </Svg>
  )
}

export function MascotBearIcon({ size = 40 }: S) {
  return (
    <Svg size={size} viewBox="0 0 48 48">
      <circle cx="12" cy="14" r="6" fill="#fde68a" stroke="#fcd34d" strokeWidth="1" />
      <circle cx="36" cy="14" r="6" fill="#fde68a" stroke="#fcd34d" strokeWidth="1" />
      <circle cx="24" cy="28" r="15" fill="#fde68a" stroke="#fcd34d" strokeWidth="1.5" />
      <circle cx="18" cy="27" r="2" fill="#6b4f5a" />
      <circle cx="30" cy="27" r="2" fill="#6b4f5a" />
      <ellipse cx="24" cy="31" rx="3" ry="2" fill="#d97706" opacity="0.4" />
    </Svg>
  )
}

export function MascotCloudIcon({ size = 40 }: S) {
  return <CloudIcon size={size} />
}

export function MascotFlowerIcon({ size = 40 }: S) {
  return <FlowerIcon size={size} />
}

export function MascotStarIcon({ size = 40 }: S) {
  return <StarIcon size={size} />
}

// —— Nav ——
export function NavHomeIcon({ size = 24 }: S) {
  return <HeartIcon size={size} />
}

export function NavGraphIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <path d="M4 18 L10 12 L14 16 L20 6" stroke="#f472b6" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="10" cy="12" r="2" fill="#fb7185" />
      <circle cx="14" cy="16" r="2" fill="#fb7185" />
      <circle cx="20" cy="6" r="2" fill="#fb7185" />
    </Svg>
  )
}

export function NavCalendarIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <rect x="4" y="6" width="16" height="14" rx="2" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <line x1="4" y1="10" x2="20" y2="10" stroke="#f9a8d4" strokeWidth="1.5" />
      <rect x="7" y="13" width="3" height="3" rx="0.5" fill="#fda4b8" />
      <rect x="11" y="13" width="3" height="3" rx="0.5" fill="#c4b5fd" />
      <rect x="15" y="13" width="3" height="3" rx="0.5" fill="#fde68a" />
    </Svg>
  )
}

export function JarIcon({ size = 24 }: S) {
  return (
    <Svg size={size} viewBox="0 0 24 24">
      <path d="M8 8 L8 5 Q12 3 16 5 L16 8" stroke="#f9a8d4" strokeWidth="1.5" fill="none" />
      <path d="M6 8 L18 8 L17 20 Q12 22 7 20 Z" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <StarIcon size={10} />
    </Svg>
  )
}

export function NavSettingsIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="4" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <path d="M12 3 L12 6 M12 18 L12 21 M3 12 L6 12 M18 12 L21 12" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

export function NoteIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <rect x="5" y="4" width="14" height="16" rx="2" fill="#fff5f7" stroke="#fecdd9" strokeWidth="1.5" />
      <line x1="8" y1="9" x2="16" y2="9" stroke="#fda4b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="13" x2="14" y2="13" stroke="#fda4b8" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  )
}

export function PeriodIcon({ size = 24 }: S) {
  return <FlowerIcon size={size} />
}

export function BreatheIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" opacity="0.6" />
      <circle cx="12" cy="12" r="4" fill="#bfdbfe" stroke="#93c5fd" strokeWidth="1" />
    </Svg>
  )
}

export function WriteIcon({ size = 24 }: S) {
  return <NoteIcon size={size} />
}

export function LetterIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <rect x="4" y="6" width="16" height="12" rx="2" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <path d="M4 8 L12 14 L20 8" stroke="#fb7185" strokeWidth="1.5" fill="none" />
    </Svg>
  )
}

export function CheckIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="10" fill="#86efac" opacity="0.3" />
      <path d="M8 12 L11 15 L16 9" stroke="#22c55e" strokeWidth="2" fill="none" strokeLinecap="round" />
    </Svg>
  )
}

export function CloseIcon({ size = 24 }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="10" fill="#fce7f3" />
      <path d="M9 9 L15 15 M15 9 L9 15" stroke="#d4a8b8" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

export function TrashIcon({ size = 20 }: S) {
  return (
    <Svg size={size}>
      <rect x="7" y="9" width="10" height="10" rx="1" fill="#fecdd9" stroke="#f9a8d4" strokeWidth="1" />
      <path d="M9 7 L15 7 L14 9 L10 9 Z" fill="#fda4b8" />
    </Svg>
  )
}

export function EmptyChartIcon({ size = 48 }: S) {
  return <NavGraphIcon size={size} />
}

export function EmptyCalendarIcon({ size = 48 }: S) {
  return <NavCalendarIcon size={size} />
}

// —— Tag icons (symbolic pastel) ——
function TagDumbbell({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="3" y="10" width="4" height="4" rx="1" fill="#fda4b8" />
      <rect x="17" y="10" width="4" height="4" rx="1" fill="#fda4b8" />
      <rect x="7" y="11" width="10" height="2" rx="1" fill="#f472b6" />
    </Svg>
  )
}

function TagBasket({ size }: S) {
  return (
    <Svg size={size}>
      <path d="M6 10 L18 10 L16 20 L8 20 Z" fill="#fde68a" stroke="#fcd34d" strokeWidth="1" />
      <path d="M8 10 Q12 6 16 10" stroke="#fcd34d" strokeWidth="1.5" fill="none" />
    </Svg>
  )
}

function TagPlate({ size }: S) {
  return (
    <Svg size={size}>
      <ellipse cx="12" cy="14" rx="8" ry="4" fill="#fef3c7" stroke="#fde68a" strokeWidth="1" />
      <circle cx="12" cy="10" r="4" fill="#86efac" opacity="0.6" />
    </Svg>
  )
}

function TagCup({ size }: S) {
  return (
    <Svg size={size}>
      <path d="M7 8 L17 8 L15 18 L9 18 Z" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1" />
      <circle cx="12" cy="6" r="3" fill="#fda4b8" opacity="0.5" />
    </Svg>
  )
}

function TagBook({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="6" y="5" width="12" height="14" rx="1" fill="#c4b5fd" stroke="#a78bfa" strokeWidth="1" />
      <line x1="12" y1="5" x2="12" y2="19" stroke="#a78bfa" strokeWidth="1" />
    </Svg>
  )
}

function TagBriefcase({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="5" y="9" width="14" height="10" rx="2" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1" />
      <rect x="10" y="6" width="4" height="4" rx="1" fill="#c7d2fe" />
    </Svg>
  )
}

function TagBed({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="4" y="12" width="16" height="8" rx="2" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="1" />
      <rect x="4" y="10" width="6" height="4" rx="1" fill="#c4b5fd" />
    </Svg>
  )
}

function TagWalk({ size }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="6" r="3" fill="#fecdd9" />
      <path d="M12 9 L12 16 M8 20 L12 14 L16 20" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

function TagHeadphones({ size }: S) {
  return (
    <Svg size={size}>
      <path d="M5 12 C5 7 19 7 19 12" stroke="#c4b5fd" strokeWidth="2" fill="none" />
      <rect x="3" y="12" width="4" height="6" rx="2" fill="#a78bfa" />
      <rect x="17" y="12" width="4" height="6" rx="2" fill="#a78bfa" />
    </Svg>
  )
}

function TagBath({ size }: S) {
  return (
    <Svg size={size}>
      <ellipse cx="12" cy="16" rx="9" ry="5" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1" />
      <circle cx="8" cy="8" r="2" fill="#bfdbfe" />
      <circle cx="12" cy="6" r="2" fill="#bfdbfe" />
      <circle cx="16" cy="8" r="2" fill="#bfdbfe" />
    </Svg>
  )
}

function TagHug({ size }: S) {
  return (
    <Svg size={size}>
      <circle cx="9" cy="12" r="5" fill="#fecdd9" />
      <circle cx="15" cy="12" r="5" fill="#fda4b8" />
    </Svg>
  )
}

function TagPhone({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="7" y="4" width="10" height="16" rx="2" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <circle cx="12" cy="17" r="1.5" fill="#fda4b8" />
    </Svg>
  )
}

function TagFilm({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="4" y="6" width="16" height="12" rx="2" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="1" />
      <polygon points="11,10 11,14 15,12" fill="#a78bfa" />
    </Svg>
  )
}

function TagCat({ size }: S) {
  return <MascotCatIcon size={size} />
}

function TagSparkle({ size }: S) {
  return <SparkleIcon size={size} />
}

function TagBag({ size }: S) {
  return (
    <Svg size={size}>
      <path d="M8 9 L8 7 Q12 5 16 7 L16 9" stroke="#fda4b8" strokeWidth="1.5" fill="none" />
      <rect x="6" y="9" width="12" height="12" rx="2" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1" />
    </Svg>
  )
}

function TagCoffee({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="7" y="8" width="10" height="12" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth="1" opacity="0.8" />
      <path d="M17 10 L19 10 L18 14" stroke="#d97706" strokeWidth="1" fill="none" />
    </Svg>
  )
}

function TagCake({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="6" y="12" width="12" height="8" rx="1" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1" />
      <ellipse cx="12" cy="12" rx="6" ry="3" fill="#fda4b8" />
      <line x1="12" y1="6" x2="12" y2="9" stroke="#fb7185" strokeWidth="2" />
      <circle cx="12" cy="5" r="2" fill="#fde68a" />
    </Svg>
  )
}

function TagDrop({ size }: S) {
  return (
    <Svg size={size}>
      <path d="M12 4 C8 10 6 14 12 20 C18 14 16 10 12 4Z" fill="#fda4b8" opacity="0.7" />
    </Svg>
  )
}

function TagBandage({ size }: S) {
  return (
    <Svg size={size}>
      <rect x="6" y="8" width="12" height="8" rx="2" fill="#fef3c7" stroke="#fde68a" strokeWidth="1" transform="rotate(-15 12 12)" />
    </Svg>
  )
}

function TagDizzy({ size }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="1" />
      <path d="M8 10 L10 12 L8 14 M16 10 L14 12 L16 14" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  )
}

function TagWorry({ size }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" fill="#ffedd5" stroke="#fdba74" strokeWidth="1" />
      <path d="M9 14 Q12 11 15 14" stroke="#d97706" strokeWidth="1.5" fill="none" />
      <circle cx="9" cy="10" r="1.5" fill="#6b4f5a" />
      <circle cx="15" cy="10" r="1.5" fill="#6b4f5a" />
    </Svg>
  )
}

function TagMeditate({ size }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="6" r="3" fill="#86efac" opacity="0.6" />
      <path d="M6 18 Q12 12 18 18" stroke="#4ade80" strokeWidth="2" fill="none" />
    </Svg>
  )
}

function TagHeartSmall({ size }: S) {
  return <HeartIcon size={size} />
}

function TagDistraction({ size }: S) {
  return <BowIcon size={size} />
}

function TagSpace({ size }: S) {
  return <MoonIcon size={size} />
}

function TagListen({ size }: S) {
  return (
    <Svg size={size}>
      <ellipse cx="8" cy="14" rx="4" ry="6" fill="#fecdd9" stroke="#f9a8d4" strokeWidth="1" />
      <ellipse cx="16" cy="14" rx="4" ry="6" fill="#fecdd9" stroke="#f9a8d4" strokeWidth="1" />
    </Svg>
  )
}

function TagAdvice({ size }: S) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="8" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1" />
      <text x="9" y="16" fontSize="10" fill="#6366f1" fontFamily="sans-serif">?</text>
    </Svg>
  )
}

export const TAG_ICON_COMPONENTS: Record<string, FC<S>> = {
  'tag-workout': TagDumbbell,
  'tag-laundry': TagBasket,
  'tag-ate-well': TagPlate,
  'tag-treat': TagCup,
  'tag-studied': TagBook,
  'tag-work': TagBriefcase,
  'tag-slept-well': TagBed,
  'tag-slept-badly': TagBed,
  'tag-outside': TagWalk,
  'tag-music': TagHeadphones,
  'tag-self-care': TagBath,
  'tag-comfort': TagHug,
  'tag-date': TagHeartSmall,
  'tag-called': TagPhone,
  'tag-watched': TagFilm,
  'tag-cat-cuddles': TagCat,
  'tag-pretty': FlowerIcon,
  'tag-small-win': TagSparkle,
  'tag-shopping': TagBag,
  'tag-coffee': TagCoffee,
  'tag-dessert': TagCake,
  'tag-period': TagDrop,
  'tag-cramps': TagBandage,
  'tag-headache': TagDizzy,
  'tag-anxious': TagWorry,
  'tag-felt-loved': TagHeartSmall,
  'tag-calm': TagMeditate,
  'support-comfort': TagHug,
  'support-advice': TagAdvice,
  'support-distraction': TagDistraction,
  'support-space': TagSpace,
  'support-food': TagCake,
  'support-call': TagPhone,
  'support-hug': TagHug,
  'support-reassurance': TagHeartSmall,
  'support-listen': TagListen,
  'nav-home': NavHomeIcon,
  'nav-graph': NavGraphIcon,
  'nav-calendar': NavCalendarIcon,
  'nav-jar': JarIcon,
  'nav-settings': NavSettingsIcon,
  'heart': HeartIcon,
  'star': StarIcon,
  'sparkle': SparkleIcon,
  'cloud': CloudIcon,
  'flower': FlowerIcon,
  'bow': BowIcon,
  'moon': MoonIcon,
  'jar': JarIcon,
  'note': NoteIcon,
  'period': PeriodIcon,
  'breathe': BreatheIcon,
  'write': WriteIcon,
  'letter': LetterIcon,
  'leaf': LeafIcon,
  'check': CheckIcon,
  'close': CloseIcon,
  'trash': TrashIcon,
  'empty-chart': EmptyChartIcon,
  'empty-calendar': EmptyCalendarIcon,
  'mascot-cat': MascotCatIcon,
  'mascot-bunny': MascotBunnyIcon,
  'mascot-bear': MascotBearIcon,
  'mascot-cloud': MascotCloudIcon,
  'mascot-flower': MascotFlowerIcon,
  'mascot-star': MascotStarIcon,
  'mascot-moon': MoonIcon,
}
