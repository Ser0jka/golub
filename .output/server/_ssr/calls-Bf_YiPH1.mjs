import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, a as useAuth, A as AppShell, U as UserAvatar } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { Q as PhoneOutgoing, R as PhoneIncoming, V as Video, P as Phone, T as Trash2 } from "../_libs/lucide-react.mjs";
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
const cache = {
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
  const [items, setItems] = reactExports.useState(() => user && cache.userId === user.id ? cache.data : []);
  const deleteCall = async (id, e) => {
    e.stopPropagation();
    await supabase.from("calls").delete().eq("id", id);
    setItems((prev) => prev.filter((c) => c.id !== id));
    cache.data = cache.data.filter((c) => c.id !== id);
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
    cache.userId = user.id;
    cache.data = mapped;
    cache.loadedAt = Date.now();
  }, [user]);
  reactExports.useEffect(() => {
    if (!user) return;
    const fresh = cache.userId === user.id && Date.now() - cache.loadedAt < TTL;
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
const SplitComponent = () => null;
export {
  CallsPage,
  SplitComponent as component
};
