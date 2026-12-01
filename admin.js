/* =========================================================
   GRAFIX CLUB – admin panel (admin.html)
   Lets the owner add pictures to the design collection and change names, categories and prices.
   How it works: the collection is the file data/collection.json in the GitHub repository. "Publish changes" saves
   that file and any new pictures as one commit through the GitHub API; the website (GitHub Pages) then updates itself.
   Needs: catalogue.js (price list), admin-auth.js (sign-in settings).
   ========================================================= */
(function () {
  "use strict";
  const CFG = window.GC_ADMIN, Cat = window.GCCatalogue;
  const $ = s => document.querySelector(s);
  const enc = new TextEncoder();
  const CATS = [{ key: "plates", label: "Name Plates" }, { key: "led", label: "LED Boards" }, { key: "neon", label: "Neon Signs" }, { key: "acrylic", label: "Acrylic Work" }];
  const catLabel = k => (CATS.find(c => c.key === k) || {}).label || k;
  const DATA_PATH = "data/collection.json";
  const IMG_DIR = "assets/designs/";
  const MAX_SIDE = 1400, MAX_ITEMS = 600;
  const TOKEN_KEY = "gc.admin.token", FAIL_KEY = "gc.admin.fails";
  const IDLE_MS = 20 * 60 * 1000;

  /* ---------- tiny helpers ---------- */
  function h(tag, attrs, kids) {
    const n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(k => {
      const v = attrs[k];
      if (k === "text") n.textContent = v; else if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, ""); else if (v !== false && v != null) n.setAttribute(k, v);
    });
    (kids || []).forEach(c => n.appendChild(typeof c === "string" ? document.createTextNode(c) : c));
    return n;
  }
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  const b64 = buf => { let s = ""; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const slug = s => String(s || "").toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "design";
  const say = (el, text, kind) => { el.textContent = text; el.className = "msg" + (kind ? " " + kind : ""); el.hidden = !text; };

  async function pbkdf2(password, saltStr, iterations, bits) {
    const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(saltStr), iterations }, key, bits);
  }
  async function aesKey(password) {
    const key = await crypto.subtle.importKey("raw", await pbkdf2(password, "tok:" + CFG.salt, CFG.iterations, 256), "AES-GCM", false, ["encrypt", "decrypt"]);
    return key;
  }
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  async function saveToken(password, token) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(password), enc.encode(token));
    store.set(TOKEN_KEY, JSON.stringify({ iv: b64(iv), ct: b64(ct) }));
  }
  async function loadToken(password) {
    const raw = store.get(TOKEN_KEY); if (!raw) return "";
    try { const o = JSON.parse(raw); const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, await aesKey(password), unb64(o.ct)); return new TextDecoder().decode(pt); }
    catch (e) { return ""; }
  }

  /* ---------- state ---------- */
  let password = "";            // kept in memory only, for decrypting the saved token
  let token = "";
  let items = [];               // working copy of data/collection.json items
  let baseline = "";            // JSON of the loaded items, to detect changes
  const newFiles = new Map();   // file name -> { b64 } for pictures waiting to be published
  const thumbs = new Map();     // file name -> local preview url (so new pictures show before the site has rebuilt)
  let openForm = null;          // id of the item whose edit form is open
  let idleTimer = 0;

  const priceOptions = () => [{ v: "", t: "Price on request" }]
    .concat(Cat.PRODUCTS.filter(p => p.price != null).map(p => ({ v: p.id, t: p.name + " – " + Cat.priceLine(p) })))
    .concat([{ v: "__custom", t: "Write my own price text…" }]);
  const knownProduct = id => !id || Cat.byId.has(id);
  const priceLabel = it => it.price ? it.price : (it.product && Cat.byId.has(it.product) && Cat.byId.get(it.product).price != null ? Cat.priceLine(Cat.byId.get(it.product)) : (it.product && !Cat.byId.has(it.product) ? "price from price list" : "Price on request"));
  const dirty = () => JSON.stringify(items) !== baseline || newFiles.size > 0;
  const refreshPublish = () => { $("#publishBtn").disabled = !dirty(); $("#countText").textContent = items.length + " designs" + (dirty() ? " · unsaved changes" : ""); };

  /* ---------- sign in ---------- */
  const lock = () => { password = ""; token = ""; items = []; newFiles.clear(); $("#appView").hidden = true; $("#loginView").hidden = false; $("#pw").value = ""; };
  const bumpIdle = () => { clearTimeout(idleTimer); idleTimer = setTimeout(() => { if (!$("#appView").hidden) { lock(); say($("#loginMsg"), "Signed out after 20 minutes of no activity.", "warn"); } }, IDLE_MS); };
  ["click", "keydown", "touchstart"].forEach(ev => document.addEventListener(ev, () => { if (!$("#appView").hidden) bumpIdle(); }, { passive: true }));

  $("#loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    const msg = $("#loginMsg"), btn = $("#loginBtn");
    const fails = parseInt(store.get(FAIL_KEY) || "0", 10) || 0;
    btn.disabled = true; say(msg, "");
    if (fails >= 3) await new Promise(r => setTimeout(r, Math.min(1000 * 2 ** (fails - 3), 30000))); // slows guessing
    let ok = false;
    try {
      const id = $("#uid").value.trim().toLowerCase(), pw = $("#pw").value;
      const got = hex(await pbkdf2(pw, "gc-admin:" + CFG.id + ":" + CFG.salt, CFG.iterations, 256));
      ok = id === CFG.id && got === CFG.hash;
      if (ok) password = pw;
    } catch (err) { say(msg, "This browser cannot do secure sign-in. Please use an updated Chrome, Edge or Safari.", "err"); btn.disabled = false; return; }
    btn.disabled = false;
    if (!ok) { store.set(FAIL_KEY, String(fails + 1)); say(msg, "Wrong ID or password.", "err"); return; }
    store.del(FAIL_KEY);
    $("#loginView").hidden = true; $("#appView").hidden = false; bumpIdle();
    token = await loadToken(password);
    token ? loadData() : showConnect(true);
  });
  $("#logoutBtn").addEventListener("click", () => { if (dirty() && !confirm("You have unpublished changes. Sign out and lose them?")) return; lock(); });
  window.addEventListener("beforeunload", e => { if (!$("#appView").hidden && dirty()) { e.preventDefault(); e.returnValue = ""; } });

  /* ---------- GitHub ---------- */
  const R = CFG.repo, API = "https://api.github.com/repos/" + R.owner + "/" + R.name;
  async function gh(path, opts) {
    const res = await fetch(API + path, Object.assign({ headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" }, cache: "no-store" }, opts || {}));
    if (!res.ok) {
      let m = ""; try { m = (await res.json()).message || ""; } catch (e) { /* no body */ }
      const err = new Error(res.status === 401 ? "GitHub did not accept the token. It may have expired: reconnect with a new one." : res.status === 403 || res.status === 404 ? "GitHub says this token cannot change the grafix-club repository (needs Contents: Read and write). " + m : "GitHub error " + res.status + ". " + m);
      err.status = res.status; throw err;
    }
    return res.json();
  }

  function showConnect(first) {
    $("#connectPanel").hidden = false; $("#editor").hidden = !items.length;
    $("#tokForget").hidden = !store.get(TOKEN_KEY);
    say($("#tokMsg"), first ? "No token saved on this device yet." : "", first ? "warn" : "");
    $("#tok").focus();
  }
  $("#settingsBtn").addEventListener("click", () => showConnect(false));
  $("#tokForget").addEventListener("click", () => { store.del(TOKEN_KEY); token = ""; say($("#tokMsg"), "Token removed from this device.", ""); $("#tokForget").hidden = true; });
  $("#tokenForm").addEventListener("submit", async e => {
    e.preventDefault();
    const t = $("#tok").value.trim(), msg = $("#tokMsg");
    if (!/^[A-Za-z0-9_]{20,255}$/.test(t)) { say(msg, "That does not look like a GitHub token. Copy the whole token, starting with github_pat_.", "err"); return; }
    token = t; say(msg, "Checking…", "");
    try {
      const repo = await gh("");
      if (!repo.permissions || !repo.permissions.push) throw new Error("This token can read the repository but cannot write to it. Create it with Contents: Read and write.");
      await saveToken(password, t);
      $("#tok").value = ""; say(msg, "Connected. Token saved on this device.", ""); $("#connectPanel").hidden = true;
      loadData();
    } catch (err) { token = ""; say(msg, err.message, "err"); }
  });

  async function loadData() {
    const st = $("#statusMsg"); say(st, "Loading the collection…", "");
    $("#editor").hidden = false;
    try {
      const ref = await gh("/git/ref/heads/" + R.branch);
      const file = await gh("/contents/" + DATA_PATH + "?ref=" + ref.object.sha);
      const data = JSON.parse(new TextDecoder().decode(unb64(file.content.replace(/\n/g, ""))));
      items = (Array.isArray(data) ? data : data.items || []).map(x => Object.assign({}, x));
      baseline = JSON.stringify(items); newFiles.clear(); openForm = null;
      say(st, "");
      buildFilter(); render();
    } catch (err) { say(st, err.message, "err"); if (err.status === 401) showConnect(false); }
  }

  /* ---------- list ---------- */
  function buildFilter() {
    const sel = $("#catFilter"), cur = sel.value || "all"; sel.textContent = "";
    sel.appendChild(h("option", { value: "all", text: "All designs (" + items.length + ")" }));
    CATS.forEach(c => sel.appendChild(h("option", { value: c.key, text: c.label + " (" + items.filter(i => i.cat === c.key).length + ")" })));
    sel.value = cur;
  }
  $("#catFilter").addEventListener("change", render);
  $("#searchBox").addEventListener("input", render);

  const thumbSrc = it => thumbs.get(it.file) || IMG_DIR + encodeURIComponent(it.file) + ".jpg";
  function visible() {
    const f = $("#catFilter").value, q = $("#searchBox").value.trim().toLowerCase();
    return items.filter(i => (f === "all" || i.cat === f) && (!q || (i.title + " " + i.sub).toLowerCase().includes(q)));
  }
  function render() {
    const ul = $("#list"); ul.textContent = "";
    const orig = new Map(JSON.parse(baseline || "[]").map(x => [x.id, JSON.stringify(x)]));
    visible().forEach(it => {
      const isNew = newFiles.has(it.file), changed = !isNew && orig.get(it.id) !== JSON.stringify(it);
      const li = h("li", { class: "item" + (isNew ? " new" : "") + (it.hidden ? " hidden-item" : "") + (changed ? " changed" : "") });
      li.appendChild(h("div", { class: "thumb" }, [h("img", { src: thumbSrc(it), alt: "", loading: "lazy" })]));
      const info = h("div", { class: "info" }, [
        h("div", {}, [].concat(isNew ? [h("span", { class: "tag new", text: "New" })] : [], it.hidden ? [h("span", { class: "tag hid", text: "Hidden" })] : [], [h("span", { class: "tag", text: catLabel(it.cat) })])),
        h("b", { text: it.title }), h("small", { text: it.sub || "" }), h("small", { text: priceLabel(it) })
      ]);
      const acts = h("div", { class: "acts" }, [
        h("button", { class: "btn ghost sm", type: "button", "aria-label": "Move " + it.title + " up", text: "↑", onclick: () => move(it, -1) }),
        h("button", { class: "btn ghost sm", type: "button", "aria-label": "Move " + it.title + " down", text: "↓", onclick: () => move(it, 1) }),
        h("button", { class: "btn ghost sm", type: "button", text: openForm === it.id ? "Close" : "Edit", "aria-expanded": String(openForm === it.id), onclick: () => { openForm = openForm === it.id ? null : it.id; render(); } }),
        h("button", { class: "btn ghost sm", type: "button", text: it.hidden ? "Show" : "Hide", onclick: () => { it.hidden = !it.hidden; if (!it.hidden) delete it.hidden; render(); refreshPublish(); } }),
        h("button", { class: "btn danger sm", type: "button", "aria-label": "Delete " + it.title, text: "Delete", onclick: () => remove(it) })
      ]);
      li.appendChild(info); li.appendChild(acts);
      if (openForm === it.id) li.appendChild(editForm(it));
      ul.appendChild(li);
    });
    if (!ul.children.length) ul.appendChild(h("li", { class: "panel muted", text: "No designs match." }));
    buildFilter(); refreshPublish();
  }

  function move(it, dir) {
    const vis = visible(), at = vis.indexOf(it), other = vis[at + dir];
    if (!other) return;
    const a = items.indexOf(it), b = items.indexOf(other);
    items[a] = other; items[b] = it; render();
  }
  function remove(it) {
    if (!confirm("Delete “" + it.title + "” from the collection?\n\nThe picture file stays in the site's files; only the card is removed. (Use Hide if you may want it back.)")) return;
    items = items.filter(x => x !== it); newFiles.delete(it.file); if (openForm === it.id) openForm = null; render();
  }

  function editForm(it) {
    const f = h("div", { class: "form" });
    const title = h("input", { id: "f-title", type: "text", maxlength: "120", value: it.title });
    const sub = h("input", { id: "f-sub", type: "text", maxlength: "160", value: it.sub || "" });
    const cat = h("select", { id: "f-cat" }, CATS.map(c => h("option", { value: c.key, text: c.label })));
    cat.value = it.cat;
    const opts = priceOptions(), legacy = !knownProduct(it.product);
    const price = h("select", { id: "f-price" }, (legacy ? [{ v: "__keep", t: "Keep current price (from the price list)" }] : []).concat(opts).map(o => h("option", { value: o.v, text: o.t })));
    price.value = it.price ? "__custom" : legacy ? "__keep" : (opts.some(o => o.v === (it.product || "")) ? (it.product || "") : "");
    const custom = h("input", { id: "f-custom", type: "text", maxlength: "80", placeholder: "e.g. ₹1,500 fixed price", value: it.price || "" });
    const customWrap = h("div", { class: "full" }, [h("label", { for: "f-custom", text: "Your price text" }), custom]);
    customWrap.hidden = price.value !== "__custom";
    price.addEventListener("change", () => { customWrap.hidden = price.value !== "__custom"; });
    const alt = h("textarea", { id: "f-alt", maxlength: "300" }); alt.value = it.alt || "";
    f.appendChild(h("div", { class: "full" }, [h("label", { for: "f-title", text: "Name (shown on the card)" }), title]));
    f.appendChild(h("div", { class: "full" }, [h("label", { for: "f-sub", text: "Short description" }), sub]));
    f.appendChild(h("div", {}, [h("label", { for: "f-cat", text: "Category" }), cat]));
    f.appendChild(h("div", {}, [h("label", { for: "f-price", text: "Price" }), price]));
    f.appendChild(customWrap);
    f.appendChild(h("div", { class: "full" }, [h("label", { for: "f-alt", text: "Picture description (for screen readers and Google)" }), alt]));
    f.appendChild(h("div", { class: "row" }, [
      h("button", { class: "btn gold sm", type: "button", text: "Apply", onclick: () => {
        const t = title.value.trim(); if (!t) { title.focus(); return; }
        it.title = t; it.sub = sub.value.trim(); it.alt = alt.value.trim() || t;
        if (cat.value !== it.cat) { it.cat = cat.value; items = items.filter(x => x !== it); items.unshift(it); } // moves to the top of its new category
        if (price.value === "__custom") { it.price = custom.value.trim(); if (!it.price) { custom.focus(); return; } }
        else if (price.value !== "__keep") { delete it.price; it.product = price.value; }
        else delete it.price;
        openForm = null; render();
      } }),
      h("button", { class: "btn ghost sm", type: "button", text: "Cancel", onclick: () => { openForm = null; render(); } })
    ]));
    return f;
  }

  /* ---------- upload ---------- */
  $("#fileIn").addEventListener("change", async e => {
    const files = [...e.target.files]; e.target.value = "";
    const st = $("#statusMsg"); let added = 0;
    for (const f of files) {
      if (items.length >= MAX_ITEMS) { say(st, "The collection is full (" + MAX_ITEMS + " designs).", "err"); break; }
      if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { say(st, "“" + f.name + "” skipped: only JPG, PNG or WebP pictures.", "warn"); continue; }
      if (f.size > 15 * 1024 * 1024) { say(st, "“" + f.name + "” skipped: bigger than 15 MB.", "warn"); continue; }
      try {
        const { buf, w, h: hh } = await shrink(f);
        const base = slug(f.name), n = nextNumber();
        const file = "d" + n + "-" + base, id = "u-" + base + "-" + Math.random().toString(36).slice(2, 6);
        const title = f.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 100) || "New design";
        newFiles.set(file, { b64: b64(buf) }); thumbs.set(file, URL.createObjectURL(new Blob([buf], { type: "image/jpeg" })));
        const cat = $("#catFilter").value !== "all" ? $("#catFilter").value : "acrylic";
        const it = { id, cat, title: title.charAt(0).toUpperCase() + title.slice(1), file, w, h: hh, alt: title + " design idea", product: "", sub: "" };
        const firstOfCat = items.findIndex(x => x.cat === cat);
        items.splice(firstOfCat < 0 ? 0 : firstOfCat, 0, it); openForm = it.id; added++;
      } catch (err) { say(st, "“" + f.name + "” could not be read as a picture.", "err"); }
    }
    if (added) { say(st, added + (added === 1 ? " picture added" : " pictures added") + ". Set the name, category and price, then press Publish changes.", ""); $("#catFilter").value = "all"; $("#searchBox").value = ""; }
    render();
  });
  const nextNumber = () => Math.max(176, ...items.map(i => parseInt((/^d(\d+)-/.exec(i.file) || [])[1], 10) || 0), ...[...newFiles.keys()].map(k => parseInt((/^d(\d+)-/.exec(k) || [])[1], 10) || 0)) + 1;
  async function shrink(file) {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * k)), hh = Math.max(1, Math.round(bmp.height * k));
    const cv = document.createElement("canvas"); cv.width = w; cv.height = hh;
    const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, w, hh); cx.drawImage(bmp, 0, 0, w, hh);
    const blob = await new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error("encode")), "image/jpeg", 0.86));
    return { buf: await blob.arrayBuffer(), w, h: hh };
  }

  /* ---------- publish ---------- */
  $("#publishBtn").addEventListener("click", async () => {
    const st = $("#statusMsg"), btn = $("#publishBtn");
    for (const it of items) if (!it.title || !it.file) { say(st, "Every design needs a name.", "err"); return; }
    if (!confirm("Publish " + (newFiles.size ? newFiles.size + " new picture(s) and " : "") + "your changes to the live website?")) return;
    btn.disabled = true; say(st, "Publishing…", "");
    try {
      const ref = await gh("/git/ref/heads/" + R.branch), parent = ref.object.sha;
      const commit = await gh("/git/commits/" + parent);
      const tree = [];
      for (const [file, f] of newFiles) {
        const blob = await gh("/git/blobs", { method: "POST", body: JSON.stringify({ content: f.b64, encoding: "base64" }) });
        tree.push({ path: IMG_DIR + file + ".jpg", mode: "100644", type: "blob", sha: blob.sha });
      }
      const json = JSON.stringify({ version: 1, items }, null, 1) + "\n";
      const jb = await gh("/git/blobs", { method: "POST", body: JSON.stringify({ content: json, encoding: "utf-8" }) });
      tree.push({ path: DATA_PATH, mode: "100644", type: "blob", sha: jb.sha });
      const nt = await gh("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: commit.tree.sha, tree }) });
      const nc = await gh("/git/commits", { method: "POST", body: JSON.stringify({ message: "Collection updated from the admin panel (" + items.length + " designs" + (newFiles.size ? ", " + newFiles.size + " new" : "") + ")", tree: nt.sha, parents: [parent] }) });
      await gh("/git/refs/heads/" + R.branch, { method: "PATCH", body: JSON.stringify({ sha: nc.sha, force: false }) });
      baseline = JSON.stringify(items);
      newFiles.clear(); openForm = null; render();
      say(st, "Published. The website updates in about 1–2 minutes (reload the site then).", "");
    } catch (err) {
      say(st, "Could not publish: " + err.message + (err.status === 422 || err.status === 409 ? " Someone else may have changed the site at the same time: reload this page and try again." : ""), "err");
    }
    refreshPublish();
  });

  /* ---------- start ---------- */
  if (!crypto || !crypto.subtle) say($("#loginMsg"), "Secure sign-in needs https. Open the admin page from the website address.", "err");
})();
