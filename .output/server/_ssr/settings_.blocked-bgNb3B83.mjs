import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, A as AppShell, U as UserAvatar } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, s as UserPlus, a2 as ShieldOff } from "../_libs/lucide-react.mjs";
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
function BlockedPage() {
  const ok = useRequireAuth();
  const [list, setList] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [adding, setAdding] = reactExports.useState(false);
  const [username, setUsername] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const load = async () => {
    setLoading(true);
    const {
      data: rows
    } = await supabase.from("blocked_users").select("blocked_id, created_at").order("created_at", {
      ascending: false
    });
    const ids = (rows ?? []).map((r) => r.blocked_id);
    let profiles = {};
    if (ids.length > 0) {
      const {
        data: ps
      } = await supabase.from("profiles").select("id, username, display_name, avatar_url").in("id", ids);
      profiles = Object.fromEntries((ps ?? []).map((p) => [p.id, {
        username: p.username,
        display_name: p.display_name,
        avatar_url: p.avatar_url
      }]));
    }
    setList((rows ?? []).map((r) => ({
      blocked_id: r.blocked_id,
      created_at: r.created_at,
      profile: profiles[r.blocked_id] ?? null
    })));
    setLoading(false);
  };
  reactExports.useEffect(() => {
    void load();
  }, []);
  if (!ok) return null;
  const block = async () => {
    setError(null);
    const u = username.trim().replace(/^@/, "");
    if (!u) return;
    const {
      error: err
    } = await supabase.rpc("block_user", {
      _target_username: u
    });
    if (err) {
      setError(err.message.includes("USER_NOT_FOUND") ? "Пользователь не найден" : err.message);
      return;
    }
    setUsername("");
    setAdding(false);
    void load();
  };
  const unblock = async (id) => {
    await supabase.rpc("unblock_user", {
      _target_id: id
    });
    void load();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { hideNavOnMobile: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl px-3 py-4 pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings", className: "flex size-9 items-center justify-center rounded-full text-white/80 hover:bg-white/10", "aria-label": "Назад", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-semibold text-white", children: "Заблокированные" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setAdding((v) => !v), className: "tg-card mb-3 flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#2AABEE] hover:bg-black/[0.03] dark:hover:bg-white/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
      " Заблокировать пользователя"
    ] }),
    adding && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: username, onChange: (e) => setUsername(e.target.value), placeholder: "@username", className: "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-[15px] text-gray-900 outline-none focus:border-[#2AABEE] dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40", onKeyDown: (e) => {
        if (e.key === "Enter") void block();
      } }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm text-red-600", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAdding(false), className: "flex-1 rounded-xl bg-gray-100 py-2 text-sm font-medium text-gray-700 dark:bg-white/10 dark:text-white", children: "Отмена" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void block(), className: "flex-1 rounded-xl bg-[#2AABEE] py-2 text-sm font-semibold text-white", children: "Заблокировать" })
      ] })
    ] }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-sm tg-muted", children: "Загрузка…" }) : list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card p-8 text-center text-sm tg-muted", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { className: "mx-auto mb-2 size-8 opacity-60" }),
      "Никто не заблокирован"
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-card overflow-hidden", children: list.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-black/5 px-3 py-3 last:border-0 dark:border-white/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: b.profile?.display_name ?? b.profile?.username ?? "?", url: b.profile?.avatar_url ?? null, size: 40 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[15px] font-semibold text-gray-900 dark:text-white", children: b.profile?.display_name ?? b.profile?.username ?? "Неизвестный" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs tg-muted", children: [
          "@",
          b.profile?.username
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void unblock(b.blocked_id), className: "rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/15", children: "Разблокировать" })
    ] }, b.blocked_id)) })
  ] }) }) });
}
export {
  BlockedPage as component
};
