import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, a as useAuth, A as AppShell } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, ax as FolderPlus, n as Pencil, T as Trash2, v as Check, X } from "../_libs/lucide-react.mjs";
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
const EMOJI = ["📁", "💼", "👨‍👩‍👧", "👥", "📢", "⭐️", "🔥", "🎮", "📚", "🛒", "💬", "🤖"];
function FoldersPage() {
  const ok = useRequireAuth();
  const {
    user
  } = useAuth();
  const [folders, setFolders] = reactExports.useState([]);
  const [items, setItems] = reactExports.useState({});
  const [chats, setChats] = reactExports.useState([]);
  const [newName, setNewName] = reactExports.useState("");
  const [newIcon, setNewIcon] = reactExports.useState("📁");
  const [editId, setEditId] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const load = reactExports.useCallback(async () => {
    if (!user) return;
    const [{
      data: fs
    }, {
      data: its
    }, {
      data: ms
    }] = await Promise.all([supabase.from("chat_folders").select("id, name, icon, position").order("position"), supabase.from("chat_folder_items").select("folder_id, chat_id"), supabase.from("chat_members").select("chat_id, chats:chat_id(id, name, kind)").eq("user_id", user.id)]);
    setFolders(fs ?? []);
    const map = {};
    for (const it of its ?? []) {
      const fid = it.folder_id;
      const cid = it.chat_id;
      (map[fid] ??= /* @__PURE__ */ new Set()).add(cid);
    }
    setItems(map);
    const rows = ms ?? [];
    const dmChatIds = rows.filter((r) => r.chats && r.chats.kind === "dm").map((r) => r.chat_id);
    const dmNameById = /* @__PURE__ */ new Map();
    if (dmChatIds.length > 0) {
      const {
        data: members
      } = await supabase.from("chat_members").select("chat_id, user_id").in("chat_id", dmChatIds);
      const partnerByChat = /* @__PURE__ */ new Map();
      for (const m of members ?? []) {
        if (m.user_id !== user.id) partnerByChat.set(m.chat_id, m.user_id);
      }
      const partnerIds = Array.from(new Set(partnerByChat.values()));
      if (partnerIds.length > 0) {
        const {
          data: profs
        } = await supabase.from("profiles").select("id, username, display_name").in("id", partnerIds);
        const profById = /* @__PURE__ */ new Map();
        for (const p of profs ?? []) profById.set(p.id, {
          username: p.username,
          display_name: p.display_name
        });
        for (const [cid, uid] of partnerByChat) {
          const p = profById.get(uid);
          if (p) dmNameById.set(cid, p.display_name || p.username);
        }
      }
    }
    const list = [];
    for (const r of rows) {
      const c = r.chats;
      if (!c || c.kind === "saved") continue;
      const name = c.kind === "dm" ? dmNameById.get(c.id) ?? "Личный чат" : c.name ?? "—";
      list.push({
        id: c.id,
        name
      });
    }
    setChats(list);
  }, [user]);
  reactExports.useEffect(() => {
    if (ok && user) void load();
  }, [ok, user, load]);
  const createFolder = async () => {
    if (!user || !newName.trim()) return;
    setError(null);
    const {
      error: e
    } = await supabase.from("chat_folders").insert({
      owner_id: user.id,
      name: newName.trim(),
      icon: newIcon,
      position: folders.length
    });
    if (e) {
      setError(e.message);
      return;
    }
    setNewName("");
    setNewIcon("📁");
    await load();
  };
  const removeFolder = async (id) => {
    if (!window.confirm("Удалить папку? Чаты останутся, удалится только группировка.")) return;
    const {
      error: e
    } = await supabase.from("chat_folders").delete().eq("id", id);
    if (e) {
      setError(e.message);
      return;
    }
    if (editId === id) setEditId(null);
    await load();
  };
  const renameFolder = async (id, name, icon) => {
    const {
      error: e
    } = await supabase.from("chat_folders").update({
      name,
      icon
    }).eq("id", id);
    if (e) {
      setError(e.message);
      return;
    }
    await load();
  };
  const toggleChat = async (folderId, chatId) => {
    const has = items[folderId]?.has(chatId);
    if (has) {
      await supabase.from("chat_folder_items").delete().eq("folder_id", folderId).eq("chat_id", chatId);
    } else {
      await supabase.from("chat_folder_items").insert({
        folder_id: folderId,
        chat_id: chatId
      });
    }
    await load();
  };
  if (!ok) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 py-4 pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings", className: "rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10 dark:text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-gray-900 dark:text-white", children: "Папки чатов" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-4 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-gray-900 dark:text-white", children: "Новая папка" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: newIcon, onChange: (e) => setNewIcon(e.target.value), className: "shrink-0 rounded-lg border border-gray-200 bg-white px-2 py-2 text-lg text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white", children: EMOJI.map((em) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: em, children: em }, em)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: newName, maxLength: 32, onChange: (e) => setNewName(e.target.value), placeholder: "Например: Работа", className: "min-w-0 flex-1 basis-40 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE] dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: createFolder, disabled: !newName.trim(), className: "inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#2AABEE] px-3 py-2 text-sm font-semibold text-white disabled:opacity-50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "size-4" }),
          " Создать"
        ] })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs text-red-600", children: error })
    ] }),
    folders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-card p-6 text-center text-sm tg-muted", children: "Папок пока нет. Создайте первую, чтобы группировать чаты." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: folders.map((f) => {
      const inFolder = items[f.id] ?? /* @__PURE__ */ new Set();
      const isEdit = editId === f.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: isEdit ? /* @__PURE__ */ jsxRuntimeExports.jsx(FolderEditor, { folder: f, onSave: (n, i) => {
          void renameFolder(f.id, n, i);
          setEditId(null);
        }, onCancel: () => setEditId(null) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-lg", children: f.icon ?? "📁" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1 truncate font-semibold text-gray-900 dark:text-white", children: f.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-xs tg-muted", children: inFolder.size }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditId(f.id), className: "shrink-0 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10", title: "Переименовать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4 text-gray-500 dark:text-white/70" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void removeFolder(f.id), className: "shrink-0 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10", title: "Удалить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-red-500" }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2", children: [
          chats.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tg-muted", children: "У вас ещё нет чатов" }),
          chats.map((c) => {
            const on = inFolder.has(c.id);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void toggleChat(f.id, c.id), className: `flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${on ? "bg-[#2AABEE]/15 text-[#2AABEE]" : "text-gray-800 hover:bg-black/5 dark:text-white/85 dark:hover:bg-white/10"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: c.name }),
              on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4 shrink-0" })
            ] }, c.id);
          })
        ] })
      ] }, f.id);
    }) })
  ] }) }) });
}
function FolderEditor({
  folder,
  onSave,
  onCancel
}) {
  const [name, setName] = reactExports.useState(folder.name);
  const [icon, setIcon] = reactExports.useState(folder.icon ?? "📁");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: icon, onChange: (e) => setIcon(e.target.value), className: "shrink-0 rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-lg text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white", children: EMOJI.map((em) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: em, children: em }, em)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: name, maxLength: 32, onChange: (e) => setName(e.target.value), className: "min-w-0 flex-1 basis-32 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none focus:border-[#2AABEE] dark:border-white/10 dark:bg-white/5 dark:text-white" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSave(name.trim() || folder.name, icon), className: "shrink-0 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10", title: "Сохранить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4 text-emerald-600" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onCancel, className: "shrink-0 rounded-full p-2 hover:bg-black/5", title: "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4 text-gray-500" }) })
  ] });
}
export {
  FoldersPage as component
};
