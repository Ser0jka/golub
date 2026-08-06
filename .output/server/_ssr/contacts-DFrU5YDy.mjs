import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, a as useAuth, n as getAvatarSignedUrl, o as isPhoneLike, q as normalizePhone, A as AppShell, U as UserAvatar } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { b as Search, s as UserPlus, al as MessageSquarePlus, E as EllipsisVertical, T as Trash2, am as ShieldBan } from "../_libs/lucide-react.mjs";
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
const SplitComponent = () => null;
export {
  ContactsPage,
  SplitComponent as component,
  invalidateContactsCache
};
