import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useRequireAuth, a as useAuth, i as isPushEnabled, b as isSoundEnabled, g as getTheme, c as useDownloadModal, A as AppShell, D as DownloadModal, d as AvatarZoomable, f as fileToCompressedBlob, e as applyTheme, s as setPushEnabledFlag, h as ensurePushSubscription, j as getSWRegistration, k as setSoundEnabled, p as playMessageTone } from "./router-NWoZrsSi.mjs";
import "../_libs/seroval.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { W as Camera, T as Trash2, Y as Moon, Z as Sun, _ as Bell, $ as Volume2, a0 as Download, i as Mic, a1 as Shield, a2 as ShieldOff, a3 as FolderTree, a4 as Globe, L as LogOut } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./client-UuWEQ51_.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./server-BxM8FKMU.mjs";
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
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/livekit__components-react.mjs";
import "./auth-middleware-Ciruj-I1.mjs";
import "./createMiddleware-BvN2ghIY.mjs";
import "../_libs/radix-ui__react-select.mjs";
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
import "../_libs/react-virtuoso.mjs";
import "../_libs/zustand.mjs";
import "../_libs/zod.mjs";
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
  icon: Icon,
  title,
  description,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-card p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-9 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/12 text-[#2AABEE]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tg-muted", children: description }),
      children && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children })
    ] })
  ] }) });
}
const SplitComponent = () => null;
export {
  SettingsPage,
  SplitComponent as component
};
