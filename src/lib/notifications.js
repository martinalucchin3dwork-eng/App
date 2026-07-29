/**
 * Notifiche locali via Notification API + Service Worker.
 * Nota: senza un backend push (VAPID/web-push) queste notifiche possono
 * scattare solo mentre l'app/tab è aperta (o il service worker attivo in
 * background dal browser) — non è vera push da server a app chiusa.
 */

export function isNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export async function requestNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return Notification.requestPermission();
}

export async function showLocalNotification(title, options = {}) {
  if (!isNotificationSupported() || Notification.permission !== 'granted') return;

  if ('serviceWorker' in navigator) {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      registration.showNotification(title, options);
      return;
    }
  }
  new Notification(title, options);
}
