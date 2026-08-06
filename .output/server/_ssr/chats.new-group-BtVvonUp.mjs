import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import { a as useAuth, n as getAvatarSignedUrl, U as UserAvatar, r as cn } from "./router-NWoZrsSi.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, U as Users, v as Check } from "../_libs/lucide-react.mjs";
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
function NewGroup() {
  const navigate = useNavigate();
  const {
    user
  } = useAuth();
  const [name, setName] = reactExports.useState("");
  const [contacts, setContacts] = reactExports.useState([]);
  const [picked, setPicked] = reactExports.useState(/* @__PURE__ */ new Set());
  const [error, setError] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!user) return;
    (async () => {
      const {
        data: cs
      } = await supabase.from("contacts").select("contact_id").eq("owner_id", user.id);
      const idSet = new Set((cs ?? []).map((r) => r.contact_id));
      const {
        data: myMemberships
      } = await supabase.from("chat_members").select("chat_id, chats:chat_id(id, is_group, kind, is_secret)").eq("user_id", user.id);
      const dmChatIds = [];
      for (const r of myMemberships ?? []) {
        const c = r.chats;
        if (c && !c.is_group && c.kind === "dm" && !c.is_secret) dmChatIds.push(c.id);
      }
      if (dmChatIds.length > 0) {
        const {
          data: peers
        } = await supabase.from("chat_members").select("user_id, chat_id").in("chat_id", dmChatIds).neq("user_id", user.id);
        for (const p of peers ?? []) idSet.add(p.user_id);
      }
      const ids = Array.from(idSet);
      if (ids.length === 0) {
        setContacts([]);
        return;
      }
      const {
        data: profs
      } = await supabase.from("profiles").select("id, username, display_name, avatar_url").in("id", ids);
      const rows = [];
      for (const p of profs ?? []) {
        let signed = null;
        if (p.avatar_url) {
          const s = {
            signedUrl: await getAvatarSignedUrl(p.avatar_url)
          };
          signed = s?.signedUrl ?? null;
        }
        rows.push({
          id: p.id,
          username: p.username,
          display_name: p.display_name,
          avatar_url: p.avatar_url,
          signed
        });
      }
      rows.sort((a, b) => a.display_name.localeCompare(b.display_name, "ru"));
      setContacts(rows);
    })();
  }, [user]);
  const toggle = (id) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const create = async () => {
    setError(null);
    if (name.trim().length < 1) return setError("Введите название");
    if (picked.size < 1) return setError("Добавьте хотя бы одного участника");
    setBusy(true);
    const {
      data,
      error: rpcErr
    } = await supabase.rpc("create_group", {
      _name: name.trim(),
      _member_ids: Array.from(picked)
    });
    setBusy(false);
    if (rpcErr) {
      setError(rpcErr.message);
      return;
    }
    navigate({
      to: "/chats/$chatId",
      params: {
        chatId: data
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-border bg-sidebar/50 px-3 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/chats", className: "rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-5 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-semibold", children: "Новая группа" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-xl space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs uppercase tracking-wide text-muted-foreground", children: "Название" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), maxLength: 120, placeholder: "Например, «Друзья»", className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Участники" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "выбрано: ",
            picked.size
          ] })
        ] }),
        contacts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground", children: "Сначала добавьте контакты во вкладке «Контакты»." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border overflow-hidden rounded-xl border border-border", children: contacts.map((c) => {
          const on = picked.has(c.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toggle(c.id), className: cn("flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-accent/50", on && "bg-accent/40"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.display_name, url: c.signed, size: 40 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-medium", children: c.display_name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate text-xs text-muted-foreground", children: [
                "@",
                c.username
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex size-6 items-center justify-center rounded-full border", on ? "border-primary bg-primary text-primary-foreground" : "border-border"), children: on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" }) })
          ] }, c.id);
        }) })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: create, disabled: busy, className: "w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50", children: busy ? "Создание…" : "Создать группу" })
    ] }) })
  ] });
}
export {
  NewGroup as component
};
