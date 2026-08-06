import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a9 as Apple, ab as Monitor, aa as Smartphone, ar as Chromium, a0 as Download } from "../_libs/lucide-react.mjs";
function detectPlatform() {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/macintosh|mac os x/i.test(ua)) return "mac";
  if (/windows/i.test(ua)) return "windows";
  return "unknown";
}
const RELEASES_BASE = "https://golyb.fun/download";
const DOWNLOADS = {
  android: {
    label: "Скачать APK",
    url: `${RELEASES_BASE}/golub-latest.apk`,
    icon: Smartphone,
    hint: "Установи вручную — не нужен Play Market"
  },
  windows: {
    label: "Скачать для Windows",
    url: `${RELEASES_BASE}/golub-setup.exe`,
    portableUrl: `${RELEASES_BASE}/golub-portable.exe`,
    icon: Monitor,
    hint: "Установщик .exe, Windows 10/11"
  },
  mac: {
    label: "Скачать для macOS",
    url: `${RELEASES_BASE}/golub.dmg`,
    icon: Apple,
    hint: "Образ .dmg, macOS 12+"
  }
};
function IosPwaGuide() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 max-w-sm w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Apple, { className: "w-6 h-6 text-blue-400" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground", children: "Голубь на iPhone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Установка через Safari" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "App Store не нужен — добавь как приложение прямо с сайта:" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-3", children: [{
      n: "1",
      text: "Открой golyb.fun в Safari (не Chrome!)"
    }, {
      n: "2",
      text: "Нажми кнопку «Поделиться» (квадрат со стрелкой вверх)"
    }, {
      n: "3",
      text: "«Добавить на экран Домой»"
    }, {
      n: "4",
      text: "Нажми «Добавить» — иконка появится на рабочем столе"
    }].map(({
      n,
      text
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5", children: n }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: text })
    ] }, n)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 rounded-xl bg-amber-500/10 border border-amber-500/20 p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400", children: "Работает на iOS 16.4+. Звонки, уведомления, чаты — всё как в нативном приложении." }) })
  ] });
}
function DownloadCard({
  platform
}) {
  const d = DOWNLOADS[platform];
  const Icon = d.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 max-w-sm w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground", children: "Голубь" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: d.hint })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.url, className: "flex items-center justify-center gap-2 w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
      d.label
    ] }),
    "portableUrl" in d && d.portableUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.portableUrl, className: "mt-2 flex items-center justify-center gap-2 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground hover:bg-accent transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
      "Portable (без установки)"
    ] })
  ] });
}
function AllDownloads() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg", children: ["android", "windows", "mac"].map((p) => {
    const d = DOWNLOADS[p];
    const Icon = d.icon;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.url, className: "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 hover:bg-accent transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-muted-foreground flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: d.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: d.hint })
        ] })
      ] }),
      "portableUrl" in d && d.portableUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.portableUrl, className: "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-2.5 hover:bg-accent transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-muted-foreground flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: "Portable (.exe)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Без установки, запуск сразу" })
        ] })
      ] })
    ] }, p);
  }) });
}
function DownloadPage() {
  const [platform, setPlatform] = reactExports.useState("unknown");
  reactExports.useEffect(() => {
    setPlatform(detectPlatform());
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-dvh bg-background flex flex-col items-center justify-center px-4 py-12 gap-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/icon-512.png", alt: "Голубь", width: 72, height: 72, className: "rounded-2xl shadow-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Голубь" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center max-w-xs", children: "Мессенджер, который работает в России без VPN" })
    ] }),
    platform === "ios" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IosPwaGuide, {}) : platform !== "unknown" && platform in DOWNLOADS ? /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadCard, { platform }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Определяем устройство..." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Все платформы" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AllDownloads, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "/", className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chromium, { className: "w-4 h-4" }),
      "Открыть в браузере"
    ] })
  ] });
}
export {
  DownloadPage as component
};
