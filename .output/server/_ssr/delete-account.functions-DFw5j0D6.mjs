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
const deleteOwnAccount_createServerFn_handler = createServerRpc({
  id: "0cb0fe0bc06c6ff906981c1c4e97a4d2ec1dd1d28522ecffbdc7516cad9ac17c",
  name: "deleteOwnAccount",
  filename: "src/lib/delete-account.functions.ts"
}, (opts) => deleteOwnAccount.__executeServer(opts));
const deleteOwnAccount = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(deleteOwnAccount_createServerFn_handler, async ({
  context
}) => {
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const userId = context.userId;
  const {
    error
  } = await supabaseAdmin.auth.admin.deleteUser(userId);
  if (error) throw new Error(error.message);
  return {
    ok: true
  };
});
export {
  deleteOwnAccount_createServerFn_handler
};
