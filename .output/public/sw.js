// Голубь – сервис-воркер: уведомления + web push (фоновые)
self.addEventListener("install", () => {
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: "Новое сообщение", body: event.data ? event.data.text() : "" };
  }
  const title = data.title || "Новое сообщение";
  const options = {
    body: (data.body || "").slice(0, 140),
    icon: "/icon-192.png",
    badge: "/badge-96.png",
    tag: data.tag || "golub",
    renotify: true,
    data: { url: data.url || "/chats" },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

const OLD_ORIGINS = ["https://5.129.248.80.nip.io", "http://5.129.248.80.nip.io", "https://83.217.202.214.nip.io"];
function fixUrl(raw) {
  if (!raw) return "/chats";
  for (const o of OLD_ORIGINS) {
    if (raw.startsWith(o)) return "https://golyb.fun" + raw.slice(o.length);
  }
  return raw;
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = fixUrl(event.notification.data?.url);
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const c of all) {
        try {
          await c.focus();
          if ("navigate" in c) {
            try { await c.navigate(url); } catch (_) {}
          } else {
            c.postMessage({ type: "navigate", url });
          }
          return;
        } catch (_) {}
      }
      await self.clients.openWindow(url);
    })(),
  );
});
