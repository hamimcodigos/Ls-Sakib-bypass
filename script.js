(async function(){
  // Prevent duplicate runs
  if(document.getElementById("__isbypass")) return;

  var a = document.createElement('audio');
  a.src = 'https://files.catbox.moe/vctolv.mp3';
  a.loop = true;
  a.volume = 0.6;
  a.play().catch(e => {});

  var m = location.pathname.match(/^\/tool\/([a-z0-9_\-]+)/i);
  if(!m){ alert("Open a panel tool page first."); return; }
  var B = location.origin + "/tool/" + m[1];
  var sleep = ms => new Promise(r => setTimeout(r, ms));
  
  var tip = msg => {
    var el = document.getElementById("__isbypass");
    if(!el){
      el = document.createElement("a");
      el.id = "__isbypass";
      el.href = "https://t.me/hamimcheats";
      el.target = "_blank";
      el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:rgba(255,183,214,0.95);color:#4a1525;padding:12px 18px;border-radius:16px;font:700 12px system-ui,sans-serif;box-shadow:0 8px 25px rgba(255,121,198,0.6);max-width:90vw;text-align:center;border:2px solid #fff;text-decoration:none;cursor:pointer;display:flex;align-items:center;gap:12px;backdrop-filter:blur(8px);";
      document.body.appendChild(el);
    }
    el.innerHTML = '<img src="https://i.postimg.cc/63FH4JY1/a08d0c589f5e4df0ecb7237b0688a553.jpg" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1.5px solid #fff;flex-shrink:0;">' +
                   '<div style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;">' +
                   '<span style="font-size:10px;opacity:0.85;text-transform:uppercase;letter-spacing:0.5px;">By HamimCodigos</span>' +
                   '<span style="font-size:12px;">' + msg + '</span></div>';
  };

  var get = async url => {
    var r = await fetch(url, {credentials: "include", redirect: "manual", cache: "no-store"});
    return r.type === "opaqueredirect" ? "" : await r.text();
  };

  tip("Running steps 1-6");
  for(var cur = 1; cur <= 6; cur++){
    var html = await get(B + "/step/" + cur);
    if(!html) continue;
    var tok = (html.match(/name="_token"\s+value="([^"]+)"/i) || [])[1];
    if(!tok) continue;
    var cd = parseInt((html.match(/data-countdown=["'](\d+)["']/i) || [])[1] || "10", 10);
    
    for(var s = cd + 1; s > 0; s--){
      tip("Step " + cur + "/6 — Waiting " + s + "s");
      await sleep(1000);
    }

    tip("Submitting step " + cur);
    await fetch(B + "/step/" + cur, {
      method: "POST",
      credentials: "include",
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
      body: new URLSearchParams({_token: tok})
    });
  }

  tip("Redirecting to unlock");
  await sleep(1000);
  location.href = B + "/unlock";
})();