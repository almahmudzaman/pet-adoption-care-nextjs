// public/service-worker.js
self.addEventListener('push', function(event) {
  const data = event.data.json();
  
  const options = {
    body: data.body || 'You have a new notification',
    icon: '/icon-192.png',           // Optional
    badge: '/icon-72.png',           // Optional
    data: {
      url: data.url || '/'
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title || 'PetAdopt', options)
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});