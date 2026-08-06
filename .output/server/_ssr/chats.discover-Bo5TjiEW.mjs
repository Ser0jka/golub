import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import { U as UserAvatar, n as getAvatarSignedUrl } from "./router-NWoZrsSi.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { q as ArrowLeft, C as Compass, ay as Hash, f as Megaphone } from "../_libs/lucide-react.mjs";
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
function Discover() {
  const navigate = useNavigate();
  const [q, setQ] = reactExports.useState("");
  const [channels, setChannels] = reactExports.useState([]);
  const [error, setError] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const load = async (search) => {
    let query = supabase.from("chats").select("id, name, description, slug, broadcast_only, avatar_url").eq("kind", "channel").eq("is_public", true).limit(50);
    if (search.trim()) {
      const s = search.trim();
      query = query.or(`name.ilike.%${s}%,slug.ilike.%${s}%,description.ilike.%${s}%`);
    }
    const {
      data
    } = await query;
    const rows = [];
    for (const c of data ?? []) {
      let signed = null;
      if (c.avatar_url) {
        const s = {
          signedUrl: await getAvatarSignedUrl(c.avatar_url)
        };
        signed = s?.signedUrl ?? null;
      }
      rows.push({
        ...c,
        signed
      });
    }
    setChannels(rows);
  };
  reactExports.useEffect(() => {
    void load("");
  }, []);
  const join = async (slug, id) => {
    setError(null);
    setBusy(true);
    if (slug) {
      const {
        error: e
      } = await supabase.rpc("join_channel", {
        _slug: slug
      });
      setBusy(false);
      if (e) {
        setError(e.message);
        return;
      }
    } else {
      setBusy(false);
    }
    navigate({
      to: "/chats/$chatId",
      params: {
        chatId: id
      }
    });
  };
  const joinBySlug = async (e) => {
    e.preventDefault();
    setError(null);
    const slug = q.trim().replace(/^.*\//, "");
    if (slug.length < 3) return setError("Введите короткое имя канала");
    setBusy(true);
    const {
      data,
      error: rpcErr
    } = await supabase.rpc("join_channel", {
      _slug: slug
    });
    setBusy(false);
    if (rpcErr) {
      if (rpcErr.message.includes("CHANNEL_NOT_FOUND")) setError("Канал не найден");
      else setError(rpcErr.message);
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "size-5 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-semibold", children: "Найти каналы" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-xl space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: joinBySlug, className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-wide text-muted-foreground", children: "Перейти по короткому имени" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "size-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "имя или поиск...", className: "flex-1 bg-transparent text-sm outline-none" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => void load(q), className: "rounded-lg border border-input bg-secondary px-3 py-2 text-sm hover:bg-accent", children: "Искать" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50", children: "Перейти" })
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Публичные каналы" }),
        channels.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground", children: "Пока ничего не найдено" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border overflow-hidden rounded-xl border border-border", children: channels.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void join(c.slug, c.id), disabled: busy, className: "flex w-full items-center gap-3 px-3 py-3 text-left hover:bg-accent/50 disabled:opacity-50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.name ?? "Канал", url: c.signed, size: 44 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 truncate text-sm font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "size-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: c.name }),
              c.slug && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                "@",
                c.slug
              ] })
            ] }),
            c.description && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-xs text-muted-foreground", children: c.description })
          ] })
        ] }, c.id)) })
      ] })
    ] }) })
  ] });
}
export {
  Discover as component
};
