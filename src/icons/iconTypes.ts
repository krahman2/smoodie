/** UI & system icons — mood/tag icons use dynamic `mood-*` and `tag-*` keys */
export type IconName =
  | 'support-comfort'
  | 'support-advice'
  | 'support-distraction'
  | 'support-space'
  | 'support-food'
  | 'support-call'
  | 'support-hug'
  | 'support-reassurance'
  | 'support-listen'
  | 'mascot-cat'
  | 'mascot-bunny'
  | 'mascot-bear'
  | 'mascot-cloud'
  | 'mascot-flower'
  | 'mascot-star'
  | 'mascot-moon'
  | 'nav-home'
  | 'nav-graph'
  | 'nav-calendar'
  | 'nav-jar'
  | 'nav-settings'
  | 'heart'
  | 'star'
  | 'sparkle'
  | 'cloud'
  | 'flower'
  | 'bow'
  | 'moon'
  | 'jar'
  | 'note'
  | 'period'
  | 'breathe'
  | 'write'
  | 'letter'
  | 'leaf'
  | 'check'
  | 'close'
  | 'trash'
  | 'empty-chart'
  | 'empty-calendar'
  | 'phase-period'
  | 'phase-follicular'
  | 'phase-ovulation'
  | 'phase-luteal'
  | 'phase-unsure'
  | 'sleep-bad'
  | 'sleep-okay'
  | 'sleep-good'
  | 'sleep-great'
  | (string & {})

export function moodIconName(label: string): IconName {
  return `mood-${label}`
}

export function tagIconName(id: string): IconName {
  if (id.startsWith('plan-')) {
    const base = id.replace('plan-', '')
    const map: Record<string, string> = {
      work: 'tag-work',
      class: 'tag-class',
      date: 'tag-date',
      workout: 'tag-workout',
      appointment: 'tag-deadline',
      studying: 'tag-studied',
      errands: 'tag-shopping',
      period: 'tag-period',
      social: 'tag-friends',
      rest: 'tag-rested',
    }
    return (map[base] ? map[base] : `tag-${base}`) as IconName
  }
  return `tag-${id}` as IconName
}
