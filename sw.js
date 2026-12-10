// The Market service worker — Web Push alerts.
self.addEventListener('push', event => {
  let d = {title: 'The Market', body: ''};
  try { d = event.data.json(); } catch (e) { /* keep defaults */ }
  event.waitUntil(self.registration.showNotification(d.title, {
    body: d.body,
    icon: 'https://benleeservers.taild1044c.ts.net:10000/stocks/icons/icon-192.png',
    badge: 'https://benleeservers.taild1044c.ts.net:10000/stocks/icons/icon-192.png',
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('.'));
});
self.addEventListener('fetch', () => { /* network only */ });
