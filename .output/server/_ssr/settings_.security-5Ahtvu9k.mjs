import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, A as AppShell } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, aw as KeyRound, as as ShieldCheck, T as Trash2, L as LogOut } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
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
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
const PREFIX = "golub.secret.";
function SecurityPage() {
  const ok = useRequireAuth();
  const [oldPw, setOldPw] = reactExports.useState("");
  const [newPw, setNewPw] = reactExports.useState("");
  const [pwBusy, setPwBusy] = reactExports.useState(false);
  const [pwMsg, setPwMsg] = reactExports.useState(null);
  const [secretKeys, setSecretKeys] = reactExports.useState([]);
  const [chatNames, setChatNames] = reactExports.useState({});
  const loadKeys = async () => {
    const ids = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(PREFIX)) ids.push(k.slice(PREFIX.length));
      }
    } catch {
    }
    setSecretKeys(ids);
    if (ids.length > 0) {
      const {
        data
      } = await supabase.from("chats").select("id, name").in("id", ids);
      const map = {};
      for (const r of data ?? []) map[r.id] = r.name ?? "Секретный чат";
      setChatNames(map);
    } else {
      setChatNames({});
    }
  };
  reactExports.useEffect(() => {
    if (ok) void loadKeys();
  }, [ok]);
  const changePassword = async (e) => {
    e.preventDefault();
    setPwMsg(null);
    if (newPw.length < 6) {
      setPwMsg({
        kind: "err",
        text: "Минимум 6 символов"
      });
      return;
    }
    setPwBusy(true);
    const {
      data: u
    } = await supabase.auth.getUser();
    const email = u.user?.email;
    if (!email) {
      setPwMsg({
        kind: "err",
        text: "Сессия не найдена"
      });
      setPwBusy(false);
      return;
    }
    const {
      error: signErr
    } = await supabase.auth.signInWithPassword({
      email,
      password: oldPw
    });
    if (signErr) {
      setPwMsg({
        kind: "err",
        text: "Текущий пароль неверный"
      });
      setPwBusy(false);
      return;
    }
    const {
      error
    } = await supabase.auth.updateUser({
      password: newPw
    });
    setPwBusy(false);
    if (error) {
      setPwMsg({
        kind: "err",
        text: error.message
      });
      return;
    }
    setOldPw("");
    setNewPw("");
    setPwMsg({
      kind: "ok",
      text: "Пароль изменён"
    });
  };
  const clearKey = (id) => {
    try {
      localStorage.removeItem(PREFIX + id);
    } catch {
    }
    void loadKeys();
  };
  const clearAllKeys = () => {
    if (!window.confirm("Удалить все ключи секретных чатов с этого устройства?")) return;
    for (const id of secretKeys) {
      try {
        localStorage.removeItem(PREFIX + id);
      } catch {
      }
    }
    void loadKeys();
  };
  const signOutEverywhere = async () => {
    if (!window.confirm("Выйти со всех устройств? Везде потребуется ввести пароль заново.")) return;
    await supabase.auth.signOut({
      scope: "global"
    });
    window.location.href = "/auth";
  };
  if (!ok) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-4 pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings", className: "rounded-full p-2 text-white/80 hover:bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white", children: "Безопасность" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: changePassword, className: "tg-card mb-4 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "size-4" }),
        " Смена пароля"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "current-password", placeholder: "Текущий пароль", value: oldPw, onChange: (e) => setOldPw(e.target.value), className: "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE] dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "new-password", placeholder: "Новый пароль (≥ 6 символов)", value: newPw, onChange: (e) => setNewPw(e.target.value), className: "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE] dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40" }),
        pwMsg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-xs ${pwMsg.kind === "ok" ? "text-emerald-600" : "text-red-600"}`, children: pwMsg.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: pwBusy || !oldPw || !newPw, className: "rounded-lg bg-[#2AABEE] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50", children: pwBusy ? "Сохраняем…" : "Сменить пароль" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-4 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "size-4 text-emerald-600" }),
        " E2E-шифрование"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs tg-muted", children: [
        "В ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "секретных чатах" }),
        " сообщения шифруются на этом устройстве вашим паролем-фразой. Сервер хранит только шифротекст, ключи никуда не уходят. Если очистить ключ — расшифровать историю на этом устройстве будет нельзя."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tg-muted", children: [
          "Ключей на устройстве: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-gray-900 dark:text-white", children: secretKeys.length })
        ] }),
        secretKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: clearAllKeys, className: "inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 dark:bg-red-500/15 dark:hover:bg-red-500/25", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }),
          " Очистить все"
        ] })
      ] }),
      secretKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 divide-y divide-gray-100 rounded-lg border border-gray-100 dark:divide-white/10 dark:border-white/10", children: secretKeys.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between px-3 py-2 text-sm text-gray-900 dark:text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: chatNames[id] ?? id.slice(0, 8) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => clearKey(id), className: "rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10", title: "Удалить ключ", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-red-500" }) })
      ] }, id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-4 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
        " Сессии"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tg-muted", children: "Не помните, где входили? Выйдите со всех устройств сразу — текущая сессия тоже завершится." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: signOutEverywhere, className: "mt-3 inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 dark:bg-red-500/15 dark:hover:bg-red-500/25", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-3.5" }),
        " Выйти со всех устройств"
      ] })
    ] })
  ] }) }) });
}
export {
  SecurityPage as component
};
