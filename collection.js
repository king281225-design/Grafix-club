/* =========================================================
   GRAFIX CLUB – Design collection
   Pictures of the styles we make, in the same order as the price list: name plates (all materials, acrylic included), LED boards (shop and office signs, 3D lit letters included), neon signs and acrylic work (letters, logos, stands and gifts).
   Each picture is a design idea: the final size, finish and price are confirmed on a mock-up.
   Needs: config.js, common.js, neon-model.js (money formatting), catalogue.js (price list).
   The shortlist is stored only in this browser (localStorage) until the visitor taps WhatsApp.
   ========================================================= */
(function () {
  "use strict";
  const root = document.getElementById("collectionApp");
  if (!root || typeof GCNeon === "undefined") return;
  const N = GCNeon, { waUrl, safeStore, announce } = GC;
  const LS_FAV = "gc.collection.fav";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Design ideas are mapped to the price list (catalogue.js) so the price shown can never drift from it.
     Plates are priced per sq inch, letters per inch, neon per sq ft; anything else is "price on request". */
  const PRICE_OF = {
    "acrylic-name-plate": "plate-vinyl",       // from the acrylic vinyl plate rate
    "led-name-plate": "plate-light",
    "neon-name-sign": "neon-light",
    "acrylic-led-letters": "letter-acrylic-light",
    "steel-acrylic-letters": null              // mixed steel / acrylic: shown as a range below
  };
  const priceText = id => {
    const C = typeof GCCatalogue !== "undefined" && GCCatalogue;
    if (!C) return "";
    if (id === "steel-acrylic-letters") return "₹65 – ₹130 per inch";
    if (C.byId.has(id)) { const q = C.byId.get(id); return q.price == null ? "" : C.priceLine(q); } // item points straight at a price-list product
    const p = C.byId.get(PRICE_OF[id]);
    if (!p || p.price == null) return "";
    return (id === "acrylic-name-plate" ? "From " : "") + C.priceLine(p);
  };
  const CATS = [
    { key: "plates", label: "Name Plates" },
    { key: "led", label: "LED Boards" },
    { key: "neon", label: "Neon Signs" },
    { key: "acrylic", label: "Acrylic Work" }
  ];
  /* every picture fills its card (cropped to 4:3); POS keeps the lettering in view on tall pictures */
  const POS = { "d2-sharma": "50% 12%", "d4-vinay-priyanka": "50% 48%", "d8-seemas-nivas": "50% 52%", "d9-nanak": "50% 28%", "d13-backlit-directory": "50% 12%", "d14-sawants": "50% 42%", "d16-sri-nivas": "50% 30%", "d17-sanu": "50% 45%", "d25-happy-birthday": "50% 48%", "d31-happy-place-orange": "50% 33%", "d24-open-welcome": "50% 42%", "d20-coffee-time": "50% 45%", "d22-gold-3d-letters": "50% 55%", "d19-dhruv": "50% 38%", "d11-cafe-board": "50% 22%", "d40-beauty-halo": "50% 52%", "d39-glossy-nail": "50% 45%", "d41-ganesh-kunj-frame": "50% 45%", "d42-agarwals-peacock": "50% 45%", "d43-nagpur-mandala": "50% 50%", "d44-shivsarman-oval": "50% 50%", "d45-cyber-samanvaya": "50% 50%", "d46-pratap-villa": "50% 75%", "d47-shivay-gate": "50% 55%", "d49-tripathis-cutout": "50% 50%", "d50-kovraya-brass": "50% 50%", "d51-blue-gold-acrylic": "50% 68%", "d52-longleaf-green-plate": "50% 45%", "d55-visual-arts-backlit": "50% 45%", "d56-maroon-backlit-plate": "50% 32%", "d57-white-acrylic-qr": "50% 45%", "d58-black-gold-qr": "50% 45%", "d53-artisans-backlit-panel": "50% 45%", "d59-restaurant-script": "50% 45%", "d60-baker-buddy": "50% 25%", "d61-smokz-fascia": "50% 30%", "d62-brotherfood": "50% 14%", "d63-good-bun": "50% 10%", "d64-cafe-luna": "50% 45%", "d65-couple-love-hearts": "50% 50%", "d66-le-petit-nuage": "50% 45%", "d67-serenitea": "50% 45%", "d68-logeni-wall": "50% 40%", "d70-lm-studio-halo": "50% 40%", "d72-berg-maroon-panel": "50% 38%", "d73-blackroc-halo": "50% 40%", "d48-satvik-kitchen": "50% 30%", "d54-mirror-gold-initials": "50% 50%", "d69-kylie-lark-ring": "50% 50%", "d71-ruth-services-gold": "50% 30%", "d74-lotus-black-gold": "50% 50%", "d75-frosted-rose-gold": "50% 50%", "d76-walnut-brass-om": "50% 50%", "d77-round-black-gold": "50% 50%", "d78-green-arch-gold": "50% 38%", "d79-steel-cutout-cement": "50% 50%", "d80-corten-jali": "50% 50%", "d81-marble-clinic": "50% 50%", "d82-clear-acrylic-plaque": "50% 50%", "d83-navy-gate-pillar": "50% 50%", "d84-blush-qr-stand": "50% 60%", "d85-black-review-stand": "50% 55%", "d86-hindi-ganesha-black": "50% 50%", "d87-hindi-white-saffron": "50% 50%", "d88-teak-hanging-bell": "50% 40%", "d89-gate-pillar-two-plate": "50% 50%", "d90-royal-blue-reception": "50% 50%", "d91-slate-warm-glow": "50% 50%", "d93-round-sage-kids": "50% 50%", "d94-edge-lit-clinic": "50% 50%", "d96-purple-gold-arch": "50% 50%", "d97-floating-numerals": "50% 45%", "d98-terracotta-gold-script": "50% 50%", "d99-sweets-script-board": "50% 50%", "d100-salon-rose-gold-letters": "50% 50%", "d101-pharmacy-green-cross": "50% 50%", "d102-jeweller-maroon-gold": "50% 50%", "d103-coffee-blade-fascia": "50% 50%", "d104-bakery-pink-fascia": "50% 50%", "d105-dental-blue-white": "50% 50%", "d106-gym-red-halo": "50% 50%", "d110-david-bust": "50% 30%", "d114-om-circle-yellow": "50% 55%", "d111-gym-muscle-man": "50% 45%", "d118-black-halo-letter-p": "50% 45%", "d123-marquee-letter-e": "50% 55%", "d134-floor-list-backlit": "50% 40%", "d136-floor-wise-wood-panel": "50% 35%", "d138-vertical-jali-27": "50% 45%", "d143-round-cutout-mehra": "50% 45%", "d148-floor-list-white-maroon": "50% 40%" };
  /* The designs live in data/collection.json (edited from admin.html), so the owner can add pictures and change names
     and prices without touching code. Each entry: id, cat, title, file (name in assets/designs, no .jpg), w, h, alt,
     product (price-list id from catalogue.js, or "" for price on request), sub, and optional price (custom text) and hidden. */
  const ORDER = CATS.map(c => c.key);
  const SAFE_FILE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}$/;
  const clean = raw => {
    if (!raw || typeof raw !== "object" || raw.hidden === true) return null;
    const file = String(raw.file || "");
    if (!SAFE_FILE.test(file) || !ORDER.includes(raw.cat) || !raw.id || !raw.title) return null;
    const w = Math.max(1, parseInt(raw.w, 10) || 1000), h = Math.max(1, parseInt(raw.h, 10) || 750);
    const product = String(raw.product || "");
    const custom = String(raw.price || "").trim().slice(0, 80);
    return { id: String(raw.id).slice(0, 80), cat: raw.cat, title: String(raw.title).slice(0, 120), file, w, h, alt: String(raw.alt || raw.title).slice(0, 300), product, sub: String(raw.sub || "").slice(0, 160), priceText: custom || priceText(product) };
  };
  let items = [];
  let byId = new Map();
  const catLabel = key => (CATS.find(c => c.key === key) || {}).label || key;

  root.innerHTML = '<p class="coll-count" role="status">Loading designs…</p>';
  fetch("data/collection.json", { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(data => {
      const list = Array.isArray(data) ? data : (data && data.items) || [];
      items = list.map(clean).filter(Boolean).sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat));
      byId = new Map(items.map(i => [i.id, i]));
      start();
    })
    .catch(() => { root.innerHTML = '<div class="callout"><b>We could not load the designs just now.</b> <p>Please reload the page, or message us on <a class="text-link" href="' + waUrl("Hi Grafix Club, please share your design ideas.") + '" target="_blank" rel="noopener">WhatsApp</a> and we will send ideas.</p></div>'; });

  function start() {

  let filter = "all";
  let fav = [];
  try { const raw = JSON.parse(safeStore.get(LS_FAV) || "[]"); if (Array.isArray(raw)) fav = raw.filter(id => byId.has(id)).slice(0, 12); } catch (e) { fav = []; }
  const saveFav = () => safeStore.set(LS_FAV, JSON.stringify(fav));

  const msgOne = i => "Hi Grafix Club, I like the “" + i.title + "” design idea (" + catLabel(i.cat) + ") from your collection. Can you make something like it and quote it?";
  const msgMany = list => "Hi Grafix Club, I shortlisted these design ideas from your collection:\n" + list.map((i, n) => (n + 1) + ". " + i.title + " (" + catLabel(i.cat) + ")" + (i.priceText ? ", " + i.priceText.toLowerCase() : "")).join("\n") + "\nPlease help me choose and share a quote.";

  const cardHtml = i => {
    const on = fav.includes(i.id);
    return '<li class="coll-card" data-id="' + i.id + '" data-cat="' + i.cat + '">' +
      '<div class="cw cw-photo' + (i.file.indexOf("i-") === 0 ? " cw-stock" : "") + '"' + (POS[i.file] ? ' style="--pos:' + POS[i.file] + '"' : "") + '><img src="assets/' + (i.file.indexOf("i-") === 0 ? "ideas/" : "designs/") + i.file + '.jpg" alt="' + esc(i.alt) + '" width="' + i.w + '" height="' + i.h + '" loading="lazy" decoding="async"></div>' +
      '<div class="coll-body"><div class="coll-top"><div><h3>' + esc(i.title) + '</h3><p class="coll-cat">' + esc(catLabel(i.cat)) + "</p></div>" +
        '<button type="button" class="fav" data-fav="' + i.id + '" aria-pressed="' + on + '" aria-label="Shortlist ' + esc(i.title) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + N.find(N.ICONS, "heart").d + '"/></svg></button></div>' +
        '<p class="coll-meta">' + esc(i.sub) + ". Final design is confirmed on a mock-up.</p>" +
        '<p class="coll-price">' + (i.priceText ? "<b>" + esc(i.priceText) + "</b> <small>price list, final price on size</small>" : "<small>Price on request</small>") + "</p>" +
        '<div class="coll-actions"><a class="btn btn-wa btn-sm" href="' + waUrl(msgOne(i)) + '" target="_blank" rel="noopener">Ask on WhatsApp<span class="sr-only"> about ' + esc(i.title) + " (opens in a new tab)</span></a></div></div></li>";
  };

  root.innerHTML =
    '<div class="coll-filters" role="group" aria-label="Filter designs by type" id="collFilters"></div>' +
    '<p class="coll-count" id="collCount" aria-live="polite"></p>' +
    '<div class="coll-cta" id="collCta" hidden><p><b>Want your own name or words in neon?</b> Pick the text, font and colour and see it light up.</p><a class="btn btn-gold btn-lg" href="custom-neon-sign.html">Design your neon sign <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a></div>' +
    '<ul class="coll-grid" id="collGrid"></ul>' +
    '<div class="coll-more" id="collMoreWrap" hidden><button type="button" class="btn btn-ghost btn-lg" id="collMore"></button></div>' +
    '<div class="coll-bar" id="collBar" hidden role="region" aria-label="Your shortlist"><p id="collBarText"></p><div class="coll-bar-actions"><a class="btn btn-wa btn-sm" id="collSend" target="_blank" rel="noopener">Send shortlist on WhatsApp<span class="sr-only"> (opens in a new tab)</span></a><button type="button" class="btn btn-ghost btn-sm" id="collClear">Clear</button></div></div>';
  const grid = document.getElementById("collGrid"), bar = document.getElementById("collBar");

  const cats = [{ key: "all", label: "All designs" }].concat(CATS);
  document.getElementById("collFilters").innerHTML = cats.map(c => '<button type="button" class="chip-btn" data-filter="' + c.key + '" aria-pressed="' + (c.key === filter) + '">' + esc(c.label) + " <small>" + (c.key === "all" ? items.length : items.filter(i => i.cat === c.key).length) + "</small></button>").join("");

  /* 12 designs at a time keeps the phone page short; "Show more" adds the next 12 */
  const PAGE = 12;
  let limit = PAGE;
  function paint(keepLimit) {
    if (!keepLimit) limit = PAGE;
    const shown = items.filter(i => filter === "all" || i.cat === filter);
    const vis = shown.slice(0, limit), left = shown.length - vis.length;
    grid.innerHTML = vis.map(cardHtml).join("");
    document.getElementById("collCount").textContent = "Showing " + vis.length + (left ? " of " + shown.length : "") + " design" + (vis.length === 1 ? "" : "s") + (filter === "all" ? "" : " in “" + catLabel(filter) + "”") + ".";
    document.getElementById("collCta").hidden = filter !== "neon";
    const wrap = document.getElementById("collMoreWrap");
    wrap.hidden = !left;
    document.getElementById("collMore").textContent = "Show " + Math.min(PAGE, left) + " more designs" + (left > PAGE ? " (" + left + " left)" : "");
    paintBar();
  }
  function paintBar() {
    const list = fav.map(id => byId.get(id)).filter(Boolean);
    bar.hidden = !list.length;
    if (!list.length) return;
    document.getElementById("collBarText").textContent = list.length + (list.length === 1 ? " design" : " designs") + " shortlisted: " + list.map(i => i.title).join(", ") + ".";
    document.getElementById("collSend").href = waUrl(msgMany(list));
  }

  /* old links to the retired "Steel letters & stickers" group open Acrylic Work, which replaced it */
  const ALIAS = { letters: "acrylic" };
  const setFilter = key => {
    key = ALIAS[key] || key;
    if (!cats.some(c => c.key === key)) return;
    filter = key;
    root.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
    paint();
  };
  /* "See our ... collection" links in the price list open the matching category */
  document.addEventListener("click", e => { const a = e.target.closest("a[data-coll]"); if (a) setFilter(a.dataset.coll); });
  root.addEventListener("click", e => {
    const fb = e.target.closest("[data-filter]");
    if (fb) { setFilter(fb.dataset.filter); return; }
    const hb = e.target.closest("[data-fav]");
    if (hb) {
      const id = hb.dataset.fav, i = byId.get(id), at = fav.indexOf(id);
      if (at >= 0) fav.splice(at, 1); else if (fav.length >= 12) { announce("You can shortlist up to 12 designs. Remove one to add another."); return; } else fav.push(id);
      saveFav(); hb.setAttribute("aria-pressed", String(fav.includes(id))); paintBar();
      announce((fav.includes(id) ? "Added " : "Removed ") + i.title + (fav.includes(id) ? " to" : " from") + " your shortlist. " + fav.length + " shortlisted.");
    }
  });
  document.getElementById("collClear").addEventListener("click", () => { fav = []; saveFav(); paint(true); announce("Shortlist cleared."); });
  document.getElementById("collMore").addEventListener("click", () => { limit += PAGE; paint(true); announce("Showing " + Math.min(limit, items.filter(i => filter === "all" || i.cat === filter).length) + " designs."); });

    paint();
  }
})();
