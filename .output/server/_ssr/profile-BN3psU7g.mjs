import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useRequireAuth, a as useAuth, A as AppShell, d as AvatarZoomable, l as changeUsername, m as deleteOwnAccount, f as fileToCompressedBlob } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { W as Camera, T as Trash2, v as Check, X, n as Pencil, L as LogOut } from "../_libs/lucide-react.mjs";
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
function ProfilePage() {
  const ok = useRequireAuth();
  const {
    user,
    logout,
    updateAvatar,
    _setUser
  } = useAuth();
  const navigate = useNavigate();
  const fileRef = reactExports.useRef(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [editingName, setEditingName] = reactExports.useState(false);
  const [nameDraft, setNameDraft] = reactExports.useState("");
  const [nameError, setNameError] = reactExports.useState(null);
  const [editingUsername, setEditingUsername] = reactExports.useState(false);
  const [usernameDraft, setUsernameDraft] = reactExports.useState("");
  const [usernameError, setUsernameError] = reactExports.useState(null);
  if (!ok) return null;
  const onPickAvatar = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const blob = await fileToCompressedBlob(file, 512, 0.85);
      await updateAvatar(new File([blob], "avatar.jpg", {
        type: "image/jpeg"
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось загрузить");
    } finally {
      setBusy(false);
    }
  };
  const removeAvatar = async () => {
    setBusy(true);
    setError(null);
    try {
      await updateAvatar(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось удалить");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-page-bg flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-2xl px-3 py-3 pb-24 sm:px-4 md:py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-pill mb-4 px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[17px] font-semibold tracking-tight text-gray-900", children: "Профиль" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 flex flex-col items-center gap-3 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarZoomable, { name: user?.displayName, url: user?.avatarUrl, size: 112 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => fileRef.current?.click(), disabled: busy, className: "absolute -bottom-1 -right-1 flex size-9 items-center justify-center rounded-full bg-[#2AABEE] text-white shadow-md hover:opacity-90 disabled:opacity-50", "aria-label": "Сменить аватар", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/png,image/jpeg,image/webp", className: "hidden", onChange: onPickAvatar })
      ] }),
      user?.avatarUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: removeAvatar, disabled: busy, className: "inline-flex items-center gap-1 text-xs tg-muted hover:text-red-600 disabled:opacity-50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3" }),
        " убрать аватар"
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-600", children: error })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase tracking-wide tg-muted", children: "Отображаемое имя" }),
      editingName ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
        e.preventDefault();
        if (!user) return;
        const v = nameDraft.trim();
        if (v.length < 1 || v.length > 64) {
          setNameError("От 1 до 64 символов");
          return;
        }
        setBusy(true);
        setNameError(null);
        const {
          error: upErr
        } = await supabase.from("profiles").update({
          display_name: v
        }).eq("id", user.id);
        setBusy(false);
        if (upErr) {
          setNameError(upErr.message);
          return;
        }
        _setUser({
          ...user,
          displayName: v
        });
        setEditingName(false);
      }, className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, value: nameDraft, maxLength: 64, onChange: (e) => setNameDraft(e.target.value), className: "flex-1 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none focus:border-[#2AABEE]", placeholder: "Ваше имя" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "flex size-8 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-50", "aria-label": "Сохранить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setEditingName(false);
          setNameError(null);
        }, className: "flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setNameDraft(user?.displayName ?? "");
        setEditingName(true);
        setNameError(null);
      }, className: "flex w-full items-center justify-between text-left text-sm text-gray-900 hover:opacity-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: user?.displayName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5 tg-muted" })
      ] }),
      nameError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-600", children: nameError }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs tg-muted", children: "Видно всем. Можно писать на любом языке." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-card mb-3 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-xs font-semibold uppercase tracking-wide tg-muted", children: "Логин (никнейм)" }),
      editingUsername ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
        e.preventDefault();
        if (!user) return;
        const v = usernameDraft.trim().toLowerCase().replace(/^@/, "");
        if (!/^[a-z0-9_]{3,32}$/.test(v)) {
          setUsernameError("3–32 символа: a–z, 0–9, _");
          return;
        }
        if (v === user.username) {
          setEditingUsername(false);
          return;
        }
        setBusy(true);
        setUsernameError(null);
        try {
          const res = await changeUsername({
            data: {
              username: v
            }
          });
          _setUser({
            ...user,
            username: res.username
          });
          setEditingUsername(false);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          if (msg.includes("USERNAME_TAKEN")) setUsernameError("Логин уже занят");
          else if (msg.includes("INVALID_USERNAME")) setUsernameError("3–32 символа: a–z, 0–9, _");
          else setUsernameError(msg);
        } finally {
          setBusy(false);
        }
      }, className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm tg-muted shrink-0", children: "@" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, value: usernameDraft, maxLength: 32, onChange: (e) => setUsernameDraft(e.target.value.replace(/[^a-zA-Z0-9_]/g, "").toLowerCase()), className: "flex-1 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none focus:border-[#2AABEE]", placeholder: "username" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: busy, className: "flex size-8 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-50", "aria-label": "Сохранить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setEditingUsername(false);
          setUsernameError(null);
        }, className: "flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setUsernameDraft(user?.username ?? "");
        setEditingUsername(true);
        setUsernameError(null);
      }, className: "flex w-full items-center justify-between text-left text-sm text-gray-900 hover:opacity-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "@",
          user?.username
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-3.5 tg-muted" })
      ] }),
      usernameError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-600", children: usernameError }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs tg-muted", children: "Используется для входа и поиска. Только латиница, цифры, _" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
      logout();
      navigate({
        to: "/auth"
      });
    }, className: "tg-card mb-3 flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-black/[0.03]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
      " Выйти из аккаунта"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: async () => {
      if (!window.confirm("Удалить профиль? Это действие необратимо: все ваши данные будут удалены.")) return;
      if (!window.confirm("Точно удалить? Восстановить аккаунт будет невозможно.")) return;
      try {
        await deleteOwnAccount();
        await supabase.auth.signOut();
        logout();
        navigate({
          to: "/auth"
        });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Не удалось удалить профиль");
      }
    }, className: "tg-card flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }),
      " Удалить профиль"
    ] })
  ] }) }) });
}
const SplitComponent = () => null;
export {
  ProfilePage,
  SplitComponent as component
};
