import { c as createServerRpc } from "./createServerRpc-D9QmMe-g.mjs";
import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
import { c as createServerFn } from "./server-BxM8FKMU.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
const EMAIL_SUFFIX = "@golub.fun";
const registerUser_createServerFn_handler = createServerRpc({
  id: "9153384b41a9118c29560612fca4b0444eac6b036153a82d5aeb720adf1a676f",
  name: "registerUser",
  filename: "src/lib/register.server.ts"
}, (opts) => registerUser.__executeServer(opts));
const registerUser = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  username: stringType().min(3).max(32).regex(/^[a-z0-9_]+$/),
  password: stringType().min(6).max(128)
})).handler(registerUser_createServerFn_handler, async ({
  data
}) => {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const admin = createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
  const email = `${data.username.toLowerCase()}${EMAIL_SUFFIX}`;
  const {
    data: existing
  } = await admin.from("profiles").select("id").eq("username", data.username.toLowerCase()).maybeSingle();
  if (existing) throw new Error("Ник уже занят");
  const {
    error
  } = await admin.auth.admin.createUser({
    email,
    password: data.password,
    email_confirm: true,
    user_metadata: {
      username: data.username.toLowerCase()
    }
  });
  if (error) {
    if (/already registered|already exists/i.test(error.message)) {
      throw new Error("Ник уже занят");
    }
    throw new Error(error.message);
  }
});
export {
  registerUser_createServerFn_handler
};
