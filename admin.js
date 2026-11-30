export const ADMIN = [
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
