import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, u as useRouter } from "../_libs/tanstack__react-router.mjs";
import { q as ArrowLeft, V as Video, i as Mic, at as ArrowRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
function MeetCreate() {
  const navigate = useNavigate();
  const router = useRouter();
  const [name, setName] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("video");
  const goBack = () => {
    if (window.history.length > 1) router.history.back();
    else navigate({
      to: "/auth"
    });
  };
  const start = () => {
    const n = name.trim();
    if (!n) return;
    const roomId = crypto.randomUUID().slice(0, 8);
    sessionStorage.setItem("meet_name", n);
    sessionStorage.setItem("meet_mode", mode);
    sessionStorage.setItem("meet_autojoin", "1");
    navigate({
      to: "/meet/$roomId",
      params: {
        roomId
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-dvh flex-col items-center justify-center bg-[#0b0f1a] px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none fixed inset-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#2AABEE]/10 blur-[120px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-purple-600/8 blur-[100px]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: goBack, className: "fixed left-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-white/8 px-3.5 py-2 text-sm font-medium text-white/70 backdrop-blur transition hover:bg-white/12 hover:text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4" }),
      "Назад"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-[360px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 flex flex-col items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-16 items-center justify-center rounded-2xl bg-[#2AABEE]/15 ring-1 ring-[#2AABEE]/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/icon-192.png", alt: "Голубь", className: "size-10 rounded-xl" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white tracking-tight", children: "Быстрый звонок" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-white/40", children: "Без регистрации — просто введи имя и поделись ссылкой" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), onKeyDown: (e) => e.key === "Enter" && start(), placeholder: "Твоё имя", maxLength: 40, autoFocus: true, className: "w-full rounded-2xl border border-white/8 bg-white/6 px-4 py-4 text-[15px] text-white placeholder:text-white/25 outline-none transition focus:border-[#2AABEE]/50 focus:bg-white/8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [{
          id: "video",
          icon: Video,
          label: "Видео"
        }, {
          id: "audio",
          icon: Mic,
          label: "Только голос"
        }].map(({
          id,
          icon: Icon,
          label
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setMode(id), className: `flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium transition-all ${mode === id ? "bg-[#2AABEE] text-white shadow-lg shadow-[#2AABEE]/25" : "bg-white/6 text-white/50 hover:bg-white/10 hover:text-white/80"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }),
          label
        ] }, id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: start, disabled: !name.trim(), className: "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2AABEE] py-4 text-[15px] font-semibold text-white shadow-xl shadow-[#2AABEE]/20 transition-all active:scale-[0.98] disabled:opacity-30 disabled:shadow-none", children: [
          "Создать комнату ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-xs text-white/20", children: "Ссылку можно отправить кому угодно — они зайдут без аккаунта" })
    ] })
  ] });
}
export {
  MeetCreate as component
};
