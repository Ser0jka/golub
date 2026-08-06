import { c as createServerRpc } from "./createServerRpc-D9QmMe-g.mjs";
import { A as AccessToken } from "../_libs/livekit-server-sdk.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-Ciruj-I1.mjs";
import { c as createServerFn } from "./server-BxM8FKMU.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/livekit__protocol.mjs";
import "../_libs/bufbuild__protobuf.mjs";
import "../_libs/jose.mjs";
import "node:buffer";
import "node:crypto";
import "node:util";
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
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const getLivekitToken_createServerFn_handler = createServerRpc({
  id: "4384e4f944795a54d67787a740b0b2025eb94c89cc04f525d1181c0c98568539",
  name: "getLivekitToken",
  filename: "src/lib/livekit-token.server.ts"
}, (opts) => getLivekitToken.__executeServer(opts));
const getLivekitToken = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator(objectType({
  chat_id: stringType(),
  call_id: stringType().optional()
})).handler(getLivekitToken_createServerFn_handler, async ({
  data,
  context
}) => {
  const livekitUrl = process.env.LIVEKIT_URL;
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  if (!livekitUrl || !apiKey || !apiSecret) {
    throw new Error("LiveKit не настроен на сервере");
  }
  const {
    supabase,
    userId
  } = context;
  const {
    data: member
  } = await supabase.from("chat_members").select("user_id").eq("chat_id", data.chat_id).eq("user_id", userId).maybeSingle();
  if (!member) throw new Error("Forbidden");
  const {
    data: profile
  } = await supabase.from("profiles").select("display_name, username").eq("id", userId).maybeSingle();
  const displayName = profile?.display_name || profile?.username || "Гость";
  const room = data.call_id ? `call:${data.call_id}` : `chat:${data.chat_id}`;
  const at = new AccessToken(apiKey, apiSecret, {
    identity: userId,
    name: displayName,
    ttl: 60 * 60 * 4
  });
  at.addGrant({
    room,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
    canPublishData: true
  });
  const token = await at.toJwt();
  return {
    token,
    url: livekitUrl,
    room
  };
});
export {
  getLivekitToken_createServerFn_handler
};
