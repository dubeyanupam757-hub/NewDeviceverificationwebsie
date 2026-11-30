const PAGE = [
  "<!DOCTYPE html>",
  "<html lang=\"en\"><head><meta charset=\"utf-8\"><title>Device Check</title>",
  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">",
  "<script src=\"https://telegram.org/js/telegram-web-app.js\"></script>",
  "<style>",
  ":root{--c:#0a66b0;--c2:#1d86d8;--bg:#e4ecf6;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}",
  "body{margin:0;font-family:Roboto,system-ui,sans-serif;background:var(--bg);color:#16213a;transition:background .5s;min-height:100vh}",
  "body.ok{--c:#1e9e57;--c2:#33c27a;--bg:#e1f4ea}",
  "body.fail{--c:#d3322f;--c2:#ef5a55;--bg:#fbe5e4}",
  "body.already{--c:#6d4a99;--c2:#8c68b8;--bg:#e9e4f2}",
  ".top{display:flex;align-items:center;gap:12px;padding:16px}",
  ".top img{width:46px;height:46px;border-radius:50%;object-fit:cover}",
  ".top b{display:block;font-size:19px}.top span{color:#5b6679;font-size:15px}",
  ".pill{margin-left:auto;background:#fff8;color:var(--c);padding:10px 16px;border-radius:20px;font-weight:600;font-size:15px}",
  ".stage{height:300px;position:relative;perspective:800px;margin:10px 18px}",
  ".back{position:absolute;left:30px;right:30px;top:20px;height:230px;background:#fff;border-radius:26px;transform:rotate(-3deg);display:flex;align-items:flex-start;padding:22px}",
  ".back img{width:46px;height:46px;border-radius:12px;opacity:.9}",
  ".card{position:absolute;left:14px;right:14px;top:50px;height:230px;border-radius:26px;color:#fff;padding:22px;transform:rotate(-3deg);",
  " background:linear-gradient(135deg,var(--c2),var(--c));box-shadow:0 20px 40px #0003;transition:background .5s}",
  ".card small{font-size:15px;opacity:.95}.tag{position:absolute;right:20px;top:18px;border:1px solid #fff9;border-radius:14px;padding:5px 14px;font-size:14px}",
  ".num{position:absolute;left:22px;top:112px;font-size:34px;letter-spacing:3px;font-weight:500;text-shadow:0 2px 3px #0004}",
  ".who{position:absolute;left:22px;bottom:20px;display:flex;gap:12px;align-items:center}",
  ".who img{width:44px;height:44px;border-radius:50%;object-fit:cover;background:#fff4}",
  ".who b{display:block;font-size:19px}.who span{opacity:.85;font-size:15px}",
  ".badge{position:absolute;right:-6px;bottom:-14px;width:130px;height:130px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;border:2px solid #fff6}",
  ".badge.spin{background:#fff;color:var(--c)}",
  ".badge svg{width:54px;height:54px;stroke:#fff;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}",
  ".badge.spin svg{stroke:var(--c);animation:pulse 1s infinite}",
  "@keyframes pulse{50%{opacity:.35}}",
  ".panel{background:#fff;border-radius:34px 34px 0 0;margin:6px 12px 0;padding:26px 24px 30px;box-shadow:0 -4px 20px #0001}",
  "h1{margin:0;font-size:38px;letter-spacing:-1.5px}.sub{color:#5b6679;font-size:19px;margin:8px 0 22px}",
  ".box{background:#f2f5fb;border:1px solid #dde4ef;border-radius:26px;padding:18px}",
  ".msg{font-size:20px;font-weight:600;margin-bottom:6px}.msg i{color:var(--c);font-style:normal;font-size:17px;display:block}",
  ".bar{height:10px;background:#dfe3ea;border-radius:9px;overflow:hidden;margin:12px 0}.bar div{height:100%;width:0;background:var(--c);transition:width .4s}",
  ".steps{display:flex;justify-content:space-between;border-top:1px solid #dde4ef;padding-top:14px;font-size:15px;text-align:center}",
  ".steps div{flex:1}.dot{width:40px;height:40px;border-radius:50%;margin:0 auto 6px;border:2px solid #cfd6e2;display:flex;align-items:center;justify-content:center;color:#fff}",
  ".dot.d{background:#1e9e57;border-color:#1e9e57}.dot.x{background:#d3322f;border-color:#d3322f}.dot.a{border-color:var(--c);border-top-color:transparent;animation:r 1s linear infinite}",
  "@keyframes r{to{transform:rotate(360deg)}}",
  "button{width:100%;margin-top:18px;padding:20px;border:0;border-radius:24px;background:var(--c);color:#fff;font-size:20px;font-weight:600;box-shadow:0 10px 24px #0003}",
  "button:disabled{opacity:.55}",
  "</style></head><body>",
  "<div class=\"top\"><img id=\"logo\"><div><b id=\"bn\"></b><span>Device check</span></div><div class=\"pill\" id=\"pill\">Checking</div><div id=\"snd\" style=\"width:44px;height:44px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;margin-left:8px;font-size:20px\">\ud83d\udd0a</div></div>",
  "<div class=\"stage\"><div class=\"back\"><img id=\"logo2\"></div>",
  "<div class=\"card\"><small>Device verification</small><div class=\"tag\" id=\"tag\">Checking</div>",
  "<div class=\"num\" id=\"tid\"></div>",
  "<div class=\"who\"><img id=\"av\"><div><b id=\"nm\"></b><span id=\"un\"></span></div></div>",
  "<div class=\"badge spin\" id=\"badge\"><svg viewBox=\"0 0 24 24\" id=\"ico\"><path d=\"M12 11v4M8 9a4 4 0 018 0M6 13a6 6 0 0112 0v3\"/></svg></div></div></div>",
  "<div class=\"panel\"><h1 id=\"h\">Checking your device</h1><div class=\"sub\" id=\"s\">Takes a few seconds. Keep Telegram open.</div>",
  "<div class=\"box\"><div id=\"boxtop\"><div class=\"msg\" id=\"pt\">Checking this phone\u2026<i id=\"pc\">0%</i></div><div class=\"bar\"><div id=\"pb\"></div></div></div>",
  "<div class=\"steps\"><div><span class=\"dot d\">\u2713</span>Telegram</div><div><span class=\"dot a\" id=\"d2\"></span>This phone</div><div><span class=\"dot\" id=\"d3\"></span>Approval</div></div></div>",
  "<button id=\"btn\" disabled>Checking\u2026</button></div>",
  "<script>",
  "// ===== CONFIG =====",
  "const P=new URLSearchParams(location.search);",
  "let BOT_NAME=\"Your Bot\", BOT_USERNAME=(P.get(\"b\")||\"\").replace(\"@\",\"\"); // bot ka naam/logo server se auto aata hai (?b=username)",
  "let BOT_LOGO=\"data:image/svg+xml,\"+encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect width=\"100\" height=\"100\" fill=\"#111\"/><text x=\"50\" y=\"66\" font-size=\"52\" text-anchor=\"middle\">\ud83d\udc06</text></svg>'); // apna logo data-URI/URL yahan",
  "const API_URL=\"/api/verify\";",
  "// ==================",
  "const tg=window.Telegram&&Telegram.WebApp;if(tg){tg.ready();tg.expand()}",
  "const u=(tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user)||{id:+P.get(\"id\")||7868092945,first_name:P.get(\"name\")||\"Test User\",username:P.get(\"u\")||\"testuser\"};",
  "const ref=(tg&&tg.initDataUnsafe&&tg.initDataUnsafe.start_param)||P.get(\"ref\")||\"\";",
  "const $=i=>document.getElementById(i);",
  "function setBot(){[\"logo\",\"logo2\"].forEach(i=>$(i).src=BOT_LOGO);$(\"bn\").textContent=BOT_NAME;document.title=BOT_NAME;if(!u.photo_url)$(\"av\").src=BOT_LOGO}setBot();",
  "$(\"tid\").textContent=String(u.id).replace(/(\\d)(?=(\\d{3})+$)/g,\"$1 \").replace(/^(\\d+)\\s/,\"$1 \");",
  "$(\"nm\").textContent=u.first_name+(u.last_name?\" \"+u.last_name:\"\");$(\"un\").textContent=u.username?\"@\"+u.username:\"\";",
  "$(\"av\").src=u.photo_url||BOT_LOGO;",
  "let AC,muted=false,tick;",
  "function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state===\"suspended\")AC.resume()}catch(e){}return AC}",
  "function tone(f,d,t=0,type=\"sine\",v=.15){if(muted)return;const a=ac();if(!a||a.state!==\"running\")return;const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.02);g.gain.linearRampToValueAtTime(0,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+.05)}",
  "function buzz(p){let t=0;p.forEach((ms,i)=>{if(i%2===0)tone(90,ms/1000,t,\"square\",.2);t+=ms/1000})}",
  "function sfx(st,p){clearInterval(tick);buzz(p);const d=p.reduce((a,b)=>a+b,0)/1000+.1;",
  " if(st===\"success\")[523,659,784].forEach((f,i)=>tone(f,.25,d+i*.14));",
  " else if(st===\"already\"){tone(660,.12,d);tone(660,.12,d+.18)}",
  " else{tone(220,.3,d);tone(165,.45,d+.3)}}",
  "$(\"snd\").onclick=()=>{muted=!muted;$(\"snd\").textContent=muted?\"\ud83d\udd07\":\"\ud83d\udd0a\";ac()};",
  "document.addEventListener(\"pointerdown\",()=>ac(),{once:true});",
  "const sleep=ms=>new Promise(r=>setTimeout(r,ms));",
  "async function fp(){const c=document.createElement(\"canvas\").getContext(\"2d\");c.font=\"14px Arial\";c.fillText(\"fp\ud83d\udc06\"+navigator.userAgent,2,15);",
  " const s=[navigator.userAgent,screen.width,screen.height,devicePixelRatio,navigator.hardwareConcurrency,navigator.language,Intl.DateTimeFormat().resolvedOptions().timeZone,c.canvas.toDataURL()].join(\"|\");",
  " const b=await crypto.subtle.digest(\"SHA-256\",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,\"0\")).join(\"\")}",
  "async function server(f){",
  " if(API_URL){const r=await fetch(API_URL,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({initData:tg?tg.initData:\"\",fingerprint:f,ref,bot:BOT_USERNAME})});return(await r.json()).status}",
  " // DEMO: browser-local fake database",
  " const db=JSON.parse(localStorage.getItem(\"vdb\")||'{\"users\":{},\"devices\":{}}');",
  " if(db.users[u.id])return\"already\";",
  " if(db.devices[f])return\"same_device\";",
  " db.users[u.id]=1;db.devices[f]=u.id;localStorage.setItem(\"vdb\",JSON.stringify(db));return\"success\"}",
  "function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}try{tg&&tg.HapticFeedback.notificationOccurred(p.t)}catch(e){}}",
  "function ico(path){$(\"ico\").innerHTML=path}",
  "function show(st){",
  " const M={success:[\"ok\",\"Verified\",\"Verified\",\"Verification Successful\",\"Your device is approved.\",\"You\u2019re in! Open the bot to carry on.\",\"M5 12l5 5 9-10\",[200],\"success\"],",
  " already:[\"already\",\"Verified\",\"Verified\",\"Already Verified\",\"Nothing more to do here.\",\"You\u2019re already in. Open the bot to carry on.\",\"M4 12l5 5 7-9M10 17l1 1 9-11\",[60],\"success\"],",
  " same_device:[\"fail\",\"Failed\",\"Failed\",\"Same Device Detected\",\"This phone is already linked to another Telegram account.\",\"Verification failed. Use your original account on this phone.\",\"M6 6l12 12M18 6L6 18\",[300,120,300],\"error\"],need_steps:[\"fail\",\"Failed\",\"Failed\",\"Steps Pending\",\"Pehle saare channel join karo aur contact share karo.\",\"Open the bot and finish the steps first.\",\"M6 6l12 12M18 6L6 18\",[300],\"error\"]}[st]||",
  " [\"fail\",\"Failed\",\"Failed\",\"Verification Failed\",\"Something went wrong.\",\"Please try again.\",\"M6 6l12 12M18 6L6 18\",[300],\"error\"];",
  " document.body.className=M[0];$(\"pill\").textContent=M[1];$(\"tag\").textContent=M[2];$(\"h\").textContent=M[3];$(\"s\").textContent=M[4];",
  " $(\"badge\").className=\"badge\";ico('<path d=\"'+M[6]+'\"/>');",
  " $(\"boxtop\").innerHTML='<div class=\"msg\"><i>What\u2019s next</i>'+M[5]+'</div>';",
  " const f=st===\"same_device\"||!M[0]===\"ok\"&&0;",
  " $(\"d2\").className=\"dot \"+(M[0]===\"fail\"?\"x\":\"d\");$(\"d2\").textContent=M[0]===\"fail\"?\"\u2715\":\"\u2713\";",
  " $(\"d3\").className=\"dot \"+(M[0]===\"fail\"?\"x\":\"d\");$(\"d3\").textContent=M[0]===\"fail\"?\"\u2715\":\"\u2713\";",
  " $(\"btn\").disabled=false;",
  " if(M[0]===\"fail\"){$(\"btn\").textContent=\"Close\";$(\"btn\").onclick=()=>tg?tg.close():0}",
  " else{$(\"btn\").textContent=\"Open \"+BOT_NAME;$(\"btn\").onclick=()=>tg?tg.openTelegramLink(\"https://t.me/\"+BOT_USERNAME):0}",
  " vib(M[7]);vib({t:M[8]});sfx(st,M[7]);",
  "}",
  "(async()=>{",
  " if(API_URL&&BOT_USERNAME){try{const r=await(await fetch(API_URL.replace(/verify$/,\"botinfo\")+\"?b=\"+BOT_USERNAME)).json();BOT_NAME=r.name||BOT_NAME;if(r.logo)BOT_LOGO=r.logo;setBot()}catch(e){}}",
  " tone(880,.15);tone(1175,.2,.15);tick=setInterval(()=>tone(1200,.04,0,\"sine\",.06),700);",
  " let p=0;const t=setInterval(()=>{p=Math.min(p+6,90);$(\"pb\").style.width=p+\"%\";$(\"pc\").textContent=p+\"%\"},250);",
  " let st;try{const f=await fp();const [r]=await Promise.all([server(f),sleep(2500)]);st=r}catch(e){st=\"error\"}",
  " clearInterval(t);$(\"pb\").style.width=\"100%\";await sleep(300);show(st)})();",
  "</script></body></html>",
  ""
].join("\n");
const ADMIN = [
  "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Bots Admin</title>",
  "<style>body{font-family:system-ui,sans-serif;margin:0;padding:16px;background:#f2f5fb;color:#16213a}input,button{width:100%;box-sizing:border-box;padding:14px;margin:6px 0;border-radius:12px;border:1px solid #ccd;font-size:16px}button{background:#0a66b0;color:#fff;border:0}.c{background:#fff;border-radius:16px;padding:14px;margin:12px 0}small{color:#667;word-break:break-all}</style></head><body>",
  "<h2>Bots Admin</h2>",
  "<input id=\"k\" type=\"password\" placeholder=\"API_SECRET password\"><button onclick=\"load()\">Login</button>",
  "<div class=\"c\"><b>Naya bot add / purana update</b>",
  "<input id=\"u\" placeholder=\"Bot username (bina @)\"><input id=\"t\" placeholder=\"Bot token (BotFather wala)\"><input id=\"ch\" placeholder=\"Channels: @ch1,@ch2\"><input id=\"r\" placeholder=\"Referral URL (optional) {ref} {uid}\"><button onclick=\"add()\">Save bot</button></div>",
  "<div id=\"l\"></div>",
  "<script>",
  "const H=()=>({\"x-key\":k.value,\"content-type\":\"application/json\"});",
  "async function load(){const r=await fetch(\"/api/bots\",{headers:H()});if(!r.ok){l.textContent=\"Wrong password\";return}",
  "const d=await r.json();l.innerHTML=d.map(b=>'<div class=\"c\"><b>@'+b.username+'</b><br><small>Channels: '+(b.channels||\"-\")+'</small><br><small>Mini app link: '+location.origin+'/?b='+b.username+'</small><button data-u=\"'+b.username+'\" onclick=\"del(this.dataset.u)\" style=\"background:#d3322f\">Delete</button></div>').join(\"\")}",
  "async function add(){const x=await fetch(\"/api/addbot\",{method:\"POST\",headers:H(),body:JSON.stringify({username:u.value,token:t.value,channels:ch.value,ref_url:r.value})});",
  "alert(x.ok?\"Saved\":\"Error\");t.value=\"\";load()}",
  "async function del(n){if(!confirm(\"Delete @\"+n+\"?\"))return;await fetch(\"/api/delbot\",{method:\"POST\",headers:H(),body:JSON.stringify({username:n})});load()}",
  "</script></body></html>",
  ""
].join("\n");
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
      if (ref &&
