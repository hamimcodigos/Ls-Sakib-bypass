javascript:(async function(){
  if(document.getElementById("__isbypass")){ return; }
  var CFG = {
    brand: "By HamimCodigos",
    avatar: "https://i.postimg.cc/63FH4JY1/a08d0c589f5e4df0ecb7237b0688a553.jpg",
    audio: "https://files.catbox.moe/vctolv.mp3",
    telegram: "https://t.me/hamimcheats"
  };
  var audio = document.createElement("audio");
  audio.src = CFG.audio;
  audio.loop = true;
  audio.volume = 0.6;
  audio.style.display = "none";
  (document.body || document.documentElement).appendChild(audio);
  var playAudio = function(){
    try {
      var p = audio.play();
      if(p && p.catch){ p.catch(function(){}); }
    } catch(e){}
  };
  playAudio();
  document.addEventListener("click", function unlockAudio(){
    playAudio();
    document.removeEventListener("click", unlockAudio);
  }, { once: true });

  var card = document.createElement("div");
  card.id = "__isbypass";
  card.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:rgba(255,183,214,0.96);color:#4a1525;padding:12px 14px;border-radius:16px;font:700 12px system-ui,sans-serif;box-shadow:0 8px 25px rgba(255,121,198,0.6);max-width:92vw;min-width:250px;border:2px solid #fff;backdrop-filter:blur(8px);display:flex;flex-direction:column;gap:8px;";
  card.innerHTML = '<div style="display:flex;align-items:center;gap:10px;">' +
    '<a href="' + CFG.telegram + '" target="_blank" rel="noopener" style="flex-shrink:0;">' +
    '<img src="' + CFG.avatar + '" alt="" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1.5px solid #fff;display:block;"></a>' +
    '<div style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-width:0;">' +
    '<span style="font-size:10px;opacity:0.85;text-transform:uppercase;letter-spacing:0.5px;">' + CFG.brand + '</span>' +
    '<span id="__msg" style="font-size:12px;word-break:break-word;">Starting</span></div></div>' +
    '<div id="__keywrap" style="display:none;flex-direction:column;gap:6px;">' +
    '<div id="__key" style="user-select:text;-webkit-user-select:text;background:#fff;border:1.5px solid #ff9dc6;border-radius:10px;padding:8px 10px;font:700 13px ui-monospace,monospace;word-break:break-all;text-align:center;cursor:text;"></div>' +
    '<button id="__copy" type="button" style="border:0;border-radius:10px;padding:9px 12px;background:#4a1525;color:#ffd6e7;font:700 12px system-ui,sans-serif;cursor:pointer;">Copy key</button></div>';
  (document.body || document.documentElement).appendChild(card);

  var tip = function(m){
    var n = document.getElementById("__msg");
    if(n){ n.textContent = m; }
  };
  var sleep = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };
  var base = (function(){
    var mm = location.pathname.match(/^\/tool\/([a-z0-9_\-]+)/i);
    return mm ? location.origin + "/tool/" + mm[1] : null;
  })();
  if(!base){
    alert("Open a panel tool page first.");
    card.remove();
    return;
  }

  var readText = async function(url){
    try {
      var r = await fetch(url, { credentials: "include", cache: "no-store", redirect: "follow" });
      var ct = r.headers.get("content-type") || "";
      var cd = r.headers.get("content-disposition") || "";
      var text = "";
      if(/text\/|json|javascript|xml/i.test(ct) || /\.(txt|json|csv)(["';]|$)/i.test(cd)){
        text = await r.text();
      } else {
        try { await r.body.cancel(); } catch(e){}
      }
      return { url: r.url || url, type: ct, text: text, status: r.status };
    } catch(e){
      return { url: url, type: "", text: "", status: 0, error: e };
    }
  };
  var postForm = async function(url, data){
    try {
      var body = new URLSearchParams();
      Object.keys(data).forEach(function(k){ body.append(k, data[k]); });
      return await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body,
        redirect: "follow"
      });
    } catch(e){
      return null;
    }
  };
  var tokenFrom = function(html){
    var m1 = html.match(/name="_token"\s+value="([^"]+)"/i);
    if(m1){ return m1[1]; }
    var m2 = html.match(/name="csrf-token"\s+content="([^"]+)"/i);
    if(m2){ return m2[1]; }
    return "";
  };
  var liveToken = function(){
    var node = document.querySelector('input[name="_token"]');
    return node ? node.value : "";
  };
  var readStep = async function(url){
    try {
      var r = await fetch(url, { credentials: "include", cache: "no-store", redirect: "manual" });
      if(r.type === "opaqueredirect" || r.status === 0){ return ""; }
      return await r.text();
    } catch(e){
      return "";
    }
  };
  var waitCountdowns = async function(label){
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-countdown]"));
    var max = 0;
    nodes.forEach(function(n){
      var v = parseInt(n.getAttribute("data-countdown") || "0", 10);
      if(v > max){ max = v; }
    });
    for(var s = max; s > 0; s--){
      tip(label + " - " + s + "s");
      await sleep(1000);
    }
  };
  var looksLikeKey = function(v){
    v = (v || "").replace(/\s+/g, " ").trim();
    if(v.length < 8 || v.length > 128){ return false; }
    if(/\s/.test(v)){ return false; }
    if(/^https?:\/\//i.test(v)){ return false; }
    if(!/^[A-Za-z0-9_\-\.+=]+$/.test(v)){ return false; }
    if(!/[A-Za-z]/.test(v)){ return false; }
    if(!/[0-9]/.test(v) && !/[\-_.+=]/.test(v) && v.length < 16){ return false; }
    if(/^(download|unlock|submit|verify|start|complete|continue|next|login|logout|key|token|password)$/i.test(v)){ return false; }
    return true;
  };
  var findKeys = function(root, text){
    var out = [];
    var add = function(v){
      v = (v || "").replace(/\s+/g, " ").trim();
      if(v && looksLikeKey(v) && out.indexOf(v) < 0){ out.push(v); }
    };
    try {
      Array.prototype.forEach.call(root.querySelectorAll("input,textarea"), function(n){
        var nm = (n.name || "") + " " + (n.id || "");
        if(/csrf|_token|search|email|password|username|user_email|userid|user_id|session|nonce/i.test(nm)){ return; }
        if(n.value){ add(n.value); }
      });
    } catch(e){}
    try {
      Array.prototype.forEach.call(root.querySelectorAll("[data-copy]"), function(n){
        add(n.getAttribute("data-copy"));
      });
    } catch(e){}
    try {
      Array.prototype.forEach.call(root.querySelectorAll("[data-key],[data-license],[data-code],[id*='key'],[class*='key'],[id*='licen'],[class*='licen'],code,pre"), function(n){
        add(n.getAttribute("data-key"));
        add(n.getAttribute("data-license"));
        add(n.getAttribute("data-code"));
        add(n.textContent);
      });
    } catch(e){}
    var near = (text || "").match(/(?:key|licen[cs]e|serial|code)["']?\s*[:=\-]\s*["']?([A-Za-z0-9][A-Za-z0-9_\-\.+=]{7,127})/i);
    if(near){ add(near[1]); }
    var near2 = (text || "").match(/(?:key|licen[cs]e(?:\s+key)?|serial)\s+([A-Za-z0-9][A-Za-z0-9_\-\.+=]{7,127})/i);
    if(near2){ add(near2[1]); }
    var dashed = (text || "").match(/\b[A-Za-z0-9]{4,}(?:-[A-Za-z0-9]{4,}){1,7}\b/g) || [];
    dashed.forEach(add);
    var uuid = (text || "").match(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi) || [];
    uuid.forEach(add);
    return out;
  };
  var docText = function(root){
    if(!root){ return ""; }
    if(root.body){ return root.body.innerText || root.body.textContent || ""; }
    return root.textContent || "";
  };
  var keysFromJson = function(text){
    var out = [];
    try {
      var obj = JSON.parse(text);
      var walk = function(v, k){
        if(v && typeof v === "object"){
          Object.keys(v).forEach(function(kk){ walk(v[kk], kk); });
        } else if(typeof v === "string" && /key|licen|serial|code/i.test(k || "") && looksLikeKey(v)){
          if(out.indexOf(v) < 0){ out.push(v); }
        }
      };
      walk(obj, "");
    } catch(e){}
    return out;
  };
  var keysFromHtml = function(html){
    var doc = new DOMParser().parseFromString(html, "text/html");
    return findKeys(doc, docText(doc));
  };
  var showKey = function(key){
    var wrap = document.getElementById("__keywrap");
    var node = document.getElementById("__key");
    var btn = document.getElementById("__copy");
    if(!wrap || !node || !btn){ return; }
    node.textContent = key;
    wrap.style.display = "flex";
    tip("Key ready - tap to select");
    node.onclick = function(){
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    };
    btn.onclick = async function(){
      var ok = false;
      try {
        await navigator.clipboard.writeText(key);
        ok = true;
      } catch(e){
        try {
          var range = document.createRange();
          range.selectNodeContents(node);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          ok = document.execCommand("copy");
        } catch(e2){ ok = false; }
      }
      btn.textContent = ok ? "Copied" : "Select & copy";
      setTimeout(function(){ btn.textContent = "Copy key"; }, 2000);
    };
  };
  var warningRe = /\u0986\u0997\u09c7\s*\u09b8\u09ac\u0997\u09c1\u09b2\u09cb\s*\u099f\u09be\u09b8\u09cd\u0995|\u09b8\u09ac\u0997\u09c1\u09b2\u09cb\s*\u099f\u09be\u09b8\u09cd\u0995\s*\u09b8\u09ae\u09cd\u09aa\u09a8\u09cd\u09a8|complete\s+all\s+tasks|all\s+tasks\s+first|tasks?\s+first|complete\s+the\s+tasks/i;
  var saysIncomplete = function(text){ return warningRe.test(text || ""); };

  var runSteps = async function(){
    for(var cur = 1; cur <= 6; cur++){
      tip("Step " + cur + "/6 - loading");
      var html = await readStep(base + "/step/" + cur);
      if(!html){ continue; }
      var doc = new DOMParser().parseFromString(html, "text/html");
      var tok = tokenFrom(html);
      if(!tok){
        var tokNode = doc.querySelector('input[name="_token"]');
        tok = tokNode ? tokNode.value : "";
      }
      if(!tok){ continue; }
      var cd = parseInt((html.match(/data-countdown=["'](\d+)["']/i) || [])[1] || "10", 10);
      for(var s = cd + 1; s > 0; s--){
        tip("Step " + cur + "/6 - wait " + s + "s");
        await sleep(1000);
      }
      tip("Step " + cur + "/6 - submitting");
      await postForm(base + "/step/" + cur, { _token: tok });
      await sleep(700);
    }
    tip("Opening unlock");
    await sleep(900);
    location.href = base + "/unlock";
  };

  var submitForm = async function(f, tok, formState){
    var st = formState.get(f) || { count: 0, t: 0 };
    if(st.count >= 2 || Date.now() - st.t < 20000){ return false; }
    var action = f.getAttribute("action") || "";
    var method = (f.getAttribute("method") || "get").toLowerCase();
    var url;
    try { url = action ? new URL(action, location.href).href : location.href; }
    catch(e){ return false; }
    try { if(new URL(url).origin !== location.origin){ return false; } }
    catch(e){ return false; }
    if(/logout|login|download/i.test(url)){ return false; }
    var hasToken = !!f.querySelector('input[name="_token"]');
    var hint = /task|unlock|verify|claim|step|reward/i.test(action + " " + (f.id || "") + " " + (f.className || ""));
    if(!hasToken && !hint){ return false; }
    var data = {};
    Array.prototype.forEach.call(f.querySelectorAll("input,select,textarea"), function(inp){
      if(!inp.name || inp.type === "submit" || inp.type === "button" || inp.type === "file"){ return; }
      if((inp.type === "checkbox" || inp.type === "radio") && !inp.checked){ return; }
      data[inp.name] = inp.value;
    });
    if(!data._token && tok){ data._token = tok; }
    formState.set(f, { count: st.count + 1, t: Date.now() });
    if(method === "post"){
      await postForm(url, data);
    } else {
      var qs = new URLSearchParams(data).toString();
      await readText(url + (url.indexOf("?") >= 0 ? "&" : "?") + qs);
    }
    return true;
  };

  var clickTask = async function(el, clickState){
    if(el.closest && el.closest("[data-task]")){ return false; }
    var label = (el.textContent || "").replace(/\s+/g, " ").trim();
    var href = el.getAttribute("href") || "";
    if(/logout|sign\s*out|download|back|home|profile/i.test(label + " " + href)){ return false; }
    if(!/task|start|claim|verify|watch|visit|complete|done|continue|next|unlock|get\s*key|collect/i.test(label)){ return false; }
    var st = clickState.get(el) || { count: 0, t: 0, label: "" };
    if(st.count >= 3){ return false; }
    if(st.label === label && Date.now() - st.t < 20000){ return false; }
    if(href && !/^#|^javascript:/i.test(href)){
      var u;
      try { u = new URL(href, location.href); } catch(e){ return false; }
      if(u.origin !== location.origin){ return false; }
      clickState.set(el, { count: st.count + 1, t: Date.now(), label: label });
      await readText(u.href);
      return true;
    }
    clickState.set(el, { count: st.count + 1, t: Date.now(), label: label });
    try { el.click(); } catch(e){ return false; }
    return true;
  };

  var runTasks = async function(taskSeen){
    var rows = Array.prototype.slice.call(document.querySelectorAll("[data-task]"));
    if(!rows.length){ return false; }
    var waitMax = 0;
    var acted = false;
    for(var i = 0; i < rows.length; i++){
      var row = rows[i];
      var rem = parseInt(row.getAttribute("data-rem"), 10);
      var verify = parseInt(row.getAttribute("data-verify"), 10);
      if(isNaN(verify) || verify < 0){ verify = 10; }
      if(rem === 0){ continue; }
      if(rem > 0){
        if(rem > waitMax){ waitMax = rem; }
        continue;
      }
      var a = row.querySelector('a[data-sl="task"]') || row.querySelector("a");
      if(!a){ continue; }
      var href = a.getAttribute("href") || "";
      if(!href || /^#|^javascript:/i.test(href)){ continue; }
      var u;
      try { u = new URL(href, location.href); } catch(e){ continue; }
      if(u.origin !== location.origin){ continue; }
      if(taskSeen[u.href]){ continue; }
      taskSeen[u.href] = true;
      tip("Task " + (i + 1) + "/" + rows.length + " - starting");
      var ok = false;
      try {
        var r = await fetch(u.href, { credentials: "include", redirect: "manual", cache: "no-store" });
        ok = r.type === "opaqueredirect" || r.status === 0 || r.ok;
        if(!ok){ try { await r.text(); } catch(e){} }
      } catch(e){
        try {
          var r2 = await fetch(u.href, { credentials: "include", redirect: "follow", cache: "no-store" });
          ok = r2.ok;
        } catch(e2){}
      }
      if(!ok){
        taskSeen[u.href] = false;
        continue;
      }
      row.setAttribute("data-rem", String(verify));
      if(verify > waitMax){ waitMax = verify; }
      acted = true;
      await sleep(900);
    }
    if(waitMax > 0){
      for(var s = waitMax + 2; s > 0; s--){
        tip("Task timer - " + s + "s");
        await sleep(1000);
      }
    }
    return acted || waitMax > 0;
  };

  var completeTasks = async function(formState, clickState, taskSeen){
    var tok = liveToken();
    var acted = await runTasks(taskSeen);
    var forms = Array.prototype.slice.call(document.querySelectorAll("form"));
    for(var i = 0; i < forms.length; i++){
      try {
        if(await submitForm(forms[i], tok, formState)){
          tip("Task form " + (i + 1) + " - submitted");
          acted = true;
          await sleep(900);
        }
      } catch(e){}
    }
    Array.prototype.forEach.call(document.querySelectorAll("input[type='checkbox']"), function(cb){
      if(cb.checked){ return; }
      var hint = (cb.name || "") + " " + (cb.id || "") + " " + (cb.className || "");
      if(/task|confirm|agree|complete|verify/i.test(hint)){
        try { cb.click(); acted = true; } catch(e){}
      }
    });
    var nodes = Array.prototype.slice.call(document.querySelectorAll("button,a,[role='button'],[data-task],[data-task-id],[data-taskid]"));
    for(var j = 0; j < nodes.length; j++){
      try {
        if(await clickTask(nodes[j], clickState)){
          acted = true;
          await sleep(1100);
        }
      } catch(e){}
    }
    return acted;
  };

  var tryDownload = async function(){
    var res = await readText(base + "/download");
    if(res.error){ return { ok: false, reason: "neterr", res: res }; }
    if(!res.text){ return { ok: false, reason: "file", res: res }; }
    if(saysIncomplete(res.text)){ return { ok: false, reason: "warning", res: res }; }
    var keys = keysFromJson(res.text);
    if(!keys.length){ keys = keysFromHtml(res.text); }
    if(keys.length){ return { ok: true, keys: keys, res: res }; }
    if(/\/download\/?$/i.test(res.url)){ return { ok: true, keys: [], res: res }; }
    return { ok: false, reason: "nokey", res: res };
  };

  var runUnlock = async function(){
    tip("Unlock - checking state");
    var pre = await tryDownload();
    if(pre.ok){
      if(pre.keys.length){
        showKey(pre.keys[0]);
      } else {
        tip("Download reached - opening page");
        await sleep(700);
        location.href = base + "/download";
      }
      return;
    }
    if(pre.reason === "file"){
      tip("Download file ready - opening");
      await sleep(700);
      location.href = base + "/download";
      return;
    }
    await waitCountdowns("Unlock timer");
    var formState = new WeakMap();
    var clickState = new WeakMap();
    var taskSeen = {};
    var deadline = Date.now() + 300000;
    var attempt = 0;
    while(Date.now() < deadline){
      attempt++;
      tip("Task pass " + attempt);
      var acted = await completeTasks(formState, clickState, taskSeen);
      await sleep(acted ? 4000 : 2000);
      var check = await tryDownload();
      if(check.ok){
        if(check.keys.length){
          showKey(check.keys[0]);
        } else {
          tip("Download reached - opening page");
          await sleep(700);
          location.href = base + "/download";
        }
        return;
      }
      if(check.reason === "warning"){
        tip("Server says tasks incomplete - waiting (pass " + attempt + ")");
        await sleep(10000);
      } else if(check.reason === "file"){
        tip("Download file ready - opening");
        await sleep(700);
        location.href = base + "/download";
        return;
      } else if(check.reason === "neterr"){
        tip("Network hiccup - retrying");
        await sleep(5000);
      } else {
        tip("Waiting on unlock state - pass " + attempt);
        await sleep(8000);
      }
      if(acted){
        await waitCountdowns("Task timer");
      }
    }
    tip("Still locked - finish tasks manually, then run again");
  };

  var runDownload = async function(){
    tip("Download page - extracting key");
    var revealSeen = new WeakSet();
    var tryReveal = function(){
      var nodes = Array.prototype.slice.call(document.querySelectorAll("button,a,[role='button']"));
      nodes.forEach(function(el){
        if(revealSeen.has(el)){ return; }
        var label = (el.textContent || "").replace(/\s+/g, " ").trim();
        if(!/generate|get\s*key|show\s*key|reveal|view\s*key/i.test(label)){ return; }
        var href = el.getAttribute("href") || "";
        if(href && !/^#|^javascript:/i.test(href)){
          try { if(new URL(href, location.href).origin !== location.origin){ return; } } catch(e){ return; }
        }
        revealSeen.add(el);
        try { el.click(); } catch(e){}
      });
    };
    tryReveal();
    var deadline = Date.now() + 20000;
    while(Date.now() < deadline){
      var keys = findKeys(document, docText(document));
      if(keys.length){
        showKey(keys[0]);
        return;
      }
      await sleep(1000);
    }
    tip("No key found - check page manually");
  };

  try {
    if(/\/download\/?$/i.test(location.pathname)){
      await runDownload();
    } else if(/\/unlock\/?$/i.test(location.pathname)){
      await runUnlock();
    } else {
      await runSteps();
    }
  } catch(err){
    tip("Stopped: " + (err && err.message ? err.message : String(err)));
  }
})();