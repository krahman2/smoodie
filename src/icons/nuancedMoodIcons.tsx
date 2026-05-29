/** Custom plushie-style SVGs for all nuanced moods */
import type { ReactNode } from 'react'

type Props = { size?: number; fill?: string }

function Face({ size = 40, fill = '#fecdd9', children }: Props & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill={fill} stroke="#f9a8d4" strokeWidth="1.2" opacity="0.9" />
      {children}
    </svg>
  )
}

const E = '#6b4f5a'

function eyesDot() {
  return (
    <>
      <circle cx="17" cy="22" r="2.5" fill={E} />
      <circle cx="31" cy="22" r="2.5" fill={E} />
    </>
  )
}

function eyesSad() {
  return (
    <>
      <path d="M14 20 Q17 23 20 20" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M28 20 Q31 23 34 20" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  )
}

function eyesClosed() {
  return (
    <>
      <path d="M14 22 Q17 20 20 22" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M28 22 Q31 20 34 22" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  )
}

function eyesWide() {
  return (
    <>
      <circle cx="17" cy="22" r="3.5" fill="none" stroke={E} strokeWidth="1.5" />
      <circle cx="31" cy="22" r="3.5" fill="none" stroke={E} strokeWidth="1.5" />
      <circle cx="17" cy="22" r="1.5" fill={E} />
      <circle cx="31" cy="22" r="1.5" fill={E} />
    </>
  )
}

function eyesAngry() {
  return (
    <>
      <path d="M13 19 L20 23" stroke={E} strokeWidth="2" strokeLinecap="round" />
      <path d="M35 19 L28 23" stroke={E} strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="25" r="2" fill={E} />
      <circle cx="31" cy="25" r="2" fill={E} />
    </>
  )
}

function mouthFrown() {
  return <path d="M18 33 Q24 28 30 33" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
}
function mouthFlat() {
  return <line x1="18" y1="31" x2="30" y2="31" stroke={E} strokeWidth="2" strokeLinecap="round" />
}
function mouthSmall() {
  return <ellipse cx="24" cy="31" rx="2" ry="1.5" fill="#c4b5fd" />
}
function mouthSmile() {
  return <path d="M18 29 Q24 35 30 29" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
}
function mouthBig() {
  return <path d="M16 28 Q24 38 32 28" stroke={E} strokeWidth="2" fill="none" strokeLinecap="round" />
}
function mouthOpen() {
  return <ellipse cx="24" cy="32" rx="4" ry="3" fill="#fda4b8" opacity="0.5" />
}
function mouthWavy() {
  return <path d="M18 31 Q21 33 24 31 Q27 29 30 31" stroke={E} strokeWidth="1.8" fill="none" strokeLinecap="round" />
}

function tears() {
  return (
    <>
      <ellipse cx="14" cy="27" rx="2" ry="3" fill="#93c5fd" opacity="0.7" />
      <ellipse cx="34" cy="27" rx="2" ry="3" fill="#93c5fd" opacity="0.7" />
    </>
  )
}
function blush() {
  return (
    <>
      <ellipse cx="12" cy="28" rx="3" ry="2" fill="#fda4b8" opacity="0.45" />
      <ellipse cx="36" cy="28" rx="3" ry="2" fill="#fda4b8" opacity="0.45" />
    </>
  )
}
function heartTop() {
  return <path d="M24 9 C24 5 28 7 24 11 C20 7 24 5 24 9" fill="#fb7185" />
}
function brokenHeart() {
  return (
    <path d="M22 12 L24 16 L26 12 L24 18 Z" fill="#fda4af" stroke="#fb7185" strokeWidth="0.8" />
  )
}
function zzz() {
  return (
    <>
      <text x="30" y="12" fontSize="7" fill="#c4b5fd" fontFamily="system-ui">z</text>
      <text x="34" y="8" fontSize="5" fill="#c4b5fd" fontFamily="system-ui">z</text>
    </>
  )
}
function sweat() {
  return <path d="M36 14 L38 20 L34 18 Z" fill="#93c5fd" opacity="0.6" />
}
function fog() {
  return <ellipse cx="24" cy="18" rx="10" ry="4" fill="#e2e8f0" opacity="0.5" />
}
function sparkle() {
  return <path d="M34 10 L35 13 L38 13 L36 15 L37 18 L34 16 L31 18 L32 15 L30 13 L33 13 Z" fill="#fde68a" />
}
function starEyes() {
  return (
    <>
      <path d="M17 22 L18 24 L20 24 L18.5 25.5 L19 28 L17 26.5 L15 28 L15.5 25.5 L14 24 L16 24 Z" fill="#fcd34d" />
      <path d="M31 22 L32 24 L34 24 L32.5 25.5 L33 28 L31 26.5 L29 28 L29.5 25.5 L28 24 L30 24 Z" fill="#fcd34d" />
    </>
  )
}

type Visual = {
  fill: string
  eyes: ReactNode
  mouth: ReactNode
  extra?: ReactNode
}

const VISUALS: Record<string, Visual> = {
  depressed: { fill: '#dbeafe', eyes: eyesSad(), mouth: mouthFrown(), extra: tears() },
  sad: { fill: '#eff6ff', eyes: eyesDot(), mouth: mouthFrown(), extra: tears() },
  lonely: { fill: '#eef2ff', eyes: eyesSad(), mouth: mouthFrown(), extra: <circle cx="38" cy="14" r="4" fill="#c4b5fd" opacity="0.4" /> },
  numb: {
    fill: '#ede9fe',
    eyes: (
      <>
        <line x1="14" y1="22" x2="20" y2="22" stroke={E} strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="22" x2="34" y2="22" stroke={E} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    mouth: mouthFlat(),
  },
  crying: { fill: '#eff6ff', eyes: eyesSad(), mouth: mouthOpen(), extra: tears() },
  hopeless: { fill: '#e0f2fe', eyes: eyesClosed(), mouth: mouthFrown(), extra: tears() },
  hurt: { fill: '#ffe4e6', eyes: eyesSad(), mouth: mouthFrown(), extra: brokenHeart() },
  anxious: { fill: '#ffedd5', eyes: eyesWide(), mouth: mouthWavy(), extra: sweat() },
  overwhelmed: { fill: '#fef9c3', eyes: eyesWide(), mouth: mouthOpen(), extra: <><circle cx="10" cy="16" r="2" fill="#fcd34d" /><circle cx="38" cy="16" r="2" fill="#fcd34d" /></> },
  stressed: { fill: '#ffedd5', eyes: eyesAngry(), mouth: mouthWavy(), extra: sweat() },
  irritated: { fill: '#fee2e2', eyes: eyesAngry(), mouth: mouthWavy(), extra: null },
  angry: { fill: '#fecaca', eyes: eyesAngry(), mouth: mouthFrown(), extra: blush() },
  restless: { fill: '#fef3c7', eyes: eyesWide(), mouth: mouthWavy(), extra: sweat() },
  panicky: { fill: '#ffedd5', eyes: eyesWide(), mouth: mouthOpen(), extra: sweat() },
  tired: { fill: '#ede9fe', eyes: eyesClosed(), mouth: mouthSmall(), extra: zzz() },
  drained: { fill: '#ede9fe', eyes: eyesClosed(), mouth: mouthFlat(), extra: <rect x="14" y="34" width="20" height="4" rx="2" fill="#a78bfa" opacity="0.4" /> },
  sleepy: { fill: '#f5f3ff', eyes: eyesClosed(), mouth: mouthSmall(), extra: zzz() },
  unmotivated: { fill: '#f4f4f5', eyes: eyesDot(), mouth: mouthFlat(), extra: null },
  sick: { fill: '#dcfce7', eyes: eyesSad(), mouth: mouthSmall(), extra: <circle cx="34" cy="14" r="3" fill="#86efac" /> },
  foggy: { fill: '#f1f5f9', eyes: eyesDot(), mouth: mouthFlat(), extra: fog() },
  okay: { fill: '#fef9c3', eyes: eyesDot(), mouth: mouthFlat(), extra: null },
  calm: { fill: '#dcfce7', eyes: eyesClosed(), mouth: mouthSmile(), extra: null },
  meh: { fill: '#fafafa', eyes: eyesDot(), mouth: mouthFlat(), extra: fog() },
  normal: { fill: '#fffbeb', eyes: eyesDot(), mouth: mouthSmile(), extra: null },
  unsure: { fill: '#faf5ff', eyes: eyesDot(), mouth: mouthWavy(), extra: <text x="20" y="38" fontSize="10" fill="#c4b5fd">?</text> },
  happy: { fill: '#fce7f3', eyes: eyesSad(), mouth: mouthBig(), extra: blush() },
  peaceful: { fill: '#d1fae5', eyes: eyesClosed(), mouth: mouthSmile(), extra: <ellipse cx="24" cy="10" rx="6" ry="3" fill="#a7f3d0" /> },
  proud: { fill: '#fef3c7', eyes: eyesSad(), mouth: mouthSmile(), extra: <><ellipse cx="12" cy="28" rx="3" ry="2" fill="#fda4b8" opacity="0.4" />{tears()}</> },
  productive: { fill: '#fef9c3', eyes: eyesDot(), mouth: mouthSmile(), extra: sparkle() },
  excited: { fill: '#ffe4e6', eyes: starEyes(), mouth: mouthBig(), extra: sparkle() },
  grateful: { fill: '#ffe4e6', eyes: eyesSad(), mouth: mouthSmile(), extra: heartTop() },
  loved: { fill: '#ffe4e6', eyes: eyesSad(), mouth: mouthBig(), extra: <>{heartTop()}{blush()}</> },
  playful: { fill: '#fce7f3', eyes: eyesSad(), mouth: mouthBig(), extra: blush() },
  confident: { fill: '#fce7f3', eyes: eyesDot(), mouth: mouthSmile(), extra: <path d="M32 30 L38 26 L38 34 Z" fill="#f472b6" opacity="0.5" /> },
}

function makeMoodIcon(label: string) {
  return function MoodIcon({ size = 40, fill }: Props) {
    const v = VISUALS[label]
    if (!v) {
      return (
        <Face size={size} fill={fill ?? '#fecdd9'}>
          {eyesDot()}
          {mouthFlat()}
        </Face>
      )
    }
    return (
      <Face size={size} fill={fill ?? v.fill}>
        {v.extra}
        {v.eyes}
        {v.mouth}
      </Face>
    )
  }
}

export const NUANCED_MOOD_ICON_COMPONENTS: Record<string, React.FC<Props>> = Object.fromEntries(
  Object.keys(VISUALS).map((label) => [`mood-${label}`, makeMoodIcon(label)]),
)

export function NuancedMoodIcon({ label, size = 40, fill }: { label: string; size?: number; fill?: string }) {
  const Icon = NUANCED_MOOD_ICON_COMPONENTS[`mood-${label}`]
  if (!Icon) return null
  return <Icon size={size} fill={fill} />
}
