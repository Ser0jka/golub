import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import { a5 as Route, a as useAuth, n as getAvatarSignedUrl, d as AvatarZoomable, U as UserAvatar, f as fileToCompressedBlob } from "./router-NWoZrsSi.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, W as Camera, T as Trash2, v as Check, o as Copy, s as UserPlus, X } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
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
function ChannelSettings() {
  const {
    chatId
  } = Route.useParams();
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const fileRef = reactExports.useRef(null);
  const [chat, setChat] = reactExports.useState(null);
  const [signedAvatar, setSignedAvatar] = reactExports.useState(null);
  const [isAdmin, setIsAdmin] = reactExports.useState(false);
  const [name, setName] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [broadcastOnly, setBroadcastOnly] = reactExports.useState(true);
  const [ttlSeconds, setTtlSeconds] = reactExports.useState(604800);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [savedAt, setSavedAt] = reactExports.useState(null);
  const [copied, setCopied] = reactExports.useState(false);
  const [members, setMembers] = reactExports.useState([]);
  const [addQuery, setAddQuery] = reactExports.useState("");
  const [addBusy, setAddBusy] = reactExports.useState(false);
  const loadMembers = async () => {
    const {
      data: rows
    } = await supabase.from("chat_members").select("user_id, role").eq("chat_id", chatId);
    const ids = (rows ?? []).map((r) => r.user_id);
    if (ids.length === 0) {
      setMembers([]);
      return;
    }
    const {
      data: profs
    } = await supabase.from("profiles").select("id, username, display_name, avatar_url").in("id", ids);
    const byId = new Map((profs ?? []).map((p) => [p.id, p]));
    setMembers((rows ?? []).map((r) => {
      const p = byId.get(r.user_id);
      return {
        user_id: r.user_id,
        role: r.role,
        username: p?.username ?? "",
        display_name: p?.display_name ?? p?.username ?? "Участник",
        avatar_url: p?.avatar_url ?? null
      };
    }));
  };
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const {
        data: c,
        error: e
      } = await supabase.from("chats").select("id, name, description, avatar_url, slug, invite_token, is_public, broadcast_only, kind, message_ttl_seconds").eq("id", chatId).maybeSingle();
      if (e || !c) {
        if (!cancelled) setError("Не удалось загрузить чат");
        return;
      }
      const {
        data: m
      } = await supabase.from("chat_members").select("role").eq("chat_id", chatId).eq("user_id", user.id).maybeSingle();
      if (cancelled) return;
      setChat(c);
      setName(c.name ?? "");
      setDescription(c.description ?? "");
      setBroadcastOnly(c.broadcast_only);
      setTtlSeconds(c.message_ttl_seconds ?? 604800);
      setIsAdmin(m?.role === "owner" || m?.role === "admin");
      if (c.avatar_url) {
        const url = await getAvatarSignedUrl(c.avatar_url);
        if (!cancelled) setSignedAvatar(url);
      }
      void loadMembers();
    })();
    return () => {
      cancelled = true;
    };
  }, [chatId, user]);
  const save = async () => {
    if (!chat) return;
    setBusy(true);
    setError(null);
    const {
      error: e
    } = await supabase.from("chats").update({
      name: name.trim() || chat.name,
      description: description.trim() || null,
      broadcast_only: broadcastOnly,
      message_ttl_seconds: ttlSeconds
    }).eq("id", chat.id);
    setBusy(false);
    if (e) setError(e.message);
    else setSavedAt(Date.now());
  };
  const onPickAvatar = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !user || !chat) return;
    setBusy(true);
    setError(null);
    try {
      const blob = await fileToCompressedBlob(file, 512, 0.85);
      const path = `${user.id}/channel-${chat.id}.jpg`;
      const {
        error: upErr
      } = await supabase.storage.from("avatars").upload(path, new File([blob], "avatar.jpg", {
        type: "image/jpeg"
      }), {
        upsert: true,
        contentType: "image/jpeg"
      });
      if (upErr) throw upErr;
      const {
        error: dbErr
      } = await supabase.from("chats").update({
        avatar_url: path
      }).eq("id", chat.id);
      if (dbErr) throw dbErr;
      setSignedAvatar(await getAvatarSignedUrl(path));
      setChat({
        ...chat,
        avatar_url: path
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось загрузить");
    } finally {
      setBusy(false);
    }
  };
  const removeAvatar = async () => {
    if (!chat) return;
    setBusy(true);
    const {
      error: e
    } = await supabase.from("chats").update({
      avatar_url: null
    }).eq("id", chat.id);
    setBusy(false);
    if (e) setError(e.message);
    else {
      setSignedAvatar(null);
      setChat({
        ...chat,
        avatar_url: null
      });
    }
  };
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const inviteLink = chat?.is_public && chat.slug ? `${origin}/join/${chat.slug}` : null;
  const groupInviteLink = chat?.invite_token ? `${origin}/join/t/${chat.invite_token}` : null;
  const copyInvite = async () => {
    const link = inviteLink ?? groupInviteLink;
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
    }
  };
  const generateGroupInvite = async () => {
    if (!chat) return;
    const {
      data,
      error: e
    } = await supabase.rpc("generate_invite_token", {
      _chat_id: chat.id
    });
    if (e) {
      setError(e.message);
      return;
    }
    setChat({
      ...chat,
      invite_token: data
    });
  };
  const addMember = async () => {
    const q = addQuery.trim().replace(/^@/, "").toLowerCase();
    if (!q || !chat) return;
    setAddBusy(true);
    setError(null);
    try {
      const {
        data: prof
      } = await supabase.from("profiles").select("id, username").ilike("username", q).maybeSingle();
      if (!prof) {
        setError("Пользователь не найден");
        return;
      }
      if (members.some((m) => m.user_id === prof.id)) {
        setError("Уже в чате");
        return;
      }
      const {
        error: e
      } = await supabase.from("chat_members").insert({
        chat_id: chat.id,
        user_id: prof.id,
        role: "member"
      });
      if (e) {
        setError(e.message);
        return;
      }
      setAddQuery("");
      await loadMembers();
    } finally {
      setAddBusy(false);
    }
  };
  const removeMember = async (userId) => {
    if (!chat) return;
    const {
      error: e
    } = await supabase.from("chat_members").delete().eq("chat_id", chat.id).eq("user_id", userId);
    if (e) setError(e.message);
    else await loadMembers();
  };
  if (!chat) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full items-center justify-center text-sm text-muted-foreground", children: error ?? "Загрузка…" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full min-h-0 flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-border bg-sidebar/60 px-3 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/chats/$chatId", params: {
        chatId: chat.id
      }, className: "rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-base font-semibold", children: [
        "Настройки ",
        chat.kind === "group" ? "группы" : "канала"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto px-4 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-xl space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarZoomable, { name: chat.name ?? "Канал", url: signedAvatar, size: 96 }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => fileRef.current?.click(), className: "absolute bottom-0 right-0 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:opacity-90", "aria-label": "Сменить аватар", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/*", onChange: onPickAvatar, className: "hidden" }),
        isAdmin && chat.avatar_url && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: removeAvatar, className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" }),
          " Удалить аватар"
        ] })
      ] }),
      inviteLink && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: "Ссылка-приглашение" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2 rounded-lg border border-input bg-background px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { readOnly: true, value: inviteLink, onFocus: (e) => e.currentTarget.select(), className: "min-w-0 flex-1 truncate bg-transparent text-sm outline-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: copyInvite, "aria-label": copied ? "Скопировано" : "Копировать ссылку", title: copied ? "Скопировано" : "Копировать ссылку", className: "inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground hover:opacity-90", children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Любой, кто откроет ссылку, сможет подписаться на канал." })
      ] }),
      !inviteLink && chat.kind === "channel" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-dashed border-border bg-secondary/30 px-3 py-2 text-xs text-muted-foreground", children: "Канал приватный. Ссылку-приглашение можно создать только для публичного канала." }),
      chat.kind === "group" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: "Ссылка-приглашение в группу" }),
        groupInviteLink ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2 rounded-lg border border-input bg-background px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { readOnly: true, value: groupInviteLink, onFocus: (e) => e.currentTarget.select(), className: "min-w-0 flex-1 truncate bg-transparent text-sm outline-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: copyInvite, "aria-label": copied ? "Скопировано" : "Копировать ссылку", className: "inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground hover:opacity-90", children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4" }) })
          ] }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: generateGroupInvite, className: "mt-1 text-xs text-muted-foreground hover:text-destructive", children: "Сбросить ссылку" })
        ] }) : isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: generateGroupInvite, className: "flex items-center gap-2 rounded-lg border border-dashed border-primary/40 bg-primary/5 px-3 py-2 text-sm text-primary hover:bg-primary/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
          " Создать ссылку-приглашение"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-dashed border-border bg-secondary/30 px-3 py-2 text-xs text-muted-foreground", children: "Ссылка не создана. Попросите администратора группы создать её." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Любой, у кого есть ссылка, сможет вступить в группу." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: "Название" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), disabled: !isAdmin, maxLength: 120, className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring disabled:opacity-60" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: "Описание" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: description, onChange: (e) => setDescription(e.target.value), disabled: !isAdmin, rows: 3, maxLength: 500, className: "w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring disabled:opacity-60" })
      ] }),
      chat.kind === "channel" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 ${!isAdmin && "opacity-60"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: broadcastOnly, onChange: (e) => setBroadcastOnly(e.target.checked), disabled: !isAdmin, className: "mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: "Только админы пишут" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Если выключено — все участники могут писать в канал." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: "Интервал удаления сообщений" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: ttlSeconds, onChange: (e) => setTtlSeconds(Number(e.target.value)), disabled: !isAdmin, className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring disabled:opacity-60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 3600, children: "1 час" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 21600, children: "6 часов" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 86400, children: "1 день" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 259200, children: "3 дня" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 604800, children: "7 дней (по умолчанию)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 2592e3, children: "30 дней" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 7776e3, children: "90 дней" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Новые сообщения будут автоматически удаляться по истечении этого времени." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: [
          "Участники (",
          members.length,
          ")"
        ] }),
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex w-full min-w-0 items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: addQuery, onChange: (e) => setAddQuery(e.target.value), onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void addMember();
            }
          }, placeholder: "@username", className: "min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void addMember(), disabled: addBusy || !addQuery.trim(), className: "inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Добавить" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border rounded-xl border border-border bg-secondary/20", children: [
          members.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: m.display_name, url: null, size: 36 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm", children: m.display_name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs text-muted-foreground", children: [
                "@",
                m.username,
                m.role !== "member" ? ` · ${m.role}` : ""
              ] })
            ] }),
            isAdmin && m.user_id !== user?.id && m.role !== "owner" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void removeMember(m.user_id), className: "flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive", "aria-label": "Убрать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
          ] }, m.user_id)),
          members.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-3 text-xs text-muted-foreground", children: "Пока никого нет." })
        ] })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error }),
      savedAt && !error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-500", children: "Сохранено" }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, disabled: busy, className: "w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50", children: busy ? "Сохранение…" : "Сохранить" }),
      !isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "Только админы канала могут менять настройки." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => navigate({
        to: "/chats/$chatId",
        params: {
          chatId: chat.id
        }
      }), className: "w-full rounded-lg border border-border bg-secondary/30 px-4 py-2 text-sm hover:bg-secondary/50", children: "Назад к чату" })
    ] }) })
  ] });
}
export {
  ChannelSettings as component
};
