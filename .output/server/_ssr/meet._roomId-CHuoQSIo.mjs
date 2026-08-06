import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { W, r as rn, u as ur, V as Ve, c as cr, S as Sn, j as jn } from "../_libs/livekit__components-react.mjs";
import { T as Track } from "../_libs/livekit-client.mjs";
import { v as Route$6 } from "./router-NWoZrsSi.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/react-dom.mjs";
import { a5 as PhoneOff, V as Video, i as Mic, at as ArrowRight, v as Check, o as Copy, ae as MicOff, ap as VideoOff, af as MonitorOff, ab as Monitor, w as MessageSquare, aq as FlipHorizontal2, U as Users, X, I as Image, ak as Send } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "./client-UuWEQ51_.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
const SUPABASE_URL = "https://halwhydgbtexlbudvwky.supabase.co";
const ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhhbHdoeWRnYnRleGxidWR2d2t5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkxNjk3MDksImV4cCI6MjA2NDc0NTcwOX0.XB3oqKcHIZxzIAEGP_JIHfCTCkBkECe6cHEYVoEhTW8";
async function getMeetToken(roomId, displayName) {
  const r = await fetch(`${SUPABASE_URL}/functions/v1/meet-token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": ANON_KEY,
      "Authorization": `Bearer ${ANON_KEY}`
    },
    body: JSON.stringify({
      room_id: roomId,
      display_name: displayName
    })
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.error || `Ошибка ${r.status}`);
  }
  return r.json();
}
function VideoTile({
  trackRef,
  className = ""
}) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (ref.current && trackRef.publication?.track) {
      trackRef.publication.track.attach(ref.current);
      return () => {
        trackRef.publication?.track?.detach(ref.current);
      };
    }
  }, [trackRef.publication?.track]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref, autoPlay: true, playsInline: true, muted: trackRef.participant.isLocal, className: `h-full w-full object-cover ${className}` });
}
function CallTimer() {
  const [secs, setSecs] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setSecs((s2) => s2 + 1), 1e3);
    return () => clearInterval(id);
  }, []);
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tabular-nums text-white/50 text-sm", children: [
    m,
    ":",
    s
  ] });
}
const ENCODER = new TextEncoder();
const DECODER = new TextDecoder();
function MeetChat({
  localName,
  onClose
}) {
  const [msgs, setMsgs] = reactExports.useState([]);
  const [input, setInput] = reactExports.useState("");
  const bottomRef = reactExports.useRef(null);
  const fileRef = reactExports.useRef(null);
  const onMsg = reactExports.useCallback((msg) => {
    try {
      const data = JSON.parse(DECODER.decode(msg.payload));
      const from = msg.from?.name || msg.from?.identity || "Собеседник";
      setMsgs((prev) => [...prev, {
        id: crypto.randomUUID(),
        from,
        text: data.text,
        img: data.img,
        mine: false,
        ts: Date.now()
      }]);
    } catch {
    }
  }, []);
  const {
    send
  } = jn("meet-chat", onMsg);
  reactExports.useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [msgs]);
  const sendMsg = (text, img) => {
    if (!text?.trim() && !img) return;
    const payload = ENCODER.encode(JSON.stringify({
      text,
      img
    }));
    send(payload, {
      reliable: true
    });
    setMsgs((prev) => [...prev, {
      id: crypto.randomUUID(),
      from: localName,
      text,
      img,
      mine: true,
      ts: Date.now()
    }]);
    setInput("");
  };
  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 500 * 1024) {
      console.warn("File too large");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => sendMsg(void 0, reader.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-white/8 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-white", children: "Чат звонка" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "grid size-7 place-items-center rounded-full text-white/40 hover:bg-white/10 hover:text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-3 py-3 space-y-2", children: [
      msgs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-8 text-center text-xs text-white/25", children: "Сообщения видны только участникам звонка и исчезнут после его завершения" }),
      msgs.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-col ${m.mine ? "items-end" : "items-start"}`, children: [
        !m.mine && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-0.5 px-1 text-[10px] text-white/35", children: m.from }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.mine ? "bg-[#2AABEE] text-white rounded-br-sm" : "bg-white/10 text-white rounded-bl-sm"}`, children: [
          m.img && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: m.img, alt: "", className: "mb-1 max-h-48 w-full rounded-xl object-contain" }),
          m.text && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "break-words whitespace-pre-wrap", children: m.text })
        ] })
      ] }, m.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/8 px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", ref: fileRef, accept: "image/*", className: "hidden", onChange: onFile }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => fileRef.current?.click(), className: "grid size-9 shrink-0 place-items-center rounded-full text-white/40 hover:bg-white/10 hover:text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "size-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          sendMsg(input);
        }
      }, placeholder: "Сообщение...", className: "flex-1 rounded-xl bg-white/8 px-3 py-2 text-sm text-white placeholder:text-white/25 outline-none focus:bg-white/12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => sendMsg(input), disabled: !input.trim(), className: "grid size-9 shrink-0 place-items-center rounded-full bg-[#2AABEE] text-white disabled:opacity-30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-4" }) })
    ] }) })
  ] });
}
function MeetParticipants({
  participants
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen((v) => !v), className: `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${open ? "bg-white/15 text-white" : "text-white/50 hover:text-white/80"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: participants.length })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-0 top-9 z-10 min-w-[180px] rounded-2xl border border-white/10 bg-[#1a1a2e]/98 shadow-2xl backdrop-blur-md p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-2 py-1 text-[10px] text-white/30 uppercase tracking-wider", children: "Участники" }),
      participants.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 rounded-xl px-2 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${p.isSpeaking ? "bg-green-500" : "bg-white/20"}`, children: (p.name || p.identity || "?")[0].toUpperCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs font-medium text-white", children: p.name || p.identity }),
          p.isLocal && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-white/30", children: "Вы" })
        ] }),
        p.isSpeaking && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-1.5 rounded-full bg-green-400 shrink-0" })
      ] }, p.identity))
    ] })
  ] });
}
function RoomInner({
  onEnd,
  video
}) {
  const participants = rn();
  const videoTracks = ur([Track.Source.Camera]);
  const screenTracks = ur([Track.Source.ScreenShare]);
  const {
    localParticipant
  } = Ve();
  const {
    toggle: toggleMic,
    enabled: micOn
  } = cr({
    source: Track.Source.Microphone
  });
  const {
    toggle: toggleCam,
    enabled: camOn
  } = cr({
    source: Track.Source.Camera
  });
  const {
    toggle: toggleScreen,
    enabled: screenOn
  } = cr({
    source: Track.Source.ScreenShare
  });
  const [facingUser, setFacingUser] = reactExports.useState(true);
  const [copied, setCopied] = reactExports.useState(false);
  const [chatOpen, setChatOpen] = reactExports.useState(false);
  const localName = localParticipant.name || localParticipant.identity || "Я";
  const remotes = participants.filter((p) => !p.isLocal);
  const remoteName = remotes[0]?.name || "Собеседник";
  const remoteScreen = screenTracks.find((t) => !t.participant.isLocal && t.publication?.isSubscribed);
  const remoteVideo = remoteScreen ?? videoTracks.find((t) => !t.participant.isLocal && t.publication?.isSubscribed);
  const localVideo = videoTracks.find((t) => t.participant.isLocal);
  const isSpeaking = remotes[0]?.isSpeaking ?? false;
  const waiting = remotes.length === 0;
  const flipCamera = async () => {
    try {
      const devices = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput");
      if (devices.length < 2) return;
      const nextFacing = facingUser ? "environment" : "user";
      const target = devices.find((d) => nextFacing === "environment" ? /back|rear|env/i.test(d.label) : /front|user|face/i.test(d.label)) ?? devices[facingUser ? 1 : 0];
      await localParticipant.switchActiveDevice("videoinput", target.deviceId);
      setFacingUser((v) => !v);
    } catch {
      try {
        const currentTrack = localParticipant.getTrackPublication(Track.Source.Camera)?.track;
        if (currentTrack) {
          const constraints = {
            facingMode: facingUser ? "environment" : "user"
          };
          await currentTrack.restartTrack(constraints);
          setFacingUser((v) => !v);
        }
      } catch {
      }
    }
  };
  const copyLink = () => {
    void navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full", style: {
    background: "linear-gradient(160deg,#0d1117 0%,#0f1f35 60%,#0a1628 100%)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 pt-safe-top pt-4 pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/icon-192.png", alt: "", className: "size-7 rounded-lg opacity-80" }),
          !waiting && /* @__PURE__ */ jsxRuntimeExports.jsx(CallTimer, {})
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MeetParticipants, { participants }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copyLink, className: `flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all ${copied ? "bg-green-500/20 text-green-400" : "bg-white/8 text-white/60 hover:bg-white/12 hover:text-white"}`, children: [
            copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-3.5" }),
            copied ? "Скопировано!" : "Ссылка"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 overflow-hidden", children: [
        remoteVideo ? /* @__PURE__ */ jsxRuntimeExports.jsx(VideoTile, { trackRef: remoteVideo }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-6 px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative flex size-28 items-center justify-center rounded-full text-5xl font-bold text-white transition-all duration-300 ${isSpeaking ? "ring-4 ring-[#2AABEE]/60 scale-105 bg-[#2AABEE]/25" : "bg-white/10"}`, children: [
            remoteName[0]?.toUpperCase() ?? "?",
            isSpeaking && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-[#2AABEE]/15 animate-ping" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-white", children: waiting ? "Ожидаем собеседника" : remoteName }),
            waiting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/35", children: "Отправь ссылку — и начнёте сразу" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copyLink, className: `flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${copied ? "bg-green-500/20 text-green-400" : "bg-[#2AABEE]/20 text-[#2AABEE] hover:bg-[#2AABEE]/30"}`, children: [
                copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4" }),
                copied ? "Скопировано!" : "Скопировать ссылку"
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-white/40", children: isSpeaking ? "говорит..." : "подключён" })
          ] })
        ] }),
        localVideo?.publication?.track && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 right-4 h-36 w-[100px] overflow-hidden rounded-2xl border border-white/15 shadow-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VideoTile, { trackRef: localVideo }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-safe-bottom pb-10 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-xs items-center justify-center gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toggleMic(), className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid size-14 place-items-center rounded-full transition-all active:scale-95 ${micOn ? "bg-white/10 ring-1 ring-white/20" : "bg-red-500/90 shadow-lg shadow-red-500/30"}`, children: micOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-5 text-white" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { className: "size-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35", children: micOn ? "Микр." : "Выкл." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toggleCam(), className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid size-14 place-items-center rounded-full transition-all active:scale-95 ${camOn ? "bg-white/20 ring-1 ring-white/30" : "bg-white/10 ring-1 ring-white/20"}`, children: camOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-5 text-white" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(VideoOff, { className: "size-5 text-white/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35", children: "Камера" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onEnd, className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-16 place-items-center rounded-full bg-red-500 shadow-xl shadow-red-500/40 transition-all active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-6 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35", children: "Завершить" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toggleScreen(), className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid size-14 place-items-center rounded-full transition-all active:scale-95 ${screenOn ? "bg-white/20 ring-1 ring-white/30" : "bg-white/10 ring-1 ring-white/20"}`, children: screenOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(MonitorOff, { className: "size-5 text-white" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "size-5 text-white/70" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35", children: "Экран" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setChatOpen((v) => !v), className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid size-14 place-items-center rounded-full transition-all active:scale-95 ${chatOpen ? "bg-[#2AABEE]/30 ring-1 ring-[#2AABEE]/50" : "bg-white/10 ring-1 ring-white/20"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: `size-5 ${chatOpen ? "text-[#2AABEE]" : "text-white/70"}` }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35", children: "Чат" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void flipCamera(), className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-14 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition-all active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlipHorizontal2, { className: "size-5 text-white/70" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35", children: "Flip" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sn, {})
    ] }),
    chatOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex w-80 shrink-0 flex-col border-l border-white/8 bg-[#0d1117]/95 backdrop-blur-sm max-md:absolute max-md:inset-0 max-md:w-full max-md:z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MeetChat, { localName, onClose: () => setChatOpen(false) }) })
  ] });
}
function NamePrompt({
  onJoin
}) {
  const [name, setName] = reactExports.useState(sessionStorage.getItem("meet_name") ?? "");
  const [mode, setMode] = reactExports.useState(sessionStorage.getItem("meet_mode") ?? "video");
  const join = () => {
    const n = name.trim();
    if (n) onJoin(n, mode === "video");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-dvh flex-col items-center justify-center bg-[#0b0f1a] px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none fixed inset-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#2AABEE]/10 blur-[120px]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-[360px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex flex-col items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-14 items-center justify-center rounded-2xl bg-[#2AABEE]/15 ring-1 ring-[#2AABEE]/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/icon-192.png", alt: "Голубь", className: "size-9 rounded-xl" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-white", children: "Войти в звонок" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-white/35", children: "Без регистрации" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), onKeyDown: (e) => e.key === "Enter" && join(), placeholder: "Твоё имя", maxLength: 40, autoFocus: true, className: "w-full rounded-2xl border border-white/8 bg-white/6 px-4 py-4 text-[15px] text-white placeholder:text-white/25 outline-none transition focus:border-[#2AABEE]/50 focus:bg-white/8" }),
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
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setMode(id), className: `flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium transition-all ${mode === id ? "bg-[#2AABEE] text-white shadow-lg shadow-[#2AABEE]/25" : "bg-white/6 text-white/50 hover:bg-white/10"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }),
          " ",
          label
        ] }, id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: join, disabled: !name.trim(), className: "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2AABEE] py-4 text-[15px] font-semibold text-white shadow-xl shadow-[#2AABEE]/20 transition-all active:scale-[0.98] disabled:opacity-30", children: [
          "Войти ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
        ] })
      ] })
    ] })
  ] });
}
function MeetRoom() {
  const {
    roomId
  } = Route$6.useParams();
  const navigate = useNavigate();
  const [token, setToken] = reactExports.useState(null);
  const [url, setUrl] = reactExports.useState(null);
  const [video, setVideo] = reactExports.useState(true);
  const [err, setErr] = reactExports.useState(null);
  const [joined, setJoined] = reactExports.useState(false);
  const autoName = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("meet_name") ?? "" : "";
  const autoMode = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("meet_mode") ?? "video" : "video";
  const autoJoin = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("meet_autojoin") === "1" : false;
  const join = async (name, withVideo) => {
    setVideo(withVideo);
    setJoined(true);
    try {
      const data = await getMeetToken(roomId, name);
      setToken(data.token);
      setUrl(data.url);
    } catch (e) {
      setErr(String(e?.message ?? e));
    }
  };
  reactExports.useEffect(() => {
    if (autoJoin && autoName) {
      sessionStorage.removeItem("meet_autojoin");
      void join(autoName, autoMode === "video");
    }
  }, []);
  if (!joined) return /* @__PURE__ */ jsxRuntimeExports.jsx(NamePrompt, { onJoin: join });
  if (err) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#0b0f1a] text-white px-6 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-16 items-center justify-center rounded-full bg-red-500/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneOff, { className: "size-7 text-red-400" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold", children: "Не удалось подключиться" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-white/40", children: err })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void navigate({
      to: "/meet"
    }), className: "rounded-xl bg-white/8 px-6 py-2.5 text-sm hover:bg-white/12", children: "Попробовать снова" })
  ] });
  if (!token || !url) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-dvh flex-col items-center justify-center gap-3 bg-[#0b0f1a]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-2 rounded-full bg-[#2AABEE] animate-pulse" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/40", children: "Подключаемся..." })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0", style: {
    height: "100dvh"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(W, { serverUrl: url, token, connect: true, video, audio: true, onDisconnected: () => void navigate({
    to: "/meet"
  }), style: {
    height: "100dvh"
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RoomInner, { onEnd: () => void navigate({
    to: "/meet"
  }), video }) }) });
}
export {
  MeetRoom as component
};
