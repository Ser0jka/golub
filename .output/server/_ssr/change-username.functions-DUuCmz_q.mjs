import { c as createServerRpc } from "./createServerRpc-D9QmMe-g.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-Ciruj-I1.mjs";
import { c as createServerFn } from "./server-BxM8FKMU.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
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
const EMAIL_SUFFIX = "@golub.local";
const changeUsername_createServerFn_handler = createServerRpc({
  id: "dd7a29dab79616a5d2a47c98769088e3300ed6f7c90cfd856cfe7b4148bd0ce8",
  name: "changeUsername",
  filename: "src/lib/change-username.functions.ts"
}, (opts) => changeUsername.__executeServer(opts));
const changeUsername = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(changeUsername_createServerFn_handler, async ({
  data,
  context
}) => {
  const v = (data.username ?? "").trim().toLowerCase().replace(/^@/, "");
  if (!/^[a-z0-9_]{3,32}$/.test(v)) {
    throw new Error("INVALID_USERNAME");
  }
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const newEmail = `${v}${EMAIL_SUFFIX}`;
  const {
    data: clash
  } = await supabaseAdmin.from("profiles").select("id").ilike("username", v).neq("id", context.userId).maybeSingle();
  if (clash) throw new Error("USERNAME_TAKEN");
  const {
    error: authErr
  } = await supabaseAdmin.auth.admin.updateUserById(context.userId, {
    email: newEmail,
    email_confirm: true,
    user_metadata: {
      username: v
    }
  });
  if (authErr) {
    if (/already/i.test(authErr.message) || authErr.status === 422) throw new Error("USERNAME_TAKEN");
    throw new Error(authErr.message);
  }
  const {
    error: profErr
  } = await supabaseAdmin.from("profiles").update({
    username: v
  }).eq("id", context.userId);
  if (profErr) {
    if (profErr.code === "23505") throw new Error("USERNAME_TAKEN");
    throw new Error(profErr.message);
  }
  return {
    username: v
  };
});
export {
  changeUsername_createServerFn_handler
};
