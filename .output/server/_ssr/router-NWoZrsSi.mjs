import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, O as Outlet, d as useLocation, e as useRouterState, f as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import { c as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-BxM8FKMU.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { W, r as rn, u as ur, V as Ve, S as Sn } from "../_libs/livekit__components-react.mjs";
import { T as Track } from "../_libs/livekit-client.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-Ciruj-I1.mjs";
import { R as Root2, T as Trigger, I as Icon, P as Portal, C as Content2, V as Viewport, a as Item, b as ItemIndicator, c as ItemText, S as ScrollUpButton, d as ScrollDownButton, L as Label, e as Separator } from "../_libs/radix-ui__react-select.mjs";
import { n as ns } from "../_libs/react-virtuoso.mjs";
import { r as reactDomExports } from "../_libs/react-dom.mjs";
import { c as create } from "../_libs/zustand.mjs";
import { X, T as Trash2, M as Menu, U as Users, P as Phone, B as Bookmark, S as Settings, a as User, L as LogOut, b as Search, c as SquarePen, d as MessageCircle, e as Lock, f as Megaphone, C as Compass, g as SquareCheckBig, h as CircleDot, i as Mic, V as Video, I as Image$1, j as Paperclip, k as BellOff, l as Pin, A as ArchiveRestore, m as Archive, n as Pencil, o as Copy, F as Forward, p as PanelLeftOpen, q as ArrowLeft, E as EllipsisVertical, r as UserMinus, s as UserPlus, t as Clock, u as PinOff, v as Check, w as MessageSquare, x as CheckCheck, y as ChevronDown, z as CornerUpLeft, D as ImagePlus, G as ChartColumn, H as Smile, J as LoaderCircle, K as Square, N as Mail, O as SmilePlus, Q as PhoneOutgoing, R as PhoneIncoming, W as Camera, Y as Moon, Z as Sun, _ as Bell, $ as Volume2, a0 as Download, a1 as Shield, a2 as ShieldOff, a3 as FolderTree, a4 as Globe, a5 as PhoneOff, a6 as PanelLeftClose, a7 as Plus, a8 as ChevronLeft, a9 as Apple, aa as Smartphone, ab as Monitor, ac as ChevronRight, ad as Circle, ae as MicOff, af as MonitorOff, ag as MonitorUp, ah as Pause, ai as Play, aj as CircleCheck, ak as Send, al as MessageSquarePlus, am as ShieldBan, an as Heart, ao as ChevronUp, ap as VideoOff, aq as FlipHorizontal2 } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:http";
import "node:stream/promises";
import "node:https";
import "node:http2";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "./createMiddleware-BvN2ghIY.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
const appCss = "/assets/styles-DWvG7siG.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const registerUser = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  username: stringType().min(3).max(32).regex(/^[a-z0-9_]+$/),
  password: stringType().min(6).max(128)
})).handler(createSsrRpc("9153384b41a9118c29560612fca4b0444eac6b036153a82d5aeb720adf1a676f"));
function getPublicUrl(bucket, path) {
  const base = supabase.storageUrl ?? "https://api.golyb.fun/storage/v1";
  return `${base}/object/public/${bucket}/${path}`;
}
const TTL_MS = 55 * 60 * 1e3;
const cache$2 = /* @__PURE__ */ new Map();
const inflight = /* @__PURE__ */ new Map();
async function getSignedUrl$1(bucket, path) {
  if (!path) return null;
  const key = `${bucket}/${path}`;
  const now = Date.now();
  const hit = cache$2.get(key);
  if (hit && hit.expires > now) return hit.url;
  const pending = inflight.get(key);
  if (pending) return pending;
  const p = (async () => {
    const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 60);
    const url = data?.signedUrl ?? null;
    if (url) cache$2.set(key, { url, expires: now + TTL_MS });
    inflight.delete(key);
    return url;
  })();
  inflight.set(key, p);
  return p;
}
const getAvatarSignedUrl = (path) => Promise.resolve(path ? getPublicUrl("avatars", path) : null);
const getChatMediaSignedUrl = (path) => getSignedUrl$1("chat-media", path);
const EMAIL_SUFFIX = "@golub.fun";
const usernameToEmail = (u) => `${u.toLowerCase()}${EMAIL_SUFFIX}`;
async function loadProfile(userId) {
  const { data, error } = await supabase.from("profiles").select("id, username, display_name, avatar_url").eq("id", userId).maybeSingle();
  if (error || !data) return null;
  let avatarUrl = null;
  if (data.avatar_url) {
    avatarUrl = await getAvatarSignedUrl(data.avatar_url);
  }
  return {
    id: data.id,
    username: data.username,
    displayName: data.display_name,
    avatarUrl
  };
}
const useAuth = create()((set, get) => ({
  user: null,
  isAuthenticated: false,
  initializing: true,
  _setUser: (user) => set({ user, isAuthenticated: !!user }),
  login: async (username, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: usernameToEmail(username),
      password
    });
    if (error) throw new Error("Неверный ник или пароль");
  },
  register: async (username, password) => {
    await registerUser({ data: { username, password } });
    const { error } = await supabase.auth.signInWithPassword({
      email: usernameToEmail(username),
      password
    });
    if (error) throw new Error("Аккаунт создан, но войти не удалось. Попробуйте войти вручную.");
  },
  refreshProfile: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      set({ user: null, isAuthenticated: false });
      return;
    }
    const profile = await loadProfile(data.user.id);
    set({ user: profile, isAuthenticated: !!profile });
  },
  updateAvatar: async (file) => {
    const u = get().user;
    if (!u) throw new Error("Не авторизован");
    if (file === null) {
      await supabase.from("profiles").update({ avatar_url: null }).eq("id", u.id);
      await get().refreshProfile();
      return;
    }
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `${u.id}/avatar.${ext}`;
    const { error: upErr } = await supabase.storage.from("avatars").upload(path, file, { upsert: true, contentType: file.type });
    if (upErr) throw upErr;
    const { error: dbErr } = await supabase.from("profiles").update({ avatar_url: path }).eq("id", u.id);
    if (dbErr) throw dbErr;
    await get().refreshProfile();
  },
  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null, isAuthenticated: false });
  }
}));
if (typeof window !== "undefined") {
  void (async () => {
    const { data } = await supabase.auth.getSession();
    const uid = data.session?.user.id;
    if (data.session?.access_token) {
      try {
        supabase.realtime.setAuth(data.session.access_token);
      } catch {
      }
    }
    if (uid) {
      const profile = await loadProfile(uid);
      useAuth.getState()._setUser(profile);
    }
    useAuth.setState({ initializing: false });
  })();
  supabase.auth.onAuthStateChange((event, session) => {
    if (session?.access_token) {
      try {
        supabase.realtime.setAuth(session.access_token);
      } catch {
      }
    }
    if (event === "SIGNED_OUT") {
      useAuth.getState()._setUser(null);
      return;
    }
    if (event === "SIGNED_IN" || event === "USER_UPDATED") {
      const uid = session?.user.id;
      if (!uid) return;
      setTimeout(async () => {
        const profile = await loadProfile(uid);
        useAuth.getState()._setUser(profile);
      }, 0);
    }
  });
}
async function avatarSignedUrl(path) {
  return getAvatarSignedUrl(path);
}
const STORAGE_KEY$1 = "golub.push.enabled";
const NOTIFICATION_ICON = "/icon-192.png";
const NOTIFICATION_BADGE = "/badge-96.png";
function isPushEnabled() {
  if (typeof window === "undefined") return false;
  if (!("Notification" in window)) return false;
  return localStorage.getItem(STORAGE_KEY$1) !== "0" && Notification.permission === "granted";
}
function setPushEnabledFlag(on) {
  if (typeof window === "undefined") return;
  if (on) localStorage.setItem(STORAGE_KEY$1, "1");
  else localStorage.setItem(STORAGE_KEY$1, "0");
}
async function getSWRegistration() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    const existing = await navigator.serviceWorker.getRegistration("/sw.js");
    const reg = existing ? await existing.update().catch(() => existing) : await navigator.serviceWorker.register("/sw.js");
    if (reg.installing || reg.waiting) {
      await new Promise((resolve) => {
        const sw = reg.installing || reg.waiting;
        if (!sw) return resolve();
        sw.addEventListener("statechange", () => {
          if (sw.state === "activated") resolve();
        });
        setTimeout(resolve, 3e3);
      });
    }
    await navigator.serviceWorker.ready.catch(() => {
    });
    return reg;
  } catch {
    return null;
  }
}
const VAPID_PUBLIC_KEY = "BArua59DcoVy4RPecipr3JXOtYRoIpdROhhQ4MYHjsXLitiu4YL_a-QeDTXn9WeDcOhM6qKW_skxmn9Vin-JyM0";
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}
async function ensurePushSubscription(userId) {
  try {
    if (typeof window === "undefined") return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;
    const reg = await getSWRegistration();
    if (!reg) return;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY).buffer
      });
    }
    const json = sub.toJSON();
    if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) return;
    await supabase.from("push_subscriptions").upsert(
      {
        user_id: userId,
        endpoint: json.endpoint,
        p256dh: json.keys.p256dh,
        auth: json.keys.auth
      },
      { onConflict: "endpoint" }
    );
  } catch {
  }
}
let audioCtx = null;
function playNotificationSound() {
  if (typeof window === "undefined") return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const now = audioCtx.currentTime;
    const beep = (freq, start, dur) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + start);
      gain.gain.linearRampToValueAtTime(0.18, now + start + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + start + dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur);
    };
    beep(880, 0, 0.18);
    beep(1175, 0.12, 0.22);
  } catch {
  }
}
async function showNotificationSafely(title, options) {
  const reg = await getSWRegistration();
  if (reg && "showNotification" in reg) {
    try {
      await reg.showNotification(title, options);
      return;
    } catch {
    }
  }
  try {
    new Notification(title, options);
  } catch {
  }
}
function useGlobalNotifications() {
  const { user } = useAuth();
  const location = useLocation();
  const pathRef = reactExports.useRef(location.pathname);
  reactExports.useEffect(() => {
    pathRef.current = location.pathname;
  }, [location.pathname]);
  reactExports.useEffect(() => {
    void getSWRegistration();
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        void Notification.requestPermission().then((perm) => {
          if (perm === "granted") {
            setPushEnabledFlag(true);
            if (user) void ensurePushSubscription(user.id);
          }
        });
      } else if (Notification.permission === "granted") {
        setPushEnabledFlag(true);
        if (user) void ensurePushSubscription(user.id);
      }
    }
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    const onMsg = (e) => {
      const data = e.data;
      if (data?.type === "navigate" && data.url) window.location.href = data.url;
    };
    navigator.serviceWorker.addEventListener("message", onMsg);
    return () => navigator.serviceWorker.removeEventListener("message", onMsg);
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    if (typeof window === "undefined") return;
    if (!("Notification" in window)) return;
    const channel = supabase.channel("app-global").on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "messages" },
      async (payload) => {
        const m = payload.new;
        if (m.author_id === user.id) return;
        playNotificationSound();
        if (!isPushEnabled()) return;
        let title = "Новое сообщение";
        const { data: prof } = await supabase.from("profiles").select("display_name, username").eq("id", m.author_id).maybeSingle();
        if (prof) title = prof.display_name || prof.username || title;
        let body = "";
        const raw = m.body ?? "";
        if (raw.startsWith("enc1:")) {
          body = "🔒 Зашифрованное сообщение";
        } else if (raw) {
          body = raw.slice(0, 140);
        } else if (m.attachment_type) {
          const t = m.attachment_type;
          body = t.startsWith("videonote") ? "🎥 Видеосообщение" : t.startsWith("audio") ? "🎤 Голосовое сообщение" : t.startsWith("video") ? "📹 Видео" : t.startsWith("image") ? "🖼 Фото" : "📎 Файл";
        }
        await showNotificationSafely(title, {
          body,
          icon: NOTIFICATION_ICON,
          badge: NOTIFICATION_BADGE,
          tag: `message-${m.id}`,
          renotify: true,
          data: { url: `/chats/${m.chat_id}` }
        });
      }
    ).subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [user]);
}
const READ_PREFIX = "golub.read.";
function getLastRead(chatId) {
  if (typeof window === "undefined") return 0;
  const v = localStorage.getItem(READ_PREFIX + chatId);
  return v ? Number(v) || 0 : 0;
}
function markChatRead(chatId) {
  if (typeof window === "undefined") return;
  localStorage.setItem(READ_PREFIX + chatId, String(Date.now()));
  window.dispatchEvent(new CustomEvent("golub:read", { detail: chatId }));
}
const HEARTBEAT_MS = 3e4;
function usePresenceHeartbeat() {
  const user = useAuth((s) => s.user);
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    let timer = null;
    const ping = async () => {
      if (cancelled) return;
      if (document.visibilityState !== "visible") return;
      try {
        await supabase.rpc("touch_last_seen");
      } catch {
      }
    };
    const start = () => {
      void ping();
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => void ping(), HEARTBEAT_MS);
    };
    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    start();
    const onVis = () => {
      if (document.visibilityState === "visible") start();
      else stop();
    };
    const onOnline = () => start();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", onOnline);
    window.addEventListener("online", onOnline);
    return () => {
      cancelled = true;
      stop();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", onOnline);
      window.removeEventListener("online", onOnline);
    };
  }, [user]);
}
const ONLINE_THRESHOLD_MS = 9e4;
function isOnline(lastSeenAt) {
  if (!lastSeenAt) return false;
  return Date.now() - new Date(lastSeenAt).getTime() < ONLINE_THRESHOLD_MS;
}
function formatLastSeen(lastSeenAt) {
  if (!lastSeenAt) return "был(а) недавно";
  const t = new Date(lastSeenAt);
  const diff = Date.now() - t.getTime();
  if (diff < ONLINE_THRESHOLD_MS) return "в сети";
  const min = Math.floor(diff / 6e4);
  if (min < 60) return `был(а) ${min} мин назад`;
  const hours = Math.floor(min / 60);
  if (hours < 5) return `был(а) ${hours} ч назад`;
  const now = /* @__PURE__ */ new Date();
  const sameDay = t.toDateString() === now.toDateString();
  if (sameDay) {
    return `был(а) сегодня в ${t.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}`;
  }
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (t.toDateString() === yesterday.toDateString()) {
    return `был(а) вчера в ${t.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}`;
  }
  const sameYear = t.getFullYear() === now.getFullYear();
  return `был(а) ${t.toLocaleDateString("ru-RU", { day: "numeric", month: "short", ...sameYear ? {} : { year: "numeric" } })}`;
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function UserAvatar({ name, url, size = 40, className, online }) {
  const initial = (name?.[0] ?? "?").toUpperCase();
  const style = { width: size, height: size, fontSize: Math.max(12, size * 0.4) };
  const dotSize = Math.max(8, Math.round(size * 0.26));
  const [failed, setFailed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setFailed(false);
  }, [url]);
  const avatar = url && !failed ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: url,
      alt: name ?? "avatar",
      style,
      className: cn("shrink-0 rounded-full object-cover", className),
      onError: () => setFailed(true)
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      style: { ...style, background: "var(--gradient-primary)" },
      className: cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold text-primary-foreground",
        className
      ),
      children: initial
    }
  );
  if (!online) return avatar;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block shrink-0", style: { width: size, height: size }, children: [
    avatar,
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        "aria-label": "в сети",
        className: "absolute rounded-full",
        style: {
          width: dotSize,
          height: dotSize,
          right: 0,
          bottom: 0,
          backgroundColor: "#4ade80"
        }
      }
    )
  ] });
}
async function fileToCompressedBlob(file, side = 512, quality = 0.85) {
  const bitmap = await createImageBitmap(file);
  const size = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - size) / 2;
  const sy = (bitmap.height - size) / 2;
  const canvas = document.createElement("canvas");
  canvas.width = side;
  canvas.height = side;
  const ctx2 = canvas.getContext("2d");
  ctx2.drawImage(bitmap, sx, sy, size, size, 0, 0, side, side);
  return await new Promise(
    (resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error("toBlob failed")), "image/jpeg", quality)
  );
}
const RELEASES = "https://golyb.fun/download";
const NATIVE_LINKS = {
  android: { url: `${RELEASES}/golub-latest.apk`, label: "Скачать APK", icon: Smartphone },
  windows: { url: `${RELEASES}/golub-setup.exe`, label: "Скачать .exe", icon: Monitor },
  mac: { url: `${RELEASES}/golub.dmg`, label: "Скачать .dmg", icon: Monitor }
};
function detectNativePlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/windows/i.test(ua)) return "windows";
  if (/macintosh/i.test(ua)) return "mac";
  return null;
}
const DISMISS_KEY = "golub:install-banner-dismissed";
function useIsInstalled() {
  const [installed, setInstalled] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const check = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    setInstalled(check());
    const onInstalled = () => setInstalled(true);
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);
  return installed;
}
function InstallBanner() {
  const installed = useIsInstalled();
  const [prompt, setPrompt] = reactExports.useState(null);
  const [dismissed, setDismissed] = reactExports.useState(true);
  const [iosHint, setIosHint] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setDismissed(sessionStorage.getItem(DISMISS_KEY) === "1");
    const w = window;
    if (w.__bipEvent) setPrompt(w.__bipEvent);
    const onReady = () => {
      if (w.__bipEvent) setPrompt(w.__bipEvent);
    };
    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    window.addEventListener("bip-ready", onReady);
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => {
      window.removeEventListener("bip-ready", onReady);
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, []);
  if (installed || dismissed) return null;
  const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const nativePlatform = detectNativePlatform();
  const native = nativePlatform ? NATIVE_LINKS[nativePlatform] : null;
  const NativeIcon = native?.icon ?? Download;
  const handleInstall = async () => {
    if (prompt) {
      await prompt.prompt();
      await prompt.userChoice;
      setPrompt(null);
      return;
    }
    if (isIos) setIosHint(true);
  };
  const close = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  };
  if (native && !prompt) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-[70] mx-2 mt-2 shrink-0 rounded-xl border border-primary/20 bg-background/95 shadow-lg sm:mx-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-3xl items-center gap-3 px-4 py-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(NativeIcon, { className: "size-4 shrink-0 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: "Голубь как нативное приложение" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "Быстрее, с уведомлениями, работает в трее" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: native.url,
          onClick: close,
          className: "shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 flex items-center gap-1",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-3" }),
            native.label
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: close,
          "aria-label": "Закрыть",
          className: "shrink-0 rounded-md p-1 text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-[70] mx-2 mt-2 shrink-0 rounded-xl border border-primary/20 bg-background/95 shadow-lg sm:mx-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-3xl items-center gap-3 px-4 py-2.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-4 shrink-0 text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: "Установите Голубя как приложение" }),
      iosHint ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
        "Safari: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Поделиться" }),
        " →",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«На экран Домой»" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "Быстрее запускается, работает оффлайн и присылает уведомления." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: handleInstall,
        className: "shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90",
        children: isIos && !prompt ? "Как?" : "Установить"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: close,
        "aria-label": "Закрыть",
        className: "shrink-0 rounded-md p-1 text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
      }
    )
  ] }) });
}
const useSidebar = create((set) => ({
  navCollapsed: false,
  chatsCollapsed: false,
  toggleNav: () => set((s) => ({ navCollapsed: !s.navCollapsed })),
  toggleChats: () => set((s) => ({ chatsCollapsed: !s.chatsCollapsed })),
  setNavCollapsed: (v) => set({ navCollapsed: v }),
  setChatsCollapsed: (v) => set({ chatsCollapsed: v })
}));
const navItems = [
  { to: "/chats", label: "Чаты", icon: MessageCircle },
  { to: "/contacts", label: "Контакты", icon: Users },
  { to: "/calls", label: "Звонки", icon: Phone },
  { to: "/settings", label: "Настройки", icon: Settings },
  { to: "/profile", label: "Профиль", icon: User }
];
function AppShell({ children, hideNavOnMobile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const navCollapsed = useSidebar((s) => s.navCollapsed);
  const setNavCollapsed = useSidebar((s) => s.setNavCollapsed);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const menuRef = reactExports.useRef(null);
  const showBurger = false;
  reactExports.useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-svh w-full overflow-hidden bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: cn("hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex", navCollapsed && "md:hidden"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-5 py-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/icon-512.png", alt: "Голубь", width: 32, height: 32, className: "rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-semibold tracking-tight", children: "Голубь" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: "мессенджер" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setNavCollapsed(true),
            className: "flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            "aria-label": "Скрыть меню",
            title: "Скрыть меню",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PanelLeftClose, { className: "size-5" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 space-y-1 px-3", children: navItems.map((item) => {
        const active = location.pathname.startsWith(item.to);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: item.to,
            preload: "intent",
            resetScroll: false,
            className: cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "size-4" }),
              item.label
            ]
          },
          item.to
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg px-2 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: user?.displayName, url: user?.avatarUrl, size: 36 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: user?.displayName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs text-muted-foreground", children: [
            "@",
            user?.username
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => {
              logout();
              navigate({ to: "/auth" });
            },
            className: "rounded-md p-2 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
            "aria-label": "Выйти",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" })
          }
        )
      ] }) })
    ] }),
    showBurger,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: [
      !hideNavOnMobile && /* @__PURE__ */ jsxRuntimeExports.jsx(InstallBanner, {}),
      children
    ] }),
    !hideNavOnMobile && /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "fixed inset-x-0 bottom-0 z-40 md:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-t-3xl bg-[#1e2a3a] px-2 pb-[max(env(safe-area-inset-bottom),0.4rem)] pt-1.5 shadow-[0_-8px_24px_rgba(0,0,0,0.25)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-around", children: navItems.map((item) => {
      const active = location.pathname.startsWith(item.to);
      const isProfile = item.to === "/profile";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: item.to,
          preload: "intent",
          resetScroll: false,
          className: cn(
            "flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1.5 text-[10px] font-medium transition-colors",
            active ? "bg-[#2f4a6b] text-[#2AABEE]" : "text-white/80"
          ),
          children: [
            isProfile ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: user?.displayName, url: user?.avatarUrl, size: 20 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "size-5", strokeWidth: 2 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.label })
          ]
        },
        item.to
      );
    }) }) }) })
  ] });
}
function useRequireAuth() {
  const navigate = useNavigate();
  const isAuthenticated = useAuth((s) => s.isAuthenticated);
  const initializing = useAuth((s) => s.initializing);
  reactExports.useEffect(() => {
    if (!initializing && !isAuthenticated) navigate({ to: "/auth", replace: true });
  }, [isAuthenticated, initializing, navigate]);
  return !initializing && isAuthenticated;
}
function SwipeRow({
  leftActions = [],
  children
}) {
  const [dx, setDx] = reactExports.useState(0);
  const [animating, setAnimating] = reactExports.useState(false);
  const startXRef = reactExports.useRef(null);
  const startYRef = reactExports.useRef(null);
  const lockedRef = reactExports.useRef(null);
  const firedRef = reactExports.useRef(false);
  const TRIGGER = 72;
  const REVEAL_MAX = 96 * Math.max(1, leftActions.length);
  const onTouchStart = (e) => {
    if (leftActions.length === 0) return;
    const t = e.touches[0];
    startXRef.current = t.clientX;
    startYRef.current = t.clientY;
    lockedRef.current = null;
    firedRef.current = false;
    setAnimating(false);
  };
  const onTouchMove = (e) => {
    if (startXRef.current == null) return;
    const t = e.touches[0];
    const dX = t.clientX - startXRef.current;
    const dY = t.clientY - (startYRef.current ?? t.clientY);
    if (!lockedRef.current) {
      if (Math.abs(dX) > 6 || Math.abs(dY) > 6) {
        lockedRef.current = Math.abs(dX) > Math.abs(dY) ? "x" : "y";
      }
    }
    if (lockedRef.current !== "x") return;
    const clamped = Math.max(-REVEAL_MAX - 20, Math.min(0, dX));
    setDx(clamped);
  };
  const onTouchEnd = () => {
    const final = dx;
    setAnimating(true);
    if (lockedRef.current === "x" && final <= -140 && leftActions[0]) {
      firedRef.current = true;
      leftActions[0].onTrigger();
      setDx(0);
    } else if (lockedRef.current === "x" && final <= -TRIGGER && leftActions[0]) {
      firedRef.current = true;
      leftActions[0].onTrigger();
      setDx(0);
    } else {
      setDx(0);
    }
    startXRef.current = null;
    startYRef.current = null;
    lockedRef.current = null;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full min-w-0 overflow-hidden", children: [
    leftActions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 right-0 flex items-stretch", children: leftActions.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex w-24 items-center justify-center text-white ${a.color}`,
        style: { opacity: Math.min(1, Math.abs(dx) / TRIGGER) },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 text-[11px] font-medium", children: [
          a.icon,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: a.label })
        ] })
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full min-w-0",
        onTouchStart,
        onTouchMove,
        onTouchEnd,
        onTouchCancel: onTouchEnd,
        onClickCapture: (e) => {
          if (firedRef.current) {
            firedRef.current = false;
            e.preventDefault();
            e.stopPropagation();
          }
        },
        style: {
          transform: `translateX(${dx}px)`,
          transition: animating ? "transform 220ms cubic-bezier(0.22,1,0.36,1)" : "none"
        },
        children
      }
    )
  ] });
}
const STORY_DURATION_MS = 5e3;
const STORY_MAX_DIM = 1280;
const signedUrlCache = /* @__PURE__ */ new Map();
const avatarUrlCache = /* @__PURE__ */ new Map();
async function compressImage(file) {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bitmap = await createImageBitmap(file).catch(async () => {
      const url = URL.createObjectURL(file);
      try {
        const img = await new Promise((resolve, reject) => {
          const i = new Image();
          i.onload = () => resolve(i);
          i.onerror = reject;
          i.src = url;
        });
        return img;
      } finally {
        URL.revokeObjectURL(url);
      }
    });
    const w = bitmap.width;
    const h = bitmap.height;
    if (!w || !h) return file;
    const scale = Math.min(1, STORY_MAX_DIM / Math.max(w, h));
    const tw = Math.round(w * scale);
    const th = Math.round(h * scale);
    const canvas = document.createElement("canvas");
    canvas.width = tw;
    canvas.height = th;
    const ctx2 = canvas.getContext("2d");
    if (!ctx2) return file;
    ctx2.drawImage(bitmap, 0, 0, tw, th);
    const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}
async function getSignedUrl(path) {
  const cached = signedUrlCache.get(path);
  if (cached && cached.expires > Date.now()) return cached.url;
  const { data } = await supabase.storage.from("stories").createSignedUrl(path, 60 * 60);
  if (!data?.signedUrl) return null;
  signedUrlCache.set(path, { url: data.signedUrl, expires: Date.now() + 55 * 60 * 1e3 });
  return data.signedUrl;
}
async function signAvatar(bucket, path) {
  if (!path) return null;
  const key = `${bucket}:${path}`;
  const cached = avatarUrlCache.get(key);
  if (cached && cached.expires > Date.now()) return cached.url;
  const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 60);
  if (!data?.signedUrl) return null;
  avatarUrlCache.set(key, { url: data.signedUrl, expires: Date.now() + 55 * 60 * 1e3 });
  return data.signedUrl;
}
function StoriesStrip({ compact = false } = {}) {
  const avatarSize = compact ? 22 : 44;
  const labelMax = compact ? "max-w-[34px]" : "max-w-[56px]";
  const labelText = compact ? "text-[9px]" : "text-[11px]";
  const plusSize = compact ? "size-3" : "size-5";
  const plusIcon = compact ? "size-2" : "size-3";
  const badgeSize = compact ? "size-3" : "size-5";
  const badgeIcon = compact ? "size-1.5" : "size-2.5";
  const { user } = useAuth();
  const [groups, setGroups] = reactExports.useState([]);
  const [viewerAuthorIdx, setViewerAuthorIdx] = reactExports.useState(null);
  const [uploading, setUploading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  const [seenIds, setSeenIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [adminChannels, setAdminChannels] = reactExports.useState([]);
  const [pickerOpen, setPickerOpen] = reactExports.useState(false);
  const postAsRef = reactExports.useRef(null);
  const loadAdminChannels = async () => {
    if (!user) return;
    const { data: memberships } = await supabase.from("chat_members").select("chat_id, role").eq("user_id", user.id).in("role", ["owner", "admin"]);
    const ids = (memberships ?? []).map((m) => m.chat_id);
    if (ids.length === 0) {
      setAdminChannels([]);
      return;
    }
    const { data: chats } = await supabase.from("chats").select("id, name, kind, avatar_url").in("id", ids).eq("kind", "channel");
    const result = await Promise.all(
      (chats ?? []).map(async (c) => ({
        id: c.id,
        name: c.name ?? "Канал",
        avatar_url: await signAvatar("avatars", c.avatar_url)
      }))
    );
    setAdminChannels(result);
  };
  const load = async () => {
    if (!user) return;
    const { data: stories } = await supabase.from("stories").select("id, author_id, channel_id, attachment_path, attachment_type, body, created_at, expires_at").gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).order("created_at", { ascending: true });
    if (!stories) return;
    const userIds = Array.from(new Set(stories.filter((s) => !s.channel_id).map((s) => s.author_id)));
    const channelIds = Array.from(new Set(stories.filter((s) => !!s.channel_id).map((s) => s.channel_id)));
    const { data: profs } = userIds.length ? await supabase.from("profiles").select("id, display_name, avatar_url").in("id", userIds) : { data: [] };
    const { data: chans } = channelIds.length ? await supabase.from("chats").select("id, name, avatar_url").in("id", channelIds) : { data: [] };
    const userMeta = /* @__PURE__ */ new Map();
    for (const p of profs ?? []) {
      userMeta.set(p.id, {
        key: `user:${p.id}`,
        kind: "user",
        id: p.id,
        display_name: p.display_name,
        avatar_url: await signAvatar("avatars", p.avatar_url)
      });
    }
    const channelMeta = /* @__PURE__ */ new Map();
    for (const c of chans ?? []) {
      channelMeta.set(c.id, {
        key: `channel:${c.id}`,
        kind: "channel",
        id: c.id,
        display_name: c.name ?? "Канал",
        avatar_url: await signAvatar("avatars", c.avatar_url)
      });
    }
    const { data: views } = await supabase.from("story_views").select("story_id").eq("viewer_id", user.id);
    const seen = new Set((views ?? []).map((v) => v.story_id));
    setSeenIds((prev) => {
      const merged = new Set(seen);
      for (const id of prev) merged.add(id);
      return merged;
    });
    const byKey = /* @__PURE__ */ new Map();
    for (const s of stories) {
      const meta = s.channel_id ? channelMeta.get(s.channel_id) : userMeta.get(s.author_id);
      if (!meta) continue;
      const entry = byKey.get(meta.key) ?? { meta, list: [] };
      entry.list.push(s);
      byKey.set(meta.key, entry);
    }
    const arr = Array.from(byKey.values()).map(({ meta, list }) => ({
      author: meta,
      stories: list,
      hasUnseen: list.some((s) => !seen.has(s.id))
    }));
    arr.sort((a, b) => {
      const aMine = a.author.kind === "user" && a.author.id === user.id;
      const bMine = b.author.kind === "user" && b.author.id === user.id;
      if (aMine !== bMine) return aMine ? -1 : 1;
      if (a.hasUnseen !== b.hasUnseen) return a.hasUnseen ? -1 : 1;
      return 0;
    });
    setGroups(arr);
  };
  reactExports.useEffect(() => {
    void load();
    void loadAdminChannels();
    const ch = supabase.channel("stories-strip").on("postgres_changes", { event: "*", schema: "public", table: "stories" }, () => void load()).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [user?.id]);
  const triggerUpload = (asChannelId) => {
    postAsRef.current = asChannelId;
    setPickerOpen(false);
    fileRef.current?.click();
  };
  const onPickFile = async (e) => {
    const picked = e.target.files?.[0];
    if (!picked || !user) return;
    setError(null);
    setUploading(true);
    const asChannelId = postAsRef.current;
    try {
      const file = await compressImage(picked);
      const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage.from("stories").upload(path, file, { contentType: file.type || void 0, upsert: false, cacheControl: "3600" });
      if (upErr) throw upErr;
      const { error: insErr } = await supabase.from("stories").insert({
        author_id: user.id,
        channel_id: asChannelId,
        attachment_path: path,
        attachment_type: file.type || null,
        body: null
      });
      if (insErr) throw insErr;
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      postAsRef.current = null;
      if (fileRef.current) fileRef.current.value = "";
    }
  };
  const groupsView = groups.map((g) => ({ ...g, hasUnseen: g.stories.some((s) => !seenIds.has(s.id)) }));
  const myGroup = groupsView.find((g) => g.author.kind === "user" && g.author.id === user?.id) ?? null;
  const otherGroups = groupsView.filter((g) => !(g.author.kind === "user" && g.author.id === user?.id));
  const handlePlusClick = () => {
    if (adminChannels.length === 0) {
      triggerUpload(null);
    } else {
      setPickerOpen(true);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-2 pt-2 sm:px-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex ${compact ? "gap-1.5" : "gap-3"} overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden`, style: { scrollbarWidth: "none" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              if (myGroup) {
                setViewerAuthorIdx(groups.findIndex((x) => x.author.key === myGroup.author.key));
              } else {
                handlePlusClick();
              }
            },
            className: "flex shrink-0 flex-col items-center gap-1",
            "aria-label": myGroup ? "Моя история" : "Добавить историю",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-full ${compact ? "p-[1.5px]" : "p-[3px]"} ${myGroup?.hasUnseen ? "bg-gradient-to-tr from-[#2AABEE] to-[#60d2ff]" : "bg-gray-300/80 ring-1 ring-gray-400/60"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-full bg-white ${compact ? "p-[1px]" : "p-[2px]"} overflow-hidden`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: user?.displayName, url: user?.avatarUrl, size: avatarSize }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      handlePlusClick();
                    },
                    className: `absolute -bottom-0.5 -right-0.5 flex ${plusSize} items-center justify-center rounded-full border-2 border-white bg-[#2AABEE] text-white`,
                    "aria-label": "Добавить историю",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: plusIcon, strokeWidth: 3 })
                  }
                )
              ] }),
              !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${labelMax} truncate ${labelText} font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]`, children: myGroup ? "Вы" : "Ваша история" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/*,video/*", className: "hidden", onChange: onPickFile }),
        otherGroups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setViewerAuthorIdx(groups.findIndex((x) => x.author.key === g.author.key)),
            className: "flex shrink-0 flex-col items-center gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative rounded-full ${compact ? "p-[1.5px]" : "p-[3px]"} ${g.hasUnseen ? "bg-gradient-to-tr from-[#2AABEE] to-[#60d2ff]" : "bg-gray-300/80 ring-1 ring-gray-400/60"}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-full bg-white ${compact ? "p-[1px]" : "p-[2px]"} overflow-hidden`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: g.author.display_name, url: g.author.avatar_url, size: avatarSize }) }),
                g.author.kind === "channel" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute -bottom-0.5 -right-0.5 flex ${badgeSize} items-center justify-center rounded-full border-2 border-white bg-[#2AABEE] text-white`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: badgeIcon, strokeWidth: 3 }) })
              ] }),
              !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${labelMax} truncate ${labelText} font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]`, children: g.author.display_name })
            ]
          },
          g.author.key
        ))
      ] }),
      uploading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-center text-xs text-gray-500", children: "Загрузка…" }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-center text-xs text-red-600", children: error })
    ] }),
    pickerOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[90] flex items-end justify-center bg-black/40 sm:items-center", onClick: () => setPickerOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "w-full max-w-sm rounded-t-2xl bg-white p-2 shadow-xl sm:rounded-2xl",
        onClick: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500", children: "Опубликовать от имени" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => triggerUpload(null),
              className: "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-black/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-gray-900", children: user?.displayName ?? "Вы" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-gray-500", children: "Личная история" })
                ] })
              ]
            }
          ),
          adminChannels.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => triggerUpload(c.id),
              className: "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-black/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.name, url: c.avatar_url, size: 36 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium text-gray-900", children: c.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-gray-500", children: "Канал" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "size-4 text-[#2AABEE]" })
              ]
            },
            c.id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPickerOpen(false),
              className: "mt-1 w-full rounded-xl px-3 py-2 text-sm font-medium text-gray-600 hover:bg-black/5",
              children: "Отмена"
            }
          )
        ]
      }
    ) }),
    viewerAuthorIdx !== null && groups[viewerAuthorIdx] && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StoriesViewer,
      {
        groups,
        startIdx: viewerAuthorIdx,
        seenIds,
        onClose: () => {
          setViewerAuthorIdx(null);
          void load();
        },
        onSeen: (id) => setSeenIds((p) => new Set(p).add(id)),
        onDeleted: () => void load(),
        adminChannelIds: adminChannels.map((c) => c.id)
      }
    )
  ] });
}
function StoriesViewer({
  groups,
  startIdx,
  seenIds,
  onClose,
  onSeen,
  onDeleted,
  adminChannelIds
}) {
  const { user } = useAuth();
  const [authorIdx, setAuthorIdx] = reactExports.useState(startIdx);
  const [storyIdx, setStoryIdx] = reactExports.useState(() => {
    const g = groups[startIdx];
    const firstUnseen = g.stories.findIndex((s) => !seenIds.has(s.id));
    return firstUnseen >= 0 ? firstUnseen : 0;
  });
  const [progress, setProgress] = reactExports.useState(0);
  const [paused, setPaused] = reactExports.useState(false);
  const [mediaUrl, setMediaUrl] = reactExports.useState(null);
  const [mediaReady, setMediaReady] = reactExports.useState(false);
  const [liked, setLiked] = reactExports.useState(false);
  const [likeCount, setLikeCount] = reactExports.useState(0);
  const [likers, setLikers] = reactExports.useState([]);
  const [showLikers, setShowLikers] = reactExports.useState(false);
  const [confirmDelete, setConfirmDelete] = reactExports.useState(false);
  const group = groups[authorIdx];
  const story = group?.stories[storyIdx];
  const isVideo = !!story?.attachment_type?.startsWith("video");
  reactExports.useEffect(() => {
    let cancelled = false;
    setMediaUrl(null);
    setMediaReady(false);
    if (!story?.attachment_path) {
      setMediaReady(true);
      return;
    }
    void getSignedUrl(story.attachment_path).then((u) => {
      if (cancelled) return;
      setMediaUrl(u);
      if (!u) {
        setMediaReady(true);
        return;
      }
      if (!story.attachment_type?.startsWith("video")) {
        const img = new Image();
        img.onload = () => {
          if (!cancelled) setMediaReady(true);
        };
        img.onerror = () => {
          if (!cancelled) setMediaReady(true);
        };
        img.src = u;
      }
    });
    return () => {
      cancelled = true;
    };
  }, [story?.attachment_path, story?.attachment_type]);
  reactExports.useEffect(() => {
    if (!group) return;
    const nextStory = storyIdx < group.stories.length - 1 ? group.stories[storyIdx + 1] : authorIdx < groups.length - 1 ? groups[authorIdx + 1].stories[0] : null;
    if (!nextStory?.attachment_path) return;
    void getSignedUrl(nextStory.attachment_path).then((u) => {
      if (!u) return;
      if (nextStory.attachment_type?.startsWith("video")) {
        fetch(u).catch(() => {
        });
      } else {
        const img = new Image();
        img.src = u;
      }
    });
  }, [storyIdx, authorIdx, group, groups]);
  reactExports.useEffect(() => {
    if (!story || !user) return;
    void supabase.from("story_views").upsert({ story_id: story.id, viewer_id: user.id }, { onConflict: "story_id,viewer_id" });
    onSeen(story.id);
  }, [story?.id, user?.id]);
  reactExports.useEffect(() => {
    if (!story || !user) return;
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("story_likes").select("user_id, profiles(username)").eq("story_id", story.id);
      if (cancelled) return;
      const rows = data ?? [];
      setLiked(rows.some((r) => r.user_id === user.id));
      setLikeCount(rows.length);
      setLikers(rows.map((r) => ({ user_id: r.user_id, username: r.profiles?.username ?? "?" })));
    })();
    return () => {
      cancelled = true;
    };
  }, [story?.id, user?.id]);
  const toggleLike = async () => {
    if (!story || !user) return;
    if (liked) {
      setLiked(false);
      setLikeCount((n) => n - 1);
      setLikers((ls) => ls.filter((l) => l.user_id !== user.id));
      await supabase.from("story_likes").delete().eq("story_id", story.id).eq("user_id", user.id);
    } else {
      setLiked(true);
      setLikeCount((n) => n + 1);
      setLikers((ls) => [...ls, { user_id: user.id, username: "Вы" }]);
      await supabase.from("story_likes").insert({ story_id: story.id, user_id: user.id });
    }
  };
  const next = () => {
    if (!group) return;
    if (storyIdx < group.stories.length - 1) {
      setStoryIdx(storyIdx + 1);
      setProgress(0);
    } else if (authorIdx < groups.length - 1) {
      setAuthorIdx(authorIdx + 1);
      setStoryIdx(0);
      setProgress(0);
    } else {
      onClose();
    }
  };
  const prev = () => {
    if (storyIdx > 0) {
      setStoryIdx(storyIdx - 1);
      setProgress(0);
    } else if (authorIdx > 0) {
      const prevGroup = groups[authorIdx - 1];
      setAuthorIdx(authorIdx - 1);
      setStoryIdx(prevGroup.stories.length - 1);
      setProgress(0);
    }
  };
  reactExports.useEffect(() => {
    if (!story || isVideo || paused || !mediaReady) return;
    const start = Date.now() - progress * STORY_DURATION_MS;
    const id = window.setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / STORY_DURATION_MS);
      setProgress(p);
      if (p >= 1) {
        window.clearInterval(id);
        next();
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [story?.id, isVideo, paused, mediaReady]);
  const canDelete = !!story && !!user && (story.author_id === user.id || story.channel_id !== null && adminChannelIds.includes(story.channel_id));
  const handleDelete = async () => {
    if (!story || !canDelete) return;
    await supabase.from("stories").delete().eq("id", story.id);
    if (story.attachment_path) {
      await supabase.storage.from("stories").remove([story.attachment_path]);
    }
    setConfirmDelete(false);
    onDeleted();
    if (group.stories.length === 1) onClose();
    else next();
  };
  if (!story) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-black", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 z-10 flex gap-1 p-2", children: group.stories.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 flex-1 overflow-hidden rounded-full bg-white/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full bg-white transition-[width]",
        style: { width: `${i < storyIdx ? 100 : i === storyIdx ? progress * 100 : 0}%` }
      }
    ) }, s.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-4 z-10 flex items-center gap-2 px-4 pt-2 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: group.author.display_name, url: group.author.avatar_url, size: 32 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 truncate text-sm font-semibold", children: [
          group.author.display_name,
          group.author.kind === "channel" && /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "size-3.5 text-white/80" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-white/70", children: new Date(story.created_at).toLocaleString("ru-RU") })
      ] }),
      canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        setPaused(true);
        setConfirmDelete(true);
      }, className: "rounded-full p-2 text-white/90 hover:bg-white/10", "aria-label": "Удалить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "rounded-full p-2 text-white/90 hover:bg-white/10", "aria-label": "Закрыть", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "absolute inset-0 flex items-center justify-center",
        onMouseDown: () => setPaused(true),
        onMouseUp: () => setPaused(false),
        onTouchStart: () => setPaused(true),
        onTouchEnd: () => setPaused(false),
        children: [
          mediaUrl ? isVideo ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "video",
            {
              src: mediaUrl,
              autoPlay: true,
              playsInline: true,
              preload: "auto",
              className: "max-h-full max-w-full",
              onLoadedData: () => setMediaReady(true),
              onWaiting: () => setMediaReady(false),
              onPlaying: () => setMediaReady(true),
              onEnded: next,
              onTimeUpdate: (e) => {
                const v = e.currentTarget;
                if (v.duration) setProgress(v.currentTime / v.duration);
              }
            },
            story.id
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: mediaUrl,
              alt: "",
              className: "max-h-full max-w-full object-contain",
              onLoad: () => setMediaReady(true)
            }
          ) : story.body ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-8 text-center text-2xl font-semibold text-white", children: story.body }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/70", children: "Загрузка…" }),
          mediaUrl && !mediaReady && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center text-white/70", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 animate-spin rounded-full border-2 border-white/30 border-t-white" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: prev, className: "absolute inset-y-0 left-0 z-[5] w-1/4", "aria-label": "Назад" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: next, className: "absolute inset-y-0 right-0 z-[5] w-1/4", "aria-label": "Далее" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-8 inset-x-0 z-10 flex flex-col items-center gap-2", children: [
      showLikers && likers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 rounded-2xl bg-black/70 px-4 py-2 text-sm text-white backdrop-blur-md max-w-[260px] text-center", children: likers.map((l) => l.username).join(", ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: (e) => {
            e.stopPropagation();
            toggleLike();
          },
          onDoubleClick: (e) => e.stopPropagation(),
          className: "flex items-center gap-2 rounded-full bg-black/40 px-5 py-2.5 backdrop-blur-sm active:scale-90 transition-transform",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Heart,
              {
                className: `size-6 transition-colors ${liked ? "fill-red-500 text-red-500" : "text-white/80"}`
              }
            ),
            likeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  setShowLikers((v) => !v);
                },
                className: "text-sm font-semibold text-white/90",
                children: likeCount
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: prev,
        className: "absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white/90 hover:bg-white/20",
        "aria-label": "Назад",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-5" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: next,
        className: "absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white/90 hover:bg-white/20",
        "aria-label": "Далее",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-5" })
      }
    ),
    confirmDelete && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-20 flex items-center justify-center bg-black/70", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 w-full max-w-xs rounded-2xl bg-white p-5 text-center shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-gray-900", children: "Удалить историю?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Это действие нельзя отменить." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => {
              setConfirmDelete(false);
              setPaused(false);
            },
            className: "flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-50",
            children: "Отмена"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => void handleDelete(),
            className: "flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white hover:bg-red-600",
            children: "Удалить"
          }
        )
      ] })
    ] }) })
  ] });
}
const PREFIX = "golub.secret.";
function getSecretKey(chatId) {
  try {
    return localStorage.getItem(PREFIX + chatId);
  } catch {
    return null;
  }
}
function setSecretKey(chatId, passphrase) {
  try {
    localStorage.setItem(PREFIX + chatId, passphrase);
  } catch {
  }
}
const KEY = "golub.sound.enabled";
function isSoundEnabled() {
  try {
    const v = localStorage.getItem(KEY);
    return v === null ? true : v === "1";
  } catch {
    return true;
  }
}
function setSoundEnabled(v) {
  try {
    localStorage.setItem(KEY, v ? "1" : "0");
  } catch {
  }
}
let ctx = null;
function getCtx() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}
let lastPlay = 0;
function playMessageTone() {
  if (!isSoundEnabled()) return;
  const now = Date.now();
  if (now - lastPlay < 700) return;
  lastPlay = now;
  const ac = getCtx();
  if (!ac) return;
  try {
    const t = ac.currentTime;
    const play = (freq, start, dur = 0.18) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(1e-4, t + start);
      gain.gain.exponentialRampToValueAtTime(0.18, t + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(1e-4, t + start + dur);
      osc.connect(gain).connect(ac.destination);
      osc.start(t + start);
      osc.stop(t + start + dur + 0.02);
    };
    play(880, 0);
    play(1175, 0.09);
  } catch {
  }
}
const CDN = "https://golyb.fun/download";
const APK_URL = `${CDN}/golub-latest.apk`;
const DMG_URL = `${CDN}/golub.dmg`;
const EXE_URL = `${CDN}/golub-setup.exe`;
const EXE_PORTABLE_URL = `${CDN}/golub-portable.exe`;
const platforms = [
  { id: "ios", icon: Apple, label: "iOS", sub: "iPhone / iPad", color: "bg-gray-50", iconColor: "text-gray-800" },
  { id: "macos", icon: Apple, label: "macOS", sub: "Mac", color: "bg-gray-50", iconColor: "text-gray-700" },
  { id: "android", icon: Smartphone, label: "Android", sub: "APK", color: "bg-green-50", iconColor: "text-green-600" },
  { id: "windows", icon: Monitor, label: "Windows", sub: ".exe", color: "bg-blue-50", iconColor: "text-blue-600" }
];
function IOSScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 bg-gradient-to-r from-[#2AABEE]/5 to-purple-50/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-[#2AABEE]/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "size-5 text-[#2AABEE]" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "PWA (рекомендуется)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Работает как приложение, не требует App Store" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gray-50 px-4 py-3 text-sm text-gray-700 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-gray-900", children: "Как установить:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "space-y-1.5 text-xs text-gray-600 list-decimal list-inside", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Откройте ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-gray-800", children: "Safari" }),
          " на iPhone/iPad"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Перейдите на ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[#2AABEE]", children: "golyb.fun" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Нажмите кнопку ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Поделиться»" }),
          " (квадрат со стрелкой)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Выберите ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«На экран «Домой»»" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Нажмите ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Добавить»" })
        ] })
      ] })
    ] })
  ] });
}
function MacOSScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: DMG_URL,
        download: true,
        className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 hover:bg-black/[0.03] active:bg-black/5 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-gray-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Apple, { className: "size-5 text-gray-800" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "DMG (установщик)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Перетащите в Applications" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#2AABEE]", children: "↓" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "⚠️ macOS может заблокировать открытие" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Нажмите правой кнопкой на приложение → ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Открыть»" }),
        " → ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Открыть»" }),
        ". Или через Системные настройки → Конфиденциальность."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 bg-gradient-to-r from-[#2AABEE]/5 to-purple-50/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-[#2AABEE]/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "size-5 text-[#2AABEE]" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "PWA (альтернатива)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Chrome/Edge → Установить сайт как приложение" })
      ] })
    ] })
  ] });
}
function AndroidScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: APK_URL,
        download: true,
        className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 hover:bg-black/[0.03] active:bg-black/5 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-green-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "size-5 text-green-600" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "APK файл" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Скачайте и установите вручную" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#2AABEE]", children: "↓" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "⚠️ Android заблокирует установку" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "При установке нажмите ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Настройки»" }),
        " и разрешите установку из этого источника. На Samsung: Настройки → Биометрия и безопасность → Установка неизв. приложений."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 bg-gradient-to-r from-[#2AABEE]/5 to-purple-50/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-[#2AABEE]/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "size-5 text-[#2AABEE]" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "PWA (альтернатива)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Chrome → меню ⋮ → «Добавить на главный экран»" })
      ] })
    ] })
  ] });
}
function WindowsScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: EXE_URL,
        download: true,
        className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 hover:bg-black/[0.03] active:bg-black/5 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-blue-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "size-5 text-blue-600" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "Установщик (.exe)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Запустите и следуйте мастеру установки" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#2AABEE]", children: "↓" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: EXE_PORTABLE_URL,
        download: true,
        className: "flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 hover:bg-black/[0.03] active:bg-black/5 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-blue-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "size-5 text-blue-600" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "Portable (.exe)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: "Без установки — запуск сразу" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#2AABEE]", children: "↓" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "⚠️ Windows может показать предупреждение" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Нажмите ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Подробнее»" }),
        " → ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«Выполнить всё равно»" }),
        ". Приложение безопасно, просто не имеет платного сертификата."
      ] })
    ] })
  ] });
}
function DownloadModal({ onClose }) {
  const [platform, setPlatform] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (platform) setPlatform(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, platform]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[300] flex items-end justify-center sm:items-center bg-black/50 backdrop-blur-sm", onClick: () => {
    if (platform) setPlatform(null);
    else onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full max-w-sm rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 pt-4 pb-3", children: [
          platform && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPlatform(null), className: "grid size-8 place-items-center rounded-full bg-black/5 text-gray-500 hover:bg-black/10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[16px] font-bold text-gray-900", children: platform ? platforms.find((p) => p.id === platform).label : "Скачать Голубь" }),
            !platform && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 mt-0.5", children: "Выберите платформу" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "grid size-8 place-items-center rounded-full bg-black/5 text-gray-500 hover:bg-black/10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-5", children: !platform ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: platforms.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => setPlatform(p.id),
            className: "flex w-full items-center gap-3 rounded-2xl border border-black/8 px-4 py-3.5 hover:bg-black/[0.03] active:bg-black/5 transition-colors text-left",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid size-10 place-items-center rounded-xl ${p.color}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(p.icon, { className: `size-5 ${p.iconColor}` }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: p.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", children: p.sub })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4 text-gray-400" })
            ]
          },
          p.id
        )) }) : platform === "ios" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IOSScreen, {}) : platform === "macos" ? /* @__PURE__ */ jsxRuntimeExports.jsx(MacOSScreen, {}) : platform === "android" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AndroidScreen, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(WindowsScreen, {}) })
      ]
    }
  ) });
}
function useDownloadModal() {
  const [open, setOpen] = reactExports.useState(false);
  return { open, show: () => setOpen(true), hide: () => setOpen(false), toggle: () => setOpen((v) => !v) };
}
const Route$m = createFileRoute("/chats")({
  component: ChatsLayout
});
function formatChatTime(iso) {
  const d = new Date(iso);
  const now = /* @__PURE__ */ new Date();
  const startOfDay = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.floor((startOfDay(now) - startOfDay(d)) / 864e5);
  if (diffDays === 0) return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  if (diffDays === 1) return "Вчера";
  if (diffDays < 7) return d.toLocaleDateString("ru-RU", { weekday: "short" }).replace(".", "");
  if (d.getFullYear() === now.getFullYear()) return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" });
  return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "2-digit" });
}
let cachedChats = null;
let chatsLoadPromise = null;
function ChatsLayout({ chatPane }) {
  const ok = useRequireAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const activeChatId = /^\/chats\/([0-9a-fA-F-]{36})$/.exec(location.pathname)?.[1] ?? null;
  const { user, logout } = useAuth();
  const navCollapsed = useSidebar((s) => s.navCollapsed);
  const setNavCollapsed = useSidebar((s) => s.setNavCollapsed);
  const [q, setQ] = reactExports.useState("");
  const [chats, setChats] = reactExports.useState(cachedChats ?? []);
  const [loading, setLoading] = reactExports.useState(cachedChats === null);
  const hasLoadedChats = reactExports.useRef(cachedChats !== null);
  const [activeCallChats, setActiveCallChats] = reactExports.useState(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const since = new Date(Date.now() - 2 * 60 * 60 * 1e3).toISOString();
      const { data } = await supabase.from("calls").select("chat_id").is("ended_at", null).gte("created_at", since);
      if (cancelled) return;
      setActiveCallChats(new Set((data ?? []).map((r) => r.chat_id)));
    };
    void load();
    const ch = supabase.channel("chats-active-calls").on("postgres_changes", { event: "*", schema: "public", table: "calls" }, () => {
      void load();
    }).subscribe();
    return () => {
      cancelled = true;
      void supabase.removeChannel(ch);
    };
  }, []);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const [headerExpanded, setHeaderExpanded] = reactExports.useState(false);
  const pullStartRef = reactExports.useRef(null);
  const [pullY, setPullY] = reactExports.useState(0);
  const [refreshing, setRefreshing] = reactExports.useState(false);
  const [burgerOpen, setBurgerOpen] = reactExports.useState(false);
  const downloadModal = useDownloadModal();
  const [newDmOpen, setNewDmOpen] = reactExports.useState(false);
  const [newDmUsername, setNewDmUsername] = reactExports.useState("");
  const [newDmError, setNewDmError] = reactExports.useState(null);
  const [tab, setTab] = reactExports.useState("all");
  const [folders, setFolders] = reactExports.useState([]);
  const [folderItems, setFolderItems] = reactExports.useState({});
  const [showArchived, setShowArchived] = reactExports.useState(false);
  const [addToFolder, setAddToFolder] = reactExports.useState(null);
  const [rowMenuFor, setRowMenuFor] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!rowMenuFor) return;
    const close = () => setRowMenuFor(null);
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [rowMenuFor]);
  const swipeStart = reactExports.useRef(null);
  const cycleTab = (dir) => {
    const list = ["all", ...folders.map((f) => `folder:${f.id}`), "secret"];
    const i = list.indexOf(tab);
    const idx = i < 0 ? 0 : (i + dir + list.length) % list.length;
    setTab(list[idx]);
  };
  const [newSecretOpen, setNewSecretOpen] = reactExports.useState(false);
  const [newSecretUsername, setNewSecretUsername] = reactExports.useState("");
  const [newSecretPass, setNewSecretPass] = reactExports.useState("");
  const [newSecretError, setNewSecretError] = reactExports.useState(null);
  const menuRef = reactExports.useRef(null);
  const burgerRef = reactExports.useRef(null);
  const [selectMode, setSelectMode] = reactExports.useState(false);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const longPressTimer = reactExports.useRef(null);
  const enterSelect = (id) => {
    setSelectMode(true);
    if (id) setSelectedIds(/* @__PURE__ */ new Set([id]));
  };
  const exitSelect = () => {
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
  };
  const toggleSelected = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const deleteSelected = async () => {
    if (!user || selectedIds.size === 0) return;
    if (!window.confirm(`Удалить выбранные чаты (${selectedIds.size})? Чаты исчезнут из вашего списка.`)) return;
    const ids = Array.from(selectedIds);
    await supabase.from("chat_members").delete().eq("user_id", user.id).in("chat_id", ids);
    setChats((prev) => {
      const next = prev.filter((c) => !selectedIds.has(c.chat_id));
      cachedChats = next;
      return next;
    });
    exitSelect();
  };
  reactExports.useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
      if (burgerRef.current && !burgerRef.current.contains(e.target)) setBurgerOpen(false);
    };
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (menuOpen) setMenuOpen(false);
      if (burgerOpen) setBurgerOpen(false);
      if (newDmOpen) setNewDmOpen(false);
      if (newSecretOpen) setNewSecretOpen(false);
      if (selectMode) exitSelect();
    };
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, burgerOpen, newDmOpen, newSecretOpen, selectMode]);
  const loadChats = reactExports.useCallback(async () => {
    if (!user) return;
    if (chatsLoadPromise) return chatsLoadPromise;
    chatsLoadPromise = (async () => {
      const { data: memberRows } = await supabase.from("chat_members").select("chat_id, pinned_at, muted_until, archived_at, chats:chat_id(id, name, kind, broadcast_only, avatar_url, is_secret)").eq("user_id", user.id);
      if (!memberRows) {
        cachedChats = [];
        setChats([]);
        setLoading(false);
        hasLoadedChats.current = true;
        return;
      }
      const chatIds = memberRows.map((m) => m.chat_id);
      if (chatIds.length === 0) {
        cachedChats = [];
        setChats([]);
        setLoading(false);
        hasLoadedChats.current = true;
        return;
      }
      const { data: allMembers } = await supabase.from("chat_members").select("chat_id, user_id").in("chat_id", chatIds);
      const otherIds = Array.from(
        new Set((allMembers ?? []).filter((m) => m.user_id !== user.id).map((m) => m.user_id))
      );
      const profilesById = /* @__PURE__ */ new Map();
      if (otherIds.length > 0) {
        const { data: profs } = await supabase.from("profiles").select("id, username, display_name, avatar_url").in("id", otherIds);
        for (const p of profs ?? []) {
          profilesById.set(p.id, { username: p.username, display_name: p.display_name, avatar_url: p.avatar_url });
        }
      }
      const { data: lastMsgs } = await supabase.from("messages").select("chat_id, author_id, body, created_at, attachment_path, attachment_type").in("chat_id", chatIds).order("created_at", { ascending: false }).limit(500);
      const lastByChat = /* @__PURE__ */ new Map();
      const unreadByChat = /* @__PURE__ */ new Map();
      for (const m of lastMsgs ?? []) {
        if (!lastByChat.has(m.chat_id)) {
          const t = m.attachment_type ?? "";
          const isEncrypted2 = m.body && m.body.startsWith("enc1:");
          const body = isEncrypted2 ? null : m.body ?? null;
          const att = isEncrypted2 ? "encrypted" : m.attachment_path ? t : null;
          lastByChat.set(m.chat_id, { body, attachment_type: att, created_at: m.created_at });
        }
        if (user && m.author_id === user.id) continue;
        const lastRead = getLastRead(m.chat_id);
        if (new Date(m.created_at).getTime() > lastRead) {
          unreadByChat.set(m.chat_id, (unreadByChat.get(m.chat_id) ?? 0) + 1);
        }
      }
      const prelim = memberRows.map((m) => {
        const chat = m.chats;
        if (!chat) return null;
        let displayName = chat.name ?? "Чат";
        let avatarPath = null;
        if (chat.kind === "dm") {
          const other = (allMembers ?? []).find((mm) => mm.chat_id === chat.id && mm.user_id !== user.id);
          const op = other ? profilesById.get(other.user_id) : void 0;
          if (op) {
            displayName = op.display_name || op.username;
            avatarPath = op.avatar_url ?? null;
          } else {
            displayName = user.displayName || user.username || "Я";
          }
        } else {
          avatarPath = chat.avatar_url ?? null;
        }
        return { chat, displayName, avatarPath, pinned_at: m.pinned_at, muted_until: m.muted_until, archived_at: m.archived_at };
      });
      const avatars = await Promise.all(
        prelim.map((p) => p ? getAvatarSignedUrl(p.avatarPath) : Promise.resolve(null))
      );
      const rows = [];
      prelim.forEach((p, i) => {
        if (!p) return;
        const { chat, displayName } = p;
        const last = lastByChat.get(chat.id);
        rows.push({
          chat_id: chat.id,
          kind: chat.kind,
          broadcast_only: chat.broadcast_only,
          display_name: displayName,
          avatar_url: avatars[i],
          last_message: last?.body ?? null,
          last_attachment_type: last?.attachment_type ?? null,
          last_time: last?.created_at ?? null,
          unread: unreadByChat.get(chat.id) ?? 0,
          is_secret: !!chat.is_secret,
          pinned_at: p.pinned_at,
          muted_until: p.muted_until,
          archived_at: p.archived_at
        });
      });
      rows.sort((a, b) => {
        if (!!a.pinned_at !== !!b.pinned_at) return a.pinned_at ? -1 : 1;
        if (a.pinned_at && b.pinned_at) return (b.pinned_at ?? "").localeCompare(a.pinned_at ?? "");
        return (b.last_time ?? "").localeCompare(a.last_time ?? "");
      });
      cachedChats = rows;
      setChats(rows);
      setLoading(false);
      hasLoadedChats.current = true;
    })().finally(() => {
      chatsLoadPromise = null;
    });
    return chatsLoadPromise;
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    if (!hasLoadedChats.current) void loadChats();
    let timer = null;
    const scheduleReload = () => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = null;
        void loadChats();
      }, 400);
    };
    const channel = supabase.channel("chats-list").on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, (payload) => {
      const row = payload.new;
      const isMine = row?.author_id && user && row.author_id === user.id;
      const currentChatId = window.location.pathname.startsWith("/chats/") ? window.location.pathname.split("/")[2] : null;
      const isActiveChat = currentChatId && row?.chat_id === currentChatId && document.visibilityState === "visible";
      if (!isMine && !isActiveChat) playMessageTone();
      scheduleReload();
    }).on("postgres_changes", { event: "DELETE", schema: "public", table: "messages" }, (payload) => {
      const old = payload.old;
      if (!old?.chat_id) {
        scheduleReload();
        return;
      }
      setChats((prev) => {
        return prev;
      });
      scheduleReload();
    }).on("postgres_changes", { event: "INSERT", schema: "public", table: "chat_members" }, scheduleReload).subscribe();
    const onRead = (e) => {
      const id = e.detail;
      setChats((prev) => {
        const next = prev.map((c) => c.chat_id === id ? { ...c, unread: 0 } : c);
        cachedChats = next;
        return next;
      });
    };
    window.addEventListener("golub:read", onRead);
    return () => {
      if (timer) clearTimeout(timer);
      void supabase.removeChannel(channel);
      window.removeEventListener("golub:read", onRead);
    };
  }, [user, loadChats]);
  const loadFolders = reactExports.useCallback(async () => {
    if (!user) return;
    const [{ data: fs }, { data: items }] = await Promise.all([
      supabase.from("chat_folders").select("id, name, icon, position").order("position"),
      supabase.from("chat_folder_items").select("folder_id, chat_id")
    ]);
    setFolders(fs ?? []);
    const map = {};
    for (const it of items ?? []) {
      const fid = it.folder_id;
      const cid = it.chat_id;
      (map[fid] ??= /* @__PURE__ */ new Set()).add(cid);
    }
    setFolderItems(map);
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    void loadFolders();
    const ch = supabase.channel("chat-folders").on("postgres_changes", { event: "*", schema: "public", table: "chat_folders" }, () => void loadFolders()).on("postgres_changes", { event: "*", schema: "public", table: "chat_folder_items" }, () => void loadFolders()).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [user, loadFolders]);
  const toggleChatInFolder = async (folderId, chatId) => {
    const has = folderItems[folderId]?.has(chatId);
    setFolderItems((prev) => {
      const next = { ...prev };
      const set = new Set(next[folderId] ?? []);
      if (has) set.delete(chatId);
      else set.add(chatId);
      next[folderId] = set;
      return next;
    });
    if (has) {
      await supabase.from("chat_folder_items").delete().eq("folder_id", folderId).eq("chat_id", chatId);
    } else {
      await supabase.from("chat_folder_items").insert({ folder_id: folderId, chat_id: chatId });
    }
  };
  if (!ok) return null;
  const archivedCount = chats.filter((c) => !!c.archived_at).length;
  const filtered = chats.filter((c) => showArchived ? !!c.archived_at : !c.archived_at).filter((c) => {
    if (tab === "secret") return c.is_secret;
    if (c.is_secret) return false;
    if (tab.startsWith("folder:")) {
      const fid = tab.slice(7);
      return folderItems[fid]?.has(c.chat_id) ?? false;
    }
    return true;
  }).filter((c) => c.display_name.toLowerCase().includes(q.toLowerCase()));
  const hasNestedChatRoute = location.pathname !== "/chats" && location.pathname !== "/chats/";
  const hasActiveChat = Boolean(activeChatId) || hasNestedChatRoute;
  const togglePin = async (cid, pinned) => {
    if (!user) return;
    await supabase.from("chat_members").update({ pinned_at: pinned ? null : (/* @__PURE__ */ new Date()).toISOString() }).eq("chat_id", cid).eq("user_id", user.id);
    setRowMenuFor(null);
    await loadChats();
  };
  const toggleMute = async (cid, muted) => {
    if (!user) return;
    const until = muted ? null : new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3).toISOString();
    await supabase.from("chat_members").update({ muted_until: until }).eq("chat_id", cid).eq("user_id", user.id);
    setRowMenuFor(null);
    await loadChats();
  };
  const toggleArchive = async (cid, archived) => {
    if (!user) return;
    await supabase.from("chat_members").update({ archived_at: archived ? null : (/* @__PURE__ */ new Date()).toISOString() }).eq("chat_id", cid).eq("user_id", user.id);
    setRowMenuFor(null);
    await loadChats();
  };
  const deleteChat = async (cid) => {
    if (!user) return;
    if (!confirm("Удалить чат? История сообщений исчезнет только для вас.")) return;
    await supabase.from("chat_members").delete().eq("chat_id", cid).eq("user_id", user.id);
    setRowMenuFor(null);
    setChats((prev) => prev.filter((c) => c.chat_id !== cid));
    cache.data = cache.data.filter((c) => c.chat_id !== cid);
  };
  const startDm = async (e) => {
    e.preventDefault();
    setNewDmError(null);
    const name = newDmUsername.trim().toLowerCase();
    if (name.length < 3) return setNewDmError("Минимум 3 символа");
    const { data, error } = await supabase.rpc("start_dm", { _target_username: name });
    if (error) {
      if (error.message.includes("USER_NOT_FOUND")) setNewDmError("Пользователь не найден");
      else if (error.message.includes("CANNOT_DM_SELF")) setNewDmError("Нельзя написать самому себе");
      else setNewDmError(error.message);
      return;
    }
    setNewDmOpen(false);
    setNewDmUsername("");
    await loadChats();
    navigate({ to: "/chats/$chatId", params: { chatId: data } });
  };
  const createSecretDm = async (e) => {
    e.preventDefault();
    setNewSecretError(null);
    const name = newSecretUsername.trim().toLowerCase();
    const pass = newSecretPass.trim();
    if (name.length < 3) return setNewSecretError("Минимум 3 символа в нике");
    if (pass.length < 4) return setNewSecretError("Код-фраза минимум 4 символа");
    const { data, error } = await supabase.rpc("start_secret_dm", { _target_username: name });
    if (error) {
      if (error.message.includes("USER_NOT_FOUND")) setNewSecretError("Пользователь не найден");
      else if (error.message.includes("CANNOT_DM_SELF")) setNewSecretError("Нельзя написать самому себе");
      else setNewSecretError(error.message);
      return;
    }
    const chatId = data;
    setSecretKey(chatId, pass);
    setNewSecretOpen(false);
    setNewSecretUsername("");
    setNewSecretPass("");
    setTab("secret");
    await loadChats();
    navigate({ to: "/chats/$chatId", params: { chatId } });
  };
  const KindIcon = ({ kind }) => kind === "channel" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "size-3" }) : kind === "group" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-3" }) : kind === "saved" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "size-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-3" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { hideNavOnMobile: hasActiveChat, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex min-h-0 min-w-0 flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("tg-page-bg relative flex w-full min-w-0 flex-col md:w-80 md:shrink-0", hasActiveChat && "hidden md:flex"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-40 px-2 pt-2 sm:px-3 sm:pt-3", children: selectMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-1 rounded-full bg-white py-1.5 pl-2 pr-2 shadow-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: exitSelect, className: "flex size-9 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "flex-1 truncate text-[15px] font-semibold text-gray-900", children: [
            "Выбрано: ",
            selectedIds.size
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => void deleteSelected(),
              disabled: selectedIds.size === 0,
              className: "flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50 disabled:opacity-40",
              "aria-label": "Удалить выбранные",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-5" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-1 rounded-full bg-white py-1.5 pl-2 pr-2 shadow-md", children: [
          navCollapsed && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setNavCollapsed(false),
              className: "hidden size-9 shrink-0 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 md:flex",
              "aria-label": "Показать меню",
              title: "Показать меню",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "size-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative md:hidden", ref: burgerRef, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setBurgerOpen((v) => !v),
                className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5",
                "aria-label": "Меню",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "size-5" })
              }
            ),
            burgerOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-menu-solid absolute left-0 top-11 z-30 w-56 max-w-[calc(100vw-1rem)] origin-top-left overflow-hidden rounded-2xl py-1 shadow-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contacts", onClick: () => setBurgerOpen(false), className: "flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-black/5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-4 text-gray-500" }),
                " Контакты"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/calls", onClick: () => setBurgerOpen(false), className: "flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-black/5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-4 text-gray-500" }),
                " Звонки"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: async () => {
                    setBurgerOpen(false);
                    const { data, error } = await supabase.rpc("ensure_saved_messages");
                    if (!error && data) navigate({ to: "/chats/$chatId", params: { chatId: data } });
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "size-4 text-gray-500" }),
                    " Сохранённые"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/settings", onClick: () => setBurgerOpen(false), className: "flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-black/5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "size-4 text-gray-500" }),
                " Настройки"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/profile", onClick: () => setBurgerOpen(false), className: "flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-black/5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-4 text-gray-500" }),
                " Профиль"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-1 border-t border-black/5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setBurgerOpen(false);
                    logout();
                    navigate({ to: "/auth" });
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-destructive hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
                    " Выйти"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "flex-1 truncate text-[15px] font-semibold text-gray-900", children: "Чаты" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setHeaderExpanded((v) => !v),
              className: cn(
                "flex size-9 items-center justify-center rounded-full hover:bg-black/5 md:hidden",
                headerExpanded ? "bg-[#2AABEE]/10 text-[#2AABEE]" : "text-[#2AABEE]"
              ),
              "aria-label": "Поиск и истории",
              title: "Поиск и истории",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: menuRef, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setMenuOpen((v) => !v),
                className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5",
                "aria-label": "Новый чат",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "size-5" })
              }
            ),
            menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-menu-solid absolute right-0 top-11 z-30 w-60 max-w-[calc(100vw-1rem)] origin-top-right overflow-hidden rounded-2xl py-1 shadow-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setMenuOpen(false);
                    setNewDmOpen(true);
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-4 text-gray-500" }),
                    " Новый личный чат"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setMenuOpen(false);
                    setNewSecretOpen(true);
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-4 text-emerald-600" }),
                    " Скрытый чат (E2E)"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setMenuOpen(false);
                    navigate({ to: "/chats/new-group" });
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-4 text-gray-500" }),
                    " Новая группа"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setMenuOpen(false);
                    navigate({ to: "/chats/new-channel" });
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "size-4 text-gray-500" }),
                    " Новый канал"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setMenuOpen(false);
                    navigate({ to: "/chats/discover" });
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "size-4 text-gray-500" }),
                    " Найти каналы"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-1 border-t border-black/5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setMenuOpen(false);
                    enterSelect();
                  },
                  className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "size-4 text-gray-500" }),
                    " Выбрать чаты"
                  ]
                }
              )
            ] })
          ] })
        ] }) }),
        newDmOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: startDm, className: "px-2 pt-2 sm:px-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-full bg-white px-2 py-1.5 shadow-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                autoFocus: true,
                value: newDmUsername,
                onChange: (e) => setNewDmUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")),
                placeholder: "ник собеседника",
                className: "min-w-0 flex-1 bg-transparent px-3 py-1.5 text-[14px] text-gray-900 outline-none placeholder:text-gray-400"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: "Начать" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setNewDmOpen(false), className: "flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
          ] }),
          newDmError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-1 max-w-2xl px-3 text-xs text-red-600", children: newDmError })
        ] }),
        newSecretOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: createSecretDm, className: "px-2 pt-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl min-w-0 rounded-2xl bg-white p-3 shadow-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5" }),
            " Скрытый чат · сквозное шифрование"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-[11px] leading-snug text-gray-500", children: "Введите ник собеседника и общую код-фразу. Фраза должна совпадать у обоих — её НИКТО не знает, кроме вас двоих (даже сервер)." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              autoFocus: true,
              value: newSecretUsername,
              onChange: (e) => setNewSecretUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")),
              placeholder: "ник собеседника",
              className: "mb-2 w-full rounded-lg bg-white px-3 py-2 text-[14px] text-gray-900 outline-none ring-1 ring-gray-200 focus:ring-[#2AABEE]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "password",
              value: newSecretPass,
              onChange: (e) => setNewSecretPass(e.target.value),
              placeholder: "секретная код-фраза",
              className: "mb-2 w-full rounded-lg bg-white px-3 py-2 text-[14px] text-gray-900 outline-none ring-1 ring-gray-200 focus:ring-[#2AABEE]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setNewSecretOpen(false), className: "rounded-full px-3 py-1.5 text-xs text-gray-600 hover:bg-black/5", children: "Отмена" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: "Создать" })
          ] }),
          newSecretError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-red-600", children: newSecretError })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "transition-all duration-300 ease-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StoriesStrip, { compact: !headerExpanded }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-2 pt-2 sm:px-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-md [&::-webkit-scrollbar]:hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setTab("all"),
                className: cn("shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", tab === "all" ? "bg-[#2AABEE] text-white" : "text-gray-600 hover:bg-black/5"),
                children: "Все"
              }
            ),
            folders.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setTab(`folder:${f.id}`),
                className: cn("shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", tab === `folder:${f.id}` ? "bg-[#2AABEE] text-white" : "text-gray-600 hover:bg-black/5"),
                children: [
                  f.icon && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: f.icon }),
                  f.name
                ]
              },
              f.id
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setTab("secret"),
                className: cn("shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", tab === "secret" ? "bg-emerald-600 text-white" : "text-gray-600 hover:bg-black/5"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3" }),
                  " Скрытые"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/settings/folders",
                className: "shrink-0 inline-flex items-center justify-center rounded-full px-2 py-1.5 text-xs font-semibold text-gray-500 hover:bg-black/5",
                title: "Управление папками",
                children: "＋"
              }
            )
          ] }),
          (archivedCount > 0 || showArchived) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-2 flex max-w-2xl justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setShowArchived((v) => !v),
              className: cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                showArchived ? "bg-gray-700 text-white" : "bg-white text-gray-600 shadow-sm hover:bg-black/5"
              ),
              children: showArchived ? "← Назад из архива" : `📥 Архив (${archivedCount})`
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "overflow-hidden transition-[max-height,opacity] duration-300 ease-out md:max-h-none md:opacity-100",
              headerExpanded ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 pt-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-2xl min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: q,
                  onChange: (e) => setQ(e.target.value),
                  placeholder: "Поиск...",
                  className: "w-full rounded-full bg-white py-2.5 pl-10 pr-4 text-[14px] text-gray-900 shadow-md outline-none placeholder:text-gray-400"
                }
              )
            ] }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-24 pt-2 sm:px-3 md:pb-3",
            onTouchStart: (e) => {
              const t = e.touches[0];
              swipeStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
              const el = e.currentTarget;
              pullStartRef.current = { y: t.clientY, scrollTop: el.scrollTop };
            },
            onTouchMove: (e) => {
              const p = pullStartRef.current;
              if (!p) return;
              const t = e.touches[0];
              const dy = t.clientY - p.y;
              if (p.scrollTop <= 0 && dy > 0 && !refreshing) {
                setPullY(Math.min(dy * 0.5, 80));
              }
              if (!headerExpanded && p.scrollTop <= 0 && dy > 50) {
                setHeaderExpanded(true);
                pullStartRef.current = null;
              } else if (headerExpanded && dy < -50) {
                setHeaderExpanded(false);
                pullStartRef.current = null;
              }
            },
            onTouchEnd: (e) => {
              const s = swipeStart.current;
              swipeStart.current = null;
              pullStartRef.current;
              pullStartRef.current = null;
              if (pullY >= 60 && !refreshing) {
                setRefreshing(true);
                setPullY(0);
                chatsLoadPromise = null;
                void loadChats().finally(() => setRefreshing(false));
              } else {
                setPullY(0);
              }
              if (!s) return;
              const t = e.changedTouches[0];
              const dx = t.clientX - s.x;
              const dy = t.clientY - s.y;
              if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - s.t < 600) {
                cycleTab(dx < 0 ? 1 : -1);
              }
            },
            children: [
              (pullY > 0 || refreshing) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex items-center justify-center transition-all duration-150",
                  style: { height: refreshing ? 44 : pullY * 0.7 + "px", opacity: refreshing ? 1 : Math.min(pullY / 60, 1) },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: cn("size-5 text-[#2AABEE]", refreshing && "animate-spin"), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" }) })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl min-w-0", children: [
                loading && !hasLoadedChats.current && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-divider w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-md", children: Array.from({ length: 7 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-skeleton h-12 w-12 rounded-full" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-skeleton h-3.5 rounded", style: { width: `${40 + i * 13 % 40}%` } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-skeleton h-3 rounded", style: { width: `${55 + i * 17 % 35}%` } })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-skeleton h-3 w-10 rounded" })
                ] }, i)) }),
                !loading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-white px-4 py-10 text-center text-sm text-gray-500 shadow-md", children: [
                  chats.length === 0 ? "Чатов пока нет. Нажмите ✎ выше." : "Ничего не найдено",
                  tab.startsWith("folder:") && chats.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => setAddToFolder(tab.slice("folder:".length)),
                      className: "inline-flex items-center gap-2 rounded-full bg-[#2AABEE] px-4 py-2 text-xs font-semibold text-white hover:opacity-90",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "size-4" }),
                        " Добавить чаты в папку"
                      ]
                    }
                  ) })
                ] }),
                !loading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-divider overflow-hidden rounded-2xl bg-white shadow-md", children: filtered.map((chat) => {
                  const active = location.pathname === `/chats/${chat.chat_id}`;
                  const time = chat.last_time ? formatChatTime(chat.last_time) : "";
                  let draft = null;
                  try {
                    draft = localStorage.getItem(`golub.draft.${chat.chat_id}`);
                  } catch {
                  }
                  const att = chat.last_attachment_type ?? "";
                  const subtitleText = draft && draft.trim() ? null : chat.last_message ?? (chat.kind === "channel" ? chat.broadcast_only ? "канал" : "канал · обсуждение" : chat.kind === "group" ? "группа" : "напишите первым");
                  const attIcon = !chat.last_message && att ? att === "encrypted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3 shrink-0" }) : att.startsWith("videonote") ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleDot, { className: "size-3 shrink-0" }) : att.startsWith("audio") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-3 shrink-0" }) : att.startsWith("video") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-3 shrink-0" }) : att.startsWith("image") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Image$1, { className: "size-3 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { className: "size-3 shrink-0" }) : null;
                  const attLabel = !chat.last_message && att ? att === "encrypted" ? "Зашифровано" : att.startsWith("videonote") ? "Видеосообщение" : att.startsWith("audio") ? "Голосовое" : att.startsWith("video") ? "Видео" : att.startsWith("image") ? "Фото" : "Файл" : null;
                  const subtitle = subtitleText;
                  const isSelected = selectedIds.has(chat.chat_id);
                  const onPointerDown = () => {
                    if (selectMode) return;
                    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
                    longPressTimer.current = window.setTimeout(() => enterSelect(chat.chat_id), 450);
                  };
                  const onPointerEnd = () => {
                    if (longPressTimer.current) {
                      window.clearTimeout(longPressTimer.current);
                      longPressTimer.current = null;
                    }
                  };
                  const rowClass = cn(
                    "flex min-w-0 items-center gap-3 px-3 py-3 transition-colors select-none",
                    active && !selectMode ? "bg-[#2AABEE]/10" : "hover:bg-black/5",
                    isSelected && "bg-[#2AABEE]/15"
                  );
                  const blur = tab === "secret";
                  const isMuted = !!chat.muted_until && new Date(chat.muted_until).getTime() > Date.now();
                  const isPinned = !!chat.pinned_at;
                  const isArchived = !!chat.archived_at;
                  const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    selectMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: isSelected,
                        onChange: () => toggleSelected(chat.chat_id),
                        onClick: (e) => e.stopPropagation(),
                        className: "size-5 shrink-0 accent-[#2AABEE]"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("transition-[filter] duration-200", blur && "blur-md hover:blur-none"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: chat.display_name, url: chat.avatar_url, size: 48 }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn("flex min-w-0 items-center gap-1.5 truncate text-[15px] font-semibold text-gray-900 transition-[filter] duration-200", blur && "blur-sm hover:blur-none"), children: [
                          chat.kind !== "dm" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(KindIcon, { kind: chat.kind }) }),
                          chat.is_secret && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3 shrink-0 text-emerald-600" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: chat.display_name }),
                          activeCallChats.has(chat.chat_id) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700", title: "Идёт звонок", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 animate-pulse rounded-full bg-emerald-500" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-2.5" })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[11px] text-gray-500", children: [
                          isMuted && /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { className: "size-3 text-gray-400", title: "Без звука" }),
                          isPinned && /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "size-3 text-gray-400", title: "Закреплён" }),
                          time
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("min-w-0 flex-1 break-words text-xs line-clamp-1 transition-[filter] duration-200", draft ? "text-gray-700" : "text-gray-500", blur && "blur-sm hover:blur-none"), children: draft ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-rose-500", children: "Черновик:" }),
                          " ",
                          draft
                        ] }) : attIcon ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
                          attIcon,
                          attLabel
                        ] }) : subtitle?.startsWith("📞") || subtitle?.startsWith("📹") ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
                          subtitle.startsWith("📹") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-3 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-3 shrink-0" }),
                          subtitle.startsWith("📹") ? "Видеозвонок" : "Голосовой звонок"
                        ] }) : subtitle }),
                        chat.unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("ml-2 inline-flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold text-white", isMuted ? "bg-gray-400" : "bg-[#2AABEE]"), children: chat.unread > 99 ? "99+" : chat.unread })
                      ] })
                    ] })
                  ] });
                  const openMenu = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (rowMenuFor?.id === chat.chat_id) {
                      setRowMenuFor(null);
                      return;
                    }
                    const vw = window.innerWidth;
                    const vh = window.innerHeight;
                    const MENU_W = 224;
                    const MENU_H = 180;
                    let x = Math.min(e.clientX, vw - MENU_W - 8);
                    let y = e.clientY + 4;
                    if (y + MENU_H > vh - 8) y = e.clientY - MENU_H - 4;
                    setRowMenuFor({ id: chat.chat_id, x, y });
                  };
                  const rowMenu = rowMenuFor?.id === chat.chat_id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "fixed z-[200] w-56 overflow-hidden rounded-2xl bg-white py-1 shadow-xl ring-1 ring-black/5",
                      style: { top: rowMenuFor.y, left: rowMenuFor.x },
                      onClick: (e) => e.stopPropagation(),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void togglePin(chat.chat_id, isPinned), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
                          "📌 ",
                          isPinned ? "Открепить" : "Закрепить"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void toggleMute(chat.chat_id, isMuted), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: isMuted ? "🔔 Включить уведомления" : "🔇 Выключить звук" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void toggleArchive(chat.chat_id, isArchived), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: isArchived ? "📤 Из архива" : "📥 В архив" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-1 border-t border-black/5" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void deleteChat(chat.chat_id), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50", children: "🗑 Удалить чат" })
                      ]
                    }
                  ) : null;
                  if (selectMode) {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        onClick: () => toggleSelected(chat.chat_id),
                        className: cn(rowClass, "relative cursor-pointer"),
                        children: inner
                      },
                      chat.chat_id
                    );
                  }
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SwipeRow,
                      {
                        leftActions: [
                          {
                            label: isArchived ? "Из архива" : "В архив",
                            color: isArchived ? "bg-emerald-600" : "bg-[#2AABEE]",
                            icon: isArchived ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveRestore, { className: "size-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "size-5" }),
                            onTrigger: () => void toggleArchive(chat.chat_id, isArchived)
                          }
                        ],
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/chats/$chatId",
                            params: { chatId: chat.chat_id },
                            preload: "intent",
                            resetScroll: false,
                            onPointerDown,
                            onPointerUp: onPointerEnd,
                            onPointerLeave: onPointerEnd,
                            onClick: () => {
                              reactExports.startTransition(() => {
                                setMenuOpen(false);
                                setBurgerOpen(false);
                                setRowMenuFor(null);
                              });
                            },
                            onContextMenu: openMenu,
                            className: rowClass,
                            children: inner
                          }
                        )
                      }
                    ),
                    rowMenu
                  ] }, chat.chat_id);
                }) })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("relative min-h-0 min-w-0 flex-col overflow-hidden md:flex md:flex-1", hasActiveChat ? "absolute inset-0 z-50 flex bg-background text-foreground md:relative md:inset-auto md:z-auto" : "hidden"), children: chatPane ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] }),
    addToFolder && (() => {
      const folder = folders.find((f) => f.id === addToFolder);
      const inFolder = folderItems[addToFolder] ?? /* @__PURE__ */ new Set();
      const list = chats.filter((c) => c.kind !== "saved" && !c.archived_at);
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4", onClick: () => setAddToFolder(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-neutral-900", onClick: (e) => e.stopPropagation(), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: folder?.icon ?? "📁" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-sm font-semibold text-gray-900 dark:text-white", children: [
              "Чаты в «",
              folder?.name ?? "папке",
              "»"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAddToFolder(null), className: "rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4 text-gray-500 dark:text-white/70" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-0 flex-1 overflow-y-auto p-2", children: [
          list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 text-center text-sm text-gray-500", children: "Нет чатов для добавления" }),
          list.map((c) => {
            const on = inFolder.has(c.chat_id);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => void toggleChatInFolder(addToFolder, c.chat_id),
                className: cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors", on ? "bg-[#2AABEE]/15 text-[#2AABEE]" : "text-gray-800 hover:bg-black/5 dark:text-white/90 dark:hover:bg-white/10"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.display_name, url: null, size: 32 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 flex-1 truncate", children: c.display_name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("flex size-5 items-center justify-center rounded-full border text-[10px]", on ? "border-[#2AABEE] bg-[#2AABEE] text-white" : "border-gray-300"), children: on ? "✓" : "" })
                ]
              },
              c.chat_id
            );
          })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-black/5 px-4 py-3 text-right dark:border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAddToFolder(null), className: "rounded-lg bg-[#2AABEE] px-4 py-1.5 text-sm font-semibold text-white hover:opacity-90", children: "Готово" }) })
      ] }) });
    })(),
    downloadModal.open && /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadModal, { onClose: downloadModal.hide })
  ] });
}
function PollComposer({ chatId, open, onClose }) {
  const [question, setQuestion] = reactExports.useState("");
  const [options, setOptions] = reactExports.useState(["", ""]);
  const [multiple, setMultiple] = reactExports.useState(false);
  const [anonymous, setAnonymous] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  if (!open) return null;
  const reset = () => {
    setQuestion("");
    setOptions(["", ""]);
    setMultiple(false);
    setAnonymous(false);
    setError(null);
  };
  const close = () => {
    reset();
    onClose();
  };
  const submit = async () => {
    setError(null);
    const cleaned = options.map((o) => o.trim()).filter(Boolean);
    if (!question.trim()) {
      setError("Введите вопрос");
      return;
    }
    if (cleaned.length < 2) {
      setError("Нужно минимум 2 варианта ответа");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.rpc("create_poll", {
      _chat_id: chatId,
      _question: question.trim(),
      _options: cleaned,
      _multiple: multiple,
      _anonymous: anonymous
    });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    close();
  };
  const setOpt = (i, v) => setOptions((arr) => arr.map((o, idx) => idx === i ? v : o));
  const addOpt = () => setOptions((arr) => arr.length >= 10 ? arr : [...arr, ""]);
  const removeOpt = (i) => setOptions((arr) => arr.length <= 1 ? arr : arr.filter((_, idx) => idx !== i));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center", onClick: close, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md rounded-t-3xl bg-white p-5 text-gray-900 shadow-xl sm:rounded-3xl dark:bg-[#182533] dark:text-[#E7EDF3]", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-gray-900", children: "Новый опрос" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Закрыть", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        value: question,
        onChange: (e) => setQuestion(e.target.value),
        placeholder: "Вопрос",
        maxLength: 300,
        className: "mb-3 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-[15px] outline-none focus:border-[#2AABEE]"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 space-y-2", children: [
      options.map((o, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: o,
            onChange: (e) => setOpt(i, e.target.value),
            placeholder: `Вариант ${i + 1}`,
            maxLength: 100,
            className: "flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-[15px] outline-none focus:border-[#2AABEE]"
          }
        ),
        options.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeOpt(i), className: "flex size-8 items-center justify-center rounded-full text-gray-400 hover:bg-black/5", "aria-label": "Удалить вариант", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }) })
      ] }, i)),
      options.length < 10 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: addOpt, className: "flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-black/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " Добавить вариант"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 space-y-2 text-sm text-gray-700", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: multiple, onChange: (e) => setMultiple(e.target.checked), className: "accent-[#2AABEE]" }),
        "Несколько ответов"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: anonymous, onChange: (e) => setAnonymous(e.target.checked), className: "accent-[#2AABEE]" }),
        "Анонимный опрос"
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => void submit(),
        disabled: busy,
        className: "w-full rounded-xl bg-[#2AABEE] py-2.5 text-[15px] font-semibold text-white shadow-sm disabled:opacity-50",
        children: busy ? "Создаём…" : "Создать опрос"
      }
    )
  ] }) });
}
function PollCard({ messageId, currentUserId }) {
  const [poll, setPoll] = reactExports.useState(null);
  const [options, setOptions] = reactExports.useState([]);
  const [state, setState] = reactExports.useState({ total: 0, counts: {}, my_votes: [], voters: {} });
  const [voterProfiles, setVoterProfiles] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(true);
  const [pending, setPending] = reactExports.useState(/* @__PURE__ */ new Set());
  const load = reactExports.useCallback(async () => {
    const { data: p } = await supabase.from("polls").select("id, question, multiple, anonymous, closed_at, created_by").eq("message_id", messageId).maybeSingle();
    if (!p) {
      setLoading(false);
      return;
    }
    setPoll(p);
    const [{ data: opts }, { data: stateData }] = await Promise.all([
      supabase.from("poll_options").select("id, idx, text").eq("poll_id", p.id).order("idx"),
      supabase.rpc("get_poll_state", { _poll_id: p.id })
    ]);
    setOptions(opts ?? []);
    const st = stateData ?? { total: 0, counts: {}, my_votes: [], voters: {} };
    setState({
      total: st.total ?? 0,
      counts: st.counts ?? {},
      my_votes: Array.isArray(st.my_votes) ? st.my_votes : [],
      voters: st.voters ?? {}
    });
    if (!p.anonymous) {
      const ids = Array.from(new Set(Object.values(st.voters ?? {}).flat()));
      if (ids.length > 0) {
        const { data: profs } = await supabase.from("profiles").select("id, display_name, username, avatar_url").in("id", ids);
        const list = profs ?? [];
        const resolved = await Promise.all(
          list.map(async (pr) => ({ ...pr, avatar_url: await getAvatarSignedUrl(pr.avatar_url) }))
        );
        const map = {};
        resolved.forEach((pr) => {
          map[pr.id] = pr;
        });
        setVoterProfiles(map);
      } else {
        setVoterProfiles({});
      }
    } else {
      setVoterProfiles({});
    }
    setLoading(false);
  }, [messageId]);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  reactExports.useEffect(() => {
    if (!poll) return;
    const ch = supabase.channel(`poll-${poll.id}`).on("postgres_changes", { event: "*", schema: "public", table: "poll_votes", filter: `poll_id=eq.${poll.id}` }, () => {
      void load();
    }).on("postgres_changes", { event: "UPDATE", schema: "public", table: "polls", filter: `id=eq.${poll.id}` }, () => {
      void load();
    }).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [poll, load]);
  if (loading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-2 h-16 animate-pulse rounded-lg bg-black/5" });
  if (!poll) return null;
  const total = state.total;
  const mySelected = new Set(state.my_votes);
  const closed = !!poll.closed_at;
  const vote = async (optionId) => {
    if (closed || !currentUserId) return;
    const isMine = mySelected.has(optionId);
    let next;
    if (poll.multiple) {
      next = isMine ? Array.from(mySelected).filter((id) => id !== optionId) : [...Array.from(mySelected), optionId];
    } else {
      next = isMine ? [] : [optionId];
    }
    setPending((s) => new Set(s).add(optionId));
    const { error } = await supabase.rpc("vote_poll", { _poll_id: poll.id, _option_ids: next });
    setPending((s) => {
      const n = new Set(s);
      n.delete(optionId);
      return n;
    });
    if (!error) void load();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-1 rounded-2xl bg-black/5 p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 flex items-start justify-between gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-gray-500", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "size-3" }),
        poll.anonymous ? "Анонимный опрос" : "Опрос",
        closed && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3" }),
          " закрыт"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-[15px] font-semibold text-gray-900", children: poll.question })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: options.map((opt) => {
      const count = state.counts[opt.id] ?? 0;
      const pct = total > 0 ? Math.round(count / total * 100) : 0;
      const mine = mySelected.has(opt.id);
      const isPending = pending.has(opt.id);
      const optVoterIds = !poll.anonymous ? state.voters[opt.id] ?? [] : [];
      const showVoters = !poll.anonymous && count > 0 && optVoterIds.length > 0;
      const shownVoterIds = showVoters ? optVoterIds.slice(0, 5) : [];
      const restVoters = showVoters ? Math.max(0, count - shownVoterIds.length) : 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: (e) => {
            e.stopPropagation();
            void vote(opt.id);
          },
          onPointerDown: (e) => e.stopPropagation(),
          onMouseDown: (e) => e.stopPropagation(),
          onTouchStart: (e) => e.stopPropagation(),
          onContextMenu: (e) => e.stopPropagation(),
          disabled: closed || isPending,
          className: cn(
            "relative w-full overflow-hidden rounded-lg border px-3 py-2 text-left transition-colors",
            mine ? "border-[#2AABEE] bg-[#2AABEE]/10" : "border-gray-200 bg-white hover:bg-black/5",
            (closed || isPending) && "cursor-not-allowed opacity-80"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-y-0 left-0 bg-[#2AABEE]/15", style: { width: `${pct}%` } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center gap-2", children: [
              mine ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4 shrink-0 text-[#2AABEE]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "size-4 shrink-0 text-gray-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate text-[14px] text-gray-900", children: opt.text }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 text-[12px] font-semibold text-gray-700", children: [
                pct,
                "%"
              ] })
            ] }),
            showVoters && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1.5 flex items-center gap-1.5 pl-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-1.5", children: shownVoterIds.map((uid) => {
                const p = voterProfiles[uid];
                const name = p?.display_name || p?.username || "?";
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full ring-2 ring-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name, url: p?.avatar_url ?? void 0, size: 18 }) }, uid);
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate text-[11px] text-gray-600", children: [
                shownVoterIds.map((uid) => voterProfiles[uid]?.display_name || voterProfiles[uid]?.username || "…").join(", "),
                restVoters > 0 ? ` и ещё ${restVoters}` : ""
              ] })
            ] })
          ]
        },
        opt.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-[11px] text-gray-500", children: [
      total === 0 ? "Ещё нет голосов" : `${total} голос${total % 10 === 1 && total % 100 !== 11 ? "" : total % 10 >= 2 && total % 10 <= 4 && (total % 100 < 10 || total % 100 >= 20) ? "а" : "ов"}`,
      poll.created_by === currentUserId && !closed && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: async () => {
            await supabase.rpc("close_poll", { _poll_id: poll.id });
            void load();
          },
          className: "ml-3 text-[#2AABEE] hover:underline",
          children: "Закрыть опрос"
        }
      )
    ] })
  ] });
}
const getLivekitToken = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator(objectType({
  chat_id: stringType(),
  call_id: stringType().optional()
})).handler(createSsrRpc("4384e4f944795a54d67787a740b0b2025eb94c89cc04f525d1181c0c98568539"));
function VideoTile({ trackRef, className = "" }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (ref.current && trackRef.publication?.track) {
      trackRef.publication.track.attach(ref.current);
      return () => {
        trackRef.publication?.track?.detach(ref.current);
      };
    }
  }, [trackRef.publication?.track]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref, autoPlay: true, playsInline: true, muted: trackRef.participant.isLocal, className: `h-full w-full object-cover ${className}` });
}
function CallTimer({ className = "" }) {
  const [secs, setSecs] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setSecs((s2) => s2 + 1), 1e3);
    return () => clearInterval(id);
  }, []);
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `tabular-nums ${className}`, children: [
    m,
    ":",
    s
  ] });
}
function Avatar({ name, speaking }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex size-24 items-center justify-center rounded-full text-4xl font-bold text-white transition-all duration-300 ${speaking ? "ring-4 ring-green-400 scale-105 bg-green-600/40" : "bg-white/20"}`, children: name[0]?.toUpperCase() ?? "?" });
}
function CtrlBtn({ onClick, active, danger, dim, icon: Icon2, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick, className: "flex flex-col items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid size-14 place-items-center rounded-full transition-all active:scale-95 ${danger ? "bg-red-500 shadow-lg shadow-red-500/40" : dim ? "bg-white/10 ring-1 ring-white/20" : active ? "bg-white/25" : "bg-white/10 ring-1 ring-white/30"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: "size-6 text-white", strokeWidth: 2 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/60 leading-tight text-center max-w-[56px]", children: label })
  ] });
}
function EndBtn({ onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick, className: "flex flex-col items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-16 place-items-center rounded-full bg-red-500 shadow-xl shadow-red-500/50 transition-all active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-7 text-white", strokeWidth: 2 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/60", children: "Завершить" })
  ] });
}
async function getVideoDevices() {
  const devices = await navigator.mediaDevices.enumerateDevices();
  return devices.filter((d) => d.kind === "videoinput");
}
function CallInner({ onEnd, minimized, onToggleMin }) {
  const participants = rn();
  const videoTracks = ur([Track.Source.Camera]);
  const screenTracks = ur([Track.Source.ScreenShare]);
  const { localParticipant } = Ve();
  const [micOn, setMicOn] = reactExports.useState(true);
  const [camOn, setCamOn] = reactExports.useState(false);
  const [screenOn, setScreenOn] = reactExports.useState(false);
  const [speakerOn, setSpeakerOn] = reactExports.useState(true);
  const [facingUser, setFacingUser] = reactExports.useState(true);
  const remotes = participants.filter((p) => !p.isLocal);
  const remoteName = remotes[0]?.name || remotes[0]?.identity || "Собеседник";
  const isSpeaking = remotes[0]?.isSpeaking ?? false;
  const remoteVideoTrack = videoTracks.find((t) => !t.participant.isLocal && t.publication?.isSubscribed);
  const remoteScreenTrack = screenTracks.find((t) => !t.participant.isLocal && t.publication?.isSubscribed);
  const localVideoTrack = videoTracks.find((t) => t.participant.isLocal);
  const mainTrack = remoteScreenTrack ?? remoteVideoTrack;
  const toggleMic = async () => {
    await localParticipant.setMicrophoneEnabled(!micOn);
    setMicOn((v) => !v);
  };
  const toggleCam = async () => {
    await localParticipant.setCameraEnabled(!camOn);
    setCamOn((v) => !v);
  };
  const flipCamera = async () => {
    const devices = await getVideoDevices();
    if (devices.length < 2) return;
    const nextFacing = facingUser ? "environment" : "user";
    try {
      await localParticipant.switchActiveDevice("videoinput", devices.find(
        (d) => nextFacing === "environment" ? /back|rear|environment/i.test(d.label) : /front|user|face/i.test(d.label)
      )?.deviceId ?? devices[facingUser ? 1 : 0].deviceId);
    } catch {
      const idx = devices.findIndex((d) => d.deviceId === localParticipant._activeDevices?.get("videoinput"));
      await localParticipant.switchActiveDevice("videoinput", devices[(idx + 1) % devices.length].deviceId);
    }
    setFacingUser((v) => !v);
  };
  const toggleScreen = async () => {
    await localParticipant.setScreenShareEnabled(!screenOn);
    setScreenOn((v) => !v);
  };
  if (minimized) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold text-white transition-colors ${isSpeaking ? "bg-green-500" : "bg-white/25"}`, children: remoteName[0]?.toUpperCase() ?? "?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-semibold text-white", children: remoteName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CallTimer, { className: "text-xs text-white/60" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: toggleMic, className: `grid size-10 place-items-center rounded-full ${micOn ? "bg-white/20" : "bg-red-500"} text-white mr-1`, children: micOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { className: "size-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onEnd, className: "grid size-10 place-items-center rounded-full bg-red-500 text-white mr-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onToggleMin, className: "flex items-center gap-1 rounded-full bg-white/15 px-3 py-2 text-xs font-medium text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "size-3.5" }),
        " Развернуть"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sn, {})
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col select-none", style: { background: "linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 pt-8 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: onToggleMin,
          className: "flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white active:bg-white/20",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "size-4" }),
            "Свернуть"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ParticipantsList, { participants })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 overflow-hidden", children: [
      mainTrack ? /* @__PURE__ */ jsxRuntimeExports.jsx(VideoTile, { trackRef: mainTrack }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { name: remoteName, speaking: isSpeaking }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-white", children: remoteName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-white/50", children: remotes.length === 0 ? "Вызываем..." : /* @__PURE__ */ jsxRuntimeExports.jsx(CallTimer, { className: "text-white/50" }) })
        ] })
      ] }),
      localVideoTrack?.publication?.track && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 right-4 h-32 w-24 overflow-hidden rounded-2xl border-2 border-white/20 shadow-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VideoTile, { trackRef: localVideoTrack }) }),
      mainTrack && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-0 right-0 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CallTimer, { className: "text-sm text-white/80 drop-shadow" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gradient-to-t from-black/70 to-transparent pt-6 pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-sm items-center justify-center gap-5 px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CtrlBtn, { onClick: toggleMic, active: micOn, icon: micOn ? Mic : MicOff, label: micOn ? "Звук" : "Без звука" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CtrlBtn, { onClick: toggleCam, active: camOn, icon: camOn ? Video : VideoOff, label: camOn ? "Камера" : "Камера" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EndBtn, { onClick: onEnd }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CtrlBtn, { onClick: toggleScreen, active: screenOn, icon: screenOn ? MonitorOff : Monitor, label: screenOn ? "Стоп" : "Экран" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CtrlBtn, { onClick: flipCamera, active: false, dim: true, icon: FlipHorizontal2, label: "Flip" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sn, {})
  ] });
}
function ParticipantsList({ participants }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setOpen((v) => !v),
        className: `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${open ? "bg-white/15 text-white" : "text-white/50 hover:text-white/80"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: participants.length })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-0 top-9 z-10 min-w-[180px] rounded-2xl border border-white/10 bg-[#1a1a2e]/98 shadow-2xl backdrop-blur-md p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-2 py-1 text-[10px] text-white/30 uppercase tracking-wider", children: "Участники" }),
      participants.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 rounded-xl px-2 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${p.isSpeaking ? "bg-green-500" : "bg-white/20"}`, children: (p.name || p.identity || "?")[0].toUpperCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs font-medium text-white", children: p.name || p.identity }),
          p.isLocal && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-white/30", children: "Вы" })
        ] }),
        p.isSpeaking && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-1.5 rounded-full bg-green-400 shrink-0" })
      ] }, p.identity))
    ] })
  ] });
}
function DraggableCallBar({ children }) {
  const ref = reactExports.useRef(null);
  const drag = reactExports.useRef(null);
  const [pos, setPos] = reactExports.useState(null);
  const onPointerDown = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    drag.current = { startX: e.clientX, startY: e.clientY, origX: rect.left, origY: rect.top };
    el.setPointerCapture(e.pointerId);
    e.preventDefault();
  };
  const onPointerMove = (e) => {
    if (!drag.current || !ref.current) return;
    const dx = e.clientX - drag.current.startX;
    const dy = e.clientY - drag.current.startY;
    const el = ref.current;
    const maxX = window.innerWidth - el.offsetWidth;
    const maxY = window.innerHeight - el.offsetHeight;
    setPos({
      x: Math.max(0, Math.min(drag.current.origX + dx, maxX)),
      y: Math.max(0, Math.min(drag.current.origY + dy, maxY))
    });
  };
  const onPointerUp = () => {
    drag.current = null;
  };
  const style = pos ? { position: "fixed", left: pos.x, top: pos.y, bottom: "auto", transform: "none" } : { position: "fixed", bottom: "5rem", left: "50%", transform: "translateX(-50%)" };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      style,
      className: "z-[200] w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-[#1a1a2e]/95 shadow-2xl backdrop-blur-md border border-white/10 touch-none",
      onPointerDown,
      onPointerMove,
      onPointerUp,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-1.5 pb-0.5 cursor-grab active:cursor-grabbing", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-8 rounded-full bg-white/20" }) }),
        children
      ]
    }
  );
}
function CallRoom({ chatId, callId, video, onClose }) {
  const [token, setToken] = reactExports.useState(null);
  const [url, setUrl] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState(null);
  const [minimized, setMinimized] = reactExports.useState(false);
  reactExports.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getLivekitToken({ data: { chat_id: chatId, call_id: callId ?? void 0 } });
        if (cancelled) return;
        setToken(data.token);
        setUrl(data.url);
      } catch (e) {
        if (!cancelled) setErr(String(e?.message ?? e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chatId, callId]);
  if (minimized) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(DraggableCallBar, { children: token && url ? /* @__PURE__ */ jsxRuntimeExports.jsx(W, { serverUrl: url, token, connect: true, video, audio: true, onDisconnected: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CallInner, { onEnd: onClose, minimized: true, onToggleMin: () => setMinimized(false) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-2 rounded-full bg-green-400 animate-pulse" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Подключаемся..." })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[200]", style: { height: "100dvh" }, children: err ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-4 bg-[#1a1a2e] text-white p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-12 text-red-400" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold", children: "Не удалось подключиться" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/60 text-center", children: err }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "mt-2 rounded-xl bg-white/10 px-6 py-2.5 text-sm hover:bg-white/20", children: "Закрыть" })
  ] }) : !token || !url ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-4 bg-[#1a1a2e] text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-3 rounded-full bg-green-400 animate-pulse" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/60", children: "Подключаемся..." })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(W, { serverUrl: url, token, connect: true, video, audio: true, onDisconnected: onClose, style: { height: "100dvh" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CallInner, { onEnd: onClose, minimized: false, onToggleMin: () => setMinimized(true) }) }) });
}
const MAX_COMMENT_LENGTH = 1e3;
async function signAuthors(profiles) {
  const entries = await Promise.all(
    (profiles ?? []).map(
      async (p) => [p.id, { ...p, avatar_url: await avatarSignedUrl(p.avatar_url) }]
    )
  );
  return Object.fromEntries(entries);
}
function PostComments({
  messageId,
  chatId,
  onClose
}) {
  const { user } = useAuth();
  const [comments, setComments] = reactExports.useState([]);
  const [authors, setAuthors] = reactExports.useState({});
  const [text, setText] = reactExports.useState("");
  const [replyTo, setReplyTo] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [sending, setSending] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  const listRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  reactExports.useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [comments.length]);
  reactExports.useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("post_comments").select("*").eq("message_id", messageId).order("created_at", { ascending: true });
      if (cancelled) return;
      const list = data ?? [];
      setComments(list);
      setLoading(false);
      const ids = Array.from(new Set(list.map((c) => c.author_id)));
      if (ids.length) {
        const { data: profs } = await supabase.from("profiles").select("id, display_name, username, avatar_url").in("id", ids);
        const map = await signAuthors(profs);
        if (!cancelled) setAuthors(map);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [messageId]);
  reactExports.useEffect(() => {
    const ch = supabase.channel(`post_comments:${messageId}`).on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "post_comments",
        filter: `message_id=eq.${messageId}`
      },
      async (payload) => {
        const c = payload.new;
        setComments((prev) => prev.some((x) => x.id === c.id) ? prev : [...prev, c]);
        if (!authors[c.author_id]) {
          const { data: p } = await supabase.from("profiles").select("id, display_name, username, avatar_url").eq("id", c.author_id).maybeSingle();
          if (p) {
            const signed = await signAuthors([p]);
            setAuthors((prev) => ({ ...prev, ...signed }));
          }
        }
      }
    ).on(
      "postgres_changes",
      {
        event: "DELETE",
        schema: "public",
        table: "post_comments",
        filter: `message_id=eq.${messageId}`
      },
      (payload) => {
        const id = payload.old.id;
        if (id) setComments((prev) => prev.filter((x) => x.id !== id));
      }
    ).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [messageId, authors]);
  const send = async () => {
    const body = text.trim().slice(0, MAX_COMMENT_LENGTH);
    if (!body || !user || sending) return;
    setSending(true);
    const { error } = await supabase.from("post_comments").insert({
      message_id: messageId,
      chat_id: chatId,
      author_id: user.id,
      parent_id: replyTo?.id ?? null,
      body
    });
    setSending(false);
    if (error) {
      toast.error("Не удалось отправить комментарий");
      return;
    }
    setText("");
    setReplyTo(null);
    if (inputRef.current) inputRef.current.style.height = "auto";
  };
  const remove = async (id) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
    const { error } = await supabase.from("post_comments").delete().eq("id", id);
    if (error) {
      toast.error("Не удалось удалить комментарий");
    }
  };
  const roots = comments.filter((c) => !c.parent_id);
  const repliesOf = (id) => comments.filter((c) => c.parent_id === id);
  const renderComment = (c, depth) => {
    const a = authors[c.author_id];
    const name = a?.display_name ?? a?.username ?? "…";
    const profileEl = a?.username ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/u/$username",
        params: { username: a.username },
        onClick: onClose,
        className: "shrink-0",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name, url: a?.avatar_url ?? null, size: 28 })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name, url: a?.avatar_url ?? null, size: 28 });
    const nameEl = a?.username ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/u/$username",
        params: { username: a.username },
        onClick: onClose,
        className: "text-[12px] font-semibold text-[#2AABEE] hover:underline",
        children: name
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] font-semibold text-[#2AABEE]", children: name });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex gap-2", depth > 0 && "ml-9 mt-2"), children: [
      profileEl,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-white/95 px-3 py-1.5 shadow-sm", children: [
          nameEl,
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "whitespace-pre-wrap break-words text-[14px] leading-snug text-gray-900", children: c.body })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 flex items-center gap-3 px-2 text-[11px] text-gray-500", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: new Date(c.created_at).toLocaleTimeString("ru-RU", {
            hour: "2-digit",
            minute: "2-digit"
          }) }),
          depth === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setReplyTo(c);
                inputRef.current?.focus();
              },
              className: "hover:text-[#2AABEE]",
              children: "Ответить"
            }
          ),
          user?.id === c.author_id && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => remove(c.id), className: "hover:text-red-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }) })
        ] }),
        depth === 0 && repliesOf(c.id).map((r) => renderComment(r, 1))
      ] })
    ] }, c.id);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-[80] flex items-end justify-center bg-black/40 sm:items-center",
      onClick: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-[#E7F1F8] shadow-2xl sm:h-[80vh] sm:rounded-2xl",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-black/5 px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold text-gray-900", children: [
                "Комментарии",
                " ",
                comments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-500", children: [
                  "· ",
                  comments.length
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "aria-label": "Закрыть",
                  className: "flex size-8 items-center justify-center rounded-full text-gray-600 hover:bg-black/5",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: listRef, className: "flex-1 overflow-y-auto px-3 py-3", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-6 text-center text-sm text-gray-500", children: "Загрузка…" }) : roots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 text-center text-sm text-gray-500", children: "Пока нет комментариев. Будь первым." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: roots.map((c) => renderComment(c, 0)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-black/5 bg-white/60 px-3 py-2", children: [
              replyTo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1.5 flex items-center justify-between gap-2 rounded-lg bg-white/80 px-2 py-1 text-[12px] text-gray-700", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 truncate", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CornerUpLeft, { className: "size-3.5 text-[#2AABEE]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
                    "Ответ для ",
                    authors[replyTo.author_id]?.display_name ?? "…",
                    ": «",
                    replyTo.body.slice(0, 60),
                    "»"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setReplyTo(null),
                    className: "text-gray-500 hover:text-gray-900",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-end gap-2 rounded-2xl bg-white px-3 py-2 shadow-sm cursor-text",
                  onClick: (e) => {
                    if (e.target.closest("button, textarea")) return;
                    inputRef.current?.focus();
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "textarea",
                      {
                        ref: inputRef,
                        rows: 1,
                        value: text,
                        onChange: (e) => setText(e.target.value.slice(0, MAX_COMMENT_LENGTH)),
                        maxLength: MAX_COMMENT_LENGTH,
                        onInput: (e) => {
                          const el = e.currentTarget;
                          el.style.height = "auto";
                          el.style.height = Math.min(el.scrollHeight, 140) + "px";
                        },
                        onKeyDown: (e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            void send();
                          }
                        },
                        placeholder: "Написать комментарий…",
                        className: "min-h-[24px] max-h-36 flex-1 resize-none border-0 bg-transparent text-[14.5px] leading-snug text-gray-900 outline-none placeholder:text-gray-400"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => void send(),
                        disabled: !text.trim() || sending,
                        "aria-label": "Отправить",
                        className: "flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2AABEE] text-white disabled:opacity-40",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" })
                      }
                    )
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const ICE_SERVERS = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};
function VoiceRoom({
  chatId,
  userId,
  displayName,
  onClose
}) {
  const [micOn, setMicOn] = reactExports.useState(true);
  const [screenOn, setScreenOn] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [remotes, setRemotes] = reactExports.useState({});
  const [profiles, setProfiles] = reactExports.useState({});
  const peerIdRef = reactExports.useRef(crypto.randomUUID());
  const peersRef = reactExports.useRef(/* @__PURE__ */ new Map());
  const peerUserRef = reactExports.useRef(/* @__PURE__ */ new Map());
  const localStreamRef = reactExports.useRef(null);
  const screenStreamRef = reactExports.useRef(null);
  const screenSendersRef = reactExports.useRef(/* @__PURE__ */ new Map());
  const channelRef = reactExports.useRef(null);
  const micOnRef = reactExports.useRef(true);
  const screenOnRef = reactExports.useRef(false);
  const broadcastState = reactExports.useCallback(() => {
    const ch = channelRef.current;
    if (!ch) return;
    ch.send({
      type: "broadcast",
      event: "signal",
      payload: { type: "state", from: peerIdRef.current, micOn: micOnRef.current, screenOn: screenOnRef.current }
    });
  }, []);
  const createPeer = reactExports.useCallback((remotePeerId, remoteUserId, initiator) => {
    if (peersRef.current.has(remotePeerId)) return peersRef.current.get(remotePeerId);
    const pc = new RTCPeerConnection(ICE_SERVERS);
    peersRef.current.set(remotePeerId, pc);
    peerUserRef.current.set(remotePeerId, remoteUserId);
    const local = localStreamRef.current;
    if (local) {
      local.getTracks().forEach((t) => pc.addTrack(t, local));
    }
    const screen = screenStreamRef.current;
    if (screen) {
      const senders = [];
      screen.getTracks().forEach((t) => senders.push(pc.addTrack(t, screen)));
      screenSendersRef.current.set(remotePeerId, senders);
    }
    pc.onicecandidate = (ev) => {
      if (!ev.candidate) return;
      channelRef.current?.send({
        type: "broadcast",
        event: "signal",
        payload: {
          type: "ice",
          from: peerIdRef.current,
          to: remotePeerId,
          candidate: ev.candidate.toJSON()
        }
      });
    };
    const remoteStream = new MediaStream();
    pc.ontrack = (ev) => {
      ev.streams[0]?.getTracks().forEach((t) => remoteStream.addTrack(t));
      setRemotes((prev) => ({
        ...prev,
        [remotePeerId]: {
          peerId: remotePeerId,
          userId: remoteUserId,
          displayName: prev[remotePeerId]?.displayName ?? "…",
          avatarUrl: prev[remotePeerId]?.avatarUrl ?? null,
          stream: remoteStream,
          speaking: false,
          micOn: prev[remotePeerId]?.micOn ?? true,
          screenOn: prev[remotePeerId]?.screenOn ?? false
        }
      }));
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "failed" || pc.connectionState === "closed" || pc.connectionState === "disconnected") ;
    };
    if (initiator) {
      void (async () => {
        try {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          channelRef.current?.send({
            type: "broadcast",
            event: "signal",
            payload: {
              type: "offer",
              from: peerIdRef.current,
              to: remotePeerId,
              sdp: offer,
              userId
            }
          });
        } catch (e) {
          console.error("offer failed", e);
        }
      })();
    }
    return pc;
  }, [userId]);
  const closePeer = reactExports.useCallback((remotePeerId) => {
    const pc = peersRef.current.get(remotePeerId);
    if (pc) {
      try {
        pc.close();
      } catch {
      }
      peersRef.current.delete(remotePeerId);
    }
    peerUserRef.current.delete(remotePeerId);
    screenSendersRef.current.delete(remotePeerId);
    setRemotes((prev) => {
      const next = { ...prev };
      delete next[remotePeerId];
      return next;
    });
  }, []);
  reactExports.useEffect(() => {
    let cancelled = false;
    const peerId = peerIdRef.current;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        localStreamRef.current = stream;
      } catch (e) {
        setError("Не удалось получить доступ к микрофону. Разрешите его в настройках браузера.");
        console.error(e);
        return;
      }
      const { error: insErr } = await supabase.from("voice_participants").upsert({ chat_id: chatId, user_id: userId, peer_id: peerId }, { onConflict: "chat_id,user_id" });
      if (insErr) {
        setError("Не удалось присоединиться к комнате: " + insErr.message);
        return;
      }
      const channel = supabase.channel(`voice:${chatId}`, {
        config: { broadcast: { self: false, ack: false } }
      });
      channelRef.current = channel;
      channel.on("broadcast", { event: "signal" }, async (msg) => {
        const data = msg.payload;
        if (!data || data.from === peerId) return;
        if (data.type === "hello") {
          const shouldInitiate = peerId > data.from;
          createPeer(data.from, data.userId, shouldInitiate);
          channel.send({
            type: "broadcast",
            event: "signal",
            payload: { type: "hello", from: peerId, userId }
          });
        } else if (data.type === "offer" && data.to === peerId) {
          const pc = createPeer(data.from, data.userId, false);
          try {
            await pc.setRemoteDescription(data.sdp);
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            channel.send({
              type: "broadcast",
              event: "signal",
              payload: { type: "answer", from: peerId, to: data.from, sdp: answer }
            });
          } catch (e) {
            console.error("offer handling failed", e);
          }
        } else if (data.type === "answer" && data.to === peerId) {
          const pc = peersRef.current.get(data.from);
          if (pc) {
            try {
              await pc.setRemoteDescription(data.sdp);
            } catch (e) {
              console.error("answer failed", e);
            }
          }
        } else if (data.type === "ice" && data.to === peerId) {
          const pc = peersRef.current.get(data.from);
          if (pc) {
            try {
              await pc.addIceCandidate(data.candidate);
            } catch (e) {
              console.warn("ice failed", e);
            }
          }
        } else if (data.type === "bye") {
          closePeer(data.from);
        } else if (data.type === "state") {
          setRemotes((prev) => {
            const cur = prev[data.from];
            if (!cur) return prev;
            return { ...prev, [data.from]: { ...cur, micOn: data.micOn, screenOn: data.screenOn } };
          });
        }
      });
      channel.subscribe((status) => {
        if (status === "SUBSCRIBED") {
          channel.send({
            type: "broadcast",
            event: "signal",
            payload: { type: "hello", from: peerId, userId }
          });
        }
      });
    })();
    const beat = window.setInterval(() => {
      void supabase.from("voice_participants").update({ last_seen: (/* @__PURE__ */ new Date()).toISOString() }).eq("chat_id", chatId).eq("user_id", userId);
    }, 15e3);
    const onLeave = () => {
      void supabase.from("voice_participants").delete().eq("chat_id", chatId).eq("user_id", userId);
    };
    window.addEventListener("pagehide", onLeave);
    window.addEventListener("beforeunload", onLeave);
    return () => {
      cancelled = true;
      window.clearInterval(beat);
      window.removeEventListener("pagehide", onLeave);
      window.removeEventListener("beforeunload", onLeave);
      channelRef.current?.send({
        type: "broadcast",
        event: "signal",
        payload: { type: "bye", from: peerId }
      });
      peersRef.current.forEach((pc) => {
        try {
          pc.close();
        } catch {
        }
      });
      peersRef.current.clear();
      peerUserRef.current.clear();
      screenSendersRef.current.clear();
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      screenStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
      screenStreamRef.current = null;
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
        channelRef.current = null;
      }
      void supabase.from("voice_participants").delete().eq("chat_id", chatId).eq("user_id", userId);
    };
  }, [chatId, userId]);
  reactExports.useEffect(() => {
    const missing = Object.values(remotes).map((r) => r.userId).filter((uid) => uid && !profiles[uid]);
    const unique = Array.from(new Set(missing));
    if (unique.length === 0) return;
    void (async () => {
      const { data } = await supabase.from("profiles").select("id, display_name, username, avatar_url").in("id", unique);
      if (!data) return;
      const updates = {};
      data.forEach((p) => {
        updates[p.id] = {
          display_name: p.display_name || p.username || "Аноним",
          avatar_url: p.avatar_url
        };
      });
      setProfiles((prev) => ({ ...prev, ...updates }));
    })();
  }, [remotes, profiles]);
  const toggleMic = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !micOn;
    stream.getAudioTracks().forEach((t) => {
      t.enabled = next;
    });
    setMicOn(next);
    micOnRef.current = next;
    broadcastState();
  };
  const toggleScreen = async () => {
    if (screenOn) {
      const screen = screenStreamRef.current;
      if (screen) {
        screen.getTracks().forEach((t) => t.stop());
      }
      screenSendersRef.current.forEach((senders, peerId) => {
        const pc = peersRef.current.get(peerId);
        if (!pc) return;
        senders.forEach((s) => {
          try {
            pc.removeTrack(s);
          } catch {
          }
        });
        void renegotiate(peerId);
      });
      screenSendersRef.current.clear();
      screenStreamRef.current = null;
      setScreenOn(false);
      screenOnRef.current = false;
      broadcastState();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 30 },
        audio: true
      });
      screenStreamRef.current = stream;
      stream.getVideoTracks()[0]?.addEventListener("ended", () => {
        if (screenOnRef.current) void toggleScreen();
      });
      peersRef.current.forEach((pc, peerId) => {
        const senders = [];
        stream.getTracks().forEach((t) => senders.push(pc.addTrack(t, stream)));
        screenSendersRef.current.set(peerId, senders);
        void renegotiate(peerId);
      });
      setScreenOn(true);
      screenOnRef.current = true;
      broadcastState();
    } catch (e) {
      console.error(e);
      setError("Не удалось начать демонстрацию экрана.");
    }
  };
  const renegotiate = async (peerId) => {
    const pc = peersRef.current.get(peerId);
    if (!pc) return;
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      channelRef.current?.send({
        type: "broadcast",
        event: "signal",
        payload: {
          type: "offer",
          from: peerIdRef.current,
          to: peerId,
          sdp: offer,
          userId
        }
      });
    } catch (e) {
      console.error("renegotiate failed", e);
    }
  };
  const remoteList = Object.values(remotes);
  const screenSharer = remoteList.find((r) => r.screenOn && r.stream.getVideoTracks().length > 0);
  const [aloneSecs, setAloneSecs] = reactExports.useState(0);
  const ALONE_TIMEOUT = 60;
  reactExports.useEffect(() => {
    if (remoteList.length > 0) {
      setAloneSecs(0);
      return;
    }
    const t = window.setInterval(() => {
      setAloneSecs((s) => {
        const next = s + 1;
        if (next >= ALONE_TIMEOUT) {
          onClose();
        }
        return next;
      });
    }, 1e3);
    return () => window.clearInterval(t);
  }, [remoteList.length, onClose]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#0f1620] text-white shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-white/10 px-5 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-4 text-emerald-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Голосовая комната" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-white/50", children: [
          "· ",
          remoteList.length + 1,
          " ",
          remoteList.length === 0 ? "участник" : "участников"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "rounded-full p-1.5 text-white/60 hover:bg-white/10", "aria-label": "Свернуть", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" }) })
    ] }),
    screenSharer ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScreenView, { stream: screenSharer.stream, label: profiles[screenSharer.userId]?.display_name ?? "Участник" }) }) : screenOn && screenStreamRef.current ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScreenView, { stream: screenStreamRef.current, label: "Вы" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col items-center justify-center gap-2 px-6 py-8 text-center text-white/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-10 text-white/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Ждём остальных… или начните демонстрацию экрана." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-white/40", children: [
        "Если никто не присоединится — звонок завершится через ",
        Math.max(0, ALONE_TIMEOUT - aloneSecs),
        " с"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-3 overflow-x-auto border-t border-white/10 px-5 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Participant, { name: displayName, avatarUrl: null, micOn, screenOn, self: true }),
      remoteList.map((r) => {
        const p = profiles[r.userId];
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Participant,
          {
            name: p?.display_name ?? "Аноним",
            avatarUrl: p?.avatar_url ?? null,
            micOn: r.micOn,
            screenOn: r.screenOn,
            stream: r.stream
          },
          r.peerId
        );
      })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-red-500/30 bg-red-500/10 px-5 py-2 text-xs text-red-300", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center justify-center gap-3 border-t border-white/10 bg-black/30 px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: toggleMic,
          className: `flex size-12 items-center justify-center rounded-full transition ${micOn ? "bg-white/10 hover:bg-white/20 text-white" : "bg-red-500 hover:bg-red-600 text-white"}`,
          "aria-label": micOn ? "Выключить микрофон" : "Включить микрофон",
          title: micOn ? "Выключить микрофон" : "Включить микрофон",
          children: micOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { className: "size-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => void toggleScreen(),
          className: `flex size-12 items-center justify-center rounded-full transition ${screenOn ? "bg-emerald-500 hover:bg-emerald-600 text-white" : "bg-white/10 hover:bg-white/20 text-white"}`,
          "aria-label": screenOn ? "Остановить демонстрацию" : "Демонстрация экрана",
          title: screenOn ? "Остановить демонстрацию" : "Демонстрация экрана",
          children: screenOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(MonitorOff, { className: "size-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MonitorUp, { className: "size-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "flex size-12 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700",
          "aria-label": "Выйти из звонка",
          title: "Выйти из звонка",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-5" })
        }
      )
    ] })
  ] }) });
}
function ScreenView({ stream, label }) {
  const videoRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const v = videoRef.current;
    if (v && v.srcObject !== stream) v.srcObject = stream;
  }, [stream]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref: videoRef, autoPlay: true, playsInline: true, muted: true, className: "h-full w-full object-contain" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs", children: [
      "📺 ",
      label
    ] })
  ] });
}
function Participant({
  name,
  avatarUrl,
  micOn,
  screenOn,
  self,
  stream
}) {
  const audioRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!stream || !audioRef.current) return;
    if (audioRef.current.srcObject !== stream) audioRef.current.srcObject = stream;
  }, [stream]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 flex-col items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative rounded-full ${micOn ? "ring-2 ring-emerald-400" : "ring-2 ring-white/20"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name, url: avatarUrl, size: 48 }),
      !micOn && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-red-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { className: "size-3 text-white" }) }),
      screenOn && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-emerald-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MonitorUp, { className: "size-3 text-white" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-[80px] truncate text-[11px] text-white/80", children: self ? "Вы" : name }),
    stream && !self && /* @__PURE__ */ jsxRuntimeExports.jsx("audio", { ref: audioRef, autoPlay: true, playsInline: true })
  ] });
}
const ENC_PREFIX = "enc1:";
const ITERATIONS = 2e5;
const BLOB_MAGIC = new Uint8Array([69, 78, 67, 49]);
const b64 = {
  enc(buf) {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  },
  dec(s) {
    const raw = atob(s);
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
};
async function deriveKey(passphrase, salt) {
  const baseKey = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}
function isEncrypted(body) {
  return !!body && body.startsWith(ENC_PREFIX);
}
async function encryptMessage(plaintext, passphrase) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const ct = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(plaintext)
  );
  return `${ENC_PREFIX}${b64.enc(salt)}:${b64.enc(iv)}:${b64.enc(ct)}`;
}
async function decryptMessage(stored, passphrase) {
  if (!isEncrypted(stored)) return stored;
  const parts = stored.slice(ENC_PREFIX.length).split(":");
  if (parts.length !== 3) throw new Error("BAD_FORMAT");
  const [saltB64, ivB64, ctB64] = parts;
  const key = await deriveKey(passphrase, b64.dec(saltB64));
  const pt = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64.dec(ivB64) },
    key,
    b64.dec(ctB64)
  );
  return new TextDecoder().decode(pt);
}
const ENC_ATTACH_PREFIX = "enc1/";
function isEncryptedAttachmentType(t) {
  return !!t && t.startsWith(ENC_ATTACH_PREFIX);
}
function originalMimeFromEncryptedType(t) {
  if (!t) return "application/octet-stream";
  return t.startsWith(ENC_ATTACH_PREFIX) ? t.slice(ENC_ATTACH_PREFIX.length) : t;
}
function markEncryptedType(originalType) {
  return `${ENC_ATTACH_PREFIX}${originalType || "application/octet-stream"}`;
}
async function encryptBlob(blob, passphrase) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const plainBuf = await blob.arrayBuffer();
  const ct = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    plainBuf
  );
  const header = new Uint8Array(4 + 16 + 12);
  header.set(BLOB_MAGIC, 0);
  header.set(salt, 4);
  header.set(iv, 20);
  return new Blob([header, ct], { type: "application/octet-stream" });
}
async function decryptBlob(encrypted, passphrase) {
  const buf = await encrypted.arrayBuffer();
  const view = new Uint8Array(buf);
  if (view.length < 32) throw new Error("BAD_BLOB_TOO_SHORT");
  for (let i = 0; i < 4; i++) {
    if (view[i] !== BLOB_MAGIC[i]) throw new Error("BAD_BLOB_MAGIC");
  }
  const salt = view.slice(4, 20);
  const iv = view.slice(20, 32);
  const ct = view.slice(32);
  const key = await deriveKey(passphrase, salt);
  return await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    ct
  );
}
async function fetchAndDecryptToObjectUrl(signedUrl, passphrase, originalMime) {
  const res = await fetch(signedUrl);
  if (!res.ok) throw new Error(`FETCH_FAILED_${res.status}`);
  const encBlob = await res.blob();
  const plainBuf = await decryptBlob(encBlob, passphrase);
  const plainBlob = new Blob([plainBuf], { type: originalMime || "application/octet-stream" });
  return URL.createObjectURL(plainBlob);
}
const Select = Root2;
const SelectTrigger = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Trigger,
  {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = Trigger.displayName;
const SelectScrollUpButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = ScrollUpButton.displayName;
const SelectScrollDownButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = ScrollDownButton.displayName;
const SelectContent = reactExports.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Content2,
  {
    ref,
    className: cn(
      "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Viewport,
        {
          className: cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = Content2.displayName;
const SelectLabel = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = Label.displayName;
const SelectItem = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ItemText, { children })
    ]
  }
));
SelectItem.displayName = Item.displayName;
const SelectSeparator = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = Separator.displayName;
const URL_RE = /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi;
const MENTION_RE = /(^|[\s(.,;:!?])@([a-zA-Z0-9_]{2,32})\b/g;
function Linkified({ text }) {
  const tokens = [];
  let last = 0;
  text.replace(URL_RE, (m, _g, idx) => {
    if (idx > last) tokens.push({ type: "text", value: text.slice(last, idx) });
    const href = m.startsWith("http") ? m : `https://${m}`;
    tokens.push({ type: "url", url: m, href });
    last = idx + m.length;
    return m;
  });
  if (last < text.length) tokens.push({ type: "text", value: text.slice(last) });
  const expanded = [];
  for (const t of tokens) {
    if (t.type !== "text") {
      expanded.push(t);
      continue;
    }
    const s = t.value;
    let lastM = 0;
    let mm;
    MENTION_RE.lastIndex = 0;
    while ((mm = MENTION_RE.exec(s)) !== null) {
      const start = mm.index + mm[1].length;
      if (start > lastM) expanded.push({ type: "text", value: s.slice(lastM, start) });
      expanded.push({ type: "mention", username: mm[2], raw: "@" + mm[2] });
      lastM = mm.index + mm[0].length;
    }
    if (lastM < s.length) expanded.push({ type: "text", value: s.slice(lastM) });
  }
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: expanded.map((p, i) => {
    if (p.type === "text") return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.value }, i);
    if (p.type === "mention") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/u/$username",
          params: { username: p.username },
          onClick: (e) => e.stopPropagation(),
          className: "font-medium text-[#2AABEE] hover:underline",
          children: p.raw
        },
        i
      );
    }
    const isInternal = origin && p.href.startsWith(origin);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: p.href,
        target: isInternal ? void 0 : "_blank",
        rel: "noopener noreferrer",
        onClick: (e) => e.stopPropagation(),
        className: "underline underline-offset-2 hover:opacity-80",
        children: p.url
      },
      i
    );
  }) });
}
function getEmojiUrl(emoji) {
  const cps = [];
  for (const ch of [...emoji]) {
    const cp = ch.codePointAt(0);
    if (cp === 65039) continue;
    cps.push(cp.toString(16));
  }
  return `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${cps.join("-")}.svg`;
}
function TwEmoji({ emoji, size = 20, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: getEmojiUrl(emoji),
      alt: emoji,
      draggable: false,
      style: { width: size, height: size, display: "inline-block", verticalAlign: "middle" },
      className,
      onError: (e) => {
        const el = e.currentTarget;
        const span = document.createElement("span");
        span.textContent = emoji;
        span.style.cssText = `font-size:${size * 0.8}px;line-height:1;display:inline-block;vertical-align:middle`;
        el.replaceWith(span);
      }
    }
  );
}
const CHAT_EMOJIS = [
  "😂",
  "🤣",
  "😅",
  "🥹",
  "😊",
  "🥰",
  "😍",
  "😘",
  "🥳",
  "🤩",
  "😎",
  "🤔",
  "🫠",
  "🫡",
  "🫶",
  "🥺",
  "😴",
  "🙄",
  "😏",
  "😭",
  "😤",
  "🤯",
  "🤝",
  "🙏",
  "👍",
  "👎",
  "👌",
  "✌️",
  "🤞",
  "🤙",
  "👏",
  "💪",
  "🔥",
  "✨",
  "⭐",
  "💯",
  "❤️",
  "🧡",
  "💛",
  "💚",
  "💙",
  "💜",
  "🩷",
  "🖤",
  "🤍",
  "💔",
  "🎉",
  "🎊"
];
function MessageAlbum({
  paths,
  decryptKey = null,
  encryptedMime = null
}) {
  const list = paths.split("\n").map((s) => s.trim()).filter(Boolean);
  const [urls, setUrls] = reactExports.useState(() => list.map(() => null));
  const [open, setOpen] = reactExports.useState(false);
  const [index, setIndex] = reactExports.useState(0);
  reactExports.useEffect(() => {
    let cancelled = false;
    const objectUrls = [];
    (async () => {
      const signed = await Promise.all(list.map((p) => getChatMediaSignedUrl(p)));
      if (!decryptKey) {
        if (!cancelled) setUrls(signed);
        return;
      }
      const mime = encryptedMime && encryptedMime !== "image/album" ? encryptedMime : "image/*";
      const decrypted = await Promise.all(
        signed.map(async (u) => {
          if (!u) return null;
          try {
            const ou = await fetchAndDecryptToObjectUrl(u, decryptKey, mime);
            objectUrls.push(ou);
            return ou;
          } catch {
            return null;
          }
        })
      );
      if (!cancelled) setUrls(decrypted);
    })();
    return () => {
      cancelled = true;
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [paths, decryptKey, encryptedMime]);
  reactExports.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowRight") setIndex((i) => Math.min(list.length - 1, i + 1));
      else if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, list.length]);
  const count = list.length;
  const gridClass = count === 1 ? "grid grid-cols-1" : count === 2 ? "grid grid-cols-2 gap-0.5" : count === 3 ? "grid grid-cols-2 gap-0.5" : count === 4 ? "grid grid-cols-2 gap-0.5" : "grid grid-cols-3 gap-0.5";
  const tileClass = (i) => {
    if (count === 1) return "aspect-auto max-h-96";
    if (count === 3 && i === 0) return "row-span-2 aspect-[3/4]";
    if (count === 2) return "aspect-square";
    return "aspect-square";
  };
  const openAt = (i) => {
    setIndex(i);
    setOpen(true);
  };
  const startX = reactExports.useRef(null);
  const dxRef = reactExports.useRef(0);
  const [dx, setDx] = reactExports.useState(0);
  const onTS = (e) => {
    startX.current = e.touches[0].clientX;
    dxRef.current = 0;
    setDx(0);
  };
  const onTM = (e) => {
    if (startX.current === null) return;
    dxRef.current = e.touches[0].clientX - startX.current;
    setDx(dxRef.current);
  };
  const onTE = () => {
    const d = dxRef.current;
    startX.current = null;
    if (d < -60 && index < list.length - 1) setIndex(index + 1);
    else if (d > 60 && index > 0) setIndex(index - 1);
    setDx(0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(gridClass, "w-full overflow-hidden"), children: list.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => openAt(i),
        className: cn("relative block w-full overflow-hidden bg-gray-200", tileClass(i), count === 3 && i === 0 && "col-start-1"),
        children: urls[i] ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: urls[i], alt: "Вложение", loading: "lazy", className: cn("h-full w-full", count === 1 ? "object-cover" : "object-cover absolute inset-0") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full animate-pulse bg-gray-200" })
      },
      i
    )) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        onClick: () => setOpen(false),
        className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/90 animate-in fade-in",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: (e) => {
                e.stopPropagation();
                setOpen(false);
              },
              className: "absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25",
              "aria-label": "Закрыть",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" })
            }
          ),
          list.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  setIndex((i) => Math.max(0, i - 1));
                },
                disabled: index === 0,
                className: "absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 size-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 disabled:opacity-30 sm:flex",
                "aria-label": "Назад",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-6" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  setIndex((i) => Math.min(list.length - 1, i + 1));
                },
                disabled: index === list.length - 1,
                className: "absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 size-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 disabled:opacity-30 sm:flex",
                "aria-label": "Вперёд",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-6" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/15 px-3 py-1 text-xs text-white", children: [
              index + 1,
              " / ",
              list.length
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex h-full w-full items-center justify-center overflow-hidden",
              onClick: (e) => e.stopPropagation(),
              onTouchStart: onTS,
              onTouchMove: onTM,
              onTouchEnd: onTE,
              children: urls[index] && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: urls[index],
                  alt: "Вложение",
                  style: { transform: `translateX(${dx}px)`, transition: dx === 0 ? "transform 180ms ease-out" : "none" },
                  className: "max-h-[92vh] max-w-[95vw] rounded-lg object-contain shadow-2xl",
                  draggable: false
                }
              )
            }
          )
        ]
      }
    )
  ] });
}
const audioRegistry = /* @__PURE__ */ new Set();
function pauseOthers(current) {
  audioRegistry.forEach((a) => {
    if (a !== current && !a.paused) {
      a.pause();
    }
  });
}
function playNextAfter(current) {
  const list = Array.from(audioRegistry);
  list.sort((a, b) => {
    const pos = a.compareDocumentPosition(b);
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
    return 0;
  });
  const idx = list.indexOf(current);
  const next = idx >= 0 ? list[idx + 1] : void 0;
  if (next) {
    try {
      next.currentTime = 0;
    } catch {
    }
    void next.play().catch(() => {
    });
  }
}
function MessageAudio({
  path,
  decryptKey = null,
  encryptedMime = null
}) {
  const [url, setUrl] = reactExports.useState(null);
  const audioRef = reactExports.useRef(null);
  const [playing, setPlaying] = reactExports.useState(false);
  const [duration, setDuration] = reactExports.useState(0);
  const [current, setCurrent] = reactExports.useState(0);
  reactExports.useEffect(() => {
    let cancelled = false;
    let objectUrl = null;
    (async () => {
      const signed = await getChatMediaSignedUrl(path);
      if (cancelled || !signed) return;
      if (!decryptKey) {
        setUrl(signed);
        return;
      }
      try {
        objectUrl = await fetchAndDecryptToObjectUrl(signed, decryptKey, encryptedMime || "audio/webm");
        if (!cancelled) setUrl(objectUrl);
        else URL.revokeObjectURL(objectUrl);
      } catch {
        if (!cancelled) setUrl(null);
      }
    })();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [path, decryptKey, encryptedMime]);
  reactExports.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    audioRegistry.add(a);
    return () => {
      audioRegistry.delete(a);
    };
  }, [url]);
  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      pauseOthers(a);
      void a.play();
    } else {
      a.pause();
    }
  };
  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${String(r).padStart(2, "0")}`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex w-full min-w-0 items-center gap-2.5",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: toggle,
            disabled: !url,
            className: "flex h-9 w-9 shrink-0 self-center items-center justify-center rounded-full bg-[#2AABEE] text-white shadow-sm disabled:opacity-50",
            "aria-label": playing ? "Пауза" : "Воспроизвести",
            children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4 block" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 block ml-0.5", fill: "currentColor" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: duration || 0,
              step: 0.1,
              value: current,
              onChange: (e) => {
                const v = Number(e.target.value);
                setCurrent(v);
                if (audioRef.current) audioRef.current.currentTime = v;
              },
              className: "h-1 w-full accent-[#2AABEE]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] tabular-nums text-gray-600", children: fmt(playing || current > 0 ? current : duration) })
        ] }),
        url && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "audio",
          {
            ref: audioRef,
            src: url,
            preload: "metadata",
            onPlay: (e) => {
              pauseOthers(e.currentTarget);
              setPlaying(true);
            },
            onPause: () => setPlaying(false),
            onEnded: (e) => {
              setPlaying(false);
              playNextAfter(e.currentTarget);
            },
            onLoadedMetadata: (e) => setDuration(e.currentTarget.duration || 0),
            onTimeUpdate: (e) => setCurrent(e.currentTarget.currentTime || 0)
          }
        )
      ]
    }
  );
}
const videoNoteRegistry = /* @__PURE__ */ new Set();
function pauseOtherVideoNotes(current) {
  videoNoteRegistry.forEach((v) => {
    if (v !== current && !v.paused) v.pause();
  });
}
function MessageVideoNote({
  path,
  decryptKey = null,
  encryptedMime = null
}) {
  const [url, setUrl] = reactExports.useState(null);
  const videoRef = reactExports.useRef(null);
  const [playing, setPlaying] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const [duration, setDuration] = reactExports.useState(0);
  const [currentTime, setCurrentTime] = reactExports.useState(0);
  const seekingRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    let cancelled = false;
    let objectUrl = null;
    (async () => {
      const signed = await getChatMediaSignedUrl(path);
      if (cancelled || !signed) return;
      if (!decryptKey) {
        setUrl(signed);
        return;
      }
      const playMime = (encryptedMime || "video/webm").replace(/^videonote\//, "video/");
      try {
        objectUrl = await fetchAndDecryptToObjectUrl(signed, decryptKey, playMime);
        if (!cancelled) setUrl(objectUrl);
        else URL.revokeObjectURL(objectUrl);
      } catch {
        if (!cancelled) setUrl(null);
      }
    })();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [path, decryptKey, encryptedMime]);
  reactExports.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    videoNoteRegistry.add(v);
    return () => {
      videoNoteRegistry.delete(v);
    };
  }, [url]);
  const toggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.detail > 1) return;
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      pauseOtherVideoNotes(v);
      v.muted = false;
      void v.play().catch(() => {
        v.muted = true;
        void v.play().catch(() => {
        });
      });
    } else {
      v.pause();
    }
  };
  const SIZE = 220;
  const STROKE = 3;
  const R = SIZE / 2 - STROKE / 2;
  const C = 2 * Math.PI * R;
  const seekFromPointer = (clientX, clientY, el) => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let a = Math.atan2(clientX - cx, cy - clientY);
    if (a < 0) a += 2 * Math.PI;
    const frac = a / (2 * Math.PI);
    const v = videoRef.current;
    if (v && duration > 0) {
      v.currentTime = frac * duration;
      setProgress(frac);
      setCurrentTime(frac * duration);
    }
  };
  const onRingPointerDown = (e) => {
    e.stopPropagation();
    seekingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromPointer(e.clientX, e.clientY, e.currentTarget);
  };
  const onRingPointerMove = (e) => {
    if (!seekingRef.current) return;
    e.stopPropagation();
    seekFromPointer(e.clientX, e.clientY, e.currentTarget);
  };
  const onRingPointerUp = (e) => {
    if (!seekingRef.current) return;
    e.stopPropagation();
    seekingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
    }
  };
  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const ss = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${ss}`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-message-interactive": "video-note",
      onClick: toggle,
      onPointerDown: (e) => e.stopPropagation(),
      onPointerUp: (e) => e.stopPropagation(),
      onPointerMove: (e) => e.stopPropagation(),
      onPointerCancel: (e) => e.stopPropagation(),
      onPointerLeave: (e) => e.stopPropagation(),
      onContextMenu: (e) => {
        e.preventDefault();
        e.stopPropagation();
      },
      onTouchStart: (e) => e.stopPropagation(),
      onTouchMove: (e) => e.stopPropagation(),
      onTouchEnd: (e) => e.stopPropagation(),
      className: "relative inline-block size-[220px] cursor-pointer rounded-full",
      style: { width: SIZE, height: SIZE },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 overflow-hidden rounded-full bg-black shadow-md", children: [
          url && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "video",
            {
              ref: videoRef,
              src: url,
              playsInline: true,
              preload: "metadata",
              loop: true,
              className: "h-full w-full object-cover",
              onLoadedMetadata: (e) => setDuration(e.currentTarget.duration || 0),
              onTimeUpdate: (e) => {
                const v = e.currentTarget;
                setCurrentTime(v.currentTime);
                if (v.duration > 0) setProgress(v.currentTime / v.duration);
              },
              onPlay: (e) => {
                pauseOtherVideoNotes(e.currentTarget);
                setPlaying(true);
              },
              onPause: () => setPlaying(false)
            }
          ),
          !playing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-14 items-center justify-center rounded-full bg-black/55 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "size-7 ml-1", fill: "currentColor" }) }) }),
          playing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] tabular-nums text-white", children: [
            fmt(currentTime),
            " / ",
            fmt(duration)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: SIZE,
            height: SIZE,
            viewBox: `0 0 ${SIZE} ${SIZE}`,
            className: "absolute inset-0 -rotate-90 touch-none",
            onPointerDown: onRingPointerDown,
            onPointerMove: onRingPointerMove,
            onPointerUp: onRingPointerUp,
            onPointerCancel: onRingPointerUp,
            onClick: (e) => e.stopPropagation(),
            onDoubleClick: (e) => e.stopPropagation(),
            style: { pointerEvents: "none" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: SIZE / 2,
                  cy: SIZE / 2,
                  r: R,
                  fill: "none",
                  stroke: "transparent",
                  strokeWidth: 28,
                  style: { pointerEvents: "stroke" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: SIZE / 2,
                  cy: SIZE / 2,
                  r: R,
                  fill: "none",
                  stroke: "rgba(255,255,255,0.25)",
                  strokeWidth: STROKE,
                  style: { pointerEvents: "none" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: SIZE / 2,
                  cy: SIZE / 2,
                  r: R,
                  fill: "none",
                  stroke: "white",
                  strokeWidth: STROKE,
                  strokeLinecap: "round",
                  strokeDasharray: C,
                  strokeDashoffset: C * (1 - progress),
                  style: { pointerEvents: "none" }
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const MAX_SECONDS = 60;
function VideoNoteRecorder({ open, onClose, onSend, autoStart, stopSignal, cancelSignal, swipeX = 0, swipeCancelThreshold = 80 }) {
  const videoRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const recorderRef = reactExports.useRef(null);
  const chunksRef = reactExports.useRef([]);
  const cancelledRef = reactExports.useRef(false);
  const timerRef = reactExports.useRef(null);
  const [recording, setRecording] = reactExports.useState(false);
  const [duration, setDuration] = reactExports.useState(0);
  const [error, setError] = reactExports.useState(null);
  const [sending, setSending] = reactExports.useState(false);
  const [finalizing, setFinalizing] = reactExports.useState(false);
  const stopStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };
  reactExports.useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          setError("Браузер не поддерживает запись видео.");
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 480 } },
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.muted = true;
          void videoRef.current.play().catch(() => {
          });
        }
        if (autoStart) startRec();
      } catch (e) {
        const err = e;
        if (err.name === "NotAllowedError") setError("Доступ к камере/микрофону заблокирован.");
        else if (err.name === "NotFoundError") setError("Камера не найдена.");
        else setError(err.message ?? "Не удалось получить камеру");
      }
    })();
    return () => {
      cancelled = true;
      try {
        recorderRef.current?.stop();
      } catch {
      }
      stopStream();
      setRecording(false);
      setSending(false);
      setFinalizing(false);
      setDuration(0);
      setError(null);
    };
  }, [open]);
  reactExports.useEffect(() => {
    if (!open || stopSignal == null) return;
    if (recorderRef.current && recording) {
      cancelledRef.current = false;
      try {
        recorderRef.current.stop();
      } catch {
      }
    }
  }, [stopSignal]);
  reactExports.useEffect(() => {
    if (!open || cancelSignal == null) return;
    if (recorderRef.current && recording) {
      cancelledRef.current = true;
      try {
        recorderRef.current.stop();
      } catch {
        stopStream();
        onClose();
      }
    } else {
      stopStream();
      onClose();
    }
  }, [cancelSignal]);
  const startRec = () => {
    const stream = streamRef.current;
    if (!stream || recording || sending || finalizing) return;
    const candidates = [
      "video/webm;codecs=vp8,opus",
      "video/webm;codecs=vp9,opus",
      "video/webm",
      "video/mp4"
    ];
    const mime = candidates.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported?.(m)) ?? "";
    const mr = mime ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8e5, audioBitsPerSecond: 64e3 }) : new MediaRecorder(stream);
    recorderRef.current = mr;
    chunksRef.current = [];
    cancelledRef.current = false;
    setSending(false);
    setFinalizing(false);
    mr.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };
    mr.onstop = async () => {
      const wasCancelled = cancelledRef.current;
      const blob = new Blob(chunksRef.current, { type: mr.mimeType || "video/webm" });
      chunksRef.current = [];
      setRecording(false);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (wasCancelled || blob.size < 1e3) {
        setSending(false);
        setFinalizing(false);
        stopStream();
        onClose();
        return;
      }
      setSending(true);
      setFinalizing(false);
      try {
        await onSend(blob, mr.mimeType || "video/webm");
      } finally {
        setSending(false);
        setFinalizing(false);
        stopStream();
        onClose();
      }
    };
    mr.start();
    const startedAt = Date.now();
    setRecording(true);
    setDuration(0);
    timerRef.current = window.setInterval(() => {
      const d = Math.floor((Date.now() - startedAt) / 1e3);
      setDuration(d);
      if (d >= MAX_SECONDS) {
        try {
          recorderRef.current?.stop();
        } catch {
        }
      }
    }, 250);
  };
  const stopRec = () => {
    if (!recorderRef.current) return;
    cancelledRef.current = false;
    setFinalizing(true);
    setSending(true);
    try {
      recorderRef.current.stop();
    } catch {
    }
  };
  const cancel = () => {
    if (recorderRef.current && recording) {
      cancelledRef.current = true;
      try {
        recorderRef.current.stop();
      } catch {
        stopStream();
        onClose();
      }
    } else {
      stopStream();
      onClose();
    }
  };
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: cancel,
        className: "absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20",
        "aria-label": "Закрыть",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-6" })
      }
    ),
    error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-white/95 px-5 py-4 text-center text-sm text-gray-800 shadow-xl", children: error }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative size-[280px] overflow-hidden rounded-full bg-black shadow-2xl ring-4 ring-white/15 sm:size-[340px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "video",
          {
            ref: videoRef,
            playsInline: true,
            muted: true,
            className: "h-full w-full object-cover",
            style: { transform: "scaleX(-1)" }
          }
        ),
        recording && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-2 rounded-full bg-red-600/90 px-3 py-1 text-xs font-medium text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block size-2 animate-pulse rounded-full bg-white" }),
          String(Math.floor(duration / 60)).padStart(2, "0"),
          ":",
          String(duration % 60).padStart(2, "0")
        ] }),
        (finalizing || sending) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/45 text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-16 items-center justify-center rounded-full bg-white/20 shadow-lg ring-2 ring-white/40 backdrop-blur-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-8 animate-spin" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-black/45 px-3 py-1 text-xs font-medium", children: finalizing ? "Готовим…" : "Отправляем…" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex items-center gap-6", children: !recording ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: startRec,
          disabled: sending || finalizing || !streamRef.current,
          className: "flex size-20 items-center justify-center rounded-full bg-red-500 text-white shadow-xl ring-4 ring-white/20 transition-transform hover:scale-105 disabled:opacity-50",
          "aria-label": "Начать запись",
          children: sending || finalizing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-10 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "size-10 fill-current" })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: stopRec,
          disabled: sending || finalizing,
          className: "flex size-20 items-center justify-center rounded-full bg-white text-red-600 shadow-xl ring-4 ring-red-500/40 transition-transform hover:scale-105 disabled:opacity-50",
          "aria-label": "Остановить и отправить",
          children: sending || finalizing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-9 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "size-9 fill-current" })
        }
      ) }),
      recording && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `mt-5 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${swipeX < -swipeCancelThreshold ? "bg-red-600 text-white" : "bg-white/10 text-white/90"}`,
          style: { transform: `translateX(${Math.max(swipeX, -160)}px)` },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "←" }),
            swipeX < -swipeCancelThreshold ? "Отпустите — отмена" : "Смахните влево, чтобы отменить"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-center text-xs text-white/70", children: recording ? "Отпустите — отправить кружочек" : "Удерживайте, чтобы начать запись" })
    ] })
  ] });
}
function VoiceWave({ stream, color = "#2AABEE" }) {
  const canvasRef = reactExports.useRef(null);
  const rafRef = reactExports.useRef(null);
  const ctxRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!stream) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const AudioCtor = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioCtor) return;
    const audioCtx2 = new AudioCtor();
    ctxRef.current = audioCtx2;
    const src = audioCtx2.createMediaStreamSource(stream);
    const analyser = audioCtx2.createAnalyser();
    analyser.fftSize = 1024;
    src.connect(analyser);
    const buf = new Uint8Array(analyser.fftSize);
    const history = [];
    const draw = () => {
      const c2d = canvas.getContext("2d");
      if (!c2d) return;
      const w = canvas.width = canvas.clientWidth * window.devicePixelRatio;
      const h = canvas.height = canvas.clientHeight * window.devicePixelRatio;
      analyser.getByteTimeDomainData(buf);
      let sumSq = 0;
      for (let i = 0; i < buf.length; i++) {
        const v = (buf[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / buf.length);
      const amp = Math.min(1, rms * 2.6);
      history.push(amp);
      const barW = 2 * window.devicePixelRatio;
      const gap = 2 * window.devicePixelRatio;
      const total = barW + gap;
      const maxBars = Math.floor(w / total);
      while (history.length > maxBars) history.shift();
      c2d.clearRect(0, 0, w, h);
      c2d.fillStyle = color;
      const mid = h / 2;
      for (let i = 0; i < history.length; i++) {
        const a = history[i];
        const barH = Math.max(barW, a * h * 0.92);
        const x = i * total;
        const y = mid - barH / 2;
        const r = barW / 2;
        c2d.beginPath();
        c2d.moveTo(x + r, y);
        c2d.arcTo(x + barW, y, x + barW, y + barH, r);
        c2d.arcTo(x + barW, y + barH, x, y + barH, r);
        c2d.arcTo(x, y + barH, x, y, r);
        c2d.arcTo(x, y, x + barW, y, r);
        c2d.closePath();
        c2d.fill();
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      try {
        src.disconnect();
      } catch {
      }
      try {
        analyser.disconnect();
      } catch {
      }
      try {
        void audioCtx2.close();
      } catch {
      }
      ctxRef.current = null;
    };
  }, [stream, color]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "h-6 w-full", "aria-hidden": "true" });
}
const $$splitComponentImporter$k = () => import("./chats._chatId-B7ghy07K.mjs");
const Route$l = createFileRoute("/chats/$chatId")({
  component: lazyRouteComponent($$splitComponentImporter$k, "component")
});
const MessageList = reactExports.forwardRef(({
  style,
  children
}, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, style, className: "mx-auto box-border w-full max-w-2xl min-w-0 px-2 sm:px-4 md:max-w-4xl md:px-6", children }));
MessageList.displayName = "MessageList";
const VIRTUOSO_COMPONENTS = {
  Header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20" }),
  Footer: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24" }),
  List: MessageList
};
const chatCache = /* @__PURE__ */ new Map();
function formatDayLabel(iso) {
  const d = new Date(iso);
  const now = /* @__PURE__ */ new Date();
  const startOfDay = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.floor((startOfDay(now) - startOfDay(d)) / 864e5);
  if (diffDays === 0) return "Сегодня";
  if (diffDays === 1) return "Вчера";
  if (diffDays < 7) return d.toLocaleDateString("ru-RU", {
    weekday: "long"
  });
  if (d.getFullYear() === now.getFullYear()) return d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long"
  });
  return d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function CallBubble({
  body,
  onCall
}) {
  const isVideo = body.startsWith("📹");
  const Icon2 = isVideo ? Video : Phone;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
    e.stopPropagation();
    onCall?.(isVideo);
  }, className: "flex items-center gap-3 py-0.5 pr-1 text-left active:opacity-70", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: "size-[18px] text-[#2AABEE]", strokeWidth: 2 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13.5px] font-semibold leading-tight text-gray-900", children: isVideo ? "Видеозвонок" : "Голосовой звонок" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] leading-tight mt-0.5 text-gray-500", children: "Нажмите, чтобы перезвонить" })
    ] })
  ] });
}
function ChatRoomScreen({
  chatId,
  active = true
}) {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const router2 = useRouter();
  const chatsCollapsed = useSidebar((s) => s.chatsCollapsed);
  const setChatsCollapsed = useSidebar((s) => s.setChatsCollapsed);
  const cached = chatCache.get(chatId);
  const [header, setHeader] = reactExports.useState(cached?.header ?? null);
  const [messages, setMessages] = reactExports.useState(cached?.messages ?? []);
  const knownMsgIdsRef = reactExports.useRef(new Set((cached?.messages ?? []).map((m) => m.id)));
  reactExports.useEffect(() => {
    knownMsgIdsRef.current = new Set(messages.map((m) => m.id));
  }, [chatId]);
  reactExports.useEffect(() => {
    const s = knownMsgIdsRef.current;
    for (const m of messages) s.add(m.id);
  }, [messages]);
  const [authors, setAuthors] = reactExports.useState(cached?.authors ?? {});
  const [input, setInput] = reactExports.useState(() => {
    try {
      return localStorage.getItem(`golub.draft.${chatId}`) ?? "";
    } catch {
      return "";
    }
  });
  reactExports.useEffect(() => {
    try {
      setInput(localStorage.getItem(`golub.draft.${chatId}`) ?? "");
    } catch {
    }
  }, [chatId]);
  reactExports.useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        if (input) localStorage.setItem(`golub.draft.${chatId}`, input);
        else localStorage.removeItem(`golub.draft.${chatId}`);
      } catch {
      }
    }, 250);
    return () => window.clearTimeout(t);
  }, [chatId, input]);
  const [error, setError] = reactExports.useState(null);
  const [dmPeerId, setDmPeerId] = reactExports.useState(cached?.dmPeerId ?? null);
  const [dmPeerUsername, setDmPeerUsername] = reactExports.useState(cached?.dmPeerUsername ?? null);
  const [contactRowId, setContactRowId] = reactExports.useState(cached?.contactRowId ?? null);
  const [peerReadAt, setPeerReadAt] = reactExports.useState(0);
  const [peerLastSeen, setPeerLastSeen] = reactExports.useState(null);
  const [, forcePresenceTick] = reactExports.useState(0);
  const [msgTtlSeconds, setMsgTtlSeconds] = reactExports.useState(cached?.msgTtlSeconds ?? 604800);
  const [pinnedMessageId, setPinnedMessageId] = reactExports.useState(cached?.pinnedMessageId ?? null);
  const [searchOpen, setSearchOpen] = reactExports.useState(false);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [searchResults, setSearchResults] = reactExports.useState([]);
  const [searchLoading, setSearchLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const q = searchQuery.trim();
    if (!searchOpen || q.length < 2) {
      setSearchResults([]);
      setSearchLoading(false);
      return;
    }
    setSearchLoading(true);
    const t = setTimeout(async () => {
      const {
        data,
        error: error2
      } = await supabase.rpc("search_messages", {
        _q: q,
        _chat_id: chatId,
        _limit: 30
      });
      if (!error2) setSearchResults(data ?? []);
      setSearchLoading(false);
    }, 250);
    return () => clearTimeout(t);
  }, [searchQuery, searchOpen, chatId]);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "f" || e.key === "F")) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);
  const virtuosoRef = reactExports.useRef(null);
  const messagesRef = reactExports.useRef(messages);
  messagesRef.current = messages;
  const jumpToMessage = reactExports.useCallback((id) => {
    const idx = messagesRef.current.findIndex((m) => m.id === id);
    const highlight = () => {
      const el = document.querySelector(`[data-msg-id="${id}"]`);
      if (el) {
        el.classList.add("ring-2", "ring-[#2AABEE]");
        setTimeout(() => el.classList.remove("ring-2", "ring-[#2AABEE]"), 1500);
      }
    };
    if (idx >= 0) {
      virtuosoRef.current?.scrollToIndex({
        index: idx,
        align: "center",
        behavior: "smooth"
      });
      setTimeout(highlight, 350);
    } else {
      highlight();
    }
  }, []);
  const [forwardIds, setForwardIds] = reactExports.useState(null);
  const [forwardChats, setForwardChats] = reactExports.useState([]);
  const [forwardLoading, setForwardLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!forwardIds || !user) return;
    let cancelled = false;
    setForwardLoading(true);
    (async () => {
      const {
        data: mem
      } = await supabase.from("chat_members").select("chat_id, chats!inner(id, name, kind, avatar_url, broadcast_only)").eq("user_id", user.id);
      const rows = mem ?? [];
      const {
        data: roles
      } = await supabase.from("chat_members").select("chat_id, role").eq("user_id", user.id);
      const roleMap = /* @__PURE__ */ new Map();
      (roles ?? []).forEach((r) => roleMap.set(r.chat_id, r.role));
      const list = [];
      for (const m of rows) {
        const c = m.chats;
        if (!c) continue;
        if (c.broadcast_only && roleMap.get(c.id) !== "owner" && roleMap.get(c.id) !== "admin") continue;
        let display = c.name ?? "Чат";
        let avatar = c.avatar_url;
        if (c.kind === "dm") {
          const {
            data: members
          } = await supabase.from("chat_members").select("user_id").eq("chat_id", c.id);
          const otherId = members?.find((x) => x.user_id !== user.id)?.user_id;
          if (otherId) {
            const {
              data: p
            } = await supabase.from("profiles").select("username, display_name, avatar_url").eq("id", otherId).maybeSingle();
            if (p) {
              display = p.display_name || (p.username ? `@${p.username}` : "Собеседник");
              avatar = p.avatar_url ?? null;
            }
          }
        }
        list.push({
          id: c.id,
          name: display,
          avatar_url: await getAvatarSignedUrl(avatar)
        });
      }
      if (!cancelled) {
        setForwardChats(list);
        setForwardLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [forwardIds, user]);
  const doForward = async (targetChatId) => {
    if (!forwardIds || !user) return;
    const ordered = messages.filter((m) => forwardIds.includes(m.id));
    const rows = ordered.map((m) => ({
      chat_id: targetChatId,
      author_id: user.id,
      body: m.body,
      attachment_path: m.attachment_path ?? null,
      attachment_type: m.attachment_type ?? null,
      // Preserve original author through forward chains
      forward_from_author_id: m.forward_from_author_id ?? m.author_id,
      forward_from_chat_id: m.forward_from_chat_id ?? m.chat_id,
      forward_from_message_id: m.forward_from_message_id ?? m.id
    }));
    if (rows.length === 0) return;
    const {
      error: e
    } = await supabase.from("messages").insert(rows);
    if (e) {
      setError(e.message);
      return;
    }
    setForwardIds(null);
    setForwardChats([]);
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
    if (targetChatId !== chatId) navigate({
      to: "/chats/$chatId",
      params: {
        chatId: targetChatId
      }
    });
  };
  const [typingUsers, setTypingUsers] = reactExports.useState({});
  const typingChannelRef = reactExports.useRef(null);
  const lastTypingSentRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (!user) return;
    const ch = supabase.channel(`typing:${chatId}`, {
      config: {
        broadcast: {
          self: false
        }
      }
    });
    ch.on("broadcast", {
      event: "typing"
    }, (payload) => {
      const uid = payload.payload?.user_id;
      if (!uid || uid === user.id) return;
      setTypingUsers((prev) => ({
        ...prev,
        [uid]: Date.now() + 4e3
      }));
    }).subscribe();
    typingChannelRef.current = ch;
    const cleanup = window.setInterval(() => {
      setTypingUsers((prev) => {
        const now = Date.now();
        const next = {};
        let changed = false;
        for (const k in prev) {
          if (prev[k] > now) next[k] = prev[k];
          else changed = true;
        }
        return changed ? next : prev;
      });
    }, 1e3);
    return () => {
      window.clearInterval(cleanup);
      void supabase.removeChannel(ch);
      typingChannelRef.current = null;
    };
  }, [chatId, user]);
  const sendTyping = () => {
    const now = Date.now();
    if (now - lastTypingSentRef.current < 2500) return;
    lastTypingSentRef.current = now;
    const ch = typingChannelRef.current;
    if (!ch || !user) return;
    void ch.send({
      type: "broadcast",
      event: "typing",
      payload: {
        user_id: user.id
      }
    });
  };
  const typingNames = Object.keys(typingUsers).map((uid) => authors[uid]?.display_name).filter((n) => !!n);
  const [reactions, setReactions] = reactExports.useState({});
  const [reactionPickerFor, setReactionPickerFor] = reactExports.useState(null);
  const [reactionPickerAnchor, setReactionPickerAnchor] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!reactionPickerFor) return;
    const onKey = (e) => {
      if (e.key === "Escape") setReactionPickerFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reactionPickerFor]);
  const [commentsFor, setCommentsFor] = reactExports.useState(null);
  const [commentCounts, setCommentCounts] = reactExports.useState({});
  const [loadedChatId, setLoadedChatId] = reactExports.useState(cached ? chatId : null);
  const activeRef = reactExports.useRef(active);
  reactExports.useEffect(() => {
    activeRef.current = active;
  }, [active]);
  const [showJump, setShowJump] = reactExports.useState(false);
  const [unreadBelow, setUnreadBelow] = reactExports.useState(0);
  const nearBottomRef = reactExports.useRef(true);
  const lastMsgCountRef = reactExports.useRef(0);
  const [floatingDay, setFloatingDay] = reactExports.useState(null);
  const floatingHideRef = reactExports.useRef(null);
  const handleAtBottom = reactExports.useCallback((atBottom) => {
    nearBottomRef.current = atBottom;
    setShowJump(!atBottom);
    if (atBottom) setUnreadBelow(0);
  }, []);
  reactExports.useEffect(() => {
    const prev = lastMsgCountRef.current;
    lastMsgCountRef.current = messages.length;
    if (messages.length > prev && !nearBottomRef.current) {
      setUnreadBelow((c) => c + (messages.length - prev));
    }
  }, [messages.length]);
  const jumpToBottom = reactExports.useCallback(() => {
    const len = messagesRef.current.length;
    if (len === 0) return;
    virtuosoRef.current?.scrollToIndex({
      index: len - 1,
      align: "end",
      behavior: "smooth"
    });
    setUnreadBelow(0);
  }, []);
  const didScrollForChat = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (messages.length === 0) return;
    if (didScrollForChat.current === chatId) return;
    didScrollForChat.current = chatId;
    requestAnimationFrame(() => {
      virtuosoRef.current?.scrollToIndex({
        index: messages.length - 1,
        align: "end"
      });
    });
  }, [chatId, messages.length]);
  const [secretKey, setSecretKeyState] = reactExports.useState(null);
  const [needsKey, setNeedsKey] = reactExports.useState(false);
  const [keyInput, setKeyInput] = reactExports.useState("");
  const [keyError, setKeyError] = reactExports.useState(null);
  const [secretSetupOpen, setSecretSetupOpen] = reactExports.useState(false);
  const [secretSetupInput, setSecretSetupInput] = reactExports.useState("");
  const [decrypted, setDecrypted] = reactExports.useState({});
  reactExports.useEffect(() => {
    setSecretKeyState(getSecretKey(chatId));
  }, [chatId]);
  const displayBody = (m) => {
    if (!m.body) return null;
    if (!isEncrypted(m.body)) return m.body;
    return decrypted[m.id] ?? null;
  };
  reactExports.useEffect(() => {
    if (!header?.isSecret) return;
    const encryptedMsgs = messages.filter((m) => m.body && isEncrypted(m.body) && !(m.id in decrypted));
    if (encryptedMsgs.length === 0) {
      if (!secretKey && messages.some((m) => m.body && isEncrypted(m.body))) setNeedsKey(true);
      return;
    }
    if (!secretKey) {
      setNeedsKey(true);
      return;
    }
    let cancelled = false;
    (async () => {
      const updates = {};
      for (const m of encryptedMsgs) {
        try {
          updates[m.id] = await decryptMessage(m.body, secretKey);
        } catch {
          updates[m.id] = "🔒 не удаётся расшифровать";
        }
      }
      if (!cancelled && Object.keys(updates).length) {
        setDecrypted((prev) => ({
          ...prev,
          ...updates
        }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [messages, secretKey, header?.isSecret, decrypted]);
  const submitKey = (e) => {
    e.preventDefault();
    const k = keyInput.trim();
    if (k.length < 4) {
      setKeyError("Минимум 4 символа");
      return;
    }
    setSecretKey(chatId, k);
    setSecretKeyState(k);
    setDecrypted({});
    setNeedsKey(false);
    setKeyInput("");
    setKeyError(null);
  };
  reactExports.useEffect(() => {
    if (!user || messages.length === 0) {
      setReactions({});
      return;
    }
    let cancelled = false;
    (async () => {
      const messageIds = messages.map((m) => m.id);
      const {
        data
      } = await supabase.from("message_reactions").select("message_id, user_id, emoji").in("message_id", messageIds);
      if (cancelled || !data) return;
      const map = {};
      for (const r of data) {
        (map[r.message_id] ??= []).push({
          user_id: r.user_id,
          emoji: r.emoji
        });
      }
      setReactions(map);
    })();
    return () => {
      cancelled = true;
    };
  }, [user, messages]);
  reactExports.useEffect(() => {
    if (!user) return;
    const ch = supabase.channel(`reactions:${chatId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "message_reactions"
    }, (payload) => {
      const r = payload.new;
      setReactions((prev) => {
        const list = prev[r.message_id] ?? [];
        if (list.some((x) => x.user_id === r.user_id && x.emoji === r.emoji)) return prev;
        return {
          ...prev,
          [r.message_id]: [...list, {
            user_id: r.user_id,
            emoji: r.emoji
          }]
        };
      });
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "message_reactions"
    }, (payload) => {
      const r = payload.old;
      if (!r.message_id) return;
      setReactions((prev) => {
        const list = prev[r.message_id];
        if (!list) return prev;
        return {
          ...prev,
          [r.message_id]: list.filter((x) => !(x.user_id === r.user_id && x.emoji === r.emoji))
        };
      });
    }).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [chatId, user]);
  reactExports.useEffect(() => {
    if (!user || messages.length === 0 || header?.kind !== "channel") return;
    let cancelled = false;
    (async () => {
      const ids = messages.map((m) => m.id);
      const {
        data
      } = await supabase.from("post_comments").select("message_id").in("message_id", ids);
      if (cancelled || !data) return;
      const counts = {};
      for (const row of data) {
        counts[row.message_id] = (counts[row.message_id] ?? 0) + 1;
      }
      setCommentCounts(counts);
    })();
    return () => {
      cancelled = true;
    };
  }, [user, messages, header?.kind]);
  reactExports.useEffect(() => {
    if (!user || header?.kind !== "channel") return;
    const ch = supabase.channel(`post_comments_counts:${chatId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "post_comments",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const c = payload.new;
      setCommentCounts((prev) => ({
        ...prev,
        [c.message_id]: (prev[c.message_id] ?? 0) + 1
      }));
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "post_comments",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const c = payload.old;
      if (!c.message_id) return;
      setCommentCounts((prev) => ({
        ...prev,
        [c.message_id]: Math.max(0, (prev[c.message_id] ?? 0) - 1)
      }));
    }).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [chatId, user, header?.kind]);
  const toggleReaction = async (messageId, emoji) => {
    if (!user) return;
    const mine = (reactions[messageId] ?? []).filter((r) => r.user_id === user.id);
    const alreadySame = mine.some((r) => r.emoji === emoji);
    setReactions((prev) => {
      const others = (prev[messageId] ?? []).filter((r) => r.user_id !== user.id);
      return {
        ...prev,
        [messageId]: alreadySame ? others : [...others, {
          user_id: user.id,
          emoji
        }]
      };
    });
    if (mine.length > 0) {
      const {
        error: delErr
      } = await supabase.from("message_reactions").delete().eq("message_id", messageId).eq("user_id", user.id);
      if (delErr) {
        setReactions((prev) => ({
          ...prev,
          [messageId]: [...(prev[messageId] ?? []).filter((r) => r.user_id !== user.id), ...mine]
        }));
        toast.error("Не удалось убрать реакцию");
        return;
      }
    }
    if (!alreadySame) {
      const {
        error: error2
      } = await supabase.from("message_reactions").insert({
        message_id: messageId,
        user_id: user.id,
        emoji
      });
      if (error2) {
        setReactions((prev) => ({
          ...prev,
          [messageId]: (prev[messageId] ?? []).filter((r) => r.user_id !== user.id)
        }));
        toast.error("Не удалось поставить реакцию");
      }
    }
  };
  const [prevReadAt, setPrevReadAt] = reactExports.useState(null);
  const [unreadAnchorId, setUnreadAnchorId] = reactExports.useState(null);
  const openingBottomLockUntilRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const nextCached = chatCache.get(chatId);
    setHeader(nextCached?.header ?? null);
    setMessages(nextCached?.messages ?? []);
    setAuthors(nextCached?.authors ?? {});
    setDmPeerId(nextCached?.dmPeerId ?? null);
    setDmPeerUsername(nextCached?.dmPeerUsername ?? null);
    setContactRowId(nextCached?.contactRowId ?? null);
    setMsgTtlSeconds(nextCached?.msgTtlSeconds ?? 604800);
    setPinnedMessageId(nextCached?.pinnedMessageId ?? null);
    setLoadedChatId(nextCached ? chatId : null);
    knownMsgIdsRef.current = new Set((nextCached?.messages ?? []).map((m) => m.id));
    setPrevReadAt(null);
    setUnreadAnchorId(null);
    nearBottomRef.current = true;
    lastMsgCountRef.current = 0;
    openingBottomLockUntilRef.current = 0;
    setShowJump(false);
    setUnreadBelow(0);
    setPeerReadAt(0);
    setError(null);
    setReactionPickerFor(null);
  }, [chatId]);
  reactExports.useEffect(() => {
    if (!user || !active) return;
    let cancelled = false;
    (async () => {
      if (prevReadAt === null) {
        const {
          data: my
        } = await supabase.from("chat_reads").select("last_read_at").eq("chat_id", chatId).eq("user_id", user.id).maybeSingle();
        if (cancelled) return;
        setPrevReadAt(my?.last_read_at ? new Date(my.last_read_at).getTime() : 0);
      }
      await supabase.from("chat_reads").upsert({
        chat_id: chatId,
        user_id: user.id,
        last_read_at: (/* @__PURE__ */ new Date()).toISOString()
      }, {
        onConflict: "chat_id,user_id"
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [chatId, user, active, prevReadAt]);
  reactExports.useEffect(() => {
    if (unreadAnchorId !== null) return;
    if (prevReadAt === null || !user || messages.length === 0) return;
    if (prevReadAt === 0) return;
    const m = messages.find((x) => x.author_id !== user.id && new Date(x.created_at).getTime() > prevReadAt);
    if (m) setUnreadAnchorId(m.id);
  }, [messages, prevReadAt, user, unreadAnchorId]);
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const {
        data
      } = await supabase.from("chat_reads").select("user_id, last_read_at").eq("chat_id", chatId);
      if (cancelled || !data) return;
      const peer = data.filter((r) => r.user_id !== user.id).reduce((acc, r) => Math.max(acc, new Date(r.last_read_at).getTime()), 0);
      setPeerReadAt(peer);
    })();
    const ch = supabase.channel(`chat-reads:${chatId}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "chat_reads",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const row = payload.new;
      if (!row || row.user_id === user.id) return;
      setPeerReadAt((p) => Math.max(p, new Date(row.last_read_at).getTime()));
    }).subscribe();
    return () => {
      cancelled = true;
      void supabase.removeChannel(ch);
    };
  }, [chatId, user]);
  reactExports.useEffect(() => {
    if (!dmPeerId) {
      setPeerLastSeen(null);
      return;
    }
    let cancelled = false;
    const fetchLastSeen = async () => {
      const {
        data
      } = await supabase.from("profiles").select("last_seen_at").eq("id", dmPeerId).maybeSingle();
      if (!cancelled && data) setPeerLastSeen(data.last_seen_at ?? null);
    };
    void fetchLastSeen();
    const poll = window.setInterval(() => void fetchLastSeen(), 3e4);
    const tick = window.setInterval(() => forcePresenceTick((n) => n + 1), 2e4);
    const ch = supabase.channel(`presence:${dmPeerId}`).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "profiles",
      filter: `id=eq.${dmPeerId}`
    }, (payload) => {
      const row = payload.new;
      if (row) setPeerLastSeen(row.last_seen_at ?? null);
    }).subscribe();
    return () => {
      cancelled = true;
      window.clearInterval(poll);
      window.clearInterval(tick);
      void supabase.removeChannel(ch);
    };
  }, [dmPeerId]);
  reactExports.useEffect(() => {
    let cancelled = false;
    const STALE_MS = 45e3;
    const refresh = async () => {
      const cutoff = new Date(Date.now() - STALE_MS).toISOString();
      void supabase.from("voice_participants").delete().lt("last_seen", cutoff).eq("chat_id", chatId);
      const {
        count
      } = await supabase.from("voice_participants").select("user_id", {
        count: "exact",
        head: true
      }).eq("chat_id", chatId).gte("last_seen", cutoff);
      if (!cancelled) setVoiceCount(count ?? 0);
    };
    void refresh();
    const ch = supabase.channel(`voice-count:${chatId}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "voice_participants",
      filter: `chat_id=eq.${chatId}`
    }, () => {
      void refresh();
    }).subscribe();
    const poll = window.setInterval(() => {
      void refresh();
    }, 2e4);
    return () => {
      cancelled = true;
      window.clearInterval(poll);
      void supabase.removeChannel(ch);
    };
  }, [chatId]);
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      if (chatCache.has(chatId)) {
        markChatRead(chatId);
        void fetchLatest();
        return;
      }
      const [chatRes, membershipRes, msgsRes] = await Promise.all([supabase.from("chats").select("id, name, kind, broadcast_only, avatar_url, message_ttl_seconds, is_secret, pinned_message_id").eq("id", chatId).maybeSingle(), supabase.from("chat_members").select("role").eq("chat_id", chatId).eq("user_id", user.id).maybeSingle(), supabase.from("messages").select("id, chat_id, author_id, body, created_at, attachment_path, attachment_type, reply_to_id, edited_at, forward_from_author_id, forward_from_chat_id, forward_from_message_id").eq("chat_id", chatId).gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).order("created_at", {
        ascending: false
      }).limit(200)]);
      const chat = chatRes.data;
      if (!chat) {
        if (!cancelled) navigate({
          to: "/chats",
          replace: true
        });
        return;
      }
      markChatRead(chatId);
      const kind = chat.kind ?? "dm";
      const isAdmin = membershipRes.data?.role === "owner" || membershipRes.data?.role === "admin";
      const canPost = !chat.broadcast_only || isAdmin;
      const h = {
        display_name: chat.name ?? "Чат",
        kind,
        broadcast_only: chat.broadcast_only,
        avatar_url: null,
        canPost,
        isAdmin,
        isSecret: !!chat.is_secret
      };
      let avatarPath = chat.avatar_url ?? null;
      let nextDmPeerId = null;
      let nextDmPeerUsername = null;
      let nextContactRowId = null;
      if (kind === "dm") {
        const {
          data: members
        } = await supabase.from("chat_members").select("user_id").eq("chat_id", chatId);
        const otherId = members?.find((m) => m.user_id !== user.id)?.user_id ?? null;
        nextDmPeerId = otherId;
        if (otherId) {
          const [{
            data: op
          }, {
            data: existing
          }] = await Promise.all([supabase.from("profiles").select("username, display_name, avatar_url").eq("id", otherId).maybeSingle(), supabase.from("contacts").select("id").eq("owner_id", user.id).eq("contact_id", otherId).maybeSingle()]);
          if (op) {
            h.display_name = op.display_name || (op.username ? `@${op.username}` : "Собеседник");
            avatarPath = op.avatar_url ?? null;
            nextDmPeerUsername = op.username ?? null;
          }
          nextContactRowId = existing?.id ?? null;
        }
      }
      h.avatar_url = await getAvatarSignedUrl(avatarPath);
      if (!cancelled) {
        const ttl = chat.message_ttl_seconds ?? 604800;
        const msgs = (msgsRes.data ?? []).slice().sort((a, b) => a.created_at.localeCompare(b.created_at));
        const nextPinned = chat.pinned_message_id ?? null;
        chatCache.set(chatId, {
          header: h,
          messages: msgs,
          authors: {},
          dmPeerId: nextDmPeerId,
          dmPeerUsername: nextDmPeerUsername,
          contactRowId: nextContactRowId,
          msgTtlSeconds: ttl,
          pinnedMessageId: nextPinned
        });
        reactExports.startTransition(() => {
          setMsgTtlSeconds(ttl);
          setMessages(msgs);
          setHeader(h);
          setAuthors({});
          setDmPeerId(nextDmPeerId);
          setDmPeerUsername(nextDmPeerUsername);
          setContactRowId(nextContactRowId);
          setPinnedMessageId(nextPinned);
          setPeerReadAt(0);
          setError(null);
          setReactionPickerFor(null);
          setLoadedChatId(chatId);
        });
      }
    })();
    const fetchLatest = async () => {
      if (cancelled) return;
      const {
        data: fresh
      } = await supabase.from("messages").select("id, chat_id, author_id, body, created_at, attachment_path, attachment_type, reply_to_id, edited_at, forward_from_author_id, forward_from_chat_id, forward_from_message_id").eq("chat_id", chatId).gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).order("created_at", {
        ascending: false
      }).limit(200);
      if (!cancelled && fresh) {
        setMessages((prev) => {
          const byId = new Map(fresh.map((m) => [m.id, m]));
          const newestFresh = fresh.reduce((max, m) => m.created_at > max ? m.created_at : max, "");
          for (const m of prev) {
            if (!byId.has(m.id) && m.created_at > newestFresh) byId.set(m.id, m);
          }
          return Array.from(byId.values()).sort((a, b) => a.created_at.localeCompare(b.created_at));
        });
      }
    };
    const channel = supabase.channel(`chat:${chatId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "messages",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const m = payload.new;
      if (m?.id) {
        setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
      }
      void fetchLatest();
      markChatRead(chatId);
      if (activeRef.current && user && m.author_id !== user.id) {
        void supabase.from("chat_reads").upsert({
          chat_id: chatId,
          user_id: user.id,
          last_read_at: (/* @__PURE__ */ new Date()).toISOString()
        }, {
          onConflict: "chat_id,user_id"
        });
      }
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "messages"
    }, (payload) => {
      const oldId = payload.old?.id;
      if (!oldId) return;
      setMessages((prev) => prev.filter((x) => x.id !== oldId));
    }).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "messages"
    }, (payload) => {
      const updated = payload.new;
      if (updated.chat_id !== chatId) return;
      setMessages((prev) => prev.map((x) => x.id === updated.id ? {
        ...x,
        ...updated
      } : x));
    }).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "chats",
      filter: `id=eq.${chatId}`
    }, (payload) => {
      const next = payload.new.pinned_message_id ?? null;
      setPinnedMessageId(next);
    }).subscribe();
    const onVisible = () => {
      if (document.visibilityState === "visible") void fetchLatest();
    };
    document.addEventListener("visibilitychange", onVisible);
    const pollInterval = window.setInterval(() => void fetchLatest(), 3e3);
    return () => {
      cancelled = true;
      window.clearInterval(pollInterval);
      document.removeEventListener("visibilitychange", onVisible);
      void supabase.removeChannel(channel);
    };
  }, [chatId, user, navigate]);
  reactExports.useEffect(() => {
    const entry = chatCache.get(chatId);
    if (entry) chatCache.set(chatId, {
      ...entry,
      messages,
      authors,
      header: header ?? entry.header,
      pinnedMessageId
    });
  }, [chatId, messages, authors, header, pinnedMessageId]);
  reactExports.useEffect(() => {
    if (!user) return;
    const ids = /* @__PURE__ */ new Set();
    for (const m of messages) {
      if (header?.kind === "group" && m.author_id !== user.id && !(m.author_id in authors)) ids.add(m.author_id);
      const f = m.forward_from_author_id;
      if (f && f !== user.id && !(f in authors)) ids.add(f);
    }
    const missing = Array.from(ids);
    if (missing.length === 0) return;
    let cancelled = false;
    (async () => {
      const {
        data
      } = await supabase.from("profiles").select("id, display_name, username").in("id", missing);
      if (cancelled || !data) return;
      setAuthors((prev) => {
        const next = {
          ...prev
        };
        for (const p of data) {
          next[p.id] = {
            display_name: p.display_name || (p.username ? `@${p.username}` : "Участник"),
            username: p.username ?? null
          };
        }
        return next;
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [messages, header?.kind, user, authors]);
  const [attachments, setAttachments] = reactExports.useState([]);
  const [uploading, setUploading] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const [pollOpen, setPollOpen] = reactExports.useState(false);
  const [attachMenuOpen, setAttachMenuOpen] = reactExports.useState(false);
  const MAX_ATTACHMENTS = 10;
  const pickAttachments = (files) => {
    if (!files || files.length === 0) return;
    const accepted = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) {
        setError("Можно прикреплять только изображения");
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError("Файл слишком большой (макс. 10 МБ)");
        continue;
      }
      accepted.push({
        file,
        previewUrl: URL.createObjectURL(file),
        id: crypto.randomUUID()
      });
    }
    if (accepted.length === 0) return;
    setError(null);
    setAttachments((prev) => {
      const merged = [...prev, ...accepted].slice(0, MAX_ATTACHMENTS);
      if (prev.length + accepted.length > MAX_ATTACHMENTS) {
        setError(`Максимум ${MAX_ATTACHMENTS} изображений`);
      }
      return merged;
    });
  };
  const removeAttachment = (id) => {
    setAttachments((prev) => {
      const found = prev.find((a) => a.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((a) => a.id !== id);
    });
  };
  const clearAttachments = () => {
    attachments.forEach((a) => URL.revokeObjectURL(a.previewUrl));
    setAttachments([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const [videoNoteOpen, setVideoNoteOpen] = reactExports.useState(false);
  const [videoNoteAuto, setVideoNoteAuto] = reactExports.useState(false);
  const [videoStopSignal, setVideoStopSignal] = reactExports.useState(0);
  const [videoCancelSignal, setVideoCancelSignal] = reactExports.useState(0);
  const sendVideoNote = async (blob, mime) => {
    if (!user) return;
    if (header?.isSecret && !secretKey) {
      setNeedsKey(true);
      return;
    }
    const ext = mime.includes("mp4") ? "mp4" : "webm";
    const path = `${chatId}/${user.id}/${crypto.randomUUID()}.${ext}`;
    const origType = `videonote/${ext}`;
    let uploadBlob = blob;
    let uploadContentType = mime || `video/${ext}`;
    let storedType = origType;
    if (header?.isSecret && secretKey) {
      try {
        uploadBlob = await encryptBlob(blob, secretKey);
      } catch {
        setError("Не удалось зашифровать вложение");
        return;
      }
      uploadContentType = "application/octet-stream";
      storedType = markEncryptedType(origType);
    }
    const {
      error: upErr
    } = await supabase.storage.from("chat-media").upload(path, uploadBlob, {
      contentType: uploadContentType,
      upsert: false
    });
    if (upErr) {
      setError(upErr.message);
      return;
    }
    const {
      data: inserted,
      error: insErr
    } = await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: null,
      attachment_path: path,
      attachment_type: storedType,
      expires_at: new Date(Date.now() + msgTtlSeconds * 1e3).toISOString()
    }).select("*").single();
    if (insErr) {
      setError(insErr.message);
      return;
    }
    if (inserted) {
      const m = inserted;
      setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
    }
  };
  const [recording, setRecording] = reactExports.useState(false);
  const [recDuration, setRecDuration] = reactExports.useState(0);
  const recorderRef = reactExports.useRef(null);
  const recChunksRef = reactExports.useRef([]);
  const recStreamRef = reactExports.useRef(null);
  const recTimerRef = reactExports.useRef(null);
  const recCancelledRef = reactExports.useRef(false);
  const recStartXRef = reactExports.useRef(null);
  const [recSwipe, setRecSwipe] = reactExports.useState(0);
  const SWIPE_CANCEL_THRESHOLD = 80;
  const [recordMode, setRecordMode] = reactExports.useState("voice");
  const holdTimerRef = reactExports.useRef(null);
  const holdStartedRef = reactExports.useRef(false);
  const stopMediaTracks = () => {
    recStreamRef.current?.getTracks().forEach((t) => t.stop());
    recStreamRef.current = null;
    if (recTimerRef.current) {
      window.clearInterval(recTimerRef.current);
      recTimerRef.current = null;
    }
  };
  const startRecording = async () => {
    if (!user || recording) return;
    setError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        toast.error("Браузер не поддерживает запись звука. Откройте приложение в Safari или Chrome.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 48e3,
          sampleSize: 16,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      recStreamRef.current = stream;
      const mimeCandidates = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/webm", "audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/aac"];
      const mime = mimeCandidates.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported?.(m)) ?? "";
      const mr = mime ? new MediaRecorder(stream, {
        mimeType: mime,
        audioBitsPerSecond: 64e3
      }) : new MediaRecorder(stream, {
        audioBitsPerSecond: 64e3
      });
      recorderRef.current = mr;
      recChunksRef.current = [];
      recCancelledRef.current = false;
      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recChunksRef.current.push(e.data);
      };
      mr.onstop = async () => {
        const tracks = recStreamRef.current;
        stopMediaTracks();
        setRecording(false);
        if (recCancelledRef.current) {
          recChunksRef.current = [];
          return;
        }
        const blob = new Blob(recChunksRef.current, {
          type: mr.mimeType || "audio/webm"
        });
        recChunksRef.current = [];
        if (blob.size < 500) return;
        await sendVoice(blob);
        void tracks;
      };
      mr.start();
      const startedAt = Date.now();
      setRecording(true);
      setRecDuration(0);
      recTimerRef.current = window.setInterval(() => {
        setRecDuration(Math.floor((Date.now() - startedAt) / 1e3));
      }, 250);
    } catch (e) {
      stopMediaTracks();
      setRecording(false);
      const err = e;
      if (err.name === "NotAllowedError" || err.name === "SecurityError") {
        toast.error("Доступ к микрофону заблокирован. Разрешите его в настройках браузера.");
      } else if (err.name === "NotFoundError") {
        toast.error("Микрофон не найден. Подключите микрофон и попробуйте снова.");
      } else if (err.name === "NotReadableError") {
        toast.error("Микрофон занят другим приложением. Закройте его и попробуйте снова.");
      } else {
        setError(err.message ?? "Не удалось получить микрофон");
      }
    }
  };
  const stopRecording = () => {
    if (!recorderRef.current) return;
    recCancelledRef.current = false;
    try {
      recorderRef.current.stop();
    } catch {
    }
  };
  const cancelRecording = () => {
    if (!recorderRef.current) {
      stopMediaTracks();
      setRecording(false);
      return;
    }
    recCancelledRef.current = true;
    try {
      recorderRef.current.stop();
    } catch {
      stopMediaTracks();
      setRecording(false);
    }
  };
  const sendVoice = async (blob) => {
    if (!user) return;
    if (header?.isSecret && !secretKey) {
      setNeedsKey(true);
      return;
    }
    setUploading(true);
    const ext = blob.type.includes("mp4") ? "m4a" : blob.type.includes("ogg") ? "ogg" : "webm";
    const path = `${chatId}/${user.id}/${crypto.randomUUID()}.${ext}`;
    const origType = `audio/${ext === "m4a" ? "mp4" : ext}`;
    let uploadBlob = blob;
    let uploadContentType = blob.type || "audio/webm";
    let storedType = origType;
    if (header?.isSecret && secretKey) {
      try {
        uploadBlob = await encryptBlob(blob, secretKey);
      } catch {
        setUploading(false);
        setError("Не удалось зашифровать голосовое");
        return;
      }
      uploadContentType = "application/octet-stream";
      storedType = markEncryptedType(origType);
    }
    const {
      error: upErr
    } = await supabase.storage.from("chat-media").upload(path, uploadBlob, {
      contentType: uploadContentType,
      upsert: false
    });
    setUploading(false);
    if (upErr) {
      setError(upErr.message);
      return;
    }
    const {
      data: inserted,
      error: insErr
    } = await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: null,
      attachment_path: path,
      attachment_type: storedType,
      expires_at: new Date(Date.now() + msgTtlSeconds * 1e3).toISOString()
    }).select("*").single();
    if (insErr) {
      setError(insErr.message);
      return;
    }
    if (inserted) {
      const m = inserted;
      setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
    }
  };
  reactExports.useEffect(() => () => {
    stopMediaTracks();
  }, []);
  const send = async () => {
    const text = input.trim();
    if (!text && attachments.length === 0 || !user) return;
    if (header?.isSecret && !secretKey && (text || attachments.length > 0)) {
      setNeedsKey(true);
      return;
    }
    setError(null);
    let attachment_path = null;
    let attachment_type = null;
    if (attachments.length > 0) {
      setUploading(true);
      const paths = [];
      for (const a of attachments) {
        const ext = a.file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
        const path = `${chatId}/${user.id}/${crypto.randomUUID()}.${ext}`;
        let uploadBlob = a.file;
        let uploadContentType = a.file.type;
        if (header?.isSecret && secretKey) {
          try {
            uploadBlob = await encryptBlob(a.file, secretKey);
          } catch {
            setUploading(false);
            setError("Не удалось зашифровать вложение");
            return;
          }
          uploadContentType = "application/octet-stream";
        }
        const {
          error: upErr
        } = await supabase.storage.from("chat-media").upload(path, uploadBlob, {
          contentType: uploadContentType,
          upsert: false
        });
        if (upErr) {
          setUploading(false);
          setError(upErr.message);
          return;
        }
        paths.push(path);
      }
      setUploading(false);
      attachment_path = paths.join("\n");
      const baseType = attachments.length > 1 ? "image/album" : attachments[0].file.type;
      attachment_type = header?.isSecret && secretKey ? markEncryptedType(baseType) : baseType;
    }
    const localAttachments = attachments;
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setAttachments([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
    let bodyToSend = text ? text.slice(0, 4e3) : null;
    if (bodyToSend && header?.isSecret && secretKey) {
      try {
        bodyToSend = await encryptMessage(bodyToSend, secretKey);
      } catch {
        setError("Не удалось зашифровать сообщение");
        setInput(text);
        return;
      }
    }
    const replyId = replyTo?.id ?? null;
    const tempId = `temp-${crypto.randomUUID()}`;
    const optimistic = {
      id: tempId,
      chat_id: chatId,
      author_id: user.id,
      body: bodyToSend,
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      attachment_path,
      attachment_type,
      reply_to_id: replyId,
      edited_at: null,
      forward_from_author_id: null,
      forward_from_chat_id: null,
      forward_from_message_id: null
    };
    setMessages((prev) => [...prev, optimistic]);
    setReplyTo(null);
    const {
      data: inserted,
      error: insErr
    } = await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: bodyToSend,
      attachment_path,
      attachment_type,
      reply_to_id: replyId,
      expires_at: new Date(Date.now() + msgTtlSeconds * 1e3).toISOString()
    }).select("*").single();
    if (insErr) {
      setMessages((prev) => prev.filter((x) => x.id !== tempId));
      setError(insErr.message);
      setInput(text);
      setAttachments(localAttachments);
    } else {
      if (inserted) {
        const m = inserted;
        setMessages((prev) => {
          const without = prev.filter((x) => x.id !== tempId && x.id !== m.id);
          return [...without, m];
        });
      } else {
        setMessages((prev) => prev.filter((x) => x.id !== tempId));
      }
      localAttachments.forEach((a) => URL.revokeObjectURL(a.previewUrl));
    }
  };
  const containerRef = reactExports.useRef(null);
  const textareaRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 240) + "px";
  }, [input]);
  const swipeStartX = reactExports.useRef(null);
  const swipeStartY = reactExports.useRef(0);
  const swipeDx = reactExports.useRef(0);
  const [dragX, setDragX] = reactExports.useState(0);
  const [dragging, setDragging] = reactExports.useState(false);
  const [emojiOpen, setEmojiOpen] = reactExports.useState(false);
  const [actionMenuFor, setActionMenuFor] = reactExports.useState(null);
  const [actionAnchor, setActionAnchor] = reactExports.useState(null);
  const menuJustOpenedRef = reactExports.useRef(false);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const [voiceOpen, setVoiceOpen] = reactExports.useState(false);
  const [voiceCount, setVoiceCount] = reactExports.useState(0);
  const [callOpen, setCallOpen] = reactExports.useState(false);
  const [callVideo, setCallVideo] = reactExports.useState(false);
  const [activeCallId, setActiveCallId] = reactExports.useState(null);
  const [ongoingCall, setOngoingCall] = reactExports.useState(null);
  const startCall = reactExports.useCallback(async (video) => {
    if (!user) return;
    const {
      data,
      error: error2
    } = await supabase.from("calls").insert({
      chat_id: chatId,
      started_by: user.id,
      status: video ? "ringing_video" : "ringing_audio"
    }).select("id").single();
    if (error2) {
      toast.error("Не удалось начать звонок");
      return;
    }
    setActiveCallId(data.id);
    setCallVideo(video);
    setCallOpen(true);
    await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: video ? "📹 Видеозвонок" : "📞 Звонок"
    });
  }, [user, chatId]);
  const endCall = reactExports.useCallback(async () => {
    if (activeCallId) {
      await supabase.from("calls").update({
        status: "ended",
        ended_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", activeCallId);
    }
    setCallOpen(false);
    setActiveCallId(null);
  }, [activeCallId]);
  reactExports.useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      const cutoff = new Date(Date.now() - 2 * 60 * 60 * 1e3).toISOString();
      const {
        data
      } = await supabase.from("calls").select("id, status, ended_at, created_at").eq("chat_id", chatId).is("ended_at", null).gt("created_at", cutoff).order("created_at", {
        ascending: false
      }).limit(1);
      const row = (data ?? [])[0];
      if (cancelled) return;
      setOngoingCall(row ? {
        id: row.id,
        video: String(row.status).includes("video")
      } : null);
    };
    void refresh();
    const ch = supabase.channel(`ongoing-call:${chatId}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "calls",
      filter: `chat_id=eq.${chatId}`
    }, () => {
      void refresh();
    }).subscribe();
    return () => {
      cancelled = true;
      void supabase.removeChannel(ch);
    };
  }, [chatId]);
  const joinOngoing = reactExports.useCallback(() => {
    if (!ongoingCall) return;
    setActiveCallId(ongoingCall.id);
    setCallVideo(ongoingCall.video);
    setCallOpen(true);
  }, [ongoingCall]);
  const menuRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);
  const clearLocalCache = () => {
    localStorage.removeItem(`golub.read.${chatId}`);
    setMenuOpen(false);
  };
  const toggleContact = async () => {
    if (!user || !dmPeerId) return;
    setMenuOpen(false);
    if (contactRowId) {
      const prev = contactRowId;
      setContactRowId(null);
      const {
        error: e
      } = await supabase.from("contacts").delete().eq("id", prev);
      if (e) {
        setContactRowId(prev);
        setError("Не удалось убрать из контактов");
      }
    } else {
      const {
        data,
        error: e
      } = await supabase.from("contacts").insert({
        owner_id: user.id,
        contact_id: dmPeerId
      }).select("id").maybeSingle();
      if (e || !data) setError("Не удалось добавить в контакты");
      else setContactRowId(data.id);
    }
  };
  const [selectMode, setSelectMode] = reactExports.useState(false);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const longPressTimer = reactExports.useRef(null);
  reactExports.useRef(null);
  const tapStartRef = reactExports.useRef(null);
  const swipeRef = reactExports.useRef(null);
  const enterSelect = (id) => {
    try {
      navigator.vibrate?.(12);
    } catch {
    }
    setSelectMode(true);
    setSelectedIds(id ? /* @__PURE__ */ new Set([id]) : /* @__PURE__ */ new Set());
  };
  const exitSelect = () => {
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
  };
  const toggleSelected = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const deleteSelected = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Удалить выбранные сообщения (${selectedIds.size})? Они исчезнут у всех участников.`)) return;
    const ids = Array.from(selectedIds);
    setMessages((prev) => prev.filter((m) => !selectedIds.has(m.id)));
    exitSelect();
    const {
      error: delErr
    } = await supabase.from("messages").delete().in("id", ids);
    if (delErr) setError(delErr.message);
  };
  const clearHistory = async () => {
    setMenuOpen(false);
    if (!window.confirm("Очистить всю историю переписки? Сообщения удалятся у всех участников.")) return;
    const ids = messages.map((m) => m.id);
    setMessages([]);
    if (ids.length === 0) return;
    const {
      error: delErr
    } = await supabase.from("messages").delete().eq("chat_id", chatId);
    if (delErr) setError(delErr.message);
  };
  const [editingId, setEditingId] = reactExports.useState(null);
  const [replyTo, setReplyTo] = reactExports.useState(null);
  const cancelReply = () => setReplyTo(null);
  const startEdit = () => {
    if (selectedIds.size !== 1) return;
    const id = Array.from(selectedIds)[0];
    const msg = messages.find((m) => m.id === id);
    if (!msg || msg.author_id !== user?.id) return;
    setEditingId(id);
    setInput(displayBody(msg) ?? "");
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 240) + "px";
    });
  };
  const cancelEdit = () => {
    setEditingId(null);
    setInput("");
  };
  const saveEdit = async () => {
    if (!editingId) return;
    const text = input.trim();
    if (!text) return;
    const id = editingId;
    let bodyToSave = text.slice(0, 4e3);
    if (header?.isSecret && secretKey) {
      try {
        bodyToSave = await encryptMessage(bodyToSave, secretKey);
      } catch {
        setError("Не удалось зашифровать");
        return;
      }
    }
    const editedAt = (/* @__PURE__ */ new Date()).toISOString();
    setMessages((prev) => prev.map((m) => m.id === id ? {
      ...m,
      body: bodyToSave,
      edited_at: editedAt
    } : m));
    setDecrypted((prev) => ({
      ...prev,
      [id]: text
    }));
    setEditingId(null);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    const {
      error: upErr
    } = await supabase.from("messages").update({
      body: bodyToSave,
      edited_at: editedAt
    }).eq("id", id);
    if (upErr) setError(upErr.message);
  };
  const onTouchStart = (e) => {
    const t = e.touches[0];
    if (t.clientX > 40) return;
    swipeStartX.current = t.clientX;
    swipeStartY.current = t.clientY;
    swipeDx.current = 0;
  };
  const onTouchMove = (e) => {
    if (swipeStartX.current === null) return;
    const t = e.touches[0];
    const dx = t.clientX - swipeStartX.current;
    const dy = t.clientY - swipeStartY.current;
    if (Math.abs(dy) > Math.abs(dx)) return;
    if (dx > 0) {
      swipeDx.current = dx;
      setDragging(true);
      setDragX(dx);
    }
  };
  const onTouchEnd = () => {
    if (swipeStartX.current === null) return;
    const dx = swipeDx.current;
    swipeStartX.current = null;
    if (dx > 90) {
      setDragX(window.innerWidth);
      setTimeout(() => navigate({
        to: "/chats"
      }), 180);
    } else {
      setDragX(0);
      setDragging(false);
    }
  };
  const changeTtl = async (sec) => {
    setMsgTtlSeconds(sec);
    const {
      error: error2
    } = await supabase.from("chats").update({
      message_ttl_seconds: sec
    }).eq("id", chatId);
    if (error2) setError(error2.message);
  };
  const startSecretChat = () => {
    setSecretSetupInput("");
    setSecretSetupOpen(true);
    setMenuOpen(false);
  };
  const confirmSecretSetup = async () => {
    const pass = secretSetupInput.trim();
    if (pass.length < 4) return;
    const {
      error: error2
    } = await supabase.from("chats").update({
      is_secret: true,
      message_ttl_seconds: msgTtlSeconds
    }).eq("id", chatId);
    if (error2) {
      setError(error2.message);
      return;
    }
    setSecretKey(chatId, pass);
    setSecretKeyState(pass);
    setHeader((h) => h ? {
      ...h,
      isSecret: true
    } : h);
    setSecretSetupOpen(false);
    toast.success("Секретный чат активирован");
  };
  const isSwitchingChats = loadedChatId !== null && loadedChatId !== chatId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, className: "tg-chat-bg absolute inset-0 flex min-w-0 flex-col overflow-hidden", style: {
    height: "100%",
    transform: dragX ? `translateX(${dragX}px)` : void 0,
    transition: dragging && swipeStartX.current !== null ? "none" : "transform 180ms ease-out"
  }, onTouchStart, onTouchMove, onTouchEnd, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(VideoNoteRecorder, { open: videoNoteOpen, onClose: () => {
      setVideoNoteOpen(false);
      setVideoNoteAuto(false);
    }, onSend: sendVideoNote, autoStart: videoNoteAuto, stopSignal: videoStopSignal, cancelSignal: videoCancelSignal, swipeX: recSwipe, swipeCancelThreshold: SWIPE_CANCEL_THRESHOLD }),
    voiceOpen && user && /* @__PURE__ */ jsxRuntimeExports.jsx(VoiceRoom, { chatId, userId: user.id, displayName: user.displayName || user.username || "Вы", onClose: () => setVoiceOpen(false) }),
    callOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(CallRoom, { chatId, callId: activeCallId, video: callVideo, onClose: () => void endCall() }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PollComposer, { chatId, open: pollOpen, onClose: () => setPollOpen(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute top-0 left-0 right-0 z-40 [&>*]:pointer-events-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 pt-2 sm:px-3 sm:pt-3", style: {
        paddingTop: "max(env(safe-area-inset-top), 0.5rem)"
      }, children: selectMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-full bg-white/90 px-2 py-1.5 shadow-md backdrop-blur-xl dark:bg-white/10 md:max-w-4xl md:gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: exitSelect, className: "flex size-9 items-center justify-center rounded-full text-gray-600 hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 text-[15px] font-semibold text-gray-900 dark:text-white", children: [
          "Выбрано: ",
          selectedIds.size
        ] }),
        selectedIds.size === 1 && (() => {
          const id = Array.from(selectedIds)[0];
          const msg = messages.find((m) => m.id === id);
          if (!msg || msg.author_id !== user?.id || !msg.body) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: startEdit, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5", "aria-label": "Редактировать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-5" }) });
        })(),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
          const ids = Array.from(selectedIds);
          const ordered = messages.filter((m) => ids.includes(m.id));
          const text = ordered.map((m) => displayBody(m) ?? "").filter(Boolean).join("\n\n");
          if (!text) return;
          try {
            await navigator.clipboard.writeText(text);
          } catch {
          }
          setSelectMode(false);
          setSelectedIds(/* @__PURE__ */ new Set());
        }, disabled: selectedIds.size === 0, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-40", "aria-label": "Копировать выбранные", title: "Копировать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setForwardIds(Array.from(selectedIds)), disabled: selectedIds.size === 0, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-40", "aria-label": "Переслать выбранные", title: "Переслать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void deleteSelected(), disabled: selectedIds.size === 0, className: "flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50 disabled:opacity-40", "aria-label": "Удалить выбранные", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-5" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-full bg-white/90 px-2 py-1.5 shadow-md backdrop-blur-xl dark:bg-white/10 md:max-w-4xl md:gap-3", children: [
        chatsCollapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setChatsCollapsed(false), className: "hidden size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 md:flex", "aria-label": "Показать список чатов", title: "Показать список чатов", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PanelLeftOpen, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          void router2.navigate({
            to: "/chats"
          });
          window.history.pushState(null, "", "/chats");
          window.dispatchEvent(new PopStateEvent("popstate"));
        }, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 dark:hover:bg-white/10 md:hidden", "aria-label": "Назад", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
        header?.kind === "dm" && dmPeerUsername ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/u/$username", params: {
          username: dmPeerUsername
        }, className: "flex min-w-0 flex-1 items-center gap-3 rounded-full hover:bg-black/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: header?.display_name, url: header?.avatar_url, size: 36, online: isOnline(peerLastSeen) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[15px] font-semibold leading-tight text-gray-900 dark:text-white", children: header?.display_name ?? "…" }),
              header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 shrink-0 text-emerald-600", "aria-label": "Секретный чат" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `truncate text-xs ${isOnline(peerLastSeen) && typingNames.length === 0 ? "text-emerald-600 font-medium" : "text-gray-500 dark:text-gray-400"}`, children: typingNames.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-[#2AABEE]", children: [
              "печатает",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-typing", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" })
              ] })
            ] }) : formatLastSeen(peerLastSeen) })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: header?.display_name, url: header?.avatar_url, size: 36 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[15px] font-semibold leading-tight text-gray-900 dark:text-white", children: header?.display_name ?? "…" }),
              header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 shrink-0 text-emerald-600", "aria-label": "Секретный чат" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-xs text-gray-500 dark:text-gray-400", children: typingNames.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-[#2AABEE]", children: [
              typingNames.slice(0, 2).join(", "),
              " печатает",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-typing", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" })
              ] })
            ] }) : header?.kind === "channel" ? header?.broadcast_only ? "канал" : "канал · обсуждение" : header?.kind === "group" ? "группа" : header?.kind === "saved" ? "ваши заметки" : "был(а) недавно" })
          ] })
        ] }),
        header?.kind !== "saved" && header?.kind !== "channel" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void startCall(false), className: "flex size-9 shrink-0 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5", "aria-label": "Звонок", title: "Звонок", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: menuRef, className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMenuOpen((v) => !v), className: "flex size-9 items-center justify-center rounded-full text-gray-500 hover:bg-black/5 dark:text-gray-300 dark:hover:bg-white/10", "aria-label": "Меню чата", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { className: "size-5" }) }),
          menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-0 top-11 z-30 w-64 max-w-[calc(100vw-1rem)] origin-top-right overflow-hidden rounded-2xl bg-white/95 py-1 shadow-xl", children: [
            header?.kind !== "channel" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setMenuOpen(false);
              void startCall(true);
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-4 text-gray-500" }),
              "Видеозвонок"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setMenuOpen(false);
              setSearchOpen(true);
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-4 text-gray-500" }),
              "Поиск по чату"
            ] }),
            header?.isAdmin && (header.kind === "channel" || header.kind === "group") && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/chats/settings/$chatId", params: {
              chatId
            }, onClick: () => setMenuOpen(false), className: "flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "size-4 text-gray-500" }),
              "Настройки ",
              header.kind === "channel" ? "канала" : "группы"
            ] }),
            header?.kind === "dm" && dmPeerId && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void toggleContact(), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              contactRowId ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "size-4 text-gray-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4 text-gray-500" }),
              contactRowId ? "Убрать из контактов" : "Добавить в контакты"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setMenuOpen(false);
              enterSelect();
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-gray-500" }),
              "Выбрать сообщения"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void clearHistory(), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }),
              "Очистить историю переписки"
            ] }),
            header?.kind === "dm" && !header.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void startSecretChat(), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-emerald-700 hover:bg-emerald-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-4" }),
              "Перейти в секретный чат"
            ] }),
            header?.kind === "dm" && dmPeerUsername && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: async () => {
              setMenuOpen(false);
              if (!confirm(`Заблокировать @${dmPeerUsername}? Пользователь не сможет начать с вами переписку.`)) return;
              const {
                error: error2
              } = await supabase.rpc("block_user", {
                _target_username: dmPeerUsername
              });
              if (error2) toast.error(error2.message);
              else toast.success("Пользователь заблокирован");
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "size-4" }),
              "Заблокировать пользователя"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full items-start gap-3 px-4 py-2.5 text-xs text-gray-600", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "mt-0.5 size-4 shrink-0 text-gray-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-sm text-gray-800", children: "Автоудаление сообщений" }),
                (() => {
                  const TTL_OPTIONS = [{
                    value: 3600,
                    label: "через 1 час"
                  }, {
                    value: 86400,
                    label: "через 1 день"
                  }, {
                    value: 604800,
                    label: "через 7 дней"
                  }, {
                    value: 2592e3,
                    label: "через 30 дней"
                  }, {
                    value: 31536e3,
                    label: "через 1 год"
                  }];
                  const current = TTL_OPTIONS.find((o) => o.value === msgTtlSeconds);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: String(msgTtlSeconds), onValueChange: (v) => void changeTtl(Number(v)), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 w-full rounded-lg bg-white text-sm text-gray-800", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: current ? current.label : "Не выбрано" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "z-[60]", children: TTL_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(o.value), children: o.label }, o.value)) })
                  ] });
                })()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: clearLocalCache, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-gray-500" }),
              "Очистить локальный кэш"
            ] })
          ] })
        ] })
      ] }) }),
      ongoingCall && !callOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 shrink-0 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: joinOngoing, className: "mx-auto mt-1 flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-xl bg-emerald-500 px-3 py-2 text-white shadow-sm hover:bg-emerald-600 md:max-w-4xl", children: [
        ongoingCall.video ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 text-left text-[13px] font-medium", children: [
          ongoingCall.video ? "Идёт видеозвонок" : "Идёт звонок",
          " · нажмите, чтобы присоединиться"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex size-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex size-full animate-ping rounded-full bg-white/80" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex size-2.5 rounded-full bg-white" })
        ] })
      ] }) }),
      pinnedMessageId && (() => {
        const pm = messages.find((x) => x.id === pinnedMessageId);
        const pname = pm ? authors[pm.author_id]?.display_name ?? "Сообщение" : "Закреплённое сообщение";
        const pbody = pm ? displayBody(pm) ?? (pm.attachment_type?.startsWith("audio/") ? "🎤 Голосовое" : pm.attachment_path ? "📷 Вложение" : "…") : "…";
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 shrink-0 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto mt-1 flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-xl bg-white/90 px-3 py-2 shadow-sm backdrop-blur-xl dark:bg-white/10 md:max-w-4xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "size-4 shrink-0 text-[#2AABEE]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: async () => {
            if (!pinnedMessageId) return;
            if (messagesRef.current.some((x) => x.id === pinnedMessageId)) {
              jumpToMessage(pinnedMessageId);
              return;
            }
            const {
              data
            } = await supabase.from("messages").select("id, chat_id, author_id, body, created_at, attachment_path, attachment_type, reply_to_id, edited_at, forward_from_author_id, forward_from_chat_id, forward_from_message_id").eq("id", pinnedMessageId).maybeSingle();
            if (!data) return;
            setMessages((prev) => {
              if (prev.some((x) => x.id === data.id)) return prev;
              const next = [...prev, data];
              next.sort((a, b) => (a.created_at ?? "").localeCompare(b.created_at ?? ""));
              return next;
            });
            requestAnimationFrame(() => {
              setTimeout(() => jumpToMessage(pinnedMessageId), 80);
            });
          }, className: "min-w-0 flex-1 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-medium text-[#2AABEE]", children: pname }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[12px] text-gray-800 dark:text-gray-200", children: pbody })
          ] }),
          header?.isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: async () => {
            const {
              error: e
            } = await supabase.rpc("unpin_message", {
              _chat_id: chatId
            });
            if (e) setError(e.message);
          }, className: "flex size-7 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Открепить", title: "Открепить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PinOff, { className: "size-4" }) })
        ] }) });
      })(),
      searchOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 shrink-0 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto mt-1 w-full max-w-2xl min-w-0 rounded-2xl bg-white/90 p-2 shadow-md backdrop-blur-xl dark:bg-white/10 md:max-w-4xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-4 text-gray-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), placeholder: "Поиск по сообщениям…", className: "flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setSearchOpen(false);
            setSearchQuery("");
            setSearchResults([]);
          }, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Закрыть поиск", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        searchQuery.trim().length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 max-h-72 overflow-y-auto", children: [
          searchLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-gray-500", children: "Поиск…" }),
          !searchLoading && searchResults.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-gray-500", children: "Ничего не найдено" }),
          !searchLoading && searchResults.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            jumpToMessage(r.id);
          }, className: "flex w-full flex-col gap-0.5 rounded-lg px-3 py-2 text-left hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[12px] font-medium text-[#2AABEE]", children: authors[r.author_id]?.display_name ?? "Сообщение" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] text-gray-500", children: new Date(r.created_at).toLocaleDateString("ru-RU") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "line-clamp-2 text-[13px] text-gray-800 dark:text-gray-200", children: r.body ?? "…" })
          ] }, r.id))
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-0 min-w-0 flex-1 overflow-hidden", children: [
      floatingDay && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute left-0 right-0 top-2 z-20 flex justify-center transition-opacity duration-200", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white shadow-md backdrop-blur-md", children: floatingDay }) }),
      messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full items-start justify-center px-3 py-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto rounded-xl bg-white/80 px-4 py-2 text-center text-xs text-gray-600 shadow-sm dark:bg-white/10 dark:text-gray-200", children: "Здесь пока тихо. Напишите первое сообщение 👋" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ns, { ref: virtuosoRef, style: {
        height: "100%"
      }, data: messages, computeItemKey: (_i, m) => m.id, followOutput: (atBottom) => atBottom ? "smooth" : false, atBottomThreshold: 120, atBottomStateChange: handleAtBottom, initialTopMostItemIndex: {
        index: Math.max(0, messages.length - 1),
        align: "end"
      }, alignToBottom: true, increaseViewportBy: {
        top: 600,
        bottom: 600
      }, rangeChanged: (range) => {
        const mm = messages[range.startIndex];
        if (mm) {
          setFloatingDay(formatDayLabel(mm.created_at));
          if (floatingHideRef.current) window.clearTimeout(floatingHideRef.current);
          floatingHideRef.current = window.setTimeout(() => setFloatingDay(null), 1400);
        }
      }, components: VIRTUOSO_COMPONENTS, itemContent: (idx, m) => {
        const isChannel = header?.kind === "channel";
        const isMe = m.author_id === user?.id;
        const isNewMsg = !knownMsgIdsRef.current.has(m.id);
        const animCls = isNewMsg ? "tg-msg-in" : "";
        const prevMsg = idx > 0 ? messages[idx - 1] : null;
        const currDay = new Date(m.created_at).toDateString();
        const prevDay = prevMsg ? new Date(prevMsg.created_at).toDateString() : null;
        const dateDivider = currDay !== prevDay ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-3 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-md", children: formatDayLabel(m.created_at) }) }) : null;
        const unreadDivider = m.id === unreadAnchorId ? (() => {
          const cnt = prevReadAt === null || !user ? 0 : messages.reduce((acc, x) => acc + (x.author_id !== user.id && new Date(x.created_at).getTime() > prevReadAt ? 1 : 0), 0);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-2 flex items-center gap-2 px-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-[#2AABEE]/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-[#2AABEE] px-3 py-0.5 text-[11px] font-medium text-white shadow-sm", children: cnt > 1 ? `${cnt} непрочитанных` : "Непрочитанное" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-[#2AABEE]/40" })
          ] });
        })() : null;
        const attachIsEncrypted = isEncryptedAttachmentType(m.attachment_type);
        const origAttachType = attachIsEncrypted ? originalMimeFromEncryptedType(m.attachment_type) : m.attachment_type ?? null;
        const isAudio = !!m.attachment_path && (origAttachType?.startsWith("audio/") ?? false);
        const isVideoNote = !!m.attachment_path && (origAttachType?.startsWith("videonote/") ?? false);
        const hasImage = !!m.attachment_path && !isAudio && !isVideoNote;
        const attachDecryptKey = attachIsEncrypted ? secretKey : null;
        const isSelected = selectedIds.has(m.id);
        const isMessageInteractiveTarget = (target) => target instanceof Element && Boolean(target.closest("[data-message-interactive]"));
        const openActionMenu = (el) => {
          const r = el.getBoundingClientRect();
          const viewport = window.visualViewport;
          const viewportLeft = viewport?.offsetLeft ?? 0;
          const viewportTop = viewport?.offsetTop ?? 0;
          const viewportWidth = viewport?.width ?? window.innerWidth;
          const viewportHeight = viewport?.height ?? window.innerHeight;
          const viewportRight = viewportLeft + viewportWidth;
          const viewportBottom = viewportTop + viewportHeight;
          const MENU_W = 230;
          const MENU_H = 292;
          const margin = 8;
          const maxHeight = Math.max(180, viewportHeight - margin * 2);
          const menuHeight = Math.min(MENU_H, maxHeight);
          let left = isMe ? r.right - MENU_W : r.left;
          left = Math.max(viewportLeft + margin, Math.min(left, viewportRight - MENU_W - margin));
          const belowTop = r.bottom + 6;
          const aboveTop = r.top - menuHeight - 6;
          const shouldOpenBelow = belowTop + menuHeight <= viewportBottom - margin || aboveTop < viewportTop + margin;
          const rawTop = shouldOpenBelow ? belowTop : aboveTop;
          const top = Math.max(viewportTop + margin, Math.min(rawTop, viewportBottom - menuHeight - margin));
          setActionAnchor({
            top,
            left,
            mine: isMe,
            originY: shouldOpenBelow ? "top" : "bottom",
            maxHeight
          });
          setActionMenuFor(m.id);
          menuJustOpenedRef.current = true;
          requestAnimationFrame(() => {
            menuJustOpenedRef.current = false;
          });
        };
        const onBubbleClick = (e) => {
          if (isMessageInteractiveTarget(e.target)) {
            e.stopPropagation();
            return;
          }
          if (selectMode) {
            toggleSelected(m.id);
            return;
          }
          if (e.nativeEvent.pointerType === "touch") return;
          openActionMenu(e.currentTarget);
        };
        const onPointerDown = (e) => {
          if (isMessageInteractiveTarget(e.target)) {
            if (longPressTimer.current) {
              window.clearTimeout(longPressTimer.current);
              longPressTimer.current = null;
            }
            tapStartRef.current = null;
            swipeRef.current = null;
            return;
          }
          if (selectMode) return;
          if (e.pointerType === "touch") {
            const now = Date.now();
            swipeRef.current = {
              id: m.id,
              x: e.clientX,
              y: e.clientY,
              el: e.currentTarget,
              active: false
            };
            tapStartRef.current = {
              id: m.id,
              t: now,
              selectFired: false
            };
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
            }
          }
          if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
          longPressTimer.current = window.setTimeout(() => {
            if (tapStartRef.current) tapStartRef.current.selectFired = true;
            openActionMenu(e.currentTarget);
          }, 400);
        };
        const onPointerMove = (e) => {
          if (isMessageInteractiveTarget(e.target)) return;
          const s = swipeRef.current;
          if (!s || s.id !== m.id) return;
          const dx = e.clientX - s.x;
          const dy = Math.abs(e.clientY - s.y);
          if (!s.active) {
            if (dy > 10 && dy > Math.abs(dx)) {
              swipeRef.current = null;
              return;
            }
            if (dx > 8) {
              s.active = true;
              if (longPressTimer.current) {
                window.clearTimeout(longPressTimer.current);
                longPressTimer.current = null;
              }
            }
          }
          if (s.active && dx > 0) {
            const t = Math.min(dx * 0.6, 70);
            s.el.style.transition = "none";
            s.el.style.transform = `translateX(${t}px)`;
          }
        };
        const finishSwipe = (e) => {
          const s = swipeRef.current;
          swipeRef.current = null;
          if (!s || !s.active) return;
          const dx = e ? e.clientX - s.x : 0;
          s.el.style.transition = "transform 200ms cubic-bezier(0.22,1,0.36,1)";
          s.el.style.transform = "";
          if (dx > 50) setReplyTo(m);
        };
        const onPointerUpOrLeave = (e) => {
          if (longPressTimer.current) {
            window.clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
          }
          if (isMessageInteractiveTarget(e.target)) {
            tapStartRef.current = null;
            swipeRef.current = null;
            return;
          }
          const wasSwiping = swipeRef.current?.active === true;
          finishSwipe(e);
          if (e.type === "pointerup" && e.pointerType === "touch") {
            const t = tapStartRef.current;
            tapStartRef.current = null;
            if (!t || t.id !== m.id || t.selectFired || wasSwiping || selectMode) return;
            openActionMenu(e.currentTarget);
          } else if (e.type !== "pointerup") {
            tapStartRef.current = null;
          }
        };
        const selectableProps = {
          onClick: onBubbleClick,
          onPointerDown,
          onPointerMove,
          onPointerUp: onPointerUpOrLeave,
          onPointerLeave: onPointerUpOrLeave,
          onPointerCancel: onPointerUpOrLeave,
          onContextMenu: (e) => {
            e.preventDefault();
            if (!selectMode) enterSelect(m.id);
          }
        };
        if (isChannel) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
            unreadDivider,
            dateDivider,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-msg-id": m.id, "data-day": formatDayLabel(m.created_at), onClick: () => {
              if (selectMode) toggleSelected(m.id);
            }, className: cn(animCls, "tg-msg-in--other flex min-w-0 justify-start rounded-xl px-1 py-0.5 pb-1.5 sm:px-3", selectMode && "cursor-pointer", isSelected && "bg-[#2AABEE]/20"), children: [
              selectMode && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("mr-2 mt-2 flex size-5 shrink-0 items-center justify-center rounded-full border-2", isSelected ? "border-[#2AABEE] bg-[#2AABEE] text-white" : "border-white/70 bg-black/10"), children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5", strokeWidth: 3 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...selectableProps, style: {
                touchAction: "pan-y"
              }, className: cn("relative min-w-0 select-none text-[14.5px] leading-snug text-gray-900", hasImage || isAudio ? "w-full max-w-2xl" : "max-w-[85%] w-fit", isVideoNote ? "flex flex-col items-start gap-2" : "overflow-hidden rounded-xl bg-white/95 shadow-sm", isSelected && "ring-2 ring-white ring-offset-2 ring-offset-[#2AABEE]"), children: [
                hasImage && /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAlbum, { paths: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }),
                isAudio && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAudio, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }) }),
                isVideoNote && /* @__PURE__ */ jsxRuntimeExports.jsx(MessageVideoNote, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }),
                (!isVideoNote || displayBody(m) || m.body?.startsWith("📊 ")) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("px-3 py-2", isVideoNote && "w-full max-w-md rounded-xl bg-white/95 shadow-sm"), children: [
                  m.body?.startsWith("📊 ") && /* @__PURE__ */ jsxRuntimeExports.jsx(PollCard, { messageId: m.id, currentUserId: user?.id ?? null }),
                  (m.body?.startsWith("📞") || m.body?.startsWith("📹")) && /* @__PURE__ */ jsxRuntimeExports.jsx(CallBubble, { body: m.body, isMe }),
                  displayBody(m) && !m.body?.startsWith("📊 ") && !m.body?.startsWith("📞") && !m.body?.startsWith("📹") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "whitespace-pre-wrap break-words", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkified, { text: displayBody(m) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("text-right text-[11px] tabular-nums text-gray-500 select-none", displayBody(m) && "mt-1"), children: new Date(m.created_at).toLocaleString("ru-RU", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit"
                  }) })
                ] }),
                (reactions[m.id]?.length ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 px-3 pb-1", children: Object.entries((reactions[m.id] ?? []).reduce((acc, r) => {
                  acc[r.emoji] = acc[r.emoji] ?? {
                    count: 0,
                    mine: false
                  };
                  acc[r.emoji].count++;
                  if (r.user_id === user?.id) acc[r.emoji].mine = true;
                  return acc;
                }, {})).map(([emoji, info]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                  e.stopPropagation();
                  void toggleReaction(m.id, emoji);
                }, onPointerDown: (e) => e.stopPropagation(), onPointerUp: (e) => e.stopPropagation(), className: cn("inline-flex items-center gap-1 rounded-full pl-1.5 pr-2 py-[3px] leading-none transition-all active:scale-95", info.mine ? "bg-[#2AABEE] text-white shadow-[0_1px_2px_rgba(42,171,238,0.4)]" : "bg-black/5 text-gray-700 hover:bg-black/10"), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji, size: 16 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums text-[12px] font-medium", children: info.count })
                ] }, emoji)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                  e.stopPropagation();
                  setCommentsFor(m.id);
                }, onPointerDown: (e) => e.stopPropagation(), onPointerUp: (e) => e.stopPropagation(), className: cn("flex items-center gap-1.5 text-[13px] font-medium text-[#2AABEE] hover:bg-[#2AABEE]/5", isVideoNote ? "mt-0.5 rounded-full bg-white/95 px-3 py-1 shadow-sm" : "px-3 py-2"), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "size-4" }),
                  commentCounts[m.id] ? `Комментарии · ${commentCounts[m.id]}` : "Комментировать"
                ] })
              ] })
            ] })
          ] }, m.id);
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
          unreadDivider,
          dateDivider,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-msg-id": m.id, "data-day": formatDayLabel(m.created_at), onClick: () => {
            if (selectMode) toggleSelected(m.id);
          }, className: cn(animCls, "group/msg flex min-w-0 items-end gap-1 rounded-xl px-1 py-0.5 pb-1.5 transition-shadow sm:gap-2 sm:px-3", isMe ? "justify-end" : "justify-start tg-msg-in--other", selectMode && "cursor-pointer", isSelected && "bg-[#2AABEE]/20"), children: [
            selectMode && !isMe && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex size-5 shrink-0 items-center justify-center rounded-full border-2", isSelected ? "border-[#2AABEE] bg-[#2AABEE] text-white" : "border-gray-400 bg-white/70"), children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5", strokeWidth: 3 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...selectableProps, style: {
              touchAction: "pan-y"
            }, className: cn("relative min-w-0 max-w-[min(78%,calc(100%_-_1.75rem))] overflow-hidden break-words rounded-lg text-[14.5px] leading-snug select-none", !isVideoNote && "shadow-sm", !isVideoNote && (isMe ? "tg-bubble-self rounded-br-sm" : "tg-bubble-other rounded-bl-sm"), !hasImage && !isVideoNote && "px-3 py-1", isAudio && "min-w-[min(260px,100%)]", isSelected && (isMe ? "ring-2 ring-white" : "ring-2 ring-[#2AABEE]")), children: [
              selectMode && isMe && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("absolute right-1 top-1 z-10 flex size-5 items-center justify-center rounded-full border-2", isSelected ? "border-white bg-white text-[#2AABEE]" : "border-white/70 bg-black/20"), children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5", strokeWidth: 3 }) }),
              hasImage && /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAlbum, { paths: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }),
              isAudio && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 pr-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAudio, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }) }),
              isVideoNote && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageVideoNote, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn(hasImage && "px-3 py-1"), children: [
                !isMe && header?.kind === "group" && (() => {
                  const a = authors[m.author_id];
                  const name = a?.display_name ?? "…";
                  const uname = a?.username ?? null;
                  const cls = "mb-0.5 text-[12px] font-semibold text-[#2AABEE]";
                  return uname ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/u/$username", params: {
                    username: uname
                  }, onClick: (e) => e.stopPropagation(), className: cn(cls, "block hover:underline"), children: name }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cls, children: name });
                })(),
                m.forward_from_author_id && (() => {
                  const fa = authors[m.forward_from_author_id];
                  const fname = fa?.display_name ?? (m.forward_from_author_id === user?.id ? "вас" : "пользователя");
                  const funame = fa?.username ?? null;
                  const cls = cn("mb-0.5 text-[11px] italic whitespace-nowrap", isMe ? "text-[#2AABEE] dark:text-white/80" : "text-gray-500");
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cls, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "mr-1 inline size-3 align-[-2px]" }),
                    "Переслано от",
                    " ",
                    funame ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/u/$username", params: {
                      username: funame
                    }, onClick: (e) => e.stopPropagation(), className: "font-medium not-italic hover:underline", children: fname }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium not-italic", children: fname })
                  ] });
                })(),
                m.reply_to_id && (() => {
                  const orig = messages.find((x) => x.id === m.reply_to_id);
                  if (!orig) return null;
                  const oname = authors[orig.author_id]?.display_name ?? "Сообщение";
                  const obody = displayBody(orig) ?? (orig.attachment_type?.startsWith("audio/") ? "🎤 Голосовое" : orig.attachment_path ? "📷 Вложение" : "…");
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                    e.stopPropagation();
                    jumpToMessage(orig.id);
                  }, className: "mb-1 block w-full rounded-md border-l-2 border-[#2AABEE] bg-black/[0.06] px-2 py-1 text-left", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-medium text-[#2AABEE]", children: oname }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[12px] opacity-80", children: obody })
                  ] });
                })(),
                m.body?.startsWith("📊 ") && /* @__PURE__ */ jsxRuntimeExports.jsx(PollCard, { messageId: m.id, currentUserId: user?.id ?? null }),
                (m.body?.startsWith("📞") || m.body?.startsWith("📹")) && /* @__PURE__ */ jsxRuntimeExports.jsx(CallBubble, { body: m.body, isMe, onCall: (v) => void startCall(v) }),
                displayBody(m) && !m.body?.startsWith("📊 ") && !m.body?.startsWith("📞") && !m.body?.startsWith("📹") && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "whitespace-pre-wrap break-words align-baseline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkified, { text: displayBody(m) }) }),
                !(isAudio && !displayBody(m)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-bubble-time ml-2 inline-flex items-center gap-0.5 translate-y-[3px] whitespace-nowrap text-[10px] tabular-nums align-baseline select-none", children: [
                  m.edited_at && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: "ред." }),
                  new Date(m.created_at).toLocaleTimeString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit"
                  }),
                  isMe && header?.kind !== "channel" && (peerReadAt >= new Date(m.created_at).getTime() ? /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { "aria-label": "Прочитано", className: "ml-0.5 size-3.5 text-[#2AABEE]", strokeWidth: 2.5 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { "aria-label": "Отправлено", className: "ml-0.5 size-3.5 opacity-70", strokeWidth: 2.5 }))
                ] }),
                isAudio && !displayBody(m) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-bubble-time absolute bottom-1 right-2 inline-flex items-center gap-0.5 whitespace-nowrap text-[10px] tabular-nums select-none", children: [
                  new Date(m.created_at).toLocaleTimeString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit"
                  }),
                  isMe && header?.kind !== "channel" && (peerReadAt >= new Date(m.created_at).getTime() ? /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { "aria-label": "Прочитано", className: "ml-0.5 size-3.5 text-[#2AABEE]", strokeWidth: 2.5 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { "aria-label": "Отправлено", className: "ml-0.5 size-3.5 opacity-70", strokeWidth: 2.5 }))
                ] }),
                (reactions[m.id]?.length ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 flex flex-wrap gap-1.5", children: Object.entries((reactions[m.id] ?? []).reduce((acc, r) => {
                  acc[r.emoji] = acc[r.emoji] ?? {
                    count: 0,
                    mine: false
                  };
                  acc[r.emoji].count++;
                  if (r.user_id === user?.id) acc[r.emoji].mine = true;
                  return acc;
                }, {})).map(([emoji, info]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                  e.stopPropagation();
                  void toggleReaction(m.id, emoji);
                }, onPointerDown: (e) => e.stopPropagation(), onPointerUp: (e) => e.stopPropagation(), className: cn("tg-reaction-chip group inline-flex items-center gap-1 rounded-full pl-1.5 pr-2 py-[3px] leading-none transition-all active:scale-95", info.mine ? "bg-[#2AABEE] text-white shadow-[0_1px_2px_rgba(42,171,238,0.4)]" : "bg-white/85 text-gray-700 ring-1 ring-black/5 hover:bg-white"), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji, size: 16, className: "transition-transform group-hover:scale-110" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums text-[12px] font-medium", children: info.count })
                ] }, emoji)) })
              ] })
            ] })
          ] })
        ] }, m.id);
      } }, chatId)
    ] }),
    showJump && !editingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: jumpToBottom, "aria-label": "К последним сообщениям", className: "absolute bottom-24 right-3 z-30 flex size-11 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg ring-1 ring-black/10 transition-all hover:bg-gray-50 active:scale-95 sm:right-6 animate-in fade-in slide-in-from-bottom-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "size-5" }),
      unreadBelow > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -right-1 min-w-[20px] rounded-full bg-[#2AABEE] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white shadow ring-2 ring-white", children: unreadBelow > 99 ? "99+" : unreadBelow })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-destructive/30 bg-destructive/10 px-3 py-2 text-center text-xs text-destructive", children: error }),
    header && !header.canPost ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute bottom-0 left-0 right-0 z-40 px-2 pb-3 text-center text-xs text-gray-700 sm:px-3 [&>*]:pointer-events-auto", style: {
      paddingBottom: "max(env(safe-area-inset-bottom), 0.75rem)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-2xl min-w-0 rounded-full bg-white/90 px-4 py-2 shadow backdrop-blur-xl md:max-w-4xl", children: "Только администраторы могут писать в этом канале" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute bottom-0 left-0 right-0 z-40 px-2 pb-2 sm:px-3 sm:pb-3 [&>*]:pointer-events-auto", style: {
      paddingBottom: "max(env(safe-area-inset-bottom), 0.75rem)"
    }, children: [
      emojiOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[9]", onClick: () => setEmojiOpen(false) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-full left-0 right-0 z-10 mb-2 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-2xl min-w-0 rounded-2xl bg-white/90 p-2 shadow-lg backdrop-blur-xl md:max-w-4xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-8 gap-1 sm:grid-cols-12", children: CHAT_EMOJIS.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          const ta = textareaRef.current;
          if (!ta) {
            setInput((v) => v + e);
            return;
          }
          const start = ta.selectionStart ?? input.length;
          const end = ta.selectionEnd ?? input.length;
          const next = input.slice(0, start) + e + input.slice(end);
          setInput(next);
          requestAnimationFrame(() => {
            ta.focus();
            const pos = start + e.length;
            ta.setSelectionRange(pos, pos);
          });
        }, className: "flex h-9 w-9 items-center justify-center rounded-lg hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji: e, size: 22 }) }, e)) }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-2 md:max-w-4xl", children: [
        editingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2 self-stretch rounded-md border-l-2 border-[#2AABEE] bg-white/90 px-3 py-2 shadow-sm backdrop-blur-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4 shrink-0 text-[#2AABEE]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1 text-xs text-gray-600", children: "Редактирование сообщения" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelEdit, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        replyTo && !editingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2 self-stretch rounded-md border-l-2 border-[#2AABEE] bg-white/90 px-3 py-2 shadow-sm backdrop-blur-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CornerUpLeft, { className: "size-4 shrink-0 text-[#2AABEE]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-medium text-[#2AABEE]", children: authors[replyTo.author_id]?.display_name ?? "Сообщение" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-xs text-gray-600", children: displayBody(replyTo) ?? (replyTo.attachment_type?.startsWith("audio/") ? "🎤 Голосовое" : replyTo.attachment_path ? "📷 Вложение" : "…") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelReply, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        attachments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-w-full flex-wrap items-center gap-2 self-start rounded-2xl bg-white/90 p-2 shadow-md backdrop-blur-xl", children: [
          attachments.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.previewUrl, alt: "Превью", className: "h-16 w-16 rounded-xl object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => removeAttachment(a.id), className: "absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-gray-900/80 text-white hover:bg-gray-900", "aria-label": "Убрать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3" }) })
          ] }, a.id)),
          attachments.length < MAX_ATTACHMENTS && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => fileInputRef.current?.click(), className: "flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-gray-300 text-gray-400 hover:border-[#2AABEE] hover:text-[#2AABEE]", "aria-label": "Добавить ещё", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "size-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: clearAttachments, className: "ml-1 text-xs text-gray-500 hover:text-gray-800", children: "Убрать всё" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
          recording ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-white/90 px-3 py-2 shadow-md backdrop-blur-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block size-2.5 animate-pulse rounded-full bg-red-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[14px] tabular-nums text-gray-700", children: [
              String(Math.floor(recDuration / 60)).padStart(2, "0"),
              ":",
              String(recDuration % 60).padStart(2, "0")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VoiceWave, { stream: recStreamRef.current, color: recSwipe < -SWIPE_CANCEL_THRESHOLD ? "#dc2626" : "#2AABEE" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 text-[12px] transition-colors ${recSwipe < -SWIPE_CANCEL_THRESHOLD ? "text-red-600 font-medium" : "text-gray-500"}`, children: recSwipe < -SWIPE_CANCEL_THRESHOLD ? "Отпустите — отмена" : "← смахните" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelRecording, className: "flex size-9 shrink-0 items-center justify-center rounded-full text-red-600 hover:bg-red-50", "aria-label": "Отменить запись", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-5" }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-end gap-2 rounded-xl bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileInputRef, type: "file", accept: "image/*", multiple: true, className: "hidden", onChange: (e) => {
              pickAttachments(e.target.files);
              if (fileInputRef.current) fileInputRef.current.value = "";
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                if (attachments.length > 0) {
                  fileInputRef.current?.click();
                  return;
                }
                setAttachMenuOpen((v) => !v);
              }, className: "flex size-9 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Вложение", children: attachments.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "size-5 text-[#2AABEE]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { className: "size-5" }) }),
              attachMenuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-30", onClick: () => setAttachMenuOpen(false) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-11 left-0 z-40 min-w-[180px] overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
                    setAttachMenuOpen(false);
                    fileInputRef.current?.click();
                  }, className: "flex w-full items-center gap-3 px-3 py-2.5 text-left text-[14px] text-gray-800 hover:bg-black/5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "size-5 text-[#2AABEE]" }),
                    "Картинка"
                  ] }),
                  header?.kind !== "saved" && header?.kind !== "dm" && !header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
                    setAttachMenuOpen(false);
                    setPollOpen(true);
                  }, className: "flex w-full items-center gap-3 px-3 py-2.5 text-left text-[14px] text-gray-800 hover:bg-black/5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "size-5 text-[#2AABEE]" }),
                    "Опрос"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { ref: textareaRef, value: input, onChange: (e) => {
              setInput(e.target.value);
              if (e.target.value) sendTyping();
            }, onPaste: (e) => {
              const items = Array.from(e.clipboardData.items);
              const imgItem = items.find((i) => i.type.startsWith("image/"));
              if (imgItem) {
                e.preventDefault();
                const file = imgItem.getAsFile();
                if (file) pickAttachments((() => {
                  const dt = new DataTransfer();
                  dt.items.add(file);
                  return dt.files;
                })());
              }
            }, onKeyDown: (e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (editingId) void saveEdit();
                else void send();
              } else if (e.key === "Escape" && editingId) {
                e.preventDefault();
                cancelEdit();
              }
            }, onTouchStart: (e) => {
              if (input.length > 0 || attachments.length > 0 || editingId) return;
              const t = e.touches[0];
              e.currentTarget.dataset.swipeY = String(t.clientY);
              e.currentTarget.dataset.swipeX = String(t.clientX);
            }, onTouchEnd: (e) => {
              const el = e.currentTarget;
              const startY = Number(el.dataset.swipeY ?? "NaN");
              const startX = Number(el.dataset.swipeX ?? "NaN");
              delete el.dataset.swipeY;
              delete el.dataset.swipeX;
              if (!Number.isFinite(startY) || !Number.isFinite(startX)) return;
              if (input.length > 0 || attachments.length > 0 || editingId) return;
              const t = e.changedTouches[0];
              const dy = t.clientY - startY;
              const dx = Math.abs(t.clientX - startX);
              if (dy > 60 && dx < 40) {
                el.blur();
                navigate({
                  to: "/chats"
                });
              }
            }, rows: editingId ? 4 : 1, placeholder: editingId ? "Изменить сообщение" : attachments.length > 0 ? "Подпись (необязательно)" : "Сообщение", className: "max-h-60 min-h-[36px] w-full min-w-0 flex-1 resize-none bg-transparent py-2 text-[15px] text-gray-900 outline-none placeholder:text-gray-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEmojiOpen((v) => !v), className: cn("flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-black/5", emojiOpen ? "text-[#2AABEE]" : "text-gray-500"), "aria-label": "Эмодзи", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smile, { className: "size-5" }) })
          ] }),
          (() => {
            const hasText = !!input.trim();
            const showMic = !editingId && !hasText && attachments.length === 0 && !recording && !uploading;
            if (showMic || recording || uploading) {
              const canVideo = !header?.isSecret;
              const mode = canVideo ? recordMode : "voice";
              const clearHoldTimer = () => {
                if (holdTimerRef.current != null) {
                  window.clearTimeout(holdTimerRef.current);
                  holdTimerRef.current = null;
                }
              };
              const handleUp = (e) => {
                e.preventDefault();
                clearHoldTimer();
                const wasHold = holdStartedRef.current;
                holdStartedRef.current = false;
                if (!wasHold) {
                  recStartXRef.current = null;
                  setRecSwipe(0);
                  if (canVideo) setRecordMode((m) => m === "voice" ? "video" : "voice");
                  return;
                }
                if (mode === "video") {
                  const dx2 = recStartXRef.current != null ? e.clientX - recStartXRef.current : 0;
                  recStartXRef.current = null;
                  setRecSwipe(0);
                  if (dx2 < -SWIPE_CANCEL_THRESHOLD) setVideoCancelSignal((n) => n + 1);
                  else setVideoStopSignal((n) => n + 1);
                  return;
                }
                if (!recording) return;
                const dx = recStartXRef.current != null ? e.clientX - recStartXRef.current : 0;
                recStartXRef.current = null;
                setRecSwipe(0);
                if (dx < -SWIPE_CANCEL_THRESHOLD) cancelRecording();
                else stopRecording();
              };
              return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onPointerDown: (e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                recStartXRef.current = e.clientX;
                setRecSwipe(0);
                holdStartedRef.current = false;
                clearHoldTimer();
                holdTimerRef.current = window.setTimeout(() => {
                  holdStartedRef.current = true;
                  if (mode === "video") {
                    setVideoNoteAuto(true);
                    setVideoNoteOpen(true);
                  } else if (!recording) void startRecording();
                }, 220);
              }, onPointerMove: (e) => {
                if (!holdStartedRef.current || recStartXRef.current == null) return;
                const dx = Math.min(0, e.clientX - recStartXRef.current);
                setRecSwipe(dx);
              }, onPointerUp: handleUp, onPointerCancel: () => {
                clearHoldTimer();
                const wasHold = holdStartedRef.current;
                holdStartedRef.current = false;
                recStartXRef.current = null;
                setRecSwipe(0);
                if (wasHold && mode === "video") setVideoCancelSignal((n) => n + 1);
                else if (recording) cancelRecording();
              }, onContextMenu: (e) => e.preventDefault(), disabled: uploading, style: recording || holdStartedRef.current && mode === "video" ? {
                transform: `translateX(${recSwipe}px)`
              } : void 0, className: `relative grid size-11 shrink-0 select-none touch-none place-items-center rounded-full text-white shadow-md transition-opacity hover:opacity-90 disabled:opacity-100 sm:size-12 ${recording || videoNoteOpen ? recSwipe < -SWIPE_CANCEL_THRESHOLD ? "bg-red-600" : "bg-red-500 animate-pulse" : "bg-[#2AABEE]"}`, "aria-label": uploading ? "Отправка…" : recording ? "Отпустите для отправки, влево — отмена" : mode === "video" ? "Удерживайте — кружочек, тап — переключить" : "Удерживайте — голосовое, тап — переключить", title: mode === "video" ? "Кружочек (удерживайте)" : "Голосовое (удерживайте)", children: uploading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-6 animate-spin" }) : recording ? /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "size-5 fill-current" }) : mode === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-6" }) });
            }
            return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => editingId ? void saveEdit() : void send(), disabled: editingId ? !input.trim() : !input.trim() && attachments.length === 0 || uploading, className: "tg-send-btn relative grid size-11 shrink-0 place-items-center rounded-full text-white disabled:opacity-40 sm:size-12", "aria-label": editingId ? "Сохранить" : "Отправить", children: editingId ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2", strokeWidth: 2 }) });
          })()
        ] })
      ] })
    ] }),
    actionMenuFor && actionAnchor && (() => {
      const msg = messages.find((mm) => mm.id === actionMenuFor);
      const isMine = msg?.author_id === user?.id;
      const close = () => {
        setActionMenuFor(null);
        setActionAnchor(null);
      };
      const quickEmojis = ["❤️", "👍", "😂", "😮", "😢", "🔥"];
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[90] tg-action-backdrop bg-black/10", onClick: () => {
        if (!menuJustOpenedRef.current) close();
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-action-menu absolute w-[230px] overflow-hidden rounded-2xl bg-white/98 text-gray-900 shadow-2xl ring-1 ring-black/10 backdrop-blur-xl", style: {
        top: actionAnchor.top,
        left: actionAnchor.left,
        maxHeight: actionAnchor.maxHeight,
        overflowY: "auto",
        transformOrigin: `${actionAnchor.originY} ${actionAnchor.mine ? "right" : "left"}`
      }, onClick: (e) => e.stopPropagation(), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-0.5 border-b border-black/5 px-1 py-1", children: [
          quickEmojis.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
            void toggleReaction(actionMenuFor, e);
            close();
          }, className: "flex h-7 w-7 items-center justify-center rounded-full hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji: e, size: 20 }) }, e)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": "Ещё", onClick: () => {
            setReactionPickerAnchor({
              top: actionAnchor.top,
              left: actionAnchor.left,
              mine: actionAnchor.mine,
              originY: actionAnchor.originY
            });
            setReactionPickerFor(actionMenuFor);
            close();
          }, className: "flex h-7 w-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SmilePlus, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            if (msg) {
              setReplyTo(msg);
              setEditingId(null);
            }
            close();
            requestAnimationFrame(() => textareaRef.current?.focus());
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CornerUpLeft, { className: "size-4 text-gray-500" }),
            " Ответить"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            const id = actionMenuFor;
            close();
            if (id) setForwardIds([id]);
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "size-4 text-gray-500" }),
            " Переслать"
          ] }),
          isMine && msg && !msg.attachment_path && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            if (!msg) return;
            setReplyTo(null);
            setEditingId(msg.id);
            setInput(displayBody(msg) ?? "");
            close();
            requestAnimationFrame(() => {
              const el = textareaRef.current;
              if (!el) return;
              el.focus();
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 240) + "px";
            });
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4 text-gray-500" }),
            " Изменить"
          ] }),
          header?.isAdmin && msg && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: async () => {
            const id = actionMenuFor;
            close();
            if (!id) return;
            if (pinnedMessageId === id) {
              const {
                error: e
              } = await supabase.rpc("unpin_message", {
                _chat_id: chatId
              });
              if (e) setError(e.message);
            } else {
              const {
                error: pinErr
              } = await supabase.rpc("pin_message", {
                _message_id: id
              });
              if (pinErr) setError(pinErr.message);
            }
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: pinnedMessageId === msg.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PinOff, { className: "size-4 text-gray-500" }),
            " Открепить"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "size-4 text-gray-500" }),
            " Закрепить"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: async () => {
            const body = msg ? displayBody(msg) : null;
            if (body) {
              try {
                await navigator.clipboard.writeText(body);
              } catch {
              }
            }
            close();
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4 text-gray-500" }),
            " Копировать"
          ] }),
          isMine && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: async () => {
            const id = actionMenuFor;
            close();
            if (!id) return;
            setMessages((prev) => prev.filter((mm) => mm.id !== id));
            const {
              error: delErr
            } = await supabase.from("messages").delete().eq("id", id);
            if (delErr) {
              toast.error("Не удалось удалить сообщение");
            }
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }),
            " Удалить"
          ] })
        ] })
      ] }) });
    })(),
    commentsFor && /* @__PURE__ */ jsxRuntimeExports.jsx(PostComments, { messageId: commentsFor, chatId, onClose: () => setCommentsFor(null) }),
    reactionPickerFor && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[95] bg-black/10", onClick: () => {
      setReactionPickerFor(null);
      setReactionPickerAnchor(null);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-reaction-popover absolute w-[296px] rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/10", style: reactionPickerAnchor ? (() => {
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const PICKER_W = 296;
      const PICKER_H = 296;
      const margin = 8;
      const clampedLeft = Math.max(margin, Math.min(reactionPickerAnchor.left, vw - PICKER_W - margin));
      const rawTop = reactionPickerAnchor.top;
      const clampedTop = Math.max(margin, Math.min(rawTop, vh - PICKER_H - margin));
      return {
        top: clampedTop,
        left: clampedLeft,
        transformOrigin: `${reactionPickerAnchor.originY} ${reactionPickerAnchor.mine ? "right" : "left"}`
      };
    })() : {
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)"
    }, onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid max-h-[280px] grid-cols-7 gap-0.5 overflow-y-auto", children: CHAT_EMOJIS.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", style: {
      animationDelay: `${i * 12}ms`
    }, onClick: () => {
      void toggleReaction(reactionPickerFor, e);
      setReactionPickerFor(null);
      setReactionPickerAnchor(null);
      exitSelect();
    }, className: "tg-reaction-emoji flex h-9 w-9 items-center justify-center rounded-xl transition-all hover:bg-black/5 hover:scale-125 active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji: e, size: 22 }) }, e)) }) }) }),
    isSwitchingChats && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 z-[80] bg-primary/5 transition-opacity duration-150" }),
    secretSetupOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      void confirmSecretSetup();
    }, className: "w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5 text-emerald-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-gray-900", children: "Создать секретный чат" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-gray-600", children: "Придумайте код-фразу (минимум 4 символа) и передайте её собеседнику отдельно — например, лично или по звонку. Без неё собеседник не сможет читать сообщения." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, type: "password", value: secretSetupInput, onChange: (e) => setSecretSetupInput(e.target.value), placeholder: "код-фраза", className: "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSecretSetupOpen(false), className: "flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-50", children: "Отмена" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: secretSetupInput.trim().length < 4, className: "flex-1 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40", children: "Активировать" })
      ] })
    ] }) }),
    needsKey && header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submitKey, className: "w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5 text-emerald-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-gray-900", children: "Секретный чат" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-gray-600", children: "Введите общий код-фразу для этого чата. Сообщения шифруются на вашем устройстве — ни сервер, ни мы не сможем их прочитать. Фраза должна совпадать у обоих собеседников." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: keyInput, onChange: (e) => {
        setKeyInput(e.target.value);
        setKeyError(null);
      }, placeholder: "код-фраза", className: "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE]" }),
      keyError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-red-600", children: keyError }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setNeedsKey(false), className: "flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-50", children: "Отмена" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "flex-1 rounded-lg bg-[#2AABEE] px-3 py-2 text-sm font-semibold text-white hover:opacity-90", children: "Разблокировать" })
      ] })
    ] }) }),
    forwardIds && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[120] flex items-end justify-center bg-black/50 px-2 pb-4 sm:items-center sm:px-4", onClick: () => {
      setForwardIds(null);
      setForwardChats([]);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md overflow-hidden rounded-2xl bg-white text-gray-900 shadow-xl dark:bg-[#182533] dark:text-[#E7EDF3]", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-gray-100 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "size-5 text-[#2AABEE]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "flex-1 text-base font-semibold text-gray-900", children: "Переслать в…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          setForwardIds(null);
          setForwardChats([]);
        }, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Закрыть", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-[60vh] overflow-y-auto", children: [
        forwardLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 text-center text-sm text-gray-500", children: "Загрузка…" }),
        !forwardLoading && forwardChats.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 text-center text-sm text-gray-500", children: "Нет доступных чатов" }),
        !forwardLoading && forwardChats.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void doForward(c.id), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-black/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.name, url: c.avatar_url, size: 36 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-sm font-medium text-gray-900", children: c.name })
        ] }, c.id))
      ] })
    ] }) })
  ] });
}
function normalizePhone(input) {
  if (!input) return null;
  const digits = input.replace(/\D/g, "");
  if (digits.length < 7) return null;
  const normalized = digits.length === 11 && digits.startsWith("8") ? "7" + digits.slice(1) : digits;
  return "+" + normalized;
}
function isPhoneLike(q) {
  const trimmed = q.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("+")) return true;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 4 && digits.length / trimmed.length > 0.6;
}
const $$splitComponentImporter$j = () => import("./contacts-DFrU5YDy.mjs");
const Route$k = createFileRoute("/contacts")({
  // Rendered persistently by PersistentShell to keep state across tab switches.
  component: lazyRouteComponent($$splitComponentImporter$j, "component")
});
async function signAvatars(rows) {
  return Promise.all(rows.map(async (p) => {
    if (!p.avatar_url) return p;
    const {
      data: signed
    } = await supabase.storage.from("avatars").createSignedUrl(p.avatar_url, 60 * 60);
    return {
      ...p,
      _signedAvatar: signed?.signedUrl ?? null
    };
  }));
}
const contactsCache = {
  userId: null,
  data: [],
  loadedAt: 0
};
const CONTACTS_TTL_MS = 5 * 60 * 1e3;
function invalidateContactsCache() {
  contactsCache.loadedAt = 0;
}
function ContactsPage() {
  const ok = useRequireAuth();
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = reactExports.useState("");
  const [results, setResults] = reactExports.useState([]);
  const [contacts, setContacts] = reactExports.useState(() => user && contactsCache.userId === user.id ? contactsCache.data : []);
  const [busy, setBusy] = reactExports.useState(false);
  const loadContacts = reactExports.useCallback(async () => {
    if (!user) return;
    const {
      data: rows
    } = await supabase.from("contacts").select("id, contact_id").eq("owner_id", user.id).order("created_at", {
      ascending: false
    });
    if (!rows || rows.length === 0) {
      setContacts([]);
      contactsCache.userId = user.id;
      contactsCache.data = [];
      contactsCache.loadedAt = Date.now();
      return;
    }
    const contactIds2 = rows.map((r) => r.contact_id);
    const {
      data: profiles
    } = await supabase.from("profiles").select("id, username, display_name, avatar_url").in("id", contactIds2);
    const profilesById = new Map((profiles ?? []).map((p) => [p.id, p]));
    const merged = rows.map((r) => {
      const p = profilesById.get(r.contact_id);
      return p ? {
        ...p,
        contactRowId: r.id
      } : null;
    }).filter((x) => !!x);
    const signed = await Promise.all(merged.map(async (c) => ({
      ...c,
      _signedAvatar: await getAvatarSignedUrl(c.avatar_url)
    })));
    setContacts(signed);
    contactsCache.userId = user.id;
    contactsCache.data = signed;
    contactsCache.loadedAt = Date.now();
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    const fresh = contactsCache.userId === user.id && Date.now() - contactsCache.loadedAt < CONTACTS_TTL_MS;
    if (fresh) return;
    loadContacts();
  }, [loadContacts, user]);
  reactExports.useEffect(() => {
    if (!user) return;
    const t = setTimeout(async () => {
      const term = q.trim();
      if (term.length < 2) {
        setResults([]);
        return;
      }
      if (isPhoneLike(term)) {
        const normalized = normalizePhone(term);
        if (!normalized) {
          setResults([]);
          return;
        }
        const {
          data
        } = await supabase.rpc("find_user_by_phone", {
          _phone: normalized
        });
        const rows = data ?? [];
        setResults(await signAvatars(rows.filter((r) => r.id !== user.id)));
      } else {
        const cleaned = term.replace(/^@+/, "").toLowerCase();
        const {
          data
        } = await supabase.from("profiles").select("id, username, display_name, avatar_url").neq("id", user.id).ilike("username", `%${cleaned}%`).limit(20);
        setResults(await signAvatars(data ?? []));
      }
    }, 250);
    return () => clearTimeout(t);
  }, [q, user]);
  const startDm = async (username) => {
    setBusy(true);
    const {
      data,
      error
    } = await supabase.rpc("start_dm", {
      _target_username: username
    });
    setBusy(false);
    if (error) return;
    navigate({
      to: "/chats/$chatId",
      params: {
        chatId: data
      }
    });
  };
  const addContact = async (contactId) => {
    if (!user) return;
    setBusy(true);
    await supabase.from("contacts").insert({
      owner_id: user.id,
      contact_id: contactId
    });
    await loadContacts();
    setBusy(false);
  };
  const removeContact = async (rowId) => {
    setBusy(true);
    await supabase.from("contacts").delete().eq("id", rowId);
    await loadContacts();
    setBusy(false);
  };
  const blockContact = async (username, rowId) => {
    setBusy(true);
    await supabase.rpc("block_user", {
      _target_username: username
    });
    await supabase.from("contacts").delete().eq("id", rowId);
    await loadContacts();
    setBusy(false);
  };
  if (!ok) return null;
  const contactIds = new Set(contacts.map((c) => c.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl px-3 py-3 pb-24 sm:px-4 md:py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-pill mb-3 px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[17px] font-semibold tracking-tight text-gray-900", children: "Контакты" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-pill mb-3 flex items-center gap-2 px-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-4 tg-muted" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Ник или номер телефона", className: "flex-1 bg-transparent py-1 text-sm text-gray-900 outline-none placeholder:text-gray-400" })
    ] }),
    q.trim().length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/80", children: "Результаты поиска" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card tg-divider overflow-hidden", children: [
        results.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PersonRow, { person: p, busy, onMessage: () => startDm(p.username), rightAction: contactIds.has(p.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tg-muted", children: "в контактах" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => addContact(p.id), disabled: busy, className: "flex items-center gap-1.5 rounded-full bg-black/[0.05] px-3 py-1.5 text-xs font-medium text-gray-900 hover:bg-black/[0.08] disabled:opacity-50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-3.5" }),
          " В контакты"
        ] }) }, p.id)),
        results.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-8 text-center text-sm tg-muted", children: "Никого не нашлось" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/80", children: "Мои контакты" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card tg-divider overflow-hidden", children: [
      contacts.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(PersonRow, { person: c, busy, onMessage: () => startDm(c.username), rightAction: /* @__PURE__ */ jsxRuntimeExports.jsx(ContactMenu, { busy, onRemove: () => void removeContact(c.contactRowId), onBlock: () => {
        if (confirm(`Заблокировать @${c.username}? Он будет удалён из контактов.`)) void blockContact(c.username, c.contactRowId);
      } }) }, c.id)),
      contacts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-8 text-center text-sm tg-muted", children: "Пока пусто. Найдите друга по нику или номеру и добавьте в контакты." })
    ] })
  ] }) }) });
}
function ContactMenu({
  busy,
  onRemove,
  onBlock
}) {
  const [pos, setPos] = reactExports.useState(null);
  const btnRef = reactExports.useRef(null);
  const toggle = () => {
    if (pos) {
      setPos(null);
      return;
    }
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos({
      top: r.bottom + 4,
      right: window.innerWidth - r.right
    });
  };
  reactExports.useEffect(() => {
    if (!pos) return;
    const handler = (e) => {
      if (btnRef.current && btnRef.current.contains(e.target)) return;
      setPos(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [pos]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: btnRef, onClick: toggle, disabled: busy, className: "rounded-full p-1.5 tg-muted hover:bg-black/5 disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { className: "size-4" }) }),
    pos && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed z-[200] min-w-[170px] rounded-xl bg-white shadow-xl border border-black/5 py-1 text-sm", style: {
      top: pos.top,
      right: pos.right
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setPos(null);
        onRemove();
      }, className: "flex w-full items-center gap-2.5 px-4 py-2.5 text-gray-700 hover:bg-black/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-gray-400" }),
        " Удалить из контактов"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setPos(null);
        onBlock();
      }, className: "flex w-full items-center gap-2.5 px-4 py-2.5 text-red-600 hover:bg-red-50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldBan, { className: "size-4" }),
        " Заблокировать"
      ] })
    ] })
  ] });
}
function PersonRow({
  person,
  busy,
  onMessage,
  rightAction
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: person.display_name || person.username, url: person._signedAvatar, size: 44 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium text-gray-900", children: person.display_name || person.username }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs tg-muted", children: [
        "@",
        person.username
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onMessage, disabled: busy, className: "flex items-center gap-1.5 rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50", "aria-label": "Написать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquarePlus, { className: "size-3.5" }) }),
    rightAction
  ] });
}
const $$splitComponentImporter$i = () => import("./calls-Bf_YiPH1.mjs");
const Route$j = createFileRoute("/calls")({
  // Rendered persistently by PersistentShell.
  component: lazyRouteComponent($$splitComponentImporter$i, "component")
});
const cache$1 = {
  userId: null,
  data: [],
  loadedAt: 0
};
const TTL = 60 * 1e3;
function formatWhen(iso) {
  const d = new Date(iso);
  const now = /* @__PURE__ */ new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return d.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  });
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short"
  });
}
function formatDuration(start, end) {
  if (!end) return null;
  const ms = new Date(end).getTime() - new Date(start).getTime();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1e3);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m} мин ${r} с` : `${r} с`;
}
function CallsPage() {
  const ok = useRequireAuth();
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = reactExports.useState(() => user && cache$1.userId === user.id ? cache$1.data : []);
  const deleteCall = async (id, e) => {
    e.stopPropagation();
    await supabase.from("calls").delete().eq("id", id);
    setItems((prev) => prev.filter((c) => c.id !== id));
    cache$1.data = cache$1.data.filter((c) => c.id !== id);
  };
  const load = reactExports.useCallback(async () => {
    if (!user) return;
    const {
      data: members
    } = await supabase.from("chat_members").select("chat_id").eq("user_id", user.id);
    const chatIds = (members ?? []).map((m) => m.chat_id);
    if (chatIds.length === 0) {
      setItems([]);
      return;
    }
    const {
      data: calls
    } = await supabase.from("calls").select("id, chat_id, started_by, status, created_at, ended_at").in("chat_id", chatIds).order("created_at", {
      ascending: false
    }).limit(100);
    const rows = calls ?? [];
    if (rows.length === 0) {
      setItems([]);
      return;
    }
    const chatSet = Array.from(new Set(rows.map((r) => r.chat_id)));
    const {
      data: chats
    } = await supabase.from("chats").select("id, name, is_group, kind").in("id", chatSet);
    const chatById = new Map((chats ?? []).map((c) => [c.id, c]));
    const dmChatIds = (chats ?? []).filter((c) => !c.is_group).map((c) => c.id);
    let peerByChat = /* @__PURE__ */ new Map();
    if (dmChatIds.length) {
      const {
        data: mem
      } = await supabase.from("chat_members").select("chat_id, user_id").in("chat_id", dmChatIds).neq("user_id", user.id);
      peerByChat = new Map((mem ?? []).map((m) => [m.chat_id, m.user_id]));
    }
    const peerIds = Array.from(new Set(Array.from(peerByChat.values())));
    let profById = /* @__PURE__ */ new Map();
    if (peerIds.length) {
      const {
        data: profs
      } = await supabase.from("profiles").select("id, username, display_name, avatar_url").in("id", peerIds);
      const signed = await Promise.all((profs ?? []).map(async (p) => {
        if (!p.avatar_url) return p;
        const {
          data: s
        } = await supabase.storage.from("avatars").createSignedUrl(p.avatar_url, 60 * 60);
        return {
          ...p,
          _signed: s?.signedUrl ?? null
        };
      }));
      profById = new Map(signed.map((p) => [p.id, p]));
    }
    const mapped = rows.map((r) => {
      const chat = chatById.get(r.chat_id);
      const peerId = peerByChat.get(r.chat_id) ?? null;
      const peer = peerId ? profById.get(peerId) : null;
      const title = chat?.is_group ? chat?.name ?? "Группа" : peer?.display_name || peer?.username || "Чат";
      return {
        ...r,
        isVideo: String(r.status).includes("video"),
        outgoing: r.started_by === user.id,
        title,
        avatarUrl: peer?._signed ?? null,
        peerId
      };
    });
    setItems(mapped);
    cache$1.userId = user.id;
    cache$1.data = mapped;
    cache$1.loadedAt = Date.now();
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    const fresh = cache$1.userId === user.id && Date.now() - cache$1.loadedAt < TTL;
    if (!fresh) load();
  }, [load, user]);
  reactExports.useEffect(() => {
    if (!user) return;
    const ch = supabase.channel(`calls-history:${user.id}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "calls"
    }, () => {
      load();
    }).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [user, load]);
  if (!ok) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl px-3 py-3 pb-24 sm:px-4 md:py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-pill mb-3 px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[17px] font-semibold tracking-tight text-gray-900", children: "Звонки" }) }),
    items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-card px-5 py-10 text-center text-sm text-gray-500", children: "История звонков пуста" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "tg-card divide-y divide-black/5 overflow-hidden", children: items.map((c) => {
      const dur = formatDuration(c.created_at, c.ended_at);
      const callBack = async (e, video) => {
        e.stopPropagation();
        if (!user) return;
        await supabase.from("calls").insert({
          chat_id: c.chat_id,
          started_by: user.id,
          status: video ? "ringing_video" : "ringing"
        });
        navigate({
          to: "/chats/$chatId",
          params: {
            chatId: c.chat_id
          }
        });
      };
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { onClick: () => navigate({
        to: "/chats/$chatId",
        params: {
          chatId: c.chat_id
        }
      }), className: "flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-black/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.title, url: c.avatarUrl, size: 44 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[15px] font-medium text-gray-900", children: c.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 flex items-center gap-1.5 text-[12px] text-gray-500", children: [
            c.outgoing ? /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOutgoing, { className: "size-3.5 text-emerald-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneIncoming, { className: "size-3.5 text-[#2AABEE]" }),
            c.isVideo && /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.outgoing ? "Исходящий" : "Входящий" }),
            dur && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "· ",
              dur
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-gray-400", children: formatWhen(c.created_at) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => void callBack(e, false), className: "grid size-8 place-items-center rounded-full text-[#2AABEE] hover:bg-[#2AABEE]/10", "aria-label": "Перезвонить", title: "Перезвонить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => void callBack(e, true), className: "grid size-8 place-items-center rounded-full text-[#2AABEE] hover:bg-[#2AABEE]/10", "aria-label": "Видеозвонок", title: "Видеозвонок", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => void deleteCall(c.id, e), className: "grid size-8 place-items-center rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500", "aria-label": "Удалить", title: "Удалить из истории", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }) })
          ] })
        ] })
      ] }, c.id);
    }) })
  ] }) }) });
}
function AvatarZoomable({
  url,
  name,
  size,
  online,
  className
}) {
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: (e) => {
          e.stopPropagation();
          setOpen(true);
        },
        className: className ?? "rounded-full transition-transform active:scale-95",
        "aria-label": "Открыть фото",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name, url, size, online })
      }
    ),
    open && typeof document !== "undefined" && reactDomExports.createPortal(
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/90 animate-fade-in",
          onClick: () => setOpen(false),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  setOpen(false);
                },
                className: "absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20",
                "aria-label": "Закрыть",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-[90vh] max-w-[90vw]", onClick: (e) => e.stopPropagation(), children: [
              url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: url,
                  alt: name ?? "Фото",
                  className: "max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl animate-scale-in",
                  draggable: false
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-scale-in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name, url: null, size: Math.min(window.innerWidth, window.innerHeight) * 0.7 }) }),
              name && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-center text-base font-medium text-white/90", children: name })
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
const STORAGE_KEY = "theme";
function getTheme() {
  if (typeof window === "undefined") return "light";
  const v = window.localStorage.getItem(STORAGE_KEY);
  return v === "dark" ? "dark" : "light";
}
function applyTheme(t) {
  if (typeof document === "undefined") return;
  const el = document.documentElement;
  el.classList.toggle("dark", t === "dark");
  el.classList.toggle("light", t === "light");
  try {
    window.localStorage.setItem(STORAGE_KEY, t);
  } catch {
  }
}
const $$splitComponentImporter$h = () => import("./settings-B9_basTG.mjs");
const Route$i = createFileRoute("/settings")({
  component: lazyRouteComponent($$splitComponentImporter$h, "component")
});
function SettingsPage() {
  const ok = useRequireAuth();
  const {
    user,
    logout,
    updateAvatar
  } = useAuth();
  const navigate = useNavigate();
  const fileRef = reactExports.useRef(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [pushEnabled, setPushEnabled] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setPushEnabled(isPushEnabled());
  }, []);
  const [soundOn, setSoundOn] = reactExports.useState(true);
  reactExports.useEffect(() => {
    setSoundOn(isSoundEnabled());
  }, []);
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playMessageTone();
  };
  const [theme, setTheme] = reactExports.useState("light");
  reactExports.useEffect(() => {
    setTheme(getTheme());
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  };
  const [installPrompt, setInstallPrompt] = reactExports.useState(null);
  const [installed, setInstalled] = reactExports.useState(false);
  const [showIosHint, setShowIosHint] = reactExports.useState(false);
  const downloadModal = useDownloadModal();
  const [micState, setMicState] = reactExports.useState("unknown");
  reactExports.useEffect(() => {
    let cancelled = false;
    const read = async () => {
      try {
        const perms = navigator.permissions;
        if (!perms?.query) {
          if (!cancelled) setMicState("unknown");
          return;
        }
        const status = await perms.query({
          name: "microphone"
        });
        if (cancelled) return;
        setMicState(status.state);
        status.onchange = () => setMicState(status.state);
      } catch {
        if (!cancelled) setMicState("unknown");
      }
    };
    void read();
    return () => {
      cancelled = true;
    };
  }, []);
  const toggleMic = async () => {
    if (micState === "granted") {
      toast.info("Чтобы отключить микрофон, нажмите на значок замка в адресной строке → Разрешения → Микрофон → Запретить.");
      return;
    }
    if (micState === "denied") {
      toast.error("Микрофон заблокирован. Разрешите его в настройках браузера: значок замка → Разрешения → Микрофон → Разрешить.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });
      stream.getTracks().forEach((t) => t.stop());
      setMicState("granted");
    } catch (e) {
      const err = e;
      if (err.name === "NotAllowedError") setMicState("denied");
    }
  };
  reactExports.useEffect(() => {
    const w = window;
    const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    setInstalled(standalone);
    if (w.__bipEvent) setInstallPrompt(w.__bipEvent);
    const onReady = () => {
      if (w.__bipEvent) setInstallPrompt(w.__bipEvent);
    };
    const onPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener("bip-ready", onReady);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("bip-ready", onReady);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  const installApp = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      const {
        outcome
      } = await installPrompt.userChoice;
      if (outcome === "accepted") setInstallPrompt(null);
      return;
    }
    setShowIosHint(true);
  };
  if (!ok) return null;
  const enablePush = async () => {
    if (!("Notification" in window)) {
      toast.error("Браузер не поддерживает уведомления");
      return;
    }
    if (pushEnabled) {
      setPushEnabledFlag(false);
      setPushEnabled(false);
      return;
    }
    const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (perm === "granted") {
      setPushEnabledFlag(true);
      setPushEnabled(true);
      if (user) await ensurePushSubscription(user.id);
      const reg = await getSWRegistration();
      try {
        if (reg) {
          await reg.showNotification("Уведомления включены", {
            body: "Вы будете получать новые сообщения",
            icon: "/icon-192.png",
            badge: "/badge-96.png"
          });
        } else {
          new Notification("Уведомления включены", {
            body: "Вы будете получать новые сообщения",
            icon: "/icon-192.png",
            badge: "/badge-96.png"
          });
        }
      } catch {
      }
    } else {
      toast.error("Разрешите уведомления в настройках браузера");
    }
  };
  const onPickAvatar = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const blob = await fileToCompressedBlob(file, 512, 0.85);
      await updateAvatar(new File([blob], "avatar.jpg", {
        type: "image/jpeg"
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось загрузить");
    } finally {
      setBusy(false);
    }
  };
  const removeAvatar = async () => {
    setBusy(true);
    setError(null);
    try {
      await updateAvatar(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось удалить");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { children: [
    downloadModal.open && /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadModal, { onClose: downloadModal.hide }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl px-3 py-3 pb-24 sm:px-4 md:py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-pill mb-4 px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[17px] font-semibold tracking-tight text-gray-900", children: "Настройки" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarZoomable, { name: user?.displayName, url: user?.avatarUrl, size: 64 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => fileRef.current?.click(), disabled: busy, className: "absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-[#2AABEE] text-white shadow-md hover:opacity-90 disabled:opacity-50", "aria-label": "Сменить аватар", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "size-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/png,image/jpeg,image/webp", className: "hidden", onChange: onPickAvatar })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-lg font-semibold text-gray-900", children: user?.displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-sm tg-muted", children: [
              "@",
              user?.username
            ] }),
            user?.avatarUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: removeAvatar, disabled: busy, className: "mt-1 inline-flex items-center gap-1 text-xs tg-muted hover:text-red-600 disabled:opacity-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3" }),
              " убрать аватар"
            ] })
          ] })
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs text-red-600", children: error }),
        busy && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs tg-muted", children: "Сохраняем…" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: theme === "dark" ? Moon : Sun, title: "Тема оформления", description: theme === "dark" ? "Сейчас включена тёмная тема." : "Сейчас включена светлая тема.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: toggleTheme, className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: theme === "dark" ? "Светлая" : "Тёмная" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: Bell, title: "Push-уведомления", description: "Через VAPID, без Google. Работает в РФ напрямую.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: enablePush, className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: pushEnabled ? "Включены" : "Включить" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: Volume2, title: "Звук сообщений", description: soundOn ? "Мягкий тон при входящих сообщениях." : "Звук выключен.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: toggleSound, className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: soundOn ? "Включён" : "Выключен" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-card p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-9 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/12 text-[#2AABEE]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: "Скачать приложение" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tg-muted", children: "Нативное приложение для iOS, macOS, Android, Windows" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: downloadModal.show, className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: "Выбрать платформу" }) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SettingsRow, { icon: Download, title: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          "PWA — установить как приложение",
          installed && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-emerald-500" }),
            "Установлено"
          ] })
        ] }), description: installed ? "Приложение уже установлено на это устройство." : "Добавить Голубя на главный экран как обычное приложение.", children: [
          !installed && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: installApp, className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: "Установить" }),
          showIosHint && !installed && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs tg-muted", children: [
            "На iPhone/iPad: нажмите ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Поделиться" }),
            " → ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "«На экран Домой»" }),
            "."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: Mic, title: "Микрофон", description: micState === "granted" ? "Разрешён. Голосовые сообщения работают." : micState === "denied" ? "Заблокирован. Голосовые сообщения недоступны." : micState === "prompt" ? "Разрешение не запрошено. Нажмите, чтобы включить." : "Браузер не сообщает статус. Нажмите, чтобы запросить доступ.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: toggleMic, className: "rounded-full bg-[#2AABEE] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90", children: micState === "granted" ? "Как отключить" : micState === "denied" ? "Как разрешить" : "Включить" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings/security", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: Shield, title: "Безопасность", description: "Смена пароля, ключи E2E-чатов, выход со всех устройств." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings/blocked", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: ShieldOff, title: "Заблокированные", description: "Список заблокированных пользователей." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings/folders", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: FolderTree, title: "Папки чатов", description: "Группируйте чаты по папкам для быстрого доступа." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsRow, { icon: Globe, title: "Язык", description: "Русский" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        logout();
        navigate({
          to: "/auth"
        });
      }, className: "tg-card mt-4 flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-black/[0.03]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
        " Выйти из аккаунта"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-xs text-white", children: "Голубь · v.1.0" })
    ] }) })
  ] });
}
function SettingsRow({
  icon: Icon2,
  title,
  description,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-card p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-9 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/12 text-[#2AABEE]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: "size-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tg-muted", children: description }),
      children && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children })
    ] })
  ] }) });
}
const deleteOwnAccount = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("0cb0fe0bc06c6ff906981c1c4e97a4d2ec1dd1d28522ecffbdc7516cad9ac17c"));
const changeUsername = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(createSsrRpc("dd7a29dab79616a5d2a47c98769088e3300ed6f7c90cfd856cfe7b4148bd0ce8"));
const $$splitComponentImporter$g = () => import("./profile-BN3psU7g.mjs");
const Route$h = createFileRoute("/profile")({
  component: lazyRouteComponent($$splitComponentImporter$g, "component")
});
function ProfilePage() {
  const ok = useRequireAuth();
  const {
    user,
    logout,
    updateAvatar,
    _setUser
  } = useAuth();
  const navigate = useNavigate();
  const fileRef = reactExports.useRef(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [editingName, setEditingName] = reactExports.useState(false);
  const [nameDraft, setNameDraft] = reactExports.useState("");
  const [nameError, setNameError] = reactExports.useState(null);
  const [editingUsername, setEditingUsername] = reactExports.useState(false);
  const [usernameDraft, setUsernameDraft] = reactExports.useState("");
  const [usernameError, setUsernameError] = reactExports.useState(null);
  if (!ok) return null;
  const onPickAvatar = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const blob = await fileToCompressedBlob(file, 512, 0.85);
      await updateAvatar(new File([blob], "avatar.jpg", {
        type: "image/jpeg"
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось загрузить");
    } finally {
      setBusy(false);
    }
  };
  const removeAvatar = async () => {
    setBusy(true);
    setError(null);
    try {
      await updateAvatar(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось удалить");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl px-3 py-3 pb-24 sm:px-4 md:py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-pill mb-4 px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[17px] font-semibold tracking-tight text-gray-900", children: "Профиль" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 flex flex-col items-center gap-3 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarZoomable, { name: user?.displayName, url: user?.avatarUrl, size: 112 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => fileRef.current?.click(), disabled: busy, className: "absolute -bottom-1 -right-1 flex size-9 items-center justify-center rounded-full bg-[#2AABEE] text-white shadow-md hover:opacity-90 disabled:opacity-50", "aria-label": "Сменить аватар", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/png,image/jpeg,image/webp", className: "hidden", onChange: onPickAvatar })
      ] }),
      user?.avatarUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: removeAvatar, disabled: busy, className: "inline-flex items-center gap-1 text-xs tg-muted hover:text-red-600 disabled:opacity-50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3" }),
        " убрать аватар"
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-600", children: error })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase tracking-wide tg-muted", children: "Отображаемое имя" }),
      editingName ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
        e.preventDefault();
        if (!user) return;
        const v = nameDraft.trim();
        if (v.length < 1 || v.length > 64) {
          setNameError("От 1 до 64 символов");
          return;
        }
        setBusy(true);
        setNameError(null);
        const {
          error: upErr
        } = await supabase.from("profiles").update({
          display_name: v
        }).eq("id", user.id);
        setBusy(false);
        if (upErr) {
          setNameError(upErr.message);
          return;
        }
        _setUser({
          ...user,
          displayName: v
        });
        setEditingName(false);
      }, className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, value: nameDraft, maxLength: 64, onChange: (e) => setNameDraft(e.target.value), className: "flex-1 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none focus:border-[#2AABEE]", placeholder: "Ваше имя" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "flex size-8 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-50", "aria-label": "Сохранить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setEditingName(false);
          setNameError(null);
        }, className: "flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setNameDraft(user?.displayName ?? "");
        setEditingName(true);
        setNameError(null);
      }, className: "flex w-full items-center justify-between text-left text-sm text-gray-900 hover:opacity-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: user?.displayName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5 tg-muted" })
      ] }),
      nameError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-600", children: nameError }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs tg-muted", children: "Видно всем. Можно писать на любом языке." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase tracking-wide tg-muted", children: "Логин (никнейм)" }),
      editingUsername ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
        e.preventDefault();
        if (!user) return;
        const v = usernameDraft.trim().toLowerCase().replace(/^@/, "");
        if (!/^[a-z0-9_]{3,32}$/.test(v)) {
          setUsernameError("3–32 символа: a–z, 0–9, _");
          return;
        }
        if (v === user.username) {
          setEditingUsername(false);
          return;
        }
        setBusy(true);
        setUsernameError(null);
        try {
          const res = await changeUsername({
            data: {
              username: v
            }
          });
          _setUser({
            ...user,
            username: res.username
          });
          setEditingUsername(false);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          if (msg.includes("USERNAME_TAKEN")) setUsernameError("Логин уже занят");
          else if (msg.includes("INVALID_USERNAME")) setUsernameError("3–32 символа: a–z, 0–9, _");
          else setUsernameError(msg);
        } finally {
          setBusy(false);
        }
      }, className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm tg-muted shrink-0", children: "@" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, value: usernameDraft, maxLength: 32, onChange: (e) => setUsernameDraft(e.target.value.replace(/[^a-zA-Z0-9_]/g, "").toLowerCase()), className: "flex-1 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none focus:border-[#2AABEE]", placeholder: "username" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "flex size-8 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-50", "aria-label": "Сохранить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setEditingUsername(false);
          setUsernameError(null);
        }, className: "flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setUsernameDraft(user?.username ?? "");
        setEditingUsername(true);
        setUsernameError(null);
      }, className: "flex w-full items-center justify-between text-left text-sm text-gray-900 hover:opacity-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "@",
          user?.username
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5 tg-muted" })
      ] }),
      usernameError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-600", children: usernameError }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs tg-muted", children: "Используется для входа и поиска. Только латиница, цифры, _" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
      logout();
      navigate({
        to: "/auth"
      });
    }, className: "tg-card mb-3 flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-black/[0.03]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
      " Выйти из аккаунта"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: async () => {
      if (!window.confirm("Удалить профиль? Это действие необратимо: все ваши данные будут удалены.")) return;
      if (!window.confirm("Точно удалить? Восстановить аккаунт будет невозможно.")) return;
      try {
        await deleteOwnAccount();
        await supabase.auth.signOut();
        logout();
        navigate({
          to: "/auth"
        });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Не удалось удалить профиль");
      }
    }, className: "tg-card flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }),
      " Удалить профиль"
    ] })
  ] }) }) });
}
function createRinger() {
  let stopped = false;
  let timeout = null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return { stop: () => {
  } };
  const ac = new AC();
  const playBeep = () => {
    if (stopped) return;
    try {
      if (ac.state === "suspended") void ac.resume();
      const t = ac.currentTime;
      const freqs = [880, 1100, 880, 1100];
      freqs.forEach((freq, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = t + i * 0.18;
        gain.gain.setValueAtTime(1e-4, start);
        gain.gain.linearRampToValueAtTime(0.25, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.16);
        osc.connect(gain).connect(ac.destination);
        osc.start(start);
        osc.stop(start + 0.18);
      });
      timeout = setTimeout(() => {
        if (!stopped) playBeep();
      }, 2e3);
    } catch {
    }
  };
  playBeep();
  return {
    stop: () => {
      stopped = true;
      if (timeout) clearTimeout(timeout);
      try {
        void ac.close();
      } catch {
      }
    }
  };
}
function IncomingCallWatcher() {
  const { user } = useAuth();
  const [incoming, setIncoming] = reactExports.useState(null);
  const [active, setActive] = reactExports.useState(null);
  const [chatIds, setChatIds] = reactExports.useState([]);
  const ringerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("chat_members").select("chat_id").eq("user_id", user.id);
      if (!cancelled) setChatIds((data ?? []).map((r) => r.chat_id));
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);
  reactExports.useEffect(() => {
    if (!user || chatIds.length === 0) return;
    const ch = supabase.channel(`incoming-calls:${user.id}`).on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "calls" },
      async (payload) => {
        const row = payload.new;
        if (!chatIds.includes(row.chat_id)) return;
        if (row.started_by === user.id) return;
        if (String(row.status) === "ended") return;
        const ageMs = Date.now() - new Date(row.created_at).getTime();
        if (ageMs > 6e4) return;
        const { data: prof } = await supabase.from("profiles").select("display_name, username").eq("id", row.started_by).maybeSingle();
        setIncoming({
          call_id: row.id,
          chat_id: row.chat_id,
          started_by: row.started_by,
          caller_name: prof?.display_name || prof?.username || "Кто-то",
          video: String(row.status).includes("video")
        });
      }
    ).on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "calls" },
      (payload) => {
        const row = payload.new;
        if (row.status === "ended") {
          setIncoming((cur) => cur?.call_id === row.id ? null : cur);
        }
      }
    ).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [user, chatIds]);
  reactExports.useEffect(() => {
    if (incoming) {
      ringerRef.current?.stop();
      ringerRef.current = createRinger();
    } else {
      ringerRef.current?.stop();
      ringerRef.current = null;
    }
    return () => {
      ringerRef.current?.stop();
    };
  }, [incoming]);
  reactExports.useEffect(() => {
    if (!incoming) return;
    const t = window.setTimeout(() => {
      void supabase.from("calls").update({ status: "ended", ended_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", incoming.call_id);
      setIncoming(null);
    }, 45e3);
    return () => window.clearTimeout(t);
  }, [incoming]);
  const accept = () => {
    if (!incoming) return;
    setActive({ chatId: incoming.chat_id, callId: incoming.call_id, video: incoming.video });
    setIncoming(null);
  };
  const decline = async () => {
    if (!incoming) return;
    await supabase.from("calls").update({ status: "ended", ended_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", incoming.call_id);
    setIncoming(null);
  };
  const endActive = async () => {
    if (active) {
      await supabase.from("calls").update({ status: "ended", ended_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", active.callId);
    }
    setActive(null);
  };
  if (!user) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    incoming && !active && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[210] grid place-items-center bg-black/60 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[min(360px,90vw)] rounded-3xl bg-white p-6 text-center shadow-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-3 grid size-16 place-items-center rounded-full bg-[#2AABEE]/10 text-[#2AABEE]", children: incoming.video ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-7" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-7" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-medium", children: [
        incoming.caller_name,
        " звонит…"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-gray-500", children: incoming.video ? "Видеозвонок" : "Аудиозвонок" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center justify-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => void decline(),
            className: "grid size-14 place-items-center rounded-full bg-red-500 text-white shadow-lg hover:bg-red-600",
            "aria-label": "Отклонить",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-6" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: accept,
            className: "grid size-14 place-items-center rounded-full bg-emerald-500 text-white shadow-lg hover:bg-emerald-600",
            "aria-label": "Принять",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-6" })
          }
        )
      ] })
    ] }) }),
    active && /* @__PURE__ */ jsxRuntimeExports.jsx(
      CallRoom,
      {
        chatId: active.chatId,
        callId: active.callId,
        video: active.video,
        onClose: () => void endActive()
      }
    )
  ] });
}
const CHAT_ID_RE = /^\/chats\/([0-9a-fA-F-]{36})$/;
function pathToTab(pathname) {
  if (pathname === "/chats" || pathname === "/chats/" || CHAT_ID_RE.test(pathname)) return "chats";
  if (pathname === "/contacts" || pathname === "/contacts/") return "contacts";
  if (pathname === "/calls" || pathname === "/calls/") return "calls";
  if (pathname === "/settings" || pathname === "/settings/") return "settings";
  if (pathname === "/profile" || pathname === "/profile/") return "profile";
  return null;
}
function PersistentShell() {
  const { user } = useAuth();
  const location = useRouterState({ select: (s) => s.location });
  const pathname = location.pathname;
  const active = pathToTab(pathname);
  const activeChatId = CHAT_ID_RE.exec(pathname)?.[1] ?? null;
  const [mounted, setMounted] = reactExports.useState({
    chats: false,
    contacts: false,
    calls: false,
    settings: false,
    profile: false
  });
  const [retainedChatIds, setRetainedChatIds] = reactExports.useState([]);
  const mountedRef = reactExports.useRef(mounted);
  mountedRef.current = mounted;
  reactExports.useEffect(() => {
    if (!user || !active) return;
    if (!mountedRef.current[active]) {
      setMounted((m) => ({ ...m, [active]: true }));
    }
  }, [active, user]);
  reactExports.useEffect(() => {
    if (!user) {
      setMounted({ chats: false, contacts: false, calls: false, settings: false, profile: false });
      setRetainedChatIds([]);
    }
  }, [user]);
  reactExports.useEffect(() => {
    if (!user || !activeChatId) return;
    setRetainedChatIds((ids) => [activeChatId, ...ids.filter((id) => id !== activeChatId)].slice(0, 5));
  }, [activeChatId, user]);
  if (!user) return null;
  const shown = (tab) => active === tab;
  const shouldRender = (tab) => mounted[tab] || shown(tab);
  const visibleChatIds = activeChatId && !retainedChatIds.includes(activeChatId) ? [activeChatId, ...retainedChatIds].slice(0, 5) : retainedChatIds;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    shouldRender("chats") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: shown("chats") ? "contents" : "none" }, "aria-hidden": !shown("chats"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChatsLayout,
      {
        chatPane: activeChatId ? visibleChatIds.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: id === activeChatId ? "contents" : "hidden", "aria-hidden": id !== activeChatId, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChatRoomScreen, { chatId: id, active: id === activeChatId }) }, id)) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-chat-bg flex h-full flex-col items-center justify-center px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-card/80 px-5 py-2 text-sm text-muted-foreground shadow-sm", children: "Выберите чат, чтобы начать общение" }) })
      }
    ) }),
    shouldRender("contacts") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: shown("contacts") ? "contents" : "none" }, "aria-hidden": !shown("contacts"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContactsPage, {}) }),
    shouldRender("calls") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: shown("calls") ? "contents" : "none" }, "aria-hidden": !shown("calls"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(CallsPage, {}) }),
    shouldRender("settings") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: shown("settings") ? "contents" : "none" }, "aria-hidden": !shown("settings"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsPage, {}) }),
    shouldRender("profile") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: shown("profile") ? "contents" : "none" }, "aria-hidden": !shown("profile"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfilePage, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(IncomingCallWatcher, {})
  ] });
}
function useIsShellPath() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return pathToTab(pathname) !== null;
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$g = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, viewport-fit=cover, interactive-widget=resizes-content" },
      { name: "theme-color", content: "#1E88E5" },
      { name: "theme-color", media: "(prefers-color-scheme: light)", content: "#4FC3F7" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { title: "Голубь — мессенджер" },
      { name: "description", content: "Безопасный мессенджер «Голубь». Работает в РФ без VPN. PWA + push." },
      { property: "og:title", content: "Голубь — мессенджер" },
      { property: "og:description", content: "Безопасный мессенджер «Голубь». Работает в РФ без VPN. PWA + push." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Голубь — мессенджер" },
      { name: "twitter:description", content: "Безопасный мессенджер «Голубь». Работает в РФ без VPN. PWA + push." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/995749ab-048f-4e42-b188-77db482df639" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/995749ab-048f-4e42-b188-77db482df639" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "ru", className: "light", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "script",
        {
          dangerouslySetInnerHTML: {
            __html: "(function(){try{var t=localStorage.getItem('theme');var e=document.documentElement;if(t==='dark'){e.classList.remove('light');e.classList.add('dark');}else{e.classList.remove('dark');e.classList.add('light');}}catch(e){var d=document.documentElement;d.classList.add('light');}})();window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__bipEvent=e;window.dispatchEvent(new CustomEvent('bip-ready'));});"
          }
        }
      ),
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$g.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationsBridge, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ShellOrOutlet, {})
  ] });
}
function ShellOrOutlet() {
  const onShellPath = useIsShellPath();
  const user = useAuth((s) => s.user);
  const initializing = useAuth((s) => s.initializing);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PersistentShell, {}),
    (!onShellPath || !user && !initializing) && /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {})
  ] });
}
function NotificationsBridge() {
  useGlobalNotifications();
  usePresenceHeartbeat();
  return null;
}
const $$splitComponentImporter$f = () => import("./download-BbUfrH08.mjs");
const Route$f = createFileRoute("/download")({
  component: lazyRouteComponent($$splitComponentImporter$f, "component")
});
const $$splitComponentImporter$e = () => import("./auth-nKY60QAL.mjs");
const Route$e = createFileRoute("/auth")({
  component: lazyRouteComponent($$splitComponentImporter$e, "component"),
  head: () => ({
    meta: [{
      title: "Голубь — вход"
    }, {
      name: "description",
      content: "Анонимный мессенджер Голубь. Только nickname и пароль."
    }]
  })
});
const $$splitComponentImporter$d = () => import("./index-BZADd1UC.mjs");
const Route$d = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./meet.index-DSBnF7Xk.mjs");
const Route$c = createFileRoute("/meet/")({
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./chats.index-CdiXOrdP.mjs");
const Route$b = createFileRoute("/chats/")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./u._username-v4PzK1bq.mjs");
const Route$a = createFileRoute("/u/$username")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./settings_.security-5Ahtvu9k.mjs");
const Route$9 = createFileRoute("/settings_/security")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./settings_.folders-DruXmAi1.mjs");
const Route$8 = createFileRoute("/settings_/folders")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./settings_.blocked-bgNb3B83.mjs");
const Route$7 = createFileRoute("/settings_/blocked")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./meet._roomId-CHuoQSIo.mjs");
const Route$6 = createFileRoute("/meet/$roomId")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./join._slug-DeFakQ0d.mjs");
const Route$5 = createFileRoute("/join/$slug")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./chats.new-group-BtVvonUp.mjs");
const Route$4 = createFileRoute("/chats/new-group")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./chats.new-channel-CorJUHyQ.mjs");
const Route$3 = createFileRoute("/chats/new-channel")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./chats.discover-Bo5TjiEW.mjs");
const Route$2 = createFileRoute("/chats/discover")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./join.t._token-BnzkvCDC.mjs");
const Route$1 = createFileRoute("/join/t/$token")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./chats.settings._chatId-Bfw0zkRE.mjs");
const Route = createFileRoute("/chats/settings/$chatId")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SettingsRoute = Route$i.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => Route$g
});
const ProfileRoute = Route$h.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => Route$g
});
const DownloadRoute = Route$f.update({
  id: "/download",
  path: "/download",
  getParentRoute: () => Route$g
});
const ContactsRoute = Route$k.update({
  id: "/contacts",
  path: "/contacts",
  getParentRoute: () => Route$g
});
const ChatsRoute = Route$m.update({
  id: "/chats",
  path: "/chats",
  getParentRoute: () => Route$g
});
const CallsRoute = Route$j.update({
  id: "/calls",
  path: "/calls",
  getParentRoute: () => Route$g
});
const AuthRoute = Route$e.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$g
});
const IndexRoute = Route$d.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$g
});
const MeetIndexRoute = Route$c.update({
  id: "/meet/",
  path: "/meet/",
  getParentRoute: () => Route$g
});
const ChatsIndexRoute = Route$b.update({
  id: "/",
  path: "/",
  getParentRoute: () => ChatsRoute
});
const UUsernameRoute = Route$a.update({
  id: "/u/$username",
  path: "/u/$username",
  getParentRoute: () => Route$g
});
const SettingsSecurityRoute = Route$9.update({
  id: "/settings_/security",
  path: "/settings/security",
  getParentRoute: () => Route$g
});
const SettingsFoldersRoute = Route$8.update({
  id: "/settings_/folders",
  path: "/settings/folders",
  getParentRoute: () => Route$g
});
const SettingsBlockedRoute = Route$7.update({
  id: "/settings_/blocked",
  path: "/settings/blocked",
  getParentRoute: () => Route$g
});
const MeetRoomIdRoute = Route$6.update({
  id: "/meet/$roomId",
  path: "/meet/$roomId",
  getParentRoute: () => Route$g
});
const JoinSlugRoute = Route$5.update({
  id: "/join/$slug",
  path: "/join/$slug",
  getParentRoute: () => Route$g
});
const ChatsNewGroupRoute = Route$4.update({
  id: "/new-group",
  path: "/new-group",
  getParentRoute: () => ChatsRoute
});
const ChatsNewChannelRoute = Route$3.update({
  id: "/new-channel",
  path: "/new-channel",
  getParentRoute: () => ChatsRoute
});
const ChatsDiscoverRoute = Route$2.update({
  id: "/discover",
  path: "/discover",
  getParentRoute: () => ChatsRoute
});
const ChatsChatIdRoute = Route$l.update({
  id: "/$chatId",
  path: "/$chatId",
  getParentRoute: () => ChatsRoute
});
const JoinTTokenRoute = Route$1.update({
  id: "/join/t/$token",
  path: "/join/t/$token",
  getParentRoute: () => Route$g
});
const ChatsSettingsChatIdRoute = Route.update({
  id: "/settings/$chatId",
  path: "/settings/$chatId",
  getParentRoute: () => ChatsRoute
});
const ChatsRouteChildren = {
  ChatsChatIdRoute,
  ChatsDiscoverRoute,
  ChatsNewChannelRoute,
  ChatsNewGroupRoute,
  ChatsIndexRoute,
  ChatsSettingsChatIdRoute
};
const ChatsRouteWithChildren = ChatsRoute._addFileChildren(ChatsRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AuthRoute,
  CallsRoute,
  ChatsRoute: ChatsRouteWithChildren,
  ContactsRoute,
  DownloadRoute,
  ProfileRoute,
  SettingsRoute,
  JoinSlugRoute,
  MeetRoomIdRoute,
  SettingsBlockedRoute,
  SettingsFoldersRoute,
  SettingsSecurityRoute,
  UUsernameRoute,
  MeetIndexRoute,
  JoinTTokenRoute
};
const routeTree = Route$g._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadDelay: 50,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$l as $,
  AppShell as A,
  decryptMessage as B,
  markChatRead as C,
  DownloadModal as D,
  VoiceRoom as E,
  CallRoom as F,
  isOnline as G,
  formatLastSeen as H,
  SelectTrigger as I,
  SelectContent as J,
  SelectItem as K,
  isEncryptedAttachmentType as L,
  originalMimeFromEncryptedType as M,
  MessageAlbum as N,
  MessageAudio as O,
  PollComposer as P,
  MessageVideoNote as Q,
  Route$a as R,
  Select as S,
  PollCard as T,
  UserAvatar as U,
  VideoNoteRecorder as V,
  Linkified as W,
  TwEmoji as X,
  CHAT_EMOJIS as Y,
  VoiceWave as Z,
  PostComments as _,
  useAuth as a,
  encryptBlob as a0,
  encryptMessage as a1,
  markEncryptedType as a2,
  setSecretKey as a3,
  Route$1 as a4,
  Route as a5,
  router as a6,
  isSoundEnabled as b,
  useDownloadModal as c,
  AvatarZoomable as d,
  applyTheme as e,
  fileToCompressedBlob as f,
  getTheme as g,
  ensurePushSubscription as h,
  isPushEnabled as i,
  getSWRegistration as j,
  setSoundEnabled as k,
  changeUsername as l,
  deleteOwnAccount as m,
  getAvatarSignedUrl as n,
  isPhoneLike as o,
  playMessageTone as p,
  normalizePhone as q,
  cn as r,
  setPushEnabledFlag as s,
  invalidateContactsCache as t,
  useRequireAuth as u,
  Route$6 as v,
  Route$5 as w,
  useSidebar as x,
  getSecretKey as y,
  isEncrypted as z
};
