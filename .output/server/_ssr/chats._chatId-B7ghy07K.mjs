import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, u as useRouter, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { a as useAuth, x as useSidebar, n as getAvatarSignedUrl, y as getSecretKey, z as isEncrypted, B as decryptMessage, C as markChatRead, V as VideoNoteRecorder, E as VoiceRoom, F as CallRoom, P as PollComposer, U as UserAvatar, G as isOnline, H as formatLastSeen, S as Select, I as SelectTrigger, J as SelectContent, K as SelectItem, L as isEncryptedAttachmentType, M as originalMimeFromEncryptedType, r as cn, N as MessageAlbum, O as MessageAudio, Q as MessageVideoNote, T as PollCard, W as Linkified, X as TwEmoji, Y as CHAT_EMOJIS, Z as VoiceWave, _ as PostComments, $ as Route$l, a0 as encryptBlob, a1 as encryptMessage, a2 as markEncryptedType, a3 as setSecretKey } from "./router-NWoZrsSi.mjs";
import { s as supabase } from "./client-UuWEQ51_.mjs";
import { n as ns } from "../_libs/react-virtuoso.mjs";
import "../_libs/seroval.mjs";
import "../_libs/livekit-client.mjs";
import "../_libs/react-dom.mjs";
import { X, n as Pencil, o as Copy, F as Forward, T as Trash2, p as PanelLeftOpen, q as ArrowLeft, e as Lock, P as Phone, E as EllipsisVertical, V as Video, b as Search, S as Settings, r as UserMinus, s as UserPlus, t as Clock, l as Pin, u as PinOff, v as Check, w as MessageSquare, x as CheckCheck, y as ChevronDown, z as CornerUpLeft, D as ImagePlus, j as Paperclip, G as ChartColumn, H as Smile, J as LoaderCircle, K as Square, i as Mic, N as Mail, O as SmilePlus } from "../_libs/lucide-react.mjs";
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
import "../_libs/zustand.mjs";
import "../_libs/zod.mjs";
const MessageList = reactExports.forwardRef(({
  style,
  children
}, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, style, className: "mx-auto box-border w-full max-w-2xl min-w-0 px-2 sm:px-4 md:max-w-4xl md:px-6", children }));
MessageList.displayName = "MessageList";
const VIRTUOSO_COMPONENTS = {
  Header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20" }),
  Footer: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24" }),
  List: MessageList
};
const chatCache = /* @__PURE__ */ new Map();
function formatDayLabel(iso) {
  const d = new Date(iso);
  const now = /* @__PURE__ */ new Date();
  const startOfDay = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.floor((startOfDay(now) - startOfDay(d)) / 864e5);
  if (diffDays === 0) return "Сегодня";
  if (diffDays === 1) return "Вчера";
  if (diffDays < 7) return d.toLocaleDateString("ru-RU", {
    weekday: "long"
  });
  if (d.getFullYear() === now.getFullYear()) return d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long"
  });
  return d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function ChatRoomRoute() {
  const {
    chatId
  } = Route$l.useParams();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ChatRoomScreen, { chatId });
}
function CallBubble({
  body,
  onCall
}) {
  const isVideo = body.startsWith("📹");
  const Icon = isVideo ? Video : Phone;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
    e.stopPropagation();
    onCall?.(isVideo);
  }, className: "flex items-center gap-3 py-0.5 pr-1 text-left active:opacity-70", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2AABEE]/12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-[18px] text-[#2AABEE]", strokeWidth: 2 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13.5px] font-semibold leading-tight text-gray-900", children: isVideo ? "Видеозвонок" : "Голосовой звонок" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] leading-tight mt-0.5 text-gray-500", children: "Нажмите, чтобы перезвонить" })
    ] })
  ] });
}
function ChatRoomScreen({
  chatId,
  active = true
}) {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();
  const chatsCollapsed = useSidebar((s) => s.chatsCollapsed);
  const setChatsCollapsed = useSidebar((s) => s.setChatsCollapsed);
  const cached = chatCache.get(chatId);
  const [header, setHeader] = reactExports.useState(cached?.header ?? null);
  const [messages, setMessages] = reactExports.useState(cached?.messages ?? []);
  const knownMsgIdsRef = reactExports.useRef(new Set((cached?.messages ?? []).map((m) => m.id)));
  reactExports.useEffect(() => {
    knownMsgIdsRef.current = new Set(messages.map((m) => m.id));
  }, [chatId]);
  reactExports.useEffect(() => {
    const s = knownMsgIdsRef.current;
    for (const m of messages) s.add(m.id);
  }, [messages]);
  const [authors, setAuthors] = reactExports.useState(cached?.authors ?? {});
  const [input, setInput] = reactExports.useState(() => {
    try {
      return localStorage.getItem(`golub.draft.${chatId}`) ?? "";
    } catch {
      return "";
    }
  });
  reactExports.useEffect(() => {
    try {
      setInput(localStorage.getItem(`golub.draft.${chatId}`) ?? "");
    } catch {
    }
  }, [chatId]);
  reactExports.useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        if (input) localStorage.setItem(`golub.draft.${chatId}`, input);
        else localStorage.removeItem(`golub.draft.${chatId}`);
      } catch {
      }
    }, 250);
    return () => window.clearTimeout(t);
  }, [chatId, input]);
  const [error, setError] = reactExports.useState(null);
  const [dmPeerId, setDmPeerId] = reactExports.useState(cached?.dmPeerId ?? null);
  const [dmPeerUsername, setDmPeerUsername] = reactExports.useState(cached?.dmPeerUsername ?? null);
  const [contactRowId, setContactRowId] = reactExports.useState(cached?.contactRowId ?? null);
  const [peerReadAt, setPeerReadAt] = reactExports.useState(0);
  const [peerLastSeen, setPeerLastSeen] = reactExports.useState(null);
  const [, forcePresenceTick] = reactExports.useState(0);
  const [msgTtlSeconds, setMsgTtlSeconds] = reactExports.useState(cached?.msgTtlSeconds ?? 604800);
  const [pinnedMessageId, setPinnedMessageId] = reactExports.useState(cached?.pinnedMessageId ?? null);
  const [searchOpen, setSearchOpen] = reactExports.useState(false);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [searchResults, setSearchResults] = reactExports.useState([]);
  const [searchLoading, setSearchLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const q = searchQuery.trim();
    if (!searchOpen || q.length < 2) {
      setSearchResults([]);
      setSearchLoading(false);
      return;
    }
    setSearchLoading(true);
    const t = setTimeout(async () => {
      const {
        data,
        error: error2
      } = await supabase.rpc("search_messages", {
        _q: q,
        _chat_id: chatId,
        _limit: 30
      });
      if (!error2) setSearchResults(data ?? []);
      setSearchLoading(false);
    }, 250);
    return () => clearTimeout(t);
  }, [searchQuery, searchOpen, chatId]);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "f" || e.key === "F")) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);
  const virtuosoRef = reactExports.useRef(null);
  const messagesRef = reactExports.useRef(messages);
  messagesRef.current = messages;
  const jumpToMessage = reactExports.useCallback((id) => {
    const idx = messagesRef.current.findIndex((m) => m.id === id);
    const highlight = () => {
      const el = document.querySelector(`[data-msg-id="${id}"]`);
      if (el) {
        el.classList.add("ring-2", "ring-[#2AABEE]");
        setTimeout(() => el.classList.remove("ring-2", "ring-[#2AABEE]"), 1500);
      }
    };
    if (idx >= 0) {
      virtuosoRef.current?.scrollToIndex({
        index: idx,
        align: "center",
        behavior: "smooth"
      });
      setTimeout(highlight, 350);
    } else {
      highlight();
    }
  }, []);
  const [forwardIds, setForwardIds] = reactExports.useState(null);
  const [forwardChats, setForwardChats] = reactExports.useState([]);
  const [forwardLoading, setForwardLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!forwardIds || !user) return;
    let cancelled = false;
    setForwardLoading(true);
    (async () => {
      const {
        data: mem
      } = await supabase.from("chat_members").select("chat_id, chats!inner(id, name, kind, avatar_url, broadcast_only)").eq("user_id", user.id);
      const rows = mem ?? [];
      const {
        data: roles
      } = await supabase.from("chat_members").select("chat_id, role").eq("user_id", user.id);
      const roleMap = /* @__PURE__ */ new Map();
      (roles ?? []).forEach((r) => roleMap.set(r.chat_id, r.role));
      const list = [];
      for (const m of rows) {
        const c = m.chats;
        if (!c) continue;
        if (c.broadcast_only && roleMap.get(c.id) !== "owner" && roleMap.get(c.id) !== "admin") continue;
        let display = c.name ?? "Чат";
        let avatar = c.avatar_url;
        if (c.kind === "dm") {
          const {
            data: members
          } = await supabase.from("chat_members").select("user_id").eq("chat_id", c.id);
          const otherId = members?.find((x) => x.user_id !== user.id)?.user_id;
          if (otherId) {
            const {
              data: p
            } = await supabase.from("profiles").select("username, display_name, avatar_url").eq("id", otherId).maybeSingle();
            if (p) {
              display = p.display_name || (p.username ? `@${p.username}` : "Собеседник");
              avatar = p.avatar_url ?? null;
            }
          }
        }
        list.push({
          id: c.id,
          name: display,
          avatar_url: await getAvatarSignedUrl(avatar)
        });
      }
      if (!cancelled) {
        setForwardChats(list);
        setForwardLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [forwardIds, user]);
  const doForward = async (targetChatId) => {
    if (!forwardIds || !user) return;
    const ordered = messages.filter((m) => forwardIds.includes(m.id));
    const rows = ordered.map((m) => ({
      chat_id: targetChatId,
      author_id: user.id,
      body: m.body,
      attachment_path: m.attachment_path ?? null,
      attachment_type: m.attachment_type ?? null,
      // Preserve original author through forward chains
      forward_from_author_id: m.forward_from_author_id ?? m.author_id,
      forward_from_chat_id: m.forward_from_chat_id ?? m.chat_id,
      forward_from_message_id: m.forward_from_message_id ?? m.id
    }));
    if (rows.length === 0) return;
    const {
      error: e
    } = await supabase.from("messages").insert(rows);
    if (e) {
      setError(e.message);
      return;
    }
    setForwardIds(null);
    setForwardChats([]);
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
    if (targetChatId !== chatId) navigate({
      to: "/chats/$chatId",
      params: {
        chatId: targetChatId
      }
    });
  };
  const [typingUsers, setTypingUsers] = reactExports.useState({});
  const typingChannelRef = reactExports.useRef(null);
  const lastTypingSentRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (!user) return;
    const ch = supabase.channel(`typing:${chatId}`, {
      config: {
        broadcast: {
          self: false
        }
      }
    });
    ch.on("broadcast", {
      event: "typing"
    }, (payload) => {
      const uid = payload.payload?.user_id;
      if (!uid || uid === user.id) return;
      setTypingUsers((prev) => ({
        ...prev,
        [uid]: Date.now() + 4e3
      }));
    }).subscribe();
    typingChannelRef.current = ch;
    const cleanup = window.setInterval(() => {
      setTypingUsers((prev) => {
        const now = Date.now();
        const next = {};
        let changed = false;
        for (const k in prev) {
          if (prev[k] > now) next[k] = prev[k];
          else changed = true;
        }
        return changed ? next : prev;
      });
    }, 1e3);
    return () => {
      window.clearInterval(cleanup);
      void supabase.removeChannel(ch);
      typingChannelRef.current = null;
    };
  }, [chatId, user]);
  const sendTyping = () => {
    const now = Date.now();
    if (now - lastTypingSentRef.current < 2500) return;
    lastTypingSentRef.current = now;
    const ch = typingChannelRef.current;
    if (!ch || !user) return;
    void ch.send({
      type: "broadcast",
      event: "typing",
      payload: {
        user_id: user.id
      }
    });
  };
  const typingNames = Object.keys(typingUsers).map((uid) => authors[uid]?.display_name).filter((n) => !!n);
  const [reactions, setReactions] = reactExports.useState({});
  const [reactionPickerFor, setReactionPickerFor] = reactExports.useState(null);
  const [reactionPickerAnchor, setReactionPickerAnchor] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!reactionPickerFor) return;
    const onKey = (e) => {
      if (e.key === "Escape") setReactionPickerFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reactionPickerFor]);
  const [commentsFor, setCommentsFor] = reactExports.useState(null);
  const [commentCounts, setCommentCounts] = reactExports.useState({});
  const [loadedChatId, setLoadedChatId] = reactExports.useState(cached ? chatId : null);
  const activeRef = reactExports.useRef(active);
  reactExports.useEffect(() => {
    activeRef.current = active;
  }, [active]);
  const [showJump, setShowJump] = reactExports.useState(false);
  const [unreadBelow, setUnreadBelow] = reactExports.useState(0);
  const nearBottomRef = reactExports.useRef(true);
  const lastMsgCountRef = reactExports.useRef(0);
  const [floatingDay, setFloatingDay] = reactExports.useState(null);
  const floatingHideRef = reactExports.useRef(null);
  const handleAtBottom = reactExports.useCallback((atBottom) => {
    nearBottomRef.current = atBottom;
    setShowJump(!atBottom);
    if (atBottom) setUnreadBelow(0);
  }, []);
  reactExports.useEffect(() => {
    const prev = lastMsgCountRef.current;
    lastMsgCountRef.current = messages.length;
    if (messages.length > prev && !nearBottomRef.current) {
      setUnreadBelow((c) => c + (messages.length - prev));
    }
  }, [messages.length]);
  const jumpToBottom = reactExports.useCallback(() => {
    const len = messagesRef.current.length;
    if (len === 0) return;
    virtuosoRef.current?.scrollToIndex({
      index: len - 1,
      align: "end",
      behavior: "smooth"
    });
    setUnreadBelow(0);
  }, []);
  const didScrollForChat = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (messages.length === 0) return;
    if (didScrollForChat.current === chatId) return;
    didScrollForChat.current = chatId;
    requestAnimationFrame(() => {
      virtuosoRef.current?.scrollToIndex({
        index: messages.length - 1,
        align: "end"
      });
    });
  }, [chatId, messages.length]);
  const [secretKey, setSecretKeyState] = reactExports.useState(null);
  const [needsKey, setNeedsKey] = reactExports.useState(false);
  const [keyInput, setKeyInput] = reactExports.useState("");
  const [keyError, setKeyError] = reactExports.useState(null);
  const [secretSetupOpen, setSecretSetupOpen] = reactExports.useState(false);
  const [secretSetupInput, setSecretSetupInput] = reactExports.useState("");
  const [decrypted, setDecrypted] = reactExports.useState({});
  reactExports.useEffect(() => {
    setSecretKeyState(getSecretKey(chatId));
  }, [chatId]);
  const displayBody = (m) => {
    if (!m.body) return null;
    if (!isEncrypted(m.body)) return m.body;
    return decrypted[m.id] ?? null;
  };
  reactExports.useEffect(() => {
    if (!header?.isSecret) return;
    const encryptedMsgs = messages.filter((m) => m.body && isEncrypted(m.body) && !(m.id in decrypted));
    if (encryptedMsgs.length === 0) {
      if (!secretKey && messages.some((m) => m.body && isEncrypted(m.body))) setNeedsKey(true);
      return;
    }
    if (!secretKey) {
      setNeedsKey(true);
      return;
    }
    let cancelled = false;
    (async () => {
      const updates = {};
      for (const m of encryptedMsgs) {
        try {
          updates[m.id] = await decryptMessage(m.body, secretKey);
        } catch {
          updates[m.id] = "🔒 не удаётся расшифровать";
        }
      }
      if (!cancelled && Object.keys(updates).length) {
        setDecrypted((prev) => ({
          ...prev,
          ...updates
        }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [messages, secretKey, header?.isSecret, decrypted]);
  const submitKey = (e) => {
    e.preventDefault();
    const k = keyInput.trim();
    if (k.length < 4) {
      setKeyError("Минимум 4 символа");
      return;
    }
    setSecretKey(chatId, k);
    setSecretKeyState(k);
    setDecrypted({});
    setNeedsKey(false);
    setKeyInput("");
    setKeyError(null);
  };
  reactExports.useEffect(() => {
    if (!user || messages.length === 0) {
      setReactions({});
      return;
    }
    let cancelled = false;
    (async () => {
      const messageIds = messages.map((m) => m.id);
      const {
        data
      } = await supabase.from("message_reactions").select("message_id, user_id, emoji").in("message_id", messageIds);
      if (cancelled || !data) return;
      const map = {};
      for (const r of data) {
        (map[r.message_id] ??= []).push({
          user_id: r.user_id,
          emoji: r.emoji
        });
      }
      setReactions(map);
    })();
    return () => {
      cancelled = true;
    };
  }, [user, messages]);
  reactExports.useEffect(() => {
    if (!user) return;
    const ch = supabase.channel(`reactions:${chatId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "message_reactions"
    }, (payload) => {
      const r = payload.new;
      setReactions((prev) => {
        const list = prev[r.message_id] ?? [];
        if (list.some((x) => x.user_id === r.user_id && x.emoji === r.emoji)) return prev;
        return {
          ...prev,
          [r.message_id]: [...list, {
            user_id: r.user_id,
            emoji: r.emoji
          }]
        };
      });
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "message_reactions"
    }, (payload) => {
      const r = payload.old;
      if (!r.message_id) return;
      setReactions((prev) => {
        const list = prev[r.message_id];
        if (!list) return prev;
        return {
          ...prev,
          [r.message_id]: list.filter((x) => !(x.user_id === r.user_id && x.emoji === r.emoji))
        };
      });
    }).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [chatId, user]);
  reactExports.useEffect(() => {
    if (!user || messages.length === 0 || header?.kind !== "channel") return;
    let cancelled = false;
    (async () => {
      const ids = messages.map((m) => m.id);
      const {
        data
      } = await supabase.from("post_comments").select("message_id").in("message_id", ids);
      if (cancelled || !data) return;
      const counts = {};
      for (const row of data) {
        counts[row.message_id] = (counts[row.message_id] ?? 0) + 1;
      }
      setCommentCounts(counts);
    })();
    return () => {
      cancelled = true;
    };
  }, [user, messages, header?.kind]);
  reactExports.useEffect(() => {
    if (!user || header?.kind !== "channel") return;
    const ch = supabase.channel(`post_comments_counts:${chatId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "post_comments",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const c = payload.new;
      setCommentCounts((prev) => ({
        ...prev,
        [c.message_id]: (prev[c.message_id] ?? 0) + 1
      }));
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "post_comments",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const c = payload.old;
      if (!c.message_id) return;
      setCommentCounts((prev) => ({
        ...prev,
        [c.message_id]: Math.max(0, (prev[c.message_id] ?? 0) - 1)
      }));
    }).subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [chatId, user, header?.kind]);
  const toggleReaction = async (messageId, emoji) => {
    if (!user) return;
    const mine = (reactions[messageId] ?? []).filter((r) => r.user_id === user.id);
    const alreadySame = mine.some((r) => r.emoji === emoji);
    setReactions((prev) => {
      const others = (prev[messageId] ?? []).filter((r) => r.user_id !== user.id);
      return {
        ...prev,
        [messageId]: alreadySame ? others : [...others, {
          user_id: user.id,
          emoji
        }]
      };
    });
    if (mine.length > 0) {
      const {
        error: delErr
      } = await supabase.from("message_reactions").delete().eq("message_id", messageId).eq("user_id", user.id);
      if (delErr) {
        setReactions((prev) => ({
          ...prev,
          [messageId]: [...(prev[messageId] ?? []).filter((r) => r.user_id !== user.id), ...mine]
        }));
        toast.error("Не удалось убрать реакцию");
        return;
      }
    }
    if (!alreadySame) {
      const {
        error: error2
      } = await supabase.from("message_reactions").insert({
        message_id: messageId,
        user_id: user.id,
        emoji
      });
      if (error2) {
        setReactions((prev) => ({
          ...prev,
          [messageId]: (prev[messageId] ?? []).filter((r) => r.user_id !== user.id)
        }));
        toast.error("Не удалось поставить реакцию");
      }
    }
  };
  const [prevReadAt, setPrevReadAt] = reactExports.useState(null);
  const [unreadAnchorId, setUnreadAnchorId] = reactExports.useState(null);
  const openingBottomLockUntilRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const nextCached = chatCache.get(chatId);
    setHeader(nextCached?.header ?? null);
    setMessages(nextCached?.messages ?? []);
    setAuthors(nextCached?.authors ?? {});
    setDmPeerId(nextCached?.dmPeerId ?? null);
    setDmPeerUsername(nextCached?.dmPeerUsername ?? null);
    setContactRowId(nextCached?.contactRowId ?? null);
    setMsgTtlSeconds(nextCached?.msgTtlSeconds ?? 604800);
    setPinnedMessageId(nextCached?.pinnedMessageId ?? null);
    setLoadedChatId(nextCached ? chatId : null);
    knownMsgIdsRef.current = new Set((nextCached?.messages ?? []).map((m) => m.id));
    setPrevReadAt(null);
    setUnreadAnchorId(null);
    nearBottomRef.current = true;
    lastMsgCountRef.current = 0;
    openingBottomLockUntilRef.current = 0;
    setShowJump(false);
    setUnreadBelow(0);
    setPeerReadAt(0);
    setError(null);
    setReactionPickerFor(null);
  }, [chatId]);
  reactExports.useEffect(() => {
    if (!user || !active) return;
    let cancelled = false;
    (async () => {
      if (prevReadAt === null) {
        const {
          data: my
        } = await supabase.from("chat_reads").select("last_read_at").eq("chat_id", chatId).eq("user_id", user.id).maybeSingle();
        if (cancelled) return;
        setPrevReadAt(my?.last_read_at ? new Date(my.last_read_at).getTime() : 0);
      }
      await supabase.from("chat_reads").upsert({
        chat_id: chatId,
        user_id: user.id,
        last_read_at: (/* @__PURE__ */ new Date()).toISOString()
      }, {
        onConflict: "chat_id,user_id"
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [chatId, user, active, prevReadAt]);
  reactExports.useEffect(() => {
    if (unreadAnchorId !== null) return;
    if (prevReadAt === null || !user || messages.length === 0) return;
    if (prevReadAt === 0) return;
    const m = messages.find((x) => x.author_id !== user.id && new Date(x.created_at).getTime() > prevReadAt);
    if (m) setUnreadAnchorId(m.id);
  }, [messages, prevReadAt, user, unreadAnchorId]);
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const {
        data
      } = await supabase.from("chat_reads").select("user_id, last_read_at").eq("chat_id", chatId);
      if (cancelled || !data) return;
      const peer = data.filter((r) => r.user_id !== user.id).reduce((acc, r) => Math.max(acc, new Date(r.last_read_at).getTime()), 0);
      setPeerReadAt(peer);
    })();
    const ch = supabase.channel(`chat-reads:${chatId}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "chat_reads",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const row = payload.new;
      if (!row || row.user_id === user.id) return;
      setPeerReadAt((p) => Math.max(p, new Date(row.last_read_at).getTime()));
    }).subscribe();
    return () => {
      cancelled = true;
      void supabase.removeChannel(ch);
    };
  }, [chatId, user]);
  reactExports.useEffect(() => {
    if (!dmPeerId) {
      setPeerLastSeen(null);
      return;
    }
    let cancelled = false;
    const fetchLastSeen = async () => {
      const {
        data
      } = await supabase.from("profiles").select("last_seen_at").eq("id", dmPeerId).maybeSingle();
      if (!cancelled && data) setPeerLastSeen(data.last_seen_at ?? null);
    };
    void fetchLastSeen();
    const poll = window.setInterval(() => void fetchLastSeen(), 3e4);
    const tick = window.setInterval(() => forcePresenceTick((n) => n + 1), 2e4);
    const ch = supabase.channel(`presence:${dmPeerId}`).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "profiles",
      filter: `id=eq.${dmPeerId}`
    }, (payload) => {
      const row = payload.new;
      if (row) setPeerLastSeen(row.last_seen_at ?? null);
    }).subscribe();
    return () => {
      cancelled = true;
      window.clearInterval(poll);
      window.clearInterval(tick);
      void supabase.removeChannel(ch);
    };
  }, [dmPeerId]);
  reactExports.useEffect(() => {
    let cancelled = false;
    const STALE_MS = 45e3;
    const refresh = async () => {
      const cutoff = new Date(Date.now() - STALE_MS).toISOString();
      void supabase.from("voice_participants").delete().lt("last_seen", cutoff).eq("chat_id", chatId);
      const {
        count
      } = await supabase.from("voice_participants").select("user_id", {
        count: "exact",
        head: true
      }).eq("chat_id", chatId).gte("last_seen", cutoff);
      if (!cancelled) setVoiceCount(count ?? 0);
    };
    void refresh();
    const ch = supabase.channel(`voice-count:${chatId}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "voice_participants",
      filter: `chat_id=eq.${chatId}`
    }, () => {
      void refresh();
    }).subscribe();
    const poll = window.setInterval(() => {
      void refresh();
    }, 2e4);
    return () => {
      cancelled = true;
      window.clearInterval(poll);
      void supabase.removeChannel(ch);
    };
  }, [chatId]);
  reactExports.useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      if (chatCache.has(chatId)) {
        markChatRead(chatId);
        void fetchLatest();
        return;
      }
      const [chatRes, membershipRes, msgsRes] = await Promise.all([supabase.from("chats").select("id, name, kind, broadcast_only, avatar_url, message_ttl_seconds, is_secret, pinned_message_id").eq("id", chatId).maybeSingle(), supabase.from("chat_members").select("role").eq("chat_id", chatId).eq("user_id", user.id).maybeSingle(), supabase.from("messages").select("id, chat_id, author_id, body, created_at, attachment_path, attachment_type, reply_to_id, edited_at, forward_from_author_id, forward_from_chat_id, forward_from_message_id").eq("chat_id", chatId).gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).order("created_at", {
        ascending: false
      }).limit(200)]);
      const chat = chatRes.data;
      if (!chat) {
        if (!cancelled) navigate({
          to: "/chats",
          replace: true
        });
        return;
      }
      markChatRead(chatId);
      const kind = chat.kind ?? "dm";
      const isAdmin = membershipRes.data?.role === "owner" || membershipRes.data?.role === "admin";
      const canPost = !chat.broadcast_only || isAdmin;
      const h = {
        display_name: chat.name ?? "Чат",
        kind,
        broadcast_only: chat.broadcast_only,
        avatar_url: null,
        canPost,
        isAdmin,
        isSecret: !!chat.is_secret
      };
      let avatarPath = chat.avatar_url ?? null;
      let nextDmPeerId = null;
      let nextDmPeerUsername = null;
      let nextContactRowId = null;
      if (kind === "dm") {
        const {
          data: members
        } = await supabase.from("chat_members").select("user_id").eq("chat_id", chatId);
        const otherId = members?.find((m) => m.user_id !== user.id)?.user_id ?? null;
        nextDmPeerId = otherId;
        if (otherId) {
          const [{
            data: op
          }, {
            data: existing
          }] = await Promise.all([supabase.from("profiles").select("username, display_name, avatar_url").eq("id", otherId).maybeSingle(), supabase.from("contacts").select("id").eq("owner_id", user.id).eq("contact_id", otherId).maybeSingle()]);
          if (op) {
            h.display_name = op.display_name || (op.username ? `@${op.username}` : "Собеседник");
            avatarPath = op.avatar_url ?? null;
            nextDmPeerUsername = op.username ?? null;
          }
          nextContactRowId = existing?.id ?? null;
        }
      }
      h.avatar_url = await getAvatarSignedUrl(avatarPath);
      if (!cancelled) {
        const ttl = chat.message_ttl_seconds ?? 604800;
        const msgs = (msgsRes.data ?? []).slice().sort((a, b) => a.created_at.localeCompare(b.created_at));
        const nextPinned = chat.pinned_message_id ?? null;
        chatCache.set(chatId, {
          header: h,
          messages: msgs,
          authors: {},
          dmPeerId: nextDmPeerId,
          dmPeerUsername: nextDmPeerUsername,
          contactRowId: nextContactRowId,
          msgTtlSeconds: ttl,
          pinnedMessageId: nextPinned
        });
        reactExports.startTransition(() => {
          setMsgTtlSeconds(ttl);
          setMessages(msgs);
          setHeader(h);
          setAuthors({});
          setDmPeerId(nextDmPeerId);
          setDmPeerUsername(nextDmPeerUsername);
          setContactRowId(nextContactRowId);
          setPinnedMessageId(nextPinned);
          setPeerReadAt(0);
          setError(null);
          setReactionPickerFor(null);
          setLoadedChatId(chatId);
        });
      }
    })();
    const fetchLatest = async () => {
      if (cancelled) return;
      const {
        data: fresh
      } = await supabase.from("messages").select("id, chat_id, author_id, body, created_at, attachment_path, attachment_type, reply_to_id, edited_at, forward_from_author_id, forward_from_chat_id, forward_from_message_id").eq("chat_id", chatId).gt("expires_at", (/* @__PURE__ */ new Date()).toISOString()).order("created_at", {
        ascending: false
      }).limit(200);
      if (!cancelled && fresh) {
        setMessages((prev) => {
          const byId = new Map(fresh.map((m) => [m.id, m]));
          const newestFresh = fresh.reduce((max, m) => m.created_at > max ? m.created_at : max, "");
          for (const m of prev) {
            if (!byId.has(m.id) && m.created_at > newestFresh) byId.set(m.id, m);
          }
          return Array.from(byId.values()).sort((a, b) => a.created_at.localeCompare(b.created_at));
        });
      }
    };
    const channel = supabase.channel(`chat:${chatId}`).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "messages",
      filter: `chat_id=eq.${chatId}`
    }, (payload) => {
      const m = payload.new;
      if (m?.id) {
        setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
      }
      void fetchLatest();
      markChatRead(chatId);
      if (activeRef.current && user && m.author_id !== user.id) {
        void supabase.from("chat_reads").upsert({
          chat_id: chatId,
          user_id: user.id,
          last_read_at: (/* @__PURE__ */ new Date()).toISOString()
        }, {
          onConflict: "chat_id,user_id"
        });
      }
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "messages"
    }, (payload) => {
      const oldId = payload.old?.id;
      if (!oldId) return;
      setMessages((prev) => prev.filter((x) => x.id !== oldId));
    }).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "messages"
    }, (payload) => {
      const updated = payload.new;
      if (updated.chat_id !== chatId) return;
      setMessages((prev) => prev.map((x) => x.id === updated.id ? {
        ...x,
        ...updated
      } : x));
    }).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "chats",
      filter: `id=eq.${chatId}`
    }, (payload) => {
      const next = payload.new.pinned_message_id ?? null;
      setPinnedMessageId(next);
    }).subscribe();
    const onVisible = () => {
      if (document.visibilityState === "visible") void fetchLatest();
    };
    document.addEventListener("visibilitychange", onVisible);
    const pollInterval = window.setInterval(() => void fetchLatest(), 3e3);
    return () => {
      cancelled = true;
      window.clearInterval(pollInterval);
      document.removeEventListener("visibilitychange", onVisible);
      void supabase.removeChannel(channel);
    };
  }, [chatId, user, navigate]);
  reactExports.useEffect(() => {
    const entry = chatCache.get(chatId);
    if (entry) chatCache.set(chatId, {
      ...entry,
      messages,
      authors,
      header: header ?? entry.header,
      pinnedMessageId
    });
  }, [chatId, messages, authors, header, pinnedMessageId]);
  reactExports.useEffect(() => {
    if (!user) return;
    const ids = /* @__PURE__ */ new Set();
    for (const m of messages) {
      if (header?.kind === "group" && m.author_id !== user.id && !(m.author_id in authors)) ids.add(m.author_id);
      const f = m.forward_from_author_id;
      if (f && f !== user.id && !(f in authors)) ids.add(f);
    }
    const missing = Array.from(ids);
    if (missing.length === 0) return;
    let cancelled = false;
    (async () => {
      const {
        data
      } = await supabase.from("profiles").select("id, display_name, username").in("id", missing);
      if (cancelled || !data) return;
      setAuthors((prev) => {
        const next = {
          ...prev
        };
        for (const p of data) {
          next[p.id] = {
            display_name: p.display_name || (p.username ? `@${p.username}` : "Участник"),
            username: p.username ?? null
          };
        }
        return next;
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [messages, header?.kind, user, authors]);
  const [attachments, setAttachments] = reactExports.useState([]);
  const [uploading, setUploading] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const [pollOpen, setPollOpen] = reactExports.useState(false);
  const [attachMenuOpen, setAttachMenuOpen] = reactExports.useState(false);
  const MAX_ATTACHMENTS = 10;
  const pickAttachments = (files) => {
    if (!files || files.length === 0) return;
    const accepted = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) {
        setError("Можно прикреплять только изображения");
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError("Файл слишком большой (макс. 10 МБ)");
        continue;
      }
      accepted.push({
        file,
        previewUrl: URL.createObjectURL(file),
        id: crypto.randomUUID()
      });
    }
    if (accepted.length === 0) return;
    setError(null);
    setAttachments((prev) => {
      const merged = [...prev, ...accepted].slice(0, MAX_ATTACHMENTS);
      if (prev.length + accepted.length > MAX_ATTACHMENTS) {
        setError(`Максимум ${MAX_ATTACHMENTS} изображений`);
      }
      return merged;
    });
  };
  const removeAttachment = (id) => {
    setAttachments((prev) => {
      const found = prev.find((a) => a.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((a) => a.id !== id);
    });
  };
  const clearAttachments = () => {
    attachments.forEach((a) => URL.revokeObjectURL(a.previewUrl));
    setAttachments([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const [videoNoteOpen, setVideoNoteOpen] = reactExports.useState(false);
  const [videoNoteAuto, setVideoNoteAuto] = reactExports.useState(false);
  const [videoStopSignal, setVideoStopSignal] = reactExports.useState(0);
  const [videoCancelSignal, setVideoCancelSignal] = reactExports.useState(0);
  const sendVideoNote = async (blob, mime) => {
    if (!user) return;
    if (header?.isSecret && !secretKey) {
      setNeedsKey(true);
      return;
    }
    const ext = mime.includes("mp4") ? "mp4" : "webm";
    const path = `${chatId}/${user.id}/${crypto.randomUUID()}.${ext}`;
    const origType = `videonote/${ext}`;
    let uploadBlob = blob;
    let uploadContentType = mime || `video/${ext}`;
    let storedType = origType;
    if (header?.isSecret && secretKey) {
      try {
        uploadBlob = await encryptBlob(blob, secretKey);
      } catch {
        setError("Не удалось зашифровать вложение");
        return;
      }
      uploadContentType = "application/octet-stream";
      storedType = markEncryptedType(origType);
    }
    const {
      error: upErr
    } = await supabase.storage.from("chat-media").upload(path, uploadBlob, {
      contentType: uploadContentType,
      upsert: false
    });
    if (upErr) {
      setError(upErr.message);
      return;
    }
    const {
      data: inserted,
      error: insErr
    } = await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: null,
      attachment_path: path,
      attachment_type: storedType,
      expires_at: new Date(Date.now() + msgTtlSeconds * 1e3).toISOString()
    }).select("*").single();
    if (insErr) {
      setError(insErr.message);
      return;
    }
    if (inserted) {
      const m = inserted;
      setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
    }
  };
  const [recording, setRecording] = reactExports.useState(false);
  const [recDuration, setRecDuration] = reactExports.useState(0);
  const recorderRef = reactExports.useRef(null);
  const recChunksRef = reactExports.useRef([]);
  const recStreamRef = reactExports.useRef(null);
  const recTimerRef = reactExports.useRef(null);
  const recCancelledRef = reactExports.useRef(false);
  const recStartXRef = reactExports.useRef(null);
  const [recSwipe, setRecSwipe] = reactExports.useState(0);
  const SWIPE_CANCEL_THRESHOLD = 80;
  const [recordMode, setRecordMode] = reactExports.useState("voice");
  const holdTimerRef = reactExports.useRef(null);
  const holdStartedRef = reactExports.useRef(false);
  const stopMediaTracks = () => {
    recStreamRef.current?.getTracks().forEach((t) => t.stop());
    recStreamRef.current = null;
    if (recTimerRef.current) {
      window.clearInterval(recTimerRef.current);
      recTimerRef.current = null;
    }
  };
  const startRecording = async () => {
    if (!user || recording) return;
    setError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        toast.error("Браузер не поддерживает запись звука. Откройте приложение в Safari или Chrome.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 48e3,
          sampleSize: 16,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      recStreamRef.current = stream;
      const mimeCandidates = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/webm", "audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/aac"];
      const mime = mimeCandidates.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported?.(m)) ?? "";
      const mr = mime ? new MediaRecorder(stream, {
        mimeType: mime,
        audioBitsPerSecond: 64e3
      }) : new MediaRecorder(stream, {
        audioBitsPerSecond: 64e3
      });
      recorderRef.current = mr;
      recChunksRef.current = [];
      recCancelledRef.current = false;
      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recChunksRef.current.push(e.data);
      };
      mr.onstop = async () => {
        const tracks = recStreamRef.current;
        stopMediaTracks();
        setRecording(false);
        if (recCancelledRef.current) {
          recChunksRef.current = [];
          return;
        }
        const blob = new Blob(recChunksRef.current, {
          type: mr.mimeType || "audio/webm"
        });
        recChunksRef.current = [];
        if (blob.size < 500) return;
        await sendVoice(blob);
        void tracks;
      };
      mr.start();
      const startedAt = Date.now();
      setRecording(true);
      setRecDuration(0);
      recTimerRef.current = window.setInterval(() => {
        setRecDuration(Math.floor((Date.now() - startedAt) / 1e3));
      }, 250);
    } catch (e) {
      stopMediaTracks();
      setRecording(false);
      const err = e;
      if (err.name === "NotAllowedError" || err.name === "SecurityError") {
        toast.error("Доступ к микрофону заблокирован. Разрешите его в настройках браузера.");
      } else if (err.name === "NotFoundError") {
        toast.error("Микрофон не найден. Подключите микрофон и попробуйте снова.");
      } else if (err.name === "NotReadableError") {
        toast.error("Микрофон занят другим приложением. Закройте его и попробуйте снова.");
      } else {
        setError(err.message ?? "Не удалось получить микрофон");
      }
    }
  };
  const stopRecording = () => {
    if (!recorderRef.current) return;
    recCancelledRef.current = false;
    try {
      recorderRef.current.stop();
    } catch {
    }
  };
  const cancelRecording = () => {
    if (!recorderRef.current) {
      stopMediaTracks();
      setRecording(false);
      return;
    }
    recCancelledRef.current = true;
    try {
      recorderRef.current.stop();
    } catch {
      stopMediaTracks();
      setRecording(false);
    }
  };
  const sendVoice = async (blob) => {
    if (!user) return;
    if (header?.isSecret && !secretKey) {
      setNeedsKey(true);
      return;
    }
    setUploading(true);
    const ext = blob.type.includes("mp4") ? "m4a" : blob.type.includes("ogg") ? "ogg" : "webm";
    const path = `${chatId}/${user.id}/${crypto.randomUUID()}.${ext}`;
    const origType = `audio/${ext === "m4a" ? "mp4" : ext}`;
    let uploadBlob = blob;
    let uploadContentType = blob.type || "audio/webm";
    let storedType = origType;
    if (header?.isSecret && secretKey) {
      try {
        uploadBlob = await encryptBlob(blob, secretKey);
      } catch {
        setUploading(false);
        setError("Не удалось зашифровать голосовое");
        return;
      }
      uploadContentType = "application/octet-stream";
      storedType = markEncryptedType(origType);
    }
    const {
      error: upErr
    } = await supabase.storage.from("chat-media").upload(path, uploadBlob, {
      contentType: uploadContentType,
      upsert: false
    });
    setUploading(false);
    if (upErr) {
      setError(upErr.message);
      return;
    }
    const {
      data: inserted,
      error: insErr
    } = await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: null,
      attachment_path: path,
      attachment_type: storedType,
      expires_at: new Date(Date.now() + msgTtlSeconds * 1e3).toISOString()
    }).select("*").single();
    if (insErr) {
      setError(insErr.message);
      return;
    }
    if (inserted) {
      const m = inserted;
      setMessages((prev) => prev.some((x) => x.id === m.id) ? prev : [...prev, m]);
    }
  };
  reactExports.useEffect(() => () => {
    stopMediaTracks();
  }, []);
  const send = async () => {
    const text = input.trim();
    if (!text && attachments.length === 0 || !user) return;
    if (header?.isSecret && !secretKey && (text || attachments.length > 0)) {
      setNeedsKey(true);
      return;
    }
    setError(null);
    let attachment_path = null;
    let attachment_type = null;
    if (attachments.length > 0) {
      setUploading(true);
      const paths = [];
      for (const a of attachments) {
        const ext = a.file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
        const path = `${chatId}/${user.id}/${crypto.randomUUID()}.${ext}`;
        let uploadBlob = a.file;
        let uploadContentType = a.file.type;
        if (header?.isSecret && secretKey) {
          try {
            uploadBlob = await encryptBlob(a.file, secretKey);
          } catch {
            setUploading(false);
            setError("Не удалось зашифровать вложение");
            return;
          }
          uploadContentType = "application/octet-stream";
        }
        const {
          error: upErr
        } = await supabase.storage.from("chat-media").upload(path, uploadBlob, {
          contentType: uploadContentType,
          upsert: false
        });
        if (upErr) {
          setUploading(false);
          setError(upErr.message);
          return;
        }
        paths.push(path);
      }
      setUploading(false);
      attachment_path = paths.join("\n");
      const baseType = attachments.length > 1 ? "image/album" : attachments[0].file.type;
      attachment_type = header?.isSecret && secretKey ? markEncryptedType(baseType) : baseType;
    }
    const localAttachments = attachments;
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setAttachments([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
    let bodyToSend = text ? text.slice(0, 4e3) : null;
    if (bodyToSend && header?.isSecret && secretKey) {
      try {
        bodyToSend = await encryptMessage(bodyToSend, secretKey);
      } catch {
        setError("Не удалось зашифровать сообщение");
        setInput(text);
        return;
      }
    }
    const replyId = replyTo?.id ?? null;
    const tempId = `temp-${crypto.randomUUID()}`;
    const optimistic = {
      id: tempId,
      chat_id: chatId,
      author_id: user.id,
      body: bodyToSend,
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      attachment_path,
      attachment_type,
      reply_to_id: replyId,
      edited_at: null,
      forward_from_author_id: null,
      forward_from_chat_id: null,
      forward_from_message_id: null
    };
    setMessages((prev) => [...prev, optimistic]);
    setReplyTo(null);
    const {
      data: inserted,
      error: insErr
    } = await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: bodyToSend,
      attachment_path,
      attachment_type,
      reply_to_id: replyId,
      expires_at: new Date(Date.now() + msgTtlSeconds * 1e3).toISOString()
    }).select("*").single();
    if (insErr) {
      setMessages((prev) => prev.filter((x) => x.id !== tempId));
      setError(insErr.message);
      setInput(text);
      setAttachments(localAttachments);
    } else {
      if (inserted) {
        const m = inserted;
        setMessages((prev) => {
          const without = prev.filter((x) => x.id !== tempId && x.id !== m.id);
          return [...without, m];
        });
      } else {
        setMessages((prev) => prev.filter((x) => x.id !== tempId));
      }
      localAttachments.forEach((a) => URL.revokeObjectURL(a.previewUrl));
    }
  };
  const containerRef = reactExports.useRef(null);
  const textareaRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 240) + "px";
  }, [input]);
  const swipeStartX = reactExports.useRef(null);
  const swipeStartY = reactExports.useRef(0);
  const swipeDx = reactExports.useRef(0);
  const [dragX, setDragX] = reactExports.useState(0);
  const [dragging, setDragging] = reactExports.useState(false);
  const [emojiOpen, setEmojiOpen] = reactExports.useState(false);
  const [actionMenuFor, setActionMenuFor] = reactExports.useState(null);
  const [actionAnchor, setActionAnchor] = reactExports.useState(null);
  const menuJustOpenedRef = reactExports.useRef(false);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const [voiceOpen, setVoiceOpen] = reactExports.useState(false);
  const [voiceCount, setVoiceCount] = reactExports.useState(0);
  const [callOpen, setCallOpen] = reactExports.useState(false);
  const [callVideo, setCallVideo] = reactExports.useState(false);
  const [activeCallId, setActiveCallId] = reactExports.useState(null);
  const [ongoingCall, setOngoingCall] = reactExports.useState(null);
  const startCall = reactExports.useCallback(async (video) => {
    if (!user) return;
    const {
      data,
      error: error2
    } = await supabase.from("calls").insert({
      chat_id: chatId,
      started_by: user.id,
      status: video ? "ringing_video" : "ringing_audio"
    }).select("id").single();
    if (error2) {
      toast.error("Не удалось начать звонок");
      return;
    }
    setActiveCallId(data.id);
    setCallVideo(video);
    setCallOpen(true);
    await supabase.from("messages").insert({
      chat_id: chatId,
      author_id: user.id,
      body: video ? "📹 Видеозвонок" : "📞 Звонок"
    });
  }, [user, chatId]);
  const endCall = reactExports.useCallback(async () => {
    if (activeCallId) {
      await supabase.from("calls").update({
        status: "ended",
        ended_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", activeCallId);
    }
    setCallOpen(false);
    setActiveCallId(null);
  }, [activeCallId]);
  reactExports.useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      const cutoff = new Date(Date.now() - 2 * 60 * 60 * 1e3).toISOString();
      const {
        data
      } = await supabase.from("calls").select("id, status, ended_at, created_at").eq("chat_id", chatId).is("ended_at", null).gt("created_at", cutoff).order("created_at", {
        ascending: false
      }).limit(1);
      const row = (data ?? [])[0];
      if (cancelled) return;
      setOngoingCall(row ? {
        id: row.id,
        video: String(row.status).includes("video")
      } : null);
    };
    void refresh();
    const ch = supabase.channel(`ongoing-call:${chatId}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "calls",
      filter: `chat_id=eq.${chatId}`
    }, () => {
      void refresh();
    }).subscribe();
    return () => {
      cancelled = true;
      void supabase.removeChannel(ch);
    };
  }, [chatId]);
  const joinOngoing = reactExports.useCallback(() => {
    if (!ongoingCall) return;
    setActiveCallId(ongoingCall.id);
    setCallVideo(ongoingCall.video);
    setCallOpen(true);
  }, [ongoingCall]);
  const menuRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);
  const clearLocalCache = () => {
    localStorage.removeItem(`golub.read.${chatId}`);
    setMenuOpen(false);
  };
  const toggleContact = async () => {
    if (!user || !dmPeerId) return;
    setMenuOpen(false);
    if (contactRowId) {
      const prev = contactRowId;
      setContactRowId(null);
      const {
        error: e
      } = await supabase.from("contacts").delete().eq("id", prev);
      if (e) {
        setContactRowId(prev);
        setError("Не удалось убрать из контактов");
      }
    } else {
      const {
        data,
        error: e
      } = await supabase.from("contacts").insert({
        owner_id: user.id,
        contact_id: dmPeerId
      }).select("id").maybeSingle();
      if (e || !data) setError("Не удалось добавить в контакты");
      else setContactRowId(data.id);
    }
  };
  const [selectMode, setSelectMode] = reactExports.useState(false);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const longPressTimer = reactExports.useRef(null);
  reactExports.useRef(null);
  const tapStartRef = reactExports.useRef(null);
  const swipeRef = reactExports.useRef(null);
  const enterSelect = (id) => {
    try {
      navigator.vibrate?.(12);
    } catch {
    }
    setSelectMode(true);
    setSelectedIds(id ? /* @__PURE__ */ new Set([id]) : /* @__PURE__ */ new Set());
  };
  const exitSelect = () => {
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
  };
  const toggleSelected = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const deleteSelected = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Удалить выбранные сообщения (${selectedIds.size})? Они исчезнут у всех участников.`)) return;
    const ids = Array.from(selectedIds);
    setMessages((prev) => prev.filter((m) => !selectedIds.has(m.id)));
    exitSelect();
    const {
      error: delErr
    } = await supabase.from("messages").delete().in("id", ids);
    if (delErr) setError(delErr.message);
  };
  const clearHistory = async () => {
    setMenuOpen(false);
    if (!window.confirm("Очистить всю историю переписки? Сообщения удалятся у всех участников.")) return;
    const ids = messages.map((m) => m.id);
    setMessages([]);
    if (ids.length === 0) return;
    const {
      error: delErr
    } = await supabase.from("messages").delete().eq("chat_id", chatId);
    if (delErr) setError(delErr.message);
  };
  const [editingId, setEditingId] = reactExports.useState(null);
  const [replyTo, setReplyTo] = reactExports.useState(null);
  const cancelReply = () => setReplyTo(null);
  const startEdit = () => {
    if (selectedIds.size !== 1) return;
    const id = Array.from(selectedIds)[0];
    const msg = messages.find((m) => m.id === id);
    if (!msg || msg.author_id !== user?.id) return;
    setEditingId(id);
    setInput(displayBody(msg) ?? "");
    setSelectMode(false);
    setSelectedIds(/* @__PURE__ */ new Set());
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 240) + "px";
    });
  };
  const cancelEdit = () => {
    setEditingId(null);
    setInput("");
  };
  const saveEdit = async () => {
    if (!editingId) return;
    const text = input.trim();
    if (!text) return;
    const id = editingId;
    let bodyToSave = text.slice(0, 4e3);
    if (header?.isSecret && secretKey) {
      try {
        bodyToSave = await encryptMessage(bodyToSave, secretKey);
      } catch {
        setError("Не удалось зашифровать");
        return;
      }
    }
    const editedAt = (/* @__PURE__ */ new Date()).toISOString();
    setMessages((prev) => prev.map((m) => m.id === id ? {
      ...m,
      body: bodyToSave,
      edited_at: editedAt
    } : m));
    setDecrypted((prev) => ({
      ...prev,
      [id]: text
    }));
    setEditingId(null);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    const {
      error: upErr
    } = await supabase.from("messages").update({
      body: bodyToSave,
      edited_at: editedAt
    }).eq("id", id);
    if (upErr) setError(upErr.message);
  };
  const onTouchStart = (e) => {
    const t = e.touches[0];
    if (t.clientX > 40) return;
    swipeStartX.current = t.clientX;
    swipeStartY.current = t.clientY;
    swipeDx.current = 0;
  };
  const onTouchMove = (e) => {
    if (swipeStartX.current === null) return;
    const t = e.touches[0];
    const dx = t.clientX - swipeStartX.current;
    const dy = t.clientY - swipeStartY.current;
    if (Math.abs(dy) > Math.abs(dx)) return;
    if (dx > 0) {
      swipeDx.current = dx;
      setDragging(true);
      setDragX(dx);
    }
  };
  const onTouchEnd = () => {
    if (swipeStartX.current === null) return;
    const dx = swipeDx.current;
    swipeStartX.current = null;
    if (dx > 90) {
      setDragX(window.innerWidth);
      setTimeout(() => navigate({
        to: "/chats"
      }), 180);
    } else {
      setDragX(0);
      setDragging(false);
    }
  };
  const changeTtl = async (sec) => {
    setMsgTtlSeconds(sec);
    const {
      error: error2
    } = await supabase.from("chats").update({
      message_ttl_seconds: sec
    }).eq("id", chatId);
    if (error2) setError(error2.message);
  };
  const startSecretChat = () => {
    setSecretSetupInput("");
    setSecretSetupOpen(true);
    setMenuOpen(false);
  };
  const confirmSecretSetup = async () => {
    const pass = secretSetupInput.trim();
    if (pass.length < 4) return;
    const {
      error: error2
    } = await supabase.from("chats").update({
      is_secret: true,
      message_ttl_seconds: msgTtlSeconds
    }).eq("id", chatId);
    if (error2) {
      setError(error2.message);
      return;
    }
    setSecretKey(chatId, pass);
    setSecretKeyState(pass);
    setHeader((h) => h ? {
      ...h,
      isSecret: true
    } : h);
    setSecretSetupOpen(false);
    toast.success("Секретный чат активирован");
  };
  const isSwitchingChats = loadedChatId !== null && loadedChatId !== chatId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, className: "tg-chat-bg absolute inset-0 flex min-w-0 flex-col overflow-hidden", style: {
    height: "100%",
    transform: dragX ? `translateX(${dragX}px)` : void 0,
    transition: dragging && swipeStartX.current !== null ? "none" : "transform 180ms ease-out"
  }, onTouchStart, onTouchMove, onTouchEnd, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(VideoNoteRecorder, { open: videoNoteOpen, onClose: () => {
      setVideoNoteOpen(false);
      setVideoNoteAuto(false);
    }, onSend: sendVideoNote, autoStart: videoNoteAuto, stopSignal: videoStopSignal, cancelSignal: videoCancelSignal, swipeX: recSwipe, swipeCancelThreshold: SWIPE_CANCEL_THRESHOLD }),
    voiceOpen && user && /* @__PURE__ */ jsxRuntimeExports.jsx(VoiceRoom, { chatId, userId: user.id, displayName: user.displayName || user.username || "Вы", onClose: () => setVoiceOpen(false) }),
    callOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(CallRoom, { chatId, callId: activeCallId, video: callVideo, onClose: () => void endCall() }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PollComposer, { chatId, open: pollOpen, onClose: () => setPollOpen(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute top-0 left-0 right-0 z-40 [&>*]:pointer-events-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 pt-2 sm:px-3 sm:pt-3", style: {
        paddingTop: "max(env(safe-area-inset-top), 0.5rem)"
      }, children: selectMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-full bg-white/90 px-2 py-1.5 shadow-md backdrop-blur-xl dark:bg-white/10 md:max-w-4xl md:gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: exitSelect, className: "flex size-9 items-center justify-center rounded-full text-gray-600 hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 text-[15px] font-semibold text-gray-900 dark:text-white", children: [
          "Выбрано: ",
          selectedIds.size
        ] }),
        selectedIds.size === 1 && (() => {
          const id = Array.from(selectedIds)[0];
          const msg = messages.find((m) => m.id === id);
          if (!msg || msg.author_id !== user?.id || !msg.body) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: startEdit, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5", "aria-label": "Редактировать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-5" }) });
        })(),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
          const ids = Array.from(selectedIds);
          const ordered = messages.filter((m) => ids.includes(m.id));
          const text = ordered.map((m) => displayBody(m) ?? "").filter(Boolean).join("\n\n");
          if (!text) return;
          try {
            await navigator.clipboard.writeText(text);
          } catch {
          }
          setSelectMode(false);
          setSelectedIds(/* @__PURE__ */ new Set());
        }, disabled: selectedIds.size === 0, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-40", "aria-label": "Копировать выбранные", title: "Копировать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setForwardIds(Array.from(selectedIds)), disabled: selectedIds.size === 0, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 disabled:opacity-40", "aria-label": "Переслать выбранные", title: "Переслать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void deleteSelected(), disabled: selectedIds.size === 0, className: "flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50 disabled:opacity-40", "aria-label": "Удалить выбранные", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-5" }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-full bg-white/90 px-2 py-1.5 shadow-md backdrop-blur-xl dark:bg-white/10 md:max-w-4xl md:gap-3", children: [
        chatsCollapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setChatsCollapsed(false), className: "hidden size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 md:flex", "aria-label": "Показать список чатов", title: "Показать список чатов", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PanelLeftOpen, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          void router.navigate({
            to: "/chats"
          });
          window.history.pushState(null, "", "/chats");
          window.dispatchEvent(new PopStateEvent("popstate"));
        }, className: "flex size-9 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5 dark:hover:bg-white/10 md:hidden", "aria-label": "Назад", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-5" }) }),
        header?.kind === "dm" && dmPeerUsername ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/u/$username", params: {
          username: dmPeerUsername
        }, className: "flex min-w-0 flex-1 items-center gap-3 rounded-full hover:bg-black/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: header?.display_name, url: header?.avatar_url, size: 36, online: isOnline(peerLastSeen) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[15px] font-semibold leading-tight text-gray-900 dark:text-white", children: header?.display_name ?? "…" }),
              header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 shrink-0 text-emerald-600", "aria-label": "Секретный чат" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `truncate text-xs ${isOnline(peerLastSeen) && typingNames.length === 0 ? "text-emerald-600 font-medium" : "text-gray-500 dark:text-gray-400"}`, children: typingNames.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-[#2AABEE]", children: [
              "печатает",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-typing", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" })
              ] })
            ] }) : formatLastSeen(peerLastSeen) })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: header?.display_name, url: header?.avatar_url, size: 36 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[15px] font-semibold leading-tight text-gray-900 dark:text-white", children: header?.display_name ?? "…" }),
              header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-3.5 shrink-0 text-emerald-600", "aria-label": "Секретный чат" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-xs text-gray-500 dark:text-gray-400", children: typingNames.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-[#2AABEE]", children: [
              typingNames.slice(0, 2).join(", "),
              " печатает",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-typing", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tg-typing-dot" })
              ] })
            ] }) : header?.kind === "channel" ? header?.broadcast_only ? "канал" : "канал · обсуждение" : header?.kind === "group" ? "группа" : header?.kind === "saved" ? "ваши заметки" : "был(а) недавно" })
          ] })
        ] }),
        header?.kind !== "saved" && header?.kind !== "channel" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => void startCall(false), className: "flex size-9 shrink-0 items-center justify-center rounded-full text-[#2AABEE] hover:bg-black/5", "aria-label": "Звонок", title: "Звонок", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: menuRef, className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMenuOpen((v) => !v), className: "flex size-9 items-center justify-center rounded-full text-gray-500 hover:bg-black/5 dark:text-gray-300 dark:hover:bg-white/10", "aria-label": "Меню чата", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { className: "size-5" }) }),
          menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-0 top-11 z-30 w-64 max-w-[calc(100vw-1rem)] origin-top-right overflow-hidden rounded-2xl bg-white/95 py-1 shadow-xl", children: [
            header?.kind !== "channel" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setMenuOpen(false);
              void startCall(true);
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-4 text-gray-500" }),
              "Видеозвонок"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setMenuOpen(false);
              setSearchOpen(true);
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-4 text-gray-500" }),
              "Поиск по чату"
            ] }),
            header?.isAdmin && (header.kind === "channel" || header.kind === "group") && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/chats/settings/$chatId", params: {
              chatId
            }, onClick: () => setMenuOpen(false), className: "flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "size-4 text-gray-500" }),
              "Настройки ",
              header.kind === "channel" ? "канала" : "группы"
            ] }),
            header?.kind === "dm" && dmPeerId && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void toggleContact(), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              contactRowId ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "size-4 text-gray-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "size-4 text-gray-500" }),
              contactRowId ? "Убрать из контактов" : "Добавить в контакты"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setMenuOpen(false);
              enterSelect();
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-gray-500" }),
              "Выбрать сообщения"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void clearHistory(), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }),
              "Очистить историю переписки"
            ] }),
            header?.kind === "dm" && !header.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => void startSecretChat(), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-emerald-700 hover:bg-emerald-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-4" }),
              "Перейти в секретный чат"
            ] }),
            header?.kind === "dm" && dmPeerUsername && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: async () => {
              setMenuOpen(false);
              if (!confirm(`Заблокировать @${dmPeerUsername}? Пользователь не сможет начать с вами переписку.`)) return;
              const {
                error: error2
              } = await supabase.rpc("block_user", {
                _target_username: dmPeerUsername
              });
              if (error2) toast.error(error2.message);
              else toast.success("Пользователь заблокирован");
            }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "size-4" }),
              "Заблокировать пользователя"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full items-start gap-3 px-4 py-2.5 text-xs text-gray-600", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "mt-0.5 size-4 shrink-0 text-gray-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-sm text-gray-800", children: "Автоудаление сообщений" }),
                (() => {
                  const TTL_OPTIONS = [{
                    value: 3600,
                    label: "через 1 час"
                  }, {
                    value: 86400,
                    label: "через 1 день"
                  }, {
                    value: 604800,
                    label: "через 7 дней"
                  }, {
                    value: 2592e3,
                    label: "через 30 дней"
                  }, {
                    value: 31536e3,
                    label: "через 1 год"
                  }];
                  const current = TTL_OPTIONS.find((o) => o.value === msgTtlSeconds);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: String(msgTtlSeconds), onValueChange: (v) => void changeTtl(Number(v)), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 w-full rounded-lg bg-white text-sm text-gray-800", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: current ? current.label : "Не выбрано" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "z-[60]", children: TTL_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(o.value), children: o.label }, o.value)) })
                  ] });
                })()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: clearLocalCache, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-black/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4 text-gray-500" }),
              "Очистить локальный кэш"
            ] })
          ] })
        ] })
      ] }) }),
      ongoingCall && !callOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 shrink-0 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: joinOngoing, className: "mx-auto mt-1 flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-xl bg-emerald-500 px-3 py-2 text-white shadow-sm hover:bg-emerald-600 md:max-w-4xl", children: [
        ongoingCall.video ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 text-left text-[13px] font-medium", children: [
          ongoingCall.video ? "Идёт видеозвонок" : "Идёт звонок",
          " · нажмите, чтобы присоединиться"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex size-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex size-full animate-ping rounded-full bg-white/80" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex size-2.5 rounded-full bg-white" })
        ] })
      ] }) }),
      pinnedMessageId && (() => {
        const pm = messages.find((x) => x.id === pinnedMessageId);
        const pname = pm ? authors[pm.author_id]?.display_name ?? "Сообщение" : "Закреплённое сообщение";
        const pbody = pm ? displayBody(pm) ?? (pm.attachment_type?.startsWith("audio/") ? "🎤 Голосовое" : pm.attachment_path ? "📷 Вложение" : "…") : "…";
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 shrink-0 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto mt-1 flex w-full max-w-2xl min-w-0 items-center gap-2 rounded-xl bg-white/90 px-3 py-2 shadow-sm backdrop-blur-xl dark:bg-white/10 md:max-w-4xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "size-4 shrink-0 text-[#2AABEE]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: async () => {
            if (!pinnedMessageId) return;
            if (messagesRef.current.some((x) => x.id === pinnedMessageId)) {
              jumpToMessage(pinnedMessageId);
              return;
            }
            const {
              data
            } = await supabase.from("messages").select("id, chat_id, author_id, body, created_at, attachment_path, attachment_type, reply_to_id, edited_at, forward_from_author_id, forward_from_chat_id, forward_from_message_id").eq("id", pinnedMessageId).maybeSingle();
            if (!data) return;
            setMessages((prev) => {
              if (prev.some((x) => x.id === data.id)) return prev;
              const next = [...prev, data];
              next.sort((a, b) => (a.created_at ?? "").localeCompare(b.created_at ?? ""));
              return next;
            });
            requestAnimationFrame(() => {
              setTimeout(() => jumpToMessage(pinnedMessageId), 80);
            });
          }, className: "min-w-0 flex-1 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-medium text-[#2AABEE]", children: pname }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[12px] text-gray-800 dark:text-gray-200", children: pbody })
          ] }),
          header?.isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: async () => {
            const {
              error: e
            } = await supabase.rpc("unpin_message", {
              _chat_id: chatId
            });
            if (e) setError(e.message);
          }, className: "flex size-7 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Открепить", title: "Открепить", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PinOff, { className: "size-4" }) })
        ] }) });
      })(),
      searchOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 shrink-0 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto mt-1 w-full max-w-2xl min-w-0 rounded-2xl bg-white/90 p-2 shadow-md backdrop-blur-xl dark:bg-white/10 md:max-w-4xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-4 text-gray-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), placeholder: "Поиск по сообщениям…", className: "flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setSearchOpen(false);
            setSearchQuery("");
            setSearchResults([]);
          }, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Закрыть поиск", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        searchQuery.trim().length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 max-h-72 overflow-y-auto", children: [
          searchLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-gray-500", children: "Поиск…" }),
          !searchLoading && searchResults.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-gray-500", children: "Ничего не найдено" }),
          !searchLoading && searchResults.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            jumpToMessage(r.id);
          }, className: "flex w-full flex-col gap-0.5 rounded-lg px-3 py-2 text-left hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-[12px] font-medium text-[#2AABEE]", children: authors[r.author_id]?.display_name ?? "Сообщение" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] text-gray-500", children: new Date(r.created_at).toLocaleDateString("ru-RU") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "line-clamp-2 text-[13px] text-gray-800 dark:text-gray-200", children: r.body ?? "…" })
          ] }, r.id))
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-0 min-w-0 flex-1 overflow-hidden", children: [
      floatingDay && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute left-0 right-0 top-2 z-20 flex justify-center transition-opacity duration-200", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white shadow-md backdrop-blur-md", children: floatingDay }) }),
      messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full items-start justify-center px-3 py-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto rounded-xl bg-white/80 px-4 py-2 text-center text-xs text-gray-600 shadow-sm dark:bg-white/10 dark:text-gray-200", children: "Здесь пока тихо. Напишите первое сообщение 👋" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ns, { ref: virtuosoRef, style: {
        height: "100%"
      }, data: messages, computeItemKey: (_i, m) => m.id, followOutput: (atBottom) => atBottom ? "smooth" : false, atBottomThreshold: 120, atBottomStateChange: handleAtBottom, initialTopMostItemIndex: {
        index: Math.max(0, messages.length - 1),
        align: "end"
      }, alignToBottom: true, increaseViewportBy: {
        top: 600,
        bottom: 600
      }, rangeChanged: (range) => {
        const mm = messages[range.startIndex];
        if (mm) {
          setFloatingDay(formatDayLabel(mm.created_at));
          if (floatingHideRef.current) window.clearTimeout(floatingHideRef.current);
          floatingHideRef.current = window.setTimeout(() => setFloatingDay(null), 1400);
        }
      }, components: VIRTUOSO_COMPONENTS, itemContent: (idx, m) => {
        const isChannel = header?.kind === "channel";
        const isMe = m.author_id === user?.id;
        const isNewMsg = !knownMsgIdsRef.current.has(m.id);
        const animCls = isNewMsg ? "tg-msg-in" : "";
        const prevMsg = idx > 0 ? messages[idx - 1] : null;
        const currDay = new Date(m.created_at).toDateString();
        const prevDay = prevMsg ? new Date(prevMsg.created_at).toDateString() : null;
        const dateDivider = currDay !== prevDay ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-3 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-md", children: formatDayLabel(m.created_at) }) }) : null;
        const unreadDivider = m.id === unreadAnchorId ? (() => {
          const cnt = prevReadAt === null || !user ? 0 : messages.reduce((acc, x) => acc + (x.author_id !== user.id && new Date(x.created_at).getTime() > prevReadAt ? 1 : 0), 0);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-2 flex items-center gap-2 px-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-[#2AABEE]/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-[#2AABEE] px-3 py-0.5 text-[11px] font-medium text-white shadow-sm", children: cnt > 1 ? `${cnt} непрочитанных` : "Непрочитанное" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-[#2AABEE]/40" })
          ] });
        })() : null;
        const attachIsEncrypted = isEncryptedAttachmentType(m.attachment_type);
        const origAttachType = attachIsEncrypted ? originalMimeFromEncryptedType(m.attachment_type) : m.attachment_type ?? null;
        const isAudio = !!m.attachment_path && (origAttachType?.startsWith("audio/") ?? false);
        const isVideoNote = !!m.attachment_path && (origAttachType?.startsWith("videonote/") ?? false);
        const hasImage = !!m.attachment_path && !isAudio && !isVideoNote;
        const attachDecryptKey = attachIsEncrypted ? secretKey : null;
        const isSelected = selectedIds.has(m.id);
        const isMessageInteractiveTarget = (target) => target instanceof Element && Boolean(target.closest("[data-message-interactive]"));
        const openActionMenu = (el) => {
          const r = el.getBoundingClientRect();
          const viewport = window.visualViewport;
          const viewportLeft = viewport?.offsetLeft ?? 0;
          const viewportTop = viewport?.offsetTop ?? 0;
          const viewportWidth = viewport?.width ?? window.innerWidth;
          const viewportHeight = viewport?.height ?? window.innerHeight;
          const viewportRight = viewportLeft + viewportWidth;
          const viewportBottom = viewportTop + viewportHeight;
          const MENU_W = 230;
          const MENU_H = 292;
          const margin = 8;
          const maxHeight = Math.max(180, viewportHeight - margin * 2);
          const menuHeight = Math.min(MENU_H, maxHeight);
          let left = isMe ? r.right - MENU_W : r.left;
          left = Math.max(viewportLeft + margin, Math.min(left, viewportRight - MENU_W - margin));
          const belowTop = r.bottom + 6;
          const aboveTop = r.top - menuHeight - 6;
          const shouldOpenBelow = belowTop + menuHeight <= viewportBottom - margin || aboveTop < viewportTop + margin;
          const rawTop = shouldOpenBelow ? belowTop : aboveTop;
          const top = Math.max(viewportTop + margin, Math.min(rawTop, viewportBottom - menuHeight - margin));
          setActionAnchor({
            top,
            left,
            mine: isMe,
            originY: shouldOpenBelow ? "top" : "bottom",
            maxHeight
          });
          setActionMenuFor(m.id);
          menuJustOpenedRef.current = true;
          requestAnimationFrame(() => {
            menuJustOpenedRef.current = false;
          });
        };
        const onBubbleClick = (e) => {
          if (isMessageInteractiveTarget(e.target)) {
            e.stopPropagation();
            return;
          }
          if (selectMode) {
            toggleSelected(m.id);
            return;
          }
          if (e.nativeEvent.pointerType === "touch") return;
          openActionMenu(e.currentTarget);
        };
        const onPointerDown = (e) => {
          if (isMessageInteractiveTarget(e.target)) {
            if (longPressTimer.current) {
              window.clearTimeout(longPressTimer.current);
              longPressTimer.current = null;
            }
            tapStartRef.current = null;
            swipeRef.current = null;
            return;
          }
          if (selectMode) return;
          if (e.pointerType === "touch") {
            const now = Date.now();
            swipeRef.current = {
              id: m.id,
              x: e.clientX,
              y: e.clientY,
              el: e.currentTarget,
              active: false
            };
            tapStartRef.current = {
              id: m.id,
              t: now,
              selectFired: false
            };
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
            }
          }
          if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
          longPressTimer.current = window.setTimeout(() => {
            if (tapStartRef.current) tapStartRef.current.selectFired = true;
            openActionMenu(e.currentTarget);
          }, 400);
        };
        const onPointerMove = (e) => {
          if (isMessageInteractiveTarget(e.target)) return;
          const s = swipeRef.current;
          if (!s || s.id !== m.id) return;
          const dx = e.clientX - s.x;
          const dy = Math.abs(e.clientY - s.y);
          if (!s.active) {
            if (dy > 10 && dy > Math.abs(dx)) {
              swipeRef.current = null;
              return;
            }
            if (dx > 8) {
              s.active = true;
              if (longPressTimer.current) {
                window.clearTimeout(longPressTimer.current);
                longPressTimer.current = null;
              }
            }
          }
          if (s.active && dx > 0) {
            const t = Math.min(dx * 0.6, 70);
            s.el.style.transition = "none";
            s.el.style.transform = `translateX(${t}px)`;
          }
        };
        const finishSwipe = (e) => {
          const s = swipeRef.current;
          swipeRef.current = null;
          if (!s || !s.active) return;
          const dx = e ? e.clientX - s.x : 0;
          s.el.style.transition = "transform 200ms cubic-bezier(0.22,1,0.36,1)";
          s.el.style.transform = "";
          if (dx > 50) setReplyTo(m);
        };
        const onPointerUpOrLeave = (e) => {
          if (longPressTimer.current) {
            window.clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
          }
          if (isMessageInteractiveTarget(e.target)) {
            tapStartRef.current = null;
            swipeRef.current = null;
            return;
          }
          const wasSwiping = swipeRef.current?.active === true;
          finishSwipe(e);
          if (e.type === "pointerup" && e.pointerType === "touch") {
            const t = tapStartRef.current;
            tapStartRef.current = null;
            if (!t || t.id !== m.id || t.selectFired || wasSwiping || selectMode) return;
            openActionMenu(e.currentTarget);
          } else if (e.type !== "pointerup") {
            tapStartRef.current = null;
          }
        };
        const selectableProps = {
          onClick: onBubbleClick,
          onPointerDown,
          onPointerMove,
          onPointerUp: onPointerUpOrLeave,
          onPointerLeave: onPointerUpOrLeave,
          onPointerCancel: onPointerUpOrLeave,
          onContextMenu: (e) => {
            e.preventDefault();
            if (!selectMode) enterSelect(m.id);
          }
        };
        if (isChannel) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
            unreadDivider,
            dateDivider,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-msg-id": m.id, "data-day": formatDayLabel(m.created_at), onClick: () => {
              if (selectMode) toggleSelected(m.id);
            }, className: cn(animCls, "tg-msg-in--other flex min-w-0 justify-start rounded-xl px-1 py-0.5 pb-1.5 sm:px-3", selectMode && "cursor-pointer", isSelected && "bg-[#2AABEE]/20"), children: [
              selectMode && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("mr-2 mt-2 flex size-5 shrink-0 items-center justify-center rounded-full border-2", isSelected ? "border-[#2AABEE] bg-[#2AABEE] text-white" : "border-white/70 bg-black/10"), children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5", strokeWidth: 3 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...selectableProps, style: {
                touchAction: "pan-y"
              }, className: cn("relative min-w-0 select-none text-[14.5px] leading-snug text-gray-900", hasImage || isAudio ? "w-full max-w-2xl" : "max-w-[85%] w-fit", isVideoNote ? "flex flex-col items-start gap-2" : "overflow-hidden rounded-xl bg-white/95 shadow-sm", isSelected && "ring-2 ring-white ring-offset-2 ring-offset-[#2AABEE]"), children: [
                hasImage && /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAlbum, { paths: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }),
                isAudio && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAudio, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }) }),
                isVideoNote && /* @__PURE__ */ jsxRuntimeExports.jsx(MessageVideoNote, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }),
                (!isVideoNote || displayBody(m) || m.body?.startsWith("📊 ")) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("px-3 py-2", isVideoNote && "w-full max-w-md rounded-xl bg-white/95 shadow-sm"), children: [
                  m.body?.startsWith("📊 ") && /* @__PURE__ */ jsxRuntimeExports.jsx(PollCard, { messageId: m.id, currentUserId: user?.id ?? null }),
                  (m.body?.startsWith("📞") || m.body?.startsWith("📹")) && /* @__PURE__ */ jsxRuntimeExports.jsx(CallBubble, { body: m.body, isMe }),
                  displayBody(m) && !m.body?.startsWith("📊 ") && !m.body?.startsWith("📞") && !m.body?.startsWith("📹") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "whitespace-pre-wrap break-words", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkified, { text: displayBody(m) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("text-right text-[11px] tabular-nums text-gray-500 select-none", displayBody(m) && "mt-1"), children: new Date(m.created_at).toLocaleString("ru-RU", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit"
                  }) })
                ] }),
                (reactions[m.id]?.length ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 px-3 pb-1", children: Object.entries((reactions[m.id] ?? []).reduce((acc, r) => {
                  acc[r.emoji] = acc[r.emoji] ?? {
                    count: 0,
                    mine: false
                  };
                  acc[r.emoji].count++;
                  if (r.user_id === user?.id) acc[r.emoji].mine = true;
                  return acc;
                }, {})).map(([emoji, info]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                  e.stopPropagation();
                  void toggleReaction(m.id, emoji);
                }, onPointerDown: (e) => e.stopPropagation(), onPointerUp: (e) => e.stopPropagation(), className: cn("inline-flex items-center gap-1 rounded-full pl-1.5 pr-2 py-[3px] leading-none transition-all active:scale-95", info.mine ? "bg-[#2AABEE] text-white shadow-[0_1px_2px_rgba(42,171,238,0.4)]" : "bg-black/5 text-gray-700 hover:bg-black/10"), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji, size: 16 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums text-[12px] font-medium", children: info.count })
                ] }, emoji)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                  e.stopPropagation();
                  setCommentsFor(m.id);
                }, onPointerDown: (e) => e.stopPropagation(), onPointerUp: (e) => e.stopPropagation(), className: cn("flex items-center gap-1.5 text-[13px] font-medium text-[#2AABEE] hover:bg-[#2AABEE]/5", isVideoNote ? "mt-0.5 rounded-full bg-white/95 px-3 py-1 shadow-sm" : "px-3 py-2"), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "size-4" }),
                  commentCounts[m.id] ? `Комментарии · ${commentCounts[m.id]}` : "Комментировать"
                ] })
              ] })
            ] })
          ] }, m.id);
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
          unreadDivider,
          dateDivider,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-msg-id": m.id, "data-day": formatDayLabel(m.created_at), onClick: () => {
            if (selectMode) toggleSelected(m.id);
          }, className: cn(animCls, "group/msg flex min-w-0 items-end gap-1 rounded-xl px-1 py-0.5 pb-1.5 transition-shadow sm:gap-2 sm:px-3", isMe ? "justify-end" : "justify-start tg-msg-in--other", selectMode && "cursor-pointer", isSelected && "bg-[#2AABEE]/20"), children: [
            selectMode && !isMe && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex size-5 shrink-0 items-center justify-center rounded-full border-2", isSelected ? "border-[#2AABEE] bg-[#2AABEE] text-white" : "border-gray-400 bg-white/70"), children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5", strokeWidth: 3 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...selectableProps, style: {
              touchAction: "pan-y"
            }, className: cn("relative min-w-0 max-w-[min(78%,calc(100%_-_1.75rem))] overflow-hidden break-words rounded-lg text-[14.5px] leading-snug select-none", !isVideoNote && "shadow-sm", !isVideoNote && (isMe ? "tg-bubble-self rounded-br-sm" : "tg-bubble-other rounded-bl-sm"), !hasImage && !isVideoNote && "px-3 py-1", isAudio && "min-w-[min(260px,100%)]", isSelected && (isMe ? "ring-2 ring-white" : "ring-2 ring-[#2AABEE]")), children: [
              selectMode && isMe && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("absolute right-1 top-1 z-10 flex size-5 items-center justify-center rounded-full border-2", isSelected ? "border-white bg-white text-[#2AABEE]" : "border-white/70 bg-black/20"), children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5", strokeWidth: 3 }) }),
              hasImage && /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAlbum, { paths: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }),
              isAudio && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 pr-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageAudio, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }) }),
              isVideoNote && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageVideoNote, { path: m.attachment_path, decryptKey: attachDecryptKey, encryptedMime: origAttachType }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn(hasImage && "px-3 py-1"), children: [
                !isMe && header?.kind === "group" && (() => {
                  const a = authors[m.author_id];
                  const name = a?.display_name ?? "…";
                  const uname = a?.username ?? null;
                  const cls = "mb-0.5 text-[12px] font-semibold text-[#2AABEE]";
                  return uname ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/u/$username", params: {
                    username: uname
                  }, onClick: (e) => e.stopPropagation(), className: cn(cls, "block hover:underline"), children: name }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cls, children: name });
                })(),
                m.forward_from_author_id && (() => {
                  const fa = authors[m.forward_from_author_id];
                  const fname = fa?.display_name ?? (m.forward_from_author_id === user?.id ? "вас" : "пользователя");
                  const funame = fa?.username ?? null;
                  const cls = cn("mb-0.5 text-[11px] italic whitespace-nowrap", isMe ? "text-[#2AABEE] dark:text-white/80" : "text-gray-500");
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cls, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "mr-1 inline size-3 align-[-2px]" }),
                    "Переслано от",
                    " ",
                    funame ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/u/$username", params: {
                      username: funame
                    }, onClick: (e) => e.stopPropagation(), className: "font-medium not-italic hover:underline", children: fname }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium not-italic", children: fname })
                  ] });
                })(),
                m.reply_to_id && (() => {
                  const orig = messages.find((x) => x.id === m.reply_to_id);
                  if (!orig) return null;
                  const oname = authors[orig.author_id]?.display_name ?? "Сообщение";
                  const obody = displayBody(orig) ?? (orig.attachment_type?.startsWith("audio/") ? "🎤 Голосовое" : orig.attachment_path ? "📷 Вложение" : "…");
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                    e.stopPropagation();
                    jumpToMessage(orig.id);
                  }, className: "mb-1 block w-full rounded-md border-l-2 border-[#2AABEE] bg-black/[0.06] px-2 py-1 text-left", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-medium text-[#2AABEE]", children: oname }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[12px] opacity-80", children: obody })
                  ] });
                })(),
                m.body?.startsWith("📊 ") && /* @__PURE__ */ jsxRuntimeExports.jsx(PollCard, { messageId: m.id, currentUserId: user?.id ?? null }),
                (m.body?.startsWith("📞") || m.body?.startsWith("📹")) && /* @__PURE__ */ jsxRuntimeExports.jsx(CallBubble, { body: m.body, isMe, onCall: (v) => void startCall(v) }),
                displayBody(m) && !m.body?.startsWith("📊 ") && !m.body?.startsWith("📞") && !m.body?.startsWith("📹") && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "whitespace-pre-wrap break-words align-baseline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkified, { text: displayBody(m) }) }),
                !(isAudio && !displayBody(m)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-bubble-time ml-2 inline-flex items-center gap-0.5 translate-y-[3px] whitespace-nowrap text-[10px] tabular-nums align-baseline select-none", children: [
                  m.edited_at && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: "ред." }),
                  new Date(m.created_at).toLocaleTimeString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit"
                  }),
                  isMe && header?.kind !== "channel" && (peerReadAt >= new Date(m.created_at).getTime() ? /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { "aria-label": "Прочитано", className: "ml-0.5 size-3.5 text-[#2AABEE]", strokeWidth: 2.5 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { "aria-label": "Отправлено", className: "ml-0.5 size-3.5 opacity-70", strokeWidth: 2.5 }))
                ] }),
                isAudio && !displayBody(m) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tg-bubble-time absolute bottom-1 right-2 inline-flex items-center gap-0.5 whitespace-nowrap text-[10px] tabular-nums select-none", children: [
                  new Date(m.created_at).toLocaleTimeString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit"
                  }),
                  isMe && header?.kind !== "channel" && (peerReadAt >= new Date(m.created_at).getTime() ? /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { "aria-label": "Прочитано", className: "ml-0.5 size-3.5 text-[#2AABEE]", strokeWidth: 2.5 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { "aria-label": "Отправлено", className: "ml-0.5 size-3.5 opacity-70", strokeWidth: 2.5 }))
                ] }),
                (reactions[m.id]?.length ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 flex flex-wrap gap-1.5", children: Object.entries((reactions[m.id] ?? []).reduce((acc, r) => {
                  acc[r.emoji] = acc[r.emoji] ?? {
                    count: 0,
                    mine: false
                  };
                  acc[r.emoji].count++;
                  if (r.user_id === user?.id) acc[r.emoji].mine = true;
                  return acc;
                }, {})).map(([emoji, info]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: (e) => {
                  e.stopPropagation();
                  void toggleReaction(m.id, emoji);
                }, onPointerDown: (e) => e.stopPropagation(), onPointerUp: (e) => e.stopPropagation(), className: cn("tg-reaction-chip group inline-flex items-center gap-1 rounded-full pl-1.5 pr-2 py-[3px] leading-none transition-all active:scale-95", info.mine ? "bg-[#2AABEE] text-white shadow-[0_1px_2px_rgba(42,171,238,0.4)]" : "bg-white/85 text-gray-700 ring-1 ring-black/5 hover:bg-white"), children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji, size: 16, className: "transition-transform group-hover:scale-110" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums text-[12px] font-medium", children: info.count })
                ] }, emoji)) })
              ] })
            ] })
          ] })
        ] }, m.id);
      } }, chatId)
    ] }),
    showJump && !editingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: jumpToBottom, "aria-label": "К последним сообщениям", className: "absolute bottom-24 right-3 z-30 flex size-11 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg ring-1 ring-black/10 transition-all hover:bg-gray-50 active:scale-95 sm:right-6 animate-in fade-in slide-in-from-bottom-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "size-5" }),
      unreadBelow > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -right-1 min-w-[20px] rounded-full bg-[#2AABEE] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white shadow ring-2 ring-white", children: unreadBelow > 99 ? "99+" : unreadBelow })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-destructive/30 bg-destructive/10 px-3 py-2 text-center text-xs text-destructive", children: error }),
    header && !header.canPost ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute bottom-0 left-0 right-0 z-40 px-2 pb-3 text-center text-xs text-gray-700 sm:px-3 [&>*]:pointer-events-auto", style: {
      paddingBottom: "max(env(safe-area-inset-bottom), 0.75rem)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-2xl min-w-0 rounded-full bg-white/90 px-4 py-2 shadow backdrop-blur-xl md:max-w-4xl", children: "Только администраторы могут писать в этом канале" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute bottom-0 left-0 right-0 z-40 px-2 pb-2 sm:px-3 sm:pb-3 [&>*]:pointer-events-auto", style: {
      paddingBottom: "max(env(safe-area-inset-bottom), 0.75rem)"
    }, children: [
      emojiOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[9]", onClick: () => setEmojiOpen(false) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-full left-0 right-0 z-10 mb-2 px-2 sm:px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-2xl min-w-0 rounded-2xl bg-white/90 p-2 shadow-lg backdrop-blur-xl md:max-w-4xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-8 gap-1 sm:grid-cols-12", children: CHAT_EMOJIS.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          const ta = textareaRef.current;
          if (!ta) {
            setInput((v) => v + e);
            return;
          }
          const start = ta.selectionStart ?? input.length;
          const end = ta.selectionEnd ?? input.length;
          const next = input.slice(0, start) + e + input.slice(end);
          setInput(next);
          requestAnimationFrame(() => {
            ta.focus();
            const pos = start + e.length;
            ta.setSelectionRange(pos, pos);
          });
        }, className: "flex h-9 w-9 items-center justify-center rounded-lg hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji: e, size: 22 }) }, e)) }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-2 md:max-w-4xl", children: [
        editingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2 self-stretch rounded-md border-l-2 border-[#2AABEE] bg-white/90 px-3 py-2 shadow-sm backdrop-blur-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4 shrink-0 text-[#2AABEE]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1 text-xs text-gray-600", children: "Редактирование сообщения" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelEdit, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        replyTo && !editingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2 self-stretch rounded-md border-l-2 border-[#2AABEE] bg-white/90 px-3 py-2 shadow-sm backdrop-blur-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CornerUpLeft, { className: "size-4 shrink-0 text-[#2AABEE]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-[11px] font-medium text-[#2AABEE]", children: authors[replyTo.author_id]?.display_name ?? "Сообщение" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-xs text-gray-600", children: displayBody(replyTo) ?? (replyTo.attachment_type?.startsWith("audio/") ? "🎤 Голосовое" : replyTo.attachment_path ? "📷 Вложение" : "…") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelReply, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Отмена", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
        ] }),
        attachments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-w-full flex-wrap items-center gap-2 self-start rounded-2xl bg-white/90 p-2 shadow-md backdrop-blur-xl", children: [
          attachments.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.previewUrl, alt: "Превью", className: "h-16 w-16 rounded-xl object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => removeAttachment(a.id), className: "absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-gray-900/80 text-white hover:bg-gray-900", "aria-label": "Убрать", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3" }) })
          ] }, a.id)),
          attachments.length < MAX_ATTACHMENTS && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => fileInputRef.current?.click(), className: "flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-gray-300 text-gray-400 hover:border-[#2AABEE] hover:text-[#2AABEE]", "aria-label": "Добавить ещё", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "size-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: clearAttachments, className: "ml-1 text-xs text-gray-500 hover:text-gray-800", children: "Убрать всё" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
          recording ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-white/90 px-3 py-2 shadow-md backdrop-blur-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block size-2.5 animate-pulse rounded-full bg-red-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[14px] tabular-nums text-gray-700", children: [
              String(Math.floor(recDuration / 60)).padStart(2, "0"),
              ":",
              String(recDuration % 60).padStart(2, "0")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VoiceWave, { stream: recStreamRef.current, color: recSwipe < -SWIPE_CANCEL_THRESHOLD ? "#dc2626" : "#2AABEE" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 text-[12px] transition-colors ${recSwipe < -SWIPE_CANCEL_THRESHOLD ? "text-red-600 font-medium" : "text-gray-500"}`, children: recSwipe < -SWIPE_CANCEL_THRESHOLD ? "Отпустите — отмена" : "← смахните" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancelRecording, className: "flex size-9 shrink-0 items-center justify-center rounded-full text-red-600 hover:bg-red-50", "aria-label": "Отменить запись", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-5" }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-1 items-end gap-2 rounded-xl bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileInputRef, type: "file", accept: "image/*", multiple: true, className: "hidden", onChange: (e) => {
              pickAttachments(e.target.files);
              if (fileInputRef.current) fileInputRef.current.value = "";
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                if (attachments.length > 0) {
                  fileInputRef.current?.click();
                  return;
                }
                setAttachMenuOpen((v) => !v);
              }, className: "flex size-9 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Вложение", children: attachments.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "size-5 text-[#2AABEE]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { className: "size-5" }) }),
              attachMenuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-30", onClick: () => setAttachMenuOpen(false) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-11 left-0 z-40 min-w-[180px] overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
                    setAttachMenuOpen(false);
                    fileInputRef.current?.click();
                  }, className: "flex w-full items-center gap-3 px-3 py-2.5 text-left text-[14px] text-gray-800 hover:bg-black/5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "size-5 text-[#2AABEE]" }),
                    "Картинка"
                  ] }),
                  header?.kind !== "saved" && header?.kind !== "dm" && !header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
                    setAttachMenuOpen(false);
                    setPollOpen(true);
                  }, className: "flex w-full items-center gap-3 px-3 py-2.5 text-left text-[14px] text-gray-800 hover:bg-black/5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "size-5 text-[#2AABEE]" }),
                    "Опрос"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { ref: textareaRef, value: input, onChange: (e) => {
              setInput(e.target.value);
              if (e.target.value) sendTyping();
            }, onPaste: (e) => {
              const items = Array.from(e.clipboardData.items);
              const imgItem = items.find((i) => i.type.startsWith("image/"));
              if (imgItem) {
                e.preventDefault();
                const file = imgItem.getAsFile();
                if (file) pickAttachments((() => {
                  const dt = new DataTransfer();
                  dt.items.add(file);
                  return dt.files;
                })());
              }
            }, onKeyDown: (e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (editingId) void saveEdit();
                else void send();
              } else if (e.key === "Escape" && editingId) {
                e.preventDefault();
                cancelEdit();
              }
            }, onTouchStart: (e) => {
              if (input.length > 0 || attachments.length > 0 || editingId) return;
              const t = e.touches[0];
              e.currentTarget.dataset.swipeY = String(t.clientY);
              e.currentTarget.dataset.swipeX = String(t.clientX);
            }, onTouchEnd: (e) => {
              const el = e.currentTarget;
              const startY = Number(el.dataset.swipeY ?? "NaN");
              const startX = Number(el.dataset.swipeX ?? "NaN");
              delete el.dataset.swipeY;
              delete el.dataset.swipeX;
              if (!Number.isFinite(startY) || !Number.isFinite(startX)) return;
              if (input.length > 0 || attachments.length > 0 || editingId) return;
              const t = e.changedTouches[0];
              const dy = t.clientY - startY;
              const dx = Math.abs(t.clientX - startX);
              if (dy > 60 && dx < 40) {
                el.blur();
                navigate({
                  to: "/chats"
                });
              }
            }, rows: editingId ? 4 : 1, placeholder: editingId ? "Изменить сообщение" : attachments.length > 0 ? "Подпись (необязательно)" : "Сообщение", className: "max-h-60 min-h-[36px] w-full min-w-0 flex-1 resize-none bg-transparent py-2 text-[15px] text-gray-900 outline-none placeholder:text-gray-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEmojiOpen((v) => !v), className: cn("flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-black/5", emojiOpen ? "text-[#2AABEE]" : "text-gray-500"), "aria-label": "Эмодзи", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smile, { className: "size-5" }) })
          ] }),
          (() => {
            const hasText = !!input.trim();
            const showMic = !editingId && !hasText && attachments.length === 0 && !recording && !uploading;
            if (showMic || recording || uploading) {
              const canVideo = !header?.isSecret;
              const mode = canVideo ? recordMode : "voice";
              const clearHoldTimer = () => {
                if (holdTimerRef.current != null) {
                  window.clearTimeout(holdTimerRef.current);
                  holdTimerRef.current = null;
                }
              };
              const handleUp = (e) => {
                e.preventDefault();
                clearHoldTimer();
                const wasHold = holdStartedRef.current;
                holdStartedRef.current = false;
                if (!wasHold) {
                  recStartXRef.current = null;
                  setRecSwipe(0);
                  if (canVideo) setRecordMode((m) => m === "voice" ? "video" : "voice");
                  return;
                }
                if (mode === "video") {
                  const dx2 = recStartXRef.current != null ? e.clientX - recStartXRef.current : 0;
                  recStartXRef.current = null;
                  setRecSwipe(0);
                  if (dx2 < -SWIPE_CANCEL_THRESHOLD) setVideoCancelSignal((n) => n + 1);
                  else setVideoStopSignal((n) => n + 1);
                  return;
                }
                if (!recording) return;
                const dx = recStartXRef.current != null ? e.clientX - recStartXRef.current : 0;
                recStartXRef.current = null;
                setRecSwipe(0);
                if (dx < -SWIPE_CANCEL_THRESHOLD) cancelRecording();
                else stopRecording();
              };
              return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onPointerDown: (e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                recStartXRef.current = e.clientX;
                setRecSwipe(0);
                holdStartedRef.current = false;
                clearHoldTimer();
                holdTimerRef.current = window.setTimeout(() => {
                  holdStartedRef.current = true;
                  if (mode === "video") {
                    setVideoNoteAuto(true);
                    setVideoNoteOpen(true);
                  } else if (!recording) void startRecording();
                }, 220);
              }, onPointerMove: (e) => {
                if (!holdStartedRef.current || recStartXRef.current == null) return;
                const dx = Math.min(0, e.clientX - recStartXRef.current);
                setRecSwipe(dx);
              }, onPointerUp: handleUp, onPointerCancel: () => {
                clearHoldTimer();
                const wasHold = holdStartedRef.current;
                holdStartedRef.current = false;
                recStartXRef.current = null;
                setRecSwipe(0);
                if (wasHold && mode === "video") setVideoCancelSignal((n) => n + 1);
                else if (recording) cancelRecording();
              }, onContextMenu: (e) => e.preventDefault(), disabled: uploading, style: recording || holdStartedRef.current && mode === "video" ? {
                transform: `translateX(${recSwipe}px)`
              } : void 0, className: `relative grid size-11 shrink-0 select-none touch-none place-items-center rounded-full text-white shadow-md transition-opacity hover:opacity-90 disabled:opacity-100 sm:size-12 ${recording || videoNoteOpen ? recSwipe < -SWIPE_CANCEL_THRESHOLD ? "bg-red-600" : "bg-red-500 animate-pulse" : "bg-[#2AABEE]"}`, "aria-label": uploading ? "Отправка…" : recording ? "Отпустите для отправки, влево — отмена" : mode === "video" ? "Удерживайте — кружочек, тап — переключить" : "Удерживайте — голосовое, тап — переключить", title: mode === "video" ? "Кружочек (удерживайте)" : "Голосовое (удерживайте)", children: uploading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-6 animate-spin" }) : recording ? /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "size-5 fill-current" }) : mode === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "size-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-6" }) });
            }
            return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => editingId ? void saveEdit() : void send(), disabled: editingId ? !input.trim() : !input.trim() && attachments.length === 0 || uploading, className: "tg-send-btn relative grid size-11 shrink-0 place-items-center rounded-full text-white disabled:opacity-40 sm:size-12", "aria-label": editingId ? "Сохранить" : "Отправить", children: editingId ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2", strokeWidth: 2 }) });
          })()
        ] })
      ] })
    ] }),
    actionMenuFor && actionAnchor && (() => {
      const msg = messages.find((mm) => mm.id === actionMenuFor);
      const isMine = msg?.author_id === user?.id;
      const close = () => {
        setActionMenuFor(null);
        setActionAnchor(null);
      };
      const quickEmojis = ["❤️", "👍", "😂", "😮", "😢", "🔥"];
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[90] tg-action-backdrop bg-black/10", onClick: () => {
        if (!menuJustOpenedRef.current) close();
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tg-action-menu absolute w-[230px] overflow-hidden rounded-2xl bg-white/98 text-gray-900 shadow-2xl ring-1 ring-black/10 backdrop-blur-xl", style: {
        top: actionAnchor.top,
        left: actionAnchor.left,
        maxHeight: actionAnchor.maxHeight,
        overflowY: "auto",
        transformOrigin: `${actionAnchor.originY} ${actionAnchor.mine ? "right" : "left"}`
      }, onClick: (e) => e.stopPropagation(), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-0.5 border-b border-black/5 px-1 py-1", children: [
          quickEmojis.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
            void toggleReaction(actionMenuFor, e);
            close();
          }, className: "flex h-7 w-7 items-center justify-center rounded-full hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji: e, size: 20 }) }, e)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": "Ещё", onClick: () => {
            setReactionPickerAnchor({
              top: actionAnchor.top,
              left: actionAnchor.left,
              mine: actionAnchor.mine,
              originY: actionAnchor.originY
            });
            setReactionPickerFor(actionMenuFor);
            close();
          }, className: "flex h-7 w-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SmilePlus, { className: "size-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            if (msg) {
              setReplyTo(msg);
              setEditingId(null);
            }
            close();
            requestAnimationFrame(() => textareaRef.current?.focus());
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CornerUpLeft, { className: "size-4 text-gray-500" }),
            " Ответить"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            const id = actionMenuFor;
            close();
            if (id) setForwardIds([id]);
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "size-4 text-gray-500" }),
            " Переслать"
          ] }),
          isMine && msg && !msg.attachment_path && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
            if (!msg) return;
            setReplyTo(null);
            setEditingId(msg.id);
            setInput(displayBody(msg) ?? "");
            close();
            requestAnimationFrame(() => {
              const el = textareaRef.current;
              if (!el) return;
              el.focus();
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 240) + "px";
            });
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "size-4 text-gray-500" }),
            " Изменить"
          ] }),
          header?.isAdmin && msg && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: async () => {
            const id = actionMenuFor;
            close();
            if (!id) return;
            if (pinnedMessageId === id) {
              const {
                error: e
              } = await supabase.rpc("unpin_message", {
                _chat_id: chatId
              });
              if (e) setError(e.message);
            } else {
              const {
                error: pinErr
              } = await supabase.rpc("pin_message", {
                _message_id: id
              });
              if (pinErr) setError(pinErr.message);
            }
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: pinnedMessageId === msg.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PinOff, { className: "size-4 text-gray-500" }),
            " Открепить"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "size-4 text-gray-500" }),
            " Закрепить"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: async () => {
            const body = msg ? displayBody(msg) : null;
            if (body) {
              try {
                await navigator.clipboard.writeText(body);
              } catch {
              }
            }
            close();
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-black/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "size-4 text-gray-500" }),
            " Копировать"
          ] }),
          isMine && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: async () => {
            const id = actionMenuFor;
            close();
            if (!id) return;
            setMessages((prev) => prev.filter((mm) => mm.id !== id));
            const {
              error: delErr
            } = await supabase.from("messages").delete().eq("id", id);
            if (delErr) {
              toast.error("Не удалось удалить сообщение");
            }
          }, className: "flex items-center gap-3 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-4" }),
            " Удалить"
          ] })
        ] })
      ] }) });
    })(),
    commentsFor && /* @__PURE__ */ jsxRuntimeExports.jsx(PostComments, { messageId: commentsFor, chatId, onClose: () => setCommentsFor(null) }),
    reactionPickerFor && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[95] bg-black/10", onClick: () => {
      setReactionPickerFor(null);
      setReactionPickerAnchor(null);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tg-reaction-popover absolute w-[296px] rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/10", style: reactionPickerAnchor ? (() => {
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const PICKER_W = 296;
      const PICKER_H = 296;
      const margin = 8;
      const clampedLeft = Math.max(margin, Math.min(reactionPickerAnchor.left, vw - PICKER_W - margin));
      const rawTop = reactionPickerAnchor.top;
      const clampedTop = Math.max(margin, Math.min(rawTop, vh - PICKER_H - margin));
      return {
        top: clampedTop,
        left: clampedLeft,
        transformOrigin: `${reactionPickerAnchor.originY} ${reactionPickerAnchor.mine ? "right" : "left"}`
      };
    })() : {
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)"
    }, onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid max-h-[280px] grid-cols-7 gap-0.5 overflow-y-auto", children: CHAT_EMOJIS.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", style: {
      animationDelay: `${i * 12}ms`
    }, onClick: () => {
      void toggleReaction(reactionPickerFor, e);
      setReactionPickerFor(null);
      setReactionPickerAnchor(null);
      exitSelect();
    }, className: "tg-reaction-emoji flex h-9 w-9 items-center justify-center rounded-xl transition-all hover:bg-black/5 hover:scale-125 active:scale-95", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TwEmoji, { emoji: e, size: 22 }) }, e)) }) }) }),
    isSwitchingChats && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 z-[80] bg-primary/5 transition-opacity duration-150" }),
    secretSetupOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      void confirmSecretSetup();
    }, className: "w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5 text-emerald-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-gray-900", children: "Создать секретный чат" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-gray-600", children: "Придумайте код-фразу (минимум 4 символа) и передайте её собеседнику отдельно — например, лично или по звонку. Без неё собеседник не сможет читать сообщения." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, type: "password", value: secretSetupInput, onChange: (e) => setSecretSetupInput(e.target.value), placeholder: "код-фраза", className: "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setSecretSetupOpen(false), className: "flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-50", children: "Отмена" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: secretSetupInput.trim().length < 4, className: "flex-1 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40", children: "Активировать" })
      ] })
    ] }) }),
    needsKey && header?.isSecret && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submitKey, className: "w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "size-5 text-emerald-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-gray-900", children: "Секретный чат" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-gray-600", children: "Введите общий код-фразу для этого чата. Сообщения шифруются на вашем устройстве — ни сервер, ни мы не сможем их прочитать. Фраза должна совпадать у обоих собеседников." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: keyInput, onChange: (e) => {
        setKeyInput(e.target.value);
        setKeyError(null);
      }, placeholder: "код-фраза", className: "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#2AABEE]" }),
      keyError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-red-600", children: keyError }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setNeedsKey(false), className: "flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-50", children: "Отмена" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "flex-1 rounded-lg bg-[#2AABEE] px-3 py-2 text-sm font-semibold text-white hover:opacity-90", children: "Разблокировать" })
      ] })
    ] }) }),
    forwardIds && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[120] flex items-end justify-center bg-black/50 px-2 pb-4 sm:items-center sm:px-4", onClick: () => {
      setForwardIds(null);
      setForwardChats([]);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md overflow-hidden rounded-2xl bg-white text-gray-900 shadow-xl dark:bg-[#182533] dark:text-[#E7EDF3]", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-gray-100 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { className: "size-5 text-[#2AABEE]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "flex-1 text-base font-semibold text-gray-900", children: "Переслать в…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          setForwardIds(null);
          setForwardChats([]);
        }, className: "flex size-7 items-center justify-center rounded-full text-gray-500 hover:bg-black/5", "aria-label": "Закрыть", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-[60vh] overflow-y-auto", children: [
        forwardLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 text-center text-sm text-gray-500", children: "Загрузка…" }),
        !forwardLoading && forwardChats.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 text-center text-sm text-gray-500", children: "Нет доступных чатов" }),
        !forwardLoading && forwardChats.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => void doForward(c.id), className: "flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-black/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserAvatar, { name: c.name, url: c.avatar_url, size: 36 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-sm font-medium text-gray-900", children: c.name })
        ] }, c.id))
      ] })
    ] }) })
  ] });
}
export {
  ChatRoomScreen,
  ChatRoomRoute as component
};
