globalThis.__nitro_main__ = import.meta.url;
import { N as NodeResponse, s as serve } from "./_libs/srvx.mjs";
import { d as defineHandler, H as HTTPError, t as toEventHandler, a as defineLazyEventHandler, b as H3Core } from "./_libs/h3.mjs";
import { d as decodePath, w as withLeadingSlash, a as withoutTrailingSlash, j as joinURL } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
import "./_libs/rou3.mjs";
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./_ssr/index.mjs"))
};
globalThis.__nitro_vite_envs__ = services;
const headers = ((m) => function headersRouteRule(event) {
  for (const [key2, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key2, value);
  }
});
const assets = {
  "/apple-touch-icon.png": {
    "type": "image/png",
    "etag": '"55fd-4pC8yvlIqHfI4z7CCo1tPiTtXBM"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 22013,
    "path": "../public/apple-touch-icon.png"
  },
  "/favicon-32.png": {
    "type": "image/png",
    "etag": '"755-C8YZCN6fHrkw2PEmG4Q1LCpc50o"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 1877,
    "path": "../public/favicon-32.png"
  },
  "/badge-96.png": {
    "type": "image/png",
    "etag": '"24d-xJG3f6lQp91MqqEQu2G3i9WWy5w"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 589,
    "path": "../public/badge-96.png"
  },
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": '"2995-vzRlVFAE8XcbtjR5RD6PWyjq5qs"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 10645,
    "path": "../public/favicon.ico"
  },
  "/icon-192.png": {
    "type": "image/png",
    "etag": '"63cd-JLwZ+BZf+btQ0Q/qrsiMKmtGVQU"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 25549,
    "path": "../public/icon-192.png"
  },
  "/icon-256.png": {
    "type": "image/png",
    "etag": '"b5d5-hXSjurxN17f8sAh6je+yyVaayYw"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 46549,
    "path": "../public/icon-256.png"
  },
  "/icon-512.png": {
    "type": "image/png",
    "etag": '"2f5eb-TcYhAgHlS+D2AqXoQCcJDRCNXs4"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 194027,
    "path": "../public/icon-512.png"
  },
  "/sw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6dc-J2u3MVEJsLRzHUQqMzXs1Nxhw00"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 1756,
    "path": "../public/sw.js"
  },
  "/assets/arrow-right-DFLaoTXH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a6-IieFCxuvdlBLYKGF1vKp5LYTjoU"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 166,
    "path": "../public/assets/arrow-right-DFLaoTXH.js"
  },
  "/manifest.webmanifest": {
    "type": "application/manifest+json",
    "etag": '"271-OgAiQybRLgXQo2519B09yr4kBFM"',
    "mtime": "2026-06-14T20:22:15.194Z",
    "size": 625,
    "path": "../public/manifest.webmanifest"
  },
  "/assets/auth-BXNNxY98.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"39f0-Y2DpnARA935E2qy6I6iMc2Bupcw"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 14832,
    "path": "../public/assets/auth-BXNNxY98.js"
  },
  "/assets/calls-D4LMfDof.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"144d-G5R1yejNdejA/9/NuUgVrDWphCU"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 5197,
    "path": "../public/assets/calls-D4LMfDof.js"
  },
  "/assets/chats._chatId-Ch6f40sf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"12fed-Tck/uu74LT7M4OyU8AsjroksdiM"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 77805,
    "path": "../public/assets/chats._chatId-Ch6f40sf.js"
  },
  "/assets/chats.index-gW1OOHdy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"175-29qP67QbBQajNR1yOsFnkYsn0cQ"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 373,
    "path": "../public/assets/chats.index-gW1OOHdy.js"
  },
  "/assets/chats.discover-BKRIxKP1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10e0-K7x2Ub3klPK2fdCG6V0lXpDp5EY"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 4320,
    "path": "../public/assets/chats.discover-BKRIxKP1.js"
  },
  "/assets/chats.new-channel-fVN8HA-s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1040-I5WDiraKAfHIDqeV82daO5FEY5Q"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 4160,
    "path": "../public/assets/chats.new-channel-fVN8HA-s.js"
  },
  "/assets/chats.new-group-dHVVm3S2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"111c-aMCDmX7vESh8tcArIZchpwRhuyg"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 4380,
    "path": "../public/assets/chats.new-group-dHVVm3S2.js"
  },
  "/assets/chats.settings._chatId-DfPMMZs6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"32cb-c/W8i8qj/4JxMn1qxHzI8k5nvQs"',
    "mtime": "2026-06-14T20:22:11.658Z",
    "size": 13003,
    "path": "../public/assets/chats.settings._chatId-DfPMMZs6.js"
  },
  "/assets/contacts-D9D4fcF-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19a0-ANTQIXZ09KRpXKmR2mbytv7THK4"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 6560,
    "path": "../public/assets/contacts-D9D4fcF-.js"
  },
  "/assets/download-vnO4opjG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1905-ovI3rZvtsNPmG1pPIvFc8A3PuYg"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 6405,
    "path": "../public/assets/download-vnO4opjG.js"
  },
  "/assets/index-6X0pPZ_z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"227-Isy8FDcwWiBIK88mKIGw+NHWiZM"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 551,
    "path": "../public/assets/index-6X0pPZ_z.js"
  },
  "/assets/join._slug-soxPuGOF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"44f-kdwn1lTfMIgKhQHJNMzULytLAsA"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 1103,
    "path": "../public/assets/join._slug-soxPuGOF.js"
  },
  "/assets/join.t._token-Bf993KKQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"45a-JsQYEpDActm2NnVVxnD3JICArSY"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 1114,
    "path": "../public/assets/join.t._token-Bf993KKQ.js"
  },
  "/assets/index-CoSAhbfy.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"4b07-al3A2Z7w70MaW/ozoOzwx+tHGfI"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 19207,
    "path": "../public/assets/index-CoSAhbfy.css"
  },
  "/assets/index-CbTT8v3z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"180e27-gacIPk0fEU2T9unrCoWHaMztFzg"',
    "mtime": "2026-06-14T20:22:11.658Z",
    "size": 1576487,
    "path": "../public/assets/index-CbTT8v3z.js"
  },
  "/assets/meet._roomId-CHTIpaLn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"40f7-u+8ML8wpRa48YL74LhLxP03Yq7c"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 16631,
    "path": "../public/assets/meet._roomId-CHTIpaLn.js"
  },
  "/assets/meet.index-qB-Y5SeJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d2a-mqZ035DvAuFEpdzzmbG+IAnU5QY"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 3370,
    "path": "../public/assets/meet.index-qB-Y5SeJ.js"
  },
  "/assets/profile-Cw9kwpTo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1ac8-zLiT/eUU1Zk/WFBMuiG0eFDV36A"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 6856,
    "path": "../public/assets/profile-Cw9kwpTo.js"
  },
  "/assets/settings-A7gE9SYz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"294d-LIQFONj9/1AQ0qUebjHQpz2C1S8"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 10573,
    "path": "../public/assets/settings-A7gE9SYz.js"
  },
  "/assets/settings_.folders-IRNxsowV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c9f-OklXoB/Iv2J52FyQi4Y3mGiFJ5I"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 7327,
    "path": "../public/assets/settings_.folders-IRNxsowV.js"
  },
  "/assets/settings_.security-_AU7llNZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"192f-85ZOLJNGJy9XODig1ks3+lfXiu4"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 6447,
    "path": "../public/assets/settings_.security-_AU7llNZ.js"
  },
  "/assets/shield-check-JupWZ2Aw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"141-SqrTAUAOmzF0SQjDDuVmIno4QEc"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 321,
    "path": "../public/assets/shield-check-JupWZ2Aw.js"
  },
  "/assets/settings_.blocked-Bo295wrT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"f96-Oyq+Bc8FOdtFG7wSRYoPUAbKesg"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 3990,
    "path": "../public/assets/settings_.blocked-Bo295wrT.js"
  },
  "/assets/styles-DWvG7siG.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"22f9a-eUOtsTFww6SL6DPO3BCZuXRMQ0Q"',
    "mtime": "2026-06-14T20:22:11.652Z",
    "size": 143258,
    "path": "../public/assets/styles-DWvG7siG.css"
  },
  "/assets/u._username-0XWx6wgA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"172f-VJ9RM6ci7dcttIBgNHVG6oZjA7I"',
    "mtime": "2026-06-14T20:22:11.657Z",
    "size": 5935,
    "path": "../public/assets/u._username-0XWx6wgA.js"
  }
};
function readAsset(id) {
  const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
  return promises.readFile(resolve(serverDir, assets[id].path));
}
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
function getAsset(id) {
  return assets[id];
}
const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = {
  gzip: ".gz",
  br: ".br",
  zstd: ".zst"
};
const _YYZEIt = defineHandler((event) => {
  if (event.req.method && !METHODS.has(event.req.method)) {
    return;
  }
  let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
  let asset;
  const encodingHeader = event.req.headers.get("accept-encoding") || "";
  const encodings = [...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      event.res.headers.delete("Cache-Control");
      throw new HTTPError({ status: 404 });
    }
    return;
  }
  if (encodings.length > 1) {
    event.res.headers.append("Vary", "Accept-Encoding");
  }
  const ifNotMatch = event.req.headers.get("if-none-match") === asset.etag;
  if (ifNotMatch) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  const ifModifiedSinceH = event.req.headers.get("if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  if (asset.type) {
    event.res.headers.set("Content-Type", asset.type);
  }
  if (asset.etag && !event.res.headers.has("ETag")) {
    event.res.headers.set("ETag", asset.etag);
  }
  if (asset.mtime && !event.res.headers.has("Last-Modified")) {
    event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !event.res.headers.has("Content-Encoding")) {
    event.res.headers.set("Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !event.res.headers.has("Content-Length")) {
    event.res.headers.set("Content-Length", asset.size.toString());
  }
  return readAsset(id);
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "assets") {
        r.unshift({ data: $0, params: { "_": s.slice(2).join("/") } });
      }
    }
    return r;
  };
})();
const _lazy_2PXreP = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_2PXreP };
  return ((_m, p) => {
    return { data, params: { "_": p.slice(1) } };
  });
})();
const globalMiddleware = [
  toEventHandler(_YYZEIt)
].filter(Boolean);
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      return {
        status: 302,
        headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
      };
    }
  }
  const headers2 = new Headers(unhandled ? {} : error.headers);
  headers2.set("content-type", "application/json; charset=utf-8");
  const jsonBody = unhandled ? {
    status,
    unhandled: true
  } : typeof error.toJSON === "function" ? error.toJSON() : {
    status,
    statusText,
    message: error.message
  };
  return {
    status,
    statusText,
    headers: headers2,
    body: {
      error: true,
      ...jsonBody
    }
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
function createNitroApp() {
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({ error, context: errorCtx });
      }
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return errorHandler(error, event);
    }
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError
  };
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  h3App["~middleware"].push(...globalMiddleware);
  h3App["~getMiddleware"] = (event, route) => {
    const pathname = event.url.pathname;
    const method = event.req.method;
    const middleware = [];
    const routeRules = getRouteRules(method, pathname);
    event.context.routeRules = routeRules?.routeRules;
    if (routeRules?.routeRuleMiddleware.length) {
      middleware.push(...routeRules.routeRuleMiddleware);
    }
    middleware.push(...h3App["~middleware"]);
    if (route?.data?.middleware?.length) {
      middleware.push(...route.data.middleware);
    }
    return middleware;
  };
  return h3App;
}
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) {
    return instance;
  }
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
  process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
  process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
const tracingSrvxPlugins = [];
const _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
const port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
const host = process.env.NITRO_HOST || process.env.HOST;
const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
serve({
  port,
  hostname: host,
  tls: cert && key ? {
    cert,
    key
  } : void 0,
  fetch: nitroApp.fetch,
  plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
const nodeServer = {};
export {
  nodeServer as default
};
