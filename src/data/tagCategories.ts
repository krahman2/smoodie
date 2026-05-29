import type { IconName } from '../icons/iconTypes'
import { tagIconName } from '../icons/iconTypes'

export interface TagItem {
  id: string
  icon: IconName
  label: string
}

export interface TagCategory {
  id: string
  label: string
  tags: TagItem[]
}

function tag(id: string, label: string): TagItem {
  return { id, icon: tagIconName(id), label }
}

export const TAG_CATEGORIES: TagCategory[] = [
  {
    id: 'body',
    label: 'Body',
    tags: [
      tag('slept-well', 'slept well'),
      tag('slept-badly', 'slept badly'),
      tag('headache', 'headache'),
      tag('cramps', 'cramps'),
      tag('sick', 'sick'),
      tag('tired', 'tired'),
      tag('hungry', 'hungry'),
      tag('period', 'period'),
      tag('bloated', 'bloated'),
    ],
  },
  {
    id: 'self-care',
    label: 'Self-care',
    tags: [
      tag('workout', 'worked out'),
      tag('shower', 'shower'),
      tag('skincare', 'skincare'),
      tag('cleaned', 'cleaned'),
      tag('laundry', 'laundry'),
      tag('ate-well', 'ate well'),
      tag('water', 'drank water'),
      tag('rested', 'rested'),
    ],
  },
  {
    id: 'work',
    label: 'Work',
    tags: [
      tag('studied', 'studied'),
      tag('class', 'class'),
      tag('work', 'work'),
      tag('assignment', 'assignment'),
      tag('productive', 'productive'),
      tag('overwhelmed', 'overwhelmed'),
      tag('deadline', 'deadline'),
    ],
  },
  {
    id: 'social',
    label: 'Social',
    tags: [
      tag('date', 'date with me'),
      tag('called', 'called me'),
      tag('texted', 'texted me'),
      tag('friends', 'saw friends'),
      tag('family', 'family'),
      tag('comfort', 'needed comfort'),
      tag('felt-loved', 'felt loved'),
      tag('argument', 'argument'),
    ],
  },
  {
    id: 'fun',
    label: 'Fun',
    tags: [
      tag('music', 'music'),
      tag('movie', 'movie'),
      tag('show', 'show'),
      tag('shopping', 'went shopping'),
      tag('dessert', 'dessert'),
      tag('boba', 'boba'),
      tag('coffee', 'coffee'),
      tag('cute-outfit', 'cute outfit'),
      tag('small-win', 'small win'),
      tag('cat-cuddles', 'cat cuddles'),
    ],
  },
  {
    id: 'emotional',
    label: 'Emotional',
    tags: [
      tag('anxious', 'anxious'),
      tag('cried', 'cried'),
      tag('overthinking', 'overthinking'),
      tag('calm', 'calm moment'),
      tag('lonely', 'lonely'),
      tag('proud', 'proud'),
      tag('grateful', 'grateful'),
      tag('angry', 'angry'),
    ],
  },
]

export const PLANNED_TAG_CATEGORIES: TagCategory[] = [
  {
    id: 'planned-day',
    label: 'Today',
    tags: [
      tag('plan-work', 'work'),
      tag('plan-class', 'class'),
      tag('plan-date', 'date with me'),
      tag('plan-workout', 'workout'),
      tag('plan-appointment', 'appointment'),
      tag('plan-studying', 'studying'),
      tag('plan-errands', 'errands'),
      tag('plan-period', 'period expected'),
      tag('plan-social', 'social plans'),
      tag('plan-rest', 'rest day'),
    ],
  },
]

export const ALL_TAGS = TAG_CATEGORIES.flatMap((c) => c.tags)
export const ALL_PLANNED_TAGS = PLANNED_TAG_CATEGORIES.flatMap((c) => c.tags)

export function getTagById(id: string): TagItem | undefined {
  return ALL_TAGS.find((t) => t.id === id) ?? ALL_PLANNED_TAGS.find((t) => t.id === id)
}
