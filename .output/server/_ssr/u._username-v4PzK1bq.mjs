import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, R as Route$a, a as useAuth, n as getAvatarSignedUrl, A as AppShell, d as AvatarZoomable, t as invalidateContactsCache } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, w as MessageSquare, r as UserMinus, s as UserPlus, v as Check, au as Share2, n as Pencil, av as AtSign, o as Copy } from "../_libs/lucide-react.mjs";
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
function UserProfilePage() {
  const ok = useRequireAuth();
  const {
    username
  } = Route$a.useParams();
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = reactExports.useState(null);
  const [avatarUrl, setAvatarUrl] = reactExports.useState(null);
  const [notFound, setNotFound] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [contactRowId, setContactRowId] = reactExports.useState(null);
  const [contactError, setContactError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let cancelled = false;
    (async () => {
      const {
        data
      } = await supabase.from("profiles").select("id, username, display_name, avatar_url").ilike("username", username).maybeSingle();
      if (cancelled) return;
      if (!data) {
        setNotFound(true);
        return;
      }
      setProfile(data);
      setAvatarUrl(await getAvatarSignedUrl(data.avatar_url));
      if (user && data.id !== user.id) {
        const {
          data: c
        } = await supabase.from("contacts").select("id").eq("owner_id", user.id).eq("contact_id", data.id).maybeSingle();
        if (!cancelled) setContactRowId(c?.id ?? null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [username, user]);
  const startDm = async () => {
    if (!profile) return;
    setBusy(true);
    const {
      data,
      error
    } = await supabase.rpc("start_dm", {
      _target_username: profile.username
    });
    setBusy(false);
    if (!error && data) navigate({
      to: "/chats/$chatId",
      params: {
        chatId: data
      }
    });
  };
  const toggleContact = async () => {
    if (!user || !profile) return;
    setBusy(true);
    setContactError(null);
    if (contactRowId) {
      const {
        error
      } = await supabase.from("contacts").delete().eq("id", contactRowId);
      if (error) setContactError(error.message);
      else setContactRowId(null);
    } else {
      const {
        data,
        error
      } = await supabase.from("contacts").insert({
        owner_id: user.id,
        contact_id: profile.id
      }).select("id").maybeSingle();
      if (error) setContactError(error.message);
      else {
        setContactRowId(data?.id ?? null);
        invalidateContactsCache();
      }
    }
    setBusy(false);
  };
  if (!ok) return null;
  const isSelf = user && profile && profile.id === user.id;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { hideNavOnMobile: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border/60 bg-background/80 px-3 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/chats", className: "flex size-9 items-center justify-center rounded-full text-gray-600 hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[15px] font-semibold", children: "Профиль" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: notFound ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "Пользователь не найден." }) : !profile ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "Загрузка…" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileBody, { profile, avatarUrl, isSelf: !!isSelf, busy, contactRowId, contactError, onStartDm: startDm, onToggleContact: toggleContact }) })
  ] }) });
}
function ProfileBody({
  profile,
  avatarUrl,
  isSelf,
  busy,
  contactRowId,
  contactError,
  onStartDm,
  onToggleContact
}) {
  const [copiedUser, setCopiedUser] = reactExports.useState(false);
  const [copiedLink, setCopiedLink] = reactExports.useState(false);
  const copy = async (text, which) => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "user") {
        setCopiedUser(true);
        setTimeout(() => setCopiedUser(false), 1500);
      } else {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 1500);
      }
    } catch {
    }
  };
  const share = async () => {
    const url = `${window.location.origin}/u/${profile.username}`;
    const data = {
      title: profile.display_name,
      text: `@${profile.username}`,
      url
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
      }
    }
    await copy(url, "link");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-md flex-col items-center gap-5 px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarZoomable, { name: profile.display_name, url: avatarUrl, size: 120 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-semibold", children: profile.display_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
        "@",
        profile.username
      ] })
    ] }),
    !isSelf ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid w-full grid-cols-3 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onStartDm, disabled: busy, className: "flex flex-col items-center justify-center gap-1 rounded-2xl bg-[#2AABEE] px-3 py-3 text-xs font-medium text-white hover:opacity-90 disabled:opacity-60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "size-5" }),
        "Написать"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onToggleContact, disabled: busy, className: "flex flex-col items-center justify-center gap-1 rounded-2xl bg-secondary px-3 py-3 text-xs font-medium text-secondary-foreground hover:bg-secondary/80 disabled:opacity-60", children: [
        contactRowId ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "size-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-5" }),
        contactRowId ? "Убрать" : "В контакты"
      ] }),
      contactError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3 mt-1 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700", children: contactError }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void share(), className: "flex flex-col items-center justify-center gap-1 rounded-2xl bg-secondary px-3 py-3 text-xs font-medium text-secondary-foreground hover:bg-secondary/80", children: [
        copiedLink ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-5 text-green-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "size-5" }),
        copiedLink ? "Скопировано" : "Поделиться"
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid w-full grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/profile", className: "flex flex-col items-center justify-center gap-1 rounded-2xl bg-[#2AABEE] px-3 py-3 text-xs font-medium text-white hover:opacity-90", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-5" }),
        "Редактировать профиль"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void share(), className: "flex flex-col items-center justify-center gap-1 rounded-2xl bg-secondary px-3 py-3 text-xs font-medium text-secondary-foreground hover:bg-secondary/80", children: [
        copiedLink ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-5 text-green-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "size-5" }),
        copiedLink ? "Скопировано" : "Поделиться"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full overflow-hidden rounded-2xl bg-white/95 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void copy(`@${profile.username}`, "user"), className: "flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-black/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AtSign, { className: "size-5 shrink-0 text-gray-500" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-sm text-gray-900", children: [
          "@",
          profile.username
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-gray-500", children: "Имя пользователя · нажмите, чтобы скопировать" })
      ] }),
      copiedUser ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4 text-green-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4 text-gray-400" })
    ] }) })
  ] });
}
export {
  UserProfilePage as component
};
