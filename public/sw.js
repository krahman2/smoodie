const FIRED = { date: '', keys: new Set() }

let reminderConfig = { enabled: false, reminders: [] }
let checkTimer = null

function loadFiredToday() {
  const today = new Date().toDateString()
  if (FIRED.date !== today) {
    FIRED.date = today
    FIRED.keys = new Set()
  }
  return FIRED.keys
}

function shouldFireNow(slot) {
  if (!slot.enabled) return false
  const now = new Date()
  const [h, m] = slot.time.split(':').map(Number)
  return now.getHours() === h && now.getMinutes() === m
}

function checkReminders() {
  if (!reminderConfig.enabled) return
  const fired = loadFiredToday()
  const todayKey = new Date().toDateString()

  for (const slot of reminderConfig.reminders) {
    const key = `${todayKey}-${slot.id}`
    if (shouldFireNow(slot) && !fired.has(key)) {
      fired.add(key)
      self.registration.showNotification('Smoodie', {
        body: slot.label || 'Gentle check-in time — how are you feeling?',
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        tag: `smoodie-${slot.id}`,
      })
    }
  }
}

function scheduleReminders() {
  if (checkTimer) clearInterval(checkTimer)
  checkTimer = null
  if (!reminderConfig.enabled) return
  checkReminders()
  checkTimer = setInterval(checkReminders, 15000)
}

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SYNC_REMINDERS') {
    reminderConfig = event.data.payload
    scheduleReminders()
  }
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      if (list.length > 0) return list[0].focus()
      return self.clients.openWindow('/')
    }),
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)))
})
