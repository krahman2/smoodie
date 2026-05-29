import { randomReminderMessage, type ReminderSlot } from '../data/reminderMessages'
import { getSettings, saveSettings } from './storage'

const FIRED_KEY = 'smoodie-fired-reminders'
const REMINDERS_KEY = 'smoodie-reminder-config'

const APP_NAME = 'Smoodie'
const ICON = '/icons/icon-192.png'

export function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) return Promise.resolve('denied')
  if (Notification.permission === 'granted') return Promise.resolve('granted')
  if (Notification.permission === 'denied') return Promise.resolve('denied')
  return Notification.requestPermission()
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null
  try {
    const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' })
    await navigator.serviceWorker.ready
    return reg
  } catch {
    return null
  }
}

function loadFiredToday(): Set<string> {
  try {
    const raw = localStorage.getItem(FIRED_KEY)
    const data = raw ? JSON.parse(raw) : {}
    const today = new Date().toDateString()
    if (data.date !== today) return new Set()
    return new Set(data.keys as string[])
  } catch {
    return new Set()
  }
}

function saveFiredToday(keys: Set<string>): void {
  localStorage.setItem(
    FIRED_KEY,
    JSON.stringify({ date: new Date().toDateString(), keys: [...keys] }),
  )
}

function persistReminderConfig(reminders: ReminderSlot[], enabled: boolean): void {
  localStorage.setItem(REMINDERS_KEY, JSON.stringify({ reminders, enabled }))
  syncRemindersToServiceWorker(reminders, enabled)
}

async function syncRemindersToServiceWorker(
  reminders: ReminderSlot[],
  enabled: boolean,
): Promise<void> {
  if (!('serviceWorker' in navigator)) return
  try {
    const reg = await navigator.serviceWorker.ready
    reg.active?.postMessage({ type: 'SYNC_REMINDERS', payload: { reminders, enabled } })
  } catch {
    // ignore
  }
}

export async function showSoftReminder(title?: string, body?: string): Promise<void> {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  const message = body ?? randomReminderMessage()
  const options = {
    body: message,
    icon: ICON,
    badge: ICON,
    tag: 'smoodie-reminder',
  } satisfies NotificationOptions

  try {
    const reg = await navigator.serviceWorker.ready
    await reg.showNotification(title ?? APP_NAME, options)
  } catch {
    try {
      new Notification(title ?? APP_NAME, options)
    } catch {
      // ignore
    }
  }
}

let reminderInterval: ReturnType<typeof setInterval> | null = null
let firedToday = loadFiredToday()

function parseTime(time: string): { h: number; m: number } {
  const [h, m] = time.split(':').map(Number)
  return { h, m }
}

function shouldFireNow(slot: ReminderSlot): boolean {
  if (!slot.enabled) return false
  const now = new Date()
  const { h, m } = parseTime(slot.time)
  return now.getHours() === h && now.getMinutes() === m
}

function checkAndFireReminders(): void {
  const settings = getSettings()
  if (!settings.remindersEnabled) return

  firedToday = loadFiredToday()
  const todayKey = new Date().toDateString()

  for (const slot of settings.reminders) {
    const key = `${todayKey}-${slot.id}`
    if (shouldFireNow(slot) && !firedToday.has(key)) {
      firedToday.add(key)
      saveFiredToday(firedToday)
      showSoftReminder(slot.label)
    }
  }
}

function onVisibilityChange(): void {
  if (document.visibilityState === 'visible') {
    checkAndFireReminders()
  }
}

export function startReminderScheduler(): void {
  clearReminderInterval()
  const settings = getSettings()
  if (!settings.remindersEnabled) return

  persistReminderConfig(settings.reminders, true)
  checkAndFireReminders()

  reminderInterval = setInterval(checkAndFireReminders, 15_000)

  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('focus', checkAndFireReminders)
}

function clearReminderInterval(): void {
  if (reminderInterval) {
    clearInterval(reminderInterval)
    reminderInterval = null
  }
  document.removeEventListener('visibilitychange', onVisibilityChange)
  window.removeEventListener('focus', checkAndFireReminders)
}

export function stopReminderScheduler(): void {
  clearReminderInterval()
  persistReminderConfig(getSettings().reminders, false)
}

export async function enableReminders(reminders: ReminderSlot[]): Promise<boolean> {
  await registerServiceWorker()
  const perm = await requestNotificationPermission()
  if (perm !== 'granted') return false
  const settings = getSettings()
  saveSettings({ ...settings, remindersEnabled: true, reminders })
  startReminderScheduler()
  return true
}

export async function initNotifications(): Promise<void> {
  await registerServiceWorker()
  const settings = getSettings()
  await syncRemindersToServiceWorker(settings.reminders, settings.remindersEnabled)
  if (settings.remindersEnabled) {
    startReminderScheduler()
  }
}

export async function sendTestNotification(): Promise<boolean> {
  const perm = await requestNotificationPermission()
  if (perm !== 'granted') return false
  await registerServiceWorker()
  await showSoftReminder('Smoodie', 'Notifications are working — gentle nudges only')
  return true
}
