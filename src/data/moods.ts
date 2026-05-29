import type { IconName } from '../icons/iconTypes'
import { moodIconName } from '../icons/iconTypes'

export type MoodCategoryId =
  | 'bad'
  | 'anxious'
  | 'low-energy'
  | 'neutral'
  | 'positive'

export interface MoodCategory {
  id: MoodCategoryId
  label: string
  description: string
}

export interface Mood {
  label: string
  icon: IconName
  category: MoodCategoryId
  categoryLabel: string
  valence: number
  energy: number
  color: string
  bgColor: string
  message: string
  afterSaveMessage: string
}

export const MOOD_CATEGORIES: MoodCategory[] = [
  { id: 'bad', label: 'Heavy', description: 'Bad / Heavy' },
  { id: 'anxious', label: 'Stressed', description: 'Anxious / Stressed' },
  { id: 'low-energy', label: 'Low energy', description: 'Low Energy' },
  { id: 'neutral', label: 'Okay', description: 'Neutral / Okay' },
  { id: 'positive', label: 'Good', description: 'Good / Positive' },
]

function m(
  label: string,
  category: MoodCategoryId,
  categoryLabel: string,
  valence: number,
  energy: number,
  color: string,
  bgColor: string,
  message: string,
  afterSaveMessage: string,
): Mood {
  return {
    label,
    icon: moodIconName(label),
    category,
    categoryLabel,
    valence,
    energy,
    color,
    bgColor,
    message,
    afterSaveMessage,
  }
}

export const MOODS: Mood[] = [
  m('depressed', 'bad', 'Heavy', -5, 1, '#60a5fa', '#dbeafe', 'This weight is real. You are still worthy of softness.', 'Thank you for being honest. You do not have to carry this alone.'),
  m('sad', 'bad', 'Heavy', -4, 2, '#93c5fd', '#eff6ff', "Sadness is allowed here.", 'Sadness logged with care. You showed up, and that matters.'),
  m('lonely', 'bad', 'Heavy', -4, 2, '#a5b4fc', '#eef2ff', 'Feeling alone hurts. You still matter.', 'You are not as alone as it feels right now.'),
  m('numb', 'bad', 'Heavy', -4, 1, '#c4b5fd', '#ede9fe', 'Numb is still a feeling. Be gentle with yourself.', 'Numb days count too. Rest if you need to.'),
  m('crying', 'bad', 'Heavy', -4, 3, '#93c5fd', '#eff6ff', 'Tears are not weakness. They are release.', 'Letting it out is brave. I am glad you checked in.'),
  m('hopeless', 'bad', 'Heavy', -5, 2, '#7dd3fc', '#e0f2fe', 'Even hopeless moments can soften, little by little.', 'This moment is not forever. You are still here.'),
  m('hurt', 'bad', 'Heavy', -4, 3, '#fda4af', '#ffe4e6', 'Being hurt is valid. You deserve care.', 'Your pain is seen. Be extra soft with yourself tonight.'),
  m('anxious', 'anxious', 'Stressed', -3, 5, '#fdba74', '#ffedd5', 'One breath at a time. You do not have to fix everything now.', 'Anxious moments pass. You are doing enough.'),
  m('overwhelmed', 'anxious', 'Stressed', -3, 5, '#fcd34d', '#fef9c3', 'Too much at once is exhausting. Make things smaller.', 'Overwhelm logged. Pick one tiny thing, or nothing at all.'),
  m('stressed', 'anxious', 'Stressed', -2, 4, '#fdba74', '#ffedd5', 'Stress means you care. Pause when you can.', 'Stress noted. You do not have to solve it all tonight.'),
  m('irritated', 'anxious', 'Stressed', -2, 4, '#fca5a5', '#fee2e2', 'Irritation is a signal. You are allowed to feel it.', 'It is okay to feel rubbed the wrong way today.'),
  m('angry', 'anxious', 'Stressed', -3, 5, '#f87171', '#fecaca', 'Anger often protects something tender underneath.', 'Your anger is valid. You can feel it safely here.'),
  m('restless', 'anxious', 'Stressed', -2, 4, '#fde68a', '#fef3c7', 'Restless energy is hard to hold. Move gently if it helps.', 'Restlessness logged. A small reset might help later.'),
  m('panicky', 'anxious', 'Stressed', -4, 5, '#fb923c', '#ffedd5', 'Ground yourself: name 3 things you can see.', 'Panic is scary. This moment will soften. You are safe enough to pause.'),
  m('tired', 'low-energy', 'Low energy', -1, 1, '#c4b5fd', '#ede9fe', 'Rest is not lazy. Rest is love.', 'Rest counts too. You deserve softness today.'),
  m('drained', 'low-energy', 'Low energy', -2, 1, '#a78bfa', '#ede9fe', 'Running on empty is hard. Do less if you can.', 'Drained days need extra gentleness.'),
  m('sleepy', 'low-energy', 'Low energy', -1, 1, '#ddd6fe', '#f5f3ff', 'Sleepy bodies need care, not pressure.', 'Sleepy check-in saved. Rest when you can.'),
  m('unmotivated', 'low-energy', 'Low energy', -2, 2, '#d4d4d8', '#f4f4f5', 'No motivation does not mean no worth.', 'Unmotivated is okay. Tiny steps still count.'),
  m('sick', 'low-energy', 'Low energy', -2, 2, '#86efac', '#dcfce7', 'Being sick is a full job. Rest is the plan.', 'Feel better soon. Take up as little space as you need.'),
  m('foggy', 'low-energy', 'Low energy', -1, 2, '#cbd5e1', '#f1f5f9', 'Brain fog is real. Go slowly.', 'Foggy days are valid. One thing at a time.'),
  m('okay', 'neutral', 'Okay', 0, 2, '#fde68a', '#fef9c3', 'An okay moment still counts.', "An okay check-in still counts. I'm glad you're here."),
  m('calm', 'neutral', 'Okay', 2, 1, '#86efac', '#dcfce7', 'Calm is a gift. Enjoy the quiet.', 'Lovely to see a calm moment here.'),
  m('meh', 'neutral', 'Okay', -1, 2, '#e4e4e7', '#fafafa', 'Meh is a mood too. No need to perform.', 'Meh logged honestly. That is enough.'),
  m('normal', 'neutral', 'Okay', 1, 2, '#fef3c7', '#fffbeb', 'A normal moment is quietly good.', 'Normal days hold steady magic.'),
  m('unsure', 'neutral', 'Okay', 0, 2, '#e9d5ff', '#faf5ff', 'Not knowing is okay. You can just notice.', 'Unsure is fine. You checked in anyway.'),
  m('happy', 'positive', 'Good', 4, 4, '#f9a8d4', '#fce7f3', 'Your happiness makes the world softer.', 'I love seeing this bright moment here.'),
  m('peaceful', 'positive', 'Good', 3, 1, '#a7f3d0', '#d1fae5', 'Peace is precious. Savor it.', 'Peaceful moments are worth remembering.'),
  m('proud', 'positive', 'Good', 4, 3, '#fcd34d', '#fef3c7', 'You did something meaningful. Be proud.', 'So proud of you for this moment.'),
  m('productive', 'positive', 'Good', 3, 4, '#fde68a', '#fef9c3', 'Getting things done feels good.', 'Productive energy logged. Well done.'),
  m('excited', 'positive', 'Good', 4, 5, '#fb7185', '#ffe4e6', 'Excitement is sparkly. Enjoy it.', 'Your excitement is contagious in the best way.'),
  m('grateful', 'positive', 'Good', 4, 3, '#fda4af', '#ffe4e6', 'Gratitude is a gentle kind of glow.', 'Grateful moments are beautiful to capture.'),
  m('loved', 'positive', 'Good', 5, 3, '#fb7185', '#ffe4e6', 'You are so deeply loved.', 'Your little world is glowing right now.'),
  m('playful', 'positive', 'Good', 4, 4, '#f9a8d4', '#fce7f3', 'Playfulness is medicine.', 'Playful energy saved. Keep the spark.'),
  m('confident', 'positive', 'Good', 4, 4, '#f472b6', '#fce7f3', 'You are capable and growing.', 'Confidence looks good on you.'),
]

export const MOOD_BY_LABEL = Object.fromEntries(MOODS.map((mood) => [mood.label, mood])) as Record<string, Mood>

export function getMoodsByCategory(category: MoodCategoryId): Mood[] {
  return MOODS.filter((m) => m.category === category)
}

export function valenceToColor(valence: number): string {
  if (valence <= -4) return '#93c5fd'
  if (valence <= -2) return '#bfdbfe'
  if (valence <= -1) return '#c4b5fd'
  if (valence <= 0) return '#fef3c7'
  if (valence <= 2) return '#fde68a'
  if (valence <= 3) return '#f9a8d4'
  return '#fb7185'
}
