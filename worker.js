import { PAGE } from "./page.js";
import { ADMIN } from "./admin.js";
const HTML = { headers: { "content-type": "text/html;charset=utf-8" } };
let ready = false;
async function init(env) {
  if (ready) return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS bots(username TEXT PRIMARY KEY, token TEXT, channels TEXT DEFAULT '', ref_url TEXT DEFAULT '')"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS users(bot TEXT, uid TEXT, phone TEXT, ref_by TEXT, fp TEXT, ip TEXT, verified INTEGER DEFAULT 0, PRIMARY KEY(bot, uid))"),
    env.DB.prepare("CREATE UNIQUE INDEX IF NOT EXISTS one_device ON users(bot, fp) WHERE verified = 1"),
  ]);
  ready = true;
}
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
const enc = new TextEncoder();
const hex = a => [...a].map(x => x.toString(16).padStart(2, "0")).join("");
async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(data)));
}
const tg = (t, m, b) => fetch(`https://api.telegram.org/bot${t}/${m}`, {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b || {}) }).then(r => r.json());

async function checkInit(initData, token) {
  const p = new URLSearchParams(initData || "");
  const hash = p.get("hash"); p.delete("hash");
  if (!hash) return null;
  const str = [...p.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => k + "=" + v).join("\n");
  const secret = await hmac(enc.encode("WebAppData"), token);
  if (hex(await hmac(secret, str)) !== hash) return null;
  if (Date.now() / 1000 - Number(p.get("auth_date")) > 86400) return null;
  return JSON.parse(p.get("user"));
}
const getBot = (env, u) => env.DB.prepare("SELECT * FROM bots WHERE username=?").bind(String(u || "").replace("@", "").toLowerCase()).first();

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), p = url.pathname;
    await init(env);
    if (p === "/admin") return new Response(ADMIN, HTML);
    if (!p.startsWith("/api/")) return new Response(PAGE, HTML);
    const admin = req.headers.get("x-key") === env.API_SECRET;

    // bot ka naam + logo (page ke liye)
    if (p === "/api/botinfo") {
      const bot = await getBot(env, url.searchParams.get("b"));
      if (!bot) return J({});
      const me = await tg(bot.token, "getMe");
      return J({ name: me.ok ? me.result.first_name : bot.username, logo: `https://t.me/i/userpic/320/${bot.username}.jpg` });
    }

    // admin: bot add/update  {username, token, channels:"@a,@b", ref_url}
    if (p === "/api/addbot" && admin) {
      const b = await req.json();
      await env.DB.prepare("INSERT INTO bots(username,token,channels,ref_url) VALUES(?,?,?,?) ON CONFLICT(username) DO UPDATE SET token=excluded.token,channels=CASE WHEN excluded.channels='' THEN bots.channels ELSE excluded.channels END,ref_url=CASE WHEN excluded.ref_url='' THEN bots.ref_url ELSE excluded.ref_url END")
        .bind(b.username.replace("@", "").toLowerCase(), b.token, b.channels || "", b.ref_url || "").run();
      return J({ ok: true });
    }

    // telebot se: contact share ho gaya {bot, uid, phone, ref}
    if (p === "/api/step" && admin) {
      const b = await req.json();
      await env.DB.prepare("INSERT INTO users(bot,uid,phone,ref_by) VALUES(?,?,?,?) ON CONFLICT(bot,uid) DO UPDATE SET phone=excluded.phone")
        .bind(b.bot.toLowerCase(), String(b.uid), String(b.phone), b.ref ? String(b.ref) : null).run();
      return J({ ok: true });
    }

    // telebot se: verified hai ya nahi  ?bot=&uid=
    if (p === "/api/check" && admin) {
      const r = await env.DB.prepare("SELECT verified FROM users WHERE bot=? AND uid=?")
        .bind(url.searchParams.get("bot").toLowerCase(), url.searchParams.get("uid")).first();
      return J({ verified: !!(r && r.verified) });
    }

    // mini app se
    if (p === "/api/verify" && req.method === "POST") {
      const b = await req.json();
      const bot = await getBot(env, b.bot);
      if (!bot) return J({ status: "error" });
      const user = await checkInit(b.initData, bot.token);
      if (!user) return J({ status: "error" });
      const uid = String(user.id);
      const row = await env.DB.prepare("SELECT * FROM users WHERE bot=? AND uid=?").bind(bot.username, uid).first();

      if (row && row.verified) return J({ status: "already" });          // reward nahi, msg nahi
      if (!row || !row.phone) return J({ status: "need_steps" });         // contact baki

      for (const c of bot.channels.split(",").map(s => s.trim()).filter(Boolean)) {
        const r = await tg(bot.token, "getChatMember", { chat_id: c, user_id: user.id });
        if (!r.ok || !["member", "administrator", "creator"].includes(r.result.status)) return J({ status: "need_steps" });
      }

      const fp = String(b.fingerprint || "");
      if (fp.length < 20) return J({ status: "error" });
      const dup = await env.DB.prepare("SELECT uid FROM users WHERE bot=? AND verified=1 AND fp=? AND uid!=?").bind(bot.username, fp, uid).first();
      if (dup) return J({ status: "same_device" });                       // reward nahi

      try {
        const r = await env.DB.prepare("UPDATE users SET verified=1, fp=?, ip=? WHERE bot=? AND uid=? AND verified=0")
          .bind(fp, req.headers.get("CF-Connecting-IP") || "", bot.username, uid).run();
        if (!r.meta.changes) return J({ status: "already" });
      } catch (e) { return J({ status: "same_device" }); }                // unique index (race) pakda gaya

      // referral reward: sirf pehli success par, aur referrer khud verified ho
      const ref = row.ref_by;
      if (ref && ref !== uid && bot.ref_url) {
        const rr = await env.DB.prepare("SELECT 1 x FROM users WHERE bot=? AND uid=? AND verified=1").bind(bot.username, ref).first();
        if (rr) ctx.waitUntil(fetch(bot.ref_url.replace("{ref}", ref).replace("{uid}", uid)).catch(() => {}));
      }
      return J({ status: "success" });
    }
    // telebot se channels set/badlo  {bot, channels:"@a,@b"}  (khali = koi channel nahi)
    if (p === "/api/setchannels" && admin) {
      const b = await req.json();
      const r = await env.DB.prepare("UPDATE bots SET channels=? WHERE username=?")
        .bind(String(b.channels || "").replace(/\s/g, ""), b.bot.replace("@", "").toLowerCase()).run();
      return J({ ok: !!r.meta.changes });
    }
    if (p === "/api/bots" && admin) {
      const r = await env.DB.prepare("SELECT username, channels FROM bots").all();
      return J(r.results);
    }
    if (p === "/api/delbot" && admin) {
      const b = await req.json();
      await env.DB.prepare("DELETE FROM bots WHERE username=?").bind(b.username.replace("@", "").toLowerCase()).run();
      return J({ ok: true });
    }
    return new Response("not found", { status: 404 });
  },
};
    
