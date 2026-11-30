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
    if (C.byId.has(id)) return C.priceLine(C.byId.get(id)); // item points straight at a price-list product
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
  const I = (id, cat, title, file, w, h, alt, product, sub) => ({ id, cat, title, file, w, h, alt, product, sub, priceText: priceText(product) });
  const ORDER = CATS.map(c => c.key);
  const items = [
    I("pl-wood-leaf-name", "plates", "Wood plate with gold leaves and 3D numbers", "d170-wood-leaf-name-plate", 203, 248, "Name plate idea: dark wood-look plate with raised gold house number 23, a script family name and gold leaf motifs", "plate-cutting", "Cut acrylic plate with gold leaves"),
    I("pl-gold-black-room", "plates", "Gold and black room number plates", "d171-gold-black-room-plates", 236, 314, "Room plate idea: two gold and black plates with a script name on the gold part and a gold number 5 on the black part", "plate-cutting", "Gold and black room plates"),
    I("pl-wood-gold-520", "plates", "Wood and gold plate with cut numbers", "d172-wood-gold-sweet-home", 225, 225, "Name plate idea: wood panel with a brushed gold plate, cut-out number 520 and the words Sweet Home", "plate-cutting", "Wood and gold house number plate"),
    I("pl-lit-slot-1002", "plates", "Door number plate with lit slot", "d173-lit-slot-number-plate", 318, 423, "Door plate idea: black frame with a softly lit slot and the room number 1002 on a wooden door", "plate-light", "Backlit door number plate"),
    I("pl-black-gold-1105", "plates", "Black and gold number plate", "d174-black-gold-welcome-1105", 450, 450, "Number plate idea: black plate with a gold arrow shape, raised gold number 1105 and the word Welcome", "plate-cutting", "Black and gold number plate"),
    I("pl-wood-black-102", "plates", "Wood and black plate with cut number", "d175-wood-black-102", 200, 200, "Number plate idea: wood-look plate with a black base and a cut-out number 102", "plate-cutting", "Wood and black number plate"),
    I("pl-bhatia-recessed", "plates", "White plate in a lit wall recess", "d125-bhatia-white-recessed", 1000, 750, "Name plate idea: white plate with an Om symbol, family name and address in brown, set in a wall recess with warm light around the edge", "led-name-plate", "White plate in a lit recess"),
    I("pl-ratnasagar-maroon", "plates", "Maroon plate with gold script", "d126-ratnasagar-maroon-gold", 1000, 1000, "Name plate idea: maroon wood-look plate with a gold frame, gold leaf corners, gold script names and a flat number, beside a front door", "steel-name-plate", "Maroon and gold plate"),
    I("pl-tree-hanging", "plates", "Wood plate with tree and hanging name tag", "d127-wood-tree-hanging", 1000, 729, "Name plate idea: black wave-shaped plate on wood with a gold tree and birds, gold script home name, and a small wooden tag hanging below with two names and a red heart", "acrylic-name-plate", "Layered plate with hanging tag"),
    I("pl-jali-tree-black", "plates", "Black plate with gold jali tree", "d128-black-gold-jali-tree", 1000, 1000, "Name plate idea: tall black plate with a gold border, a gold cut-out tree pattern at the top, a monogram and two names in gold capitals", "steel-name-plate", "Black and gold jali plate"),
    I("pl-pithadia-tree-lit", "plates", "Backlit white plate with tree", "d129-pithadia-tree-backlit", 1000, 750, "Name plate idea: white acrylic plate with a black tree, black script name and flat number, glowing warm white from behind on an outside wall", "led-name-plate", "Backlit plate with tree"),
    I("pl-mishra-honeycomb", "plates", "Wood plate with honeycomb top", "d130-mishra-wood-honeycomb", 1000, 1000, "Name plate idea: wood-look plate with a black honeycomb strip on top, a white Krishna figure, white script family name and flat number", "acrylic-name-plate", "Wood-look plate with Krishna"),
    I("pl-number-halo", "plates", "Black house number plate with halo light", "d131-black-number-halo", 1000, 768, "Name plate idea: long black plate with a large white house number and street name, glowing warm white from behind on a grey wall", "led-name-plate", "House number with halo glow"),
    I("pl-krishnesh-lit", "plates", "Black jali plate with flute, lit up", "d132-krishnesh-lit-jali", 1000, 563, "Name plate idea: black plate with a cut-out mandala, swastik, peacock feather and flute, names and flat number, glowing yellow from behind", "led-name-plate", "Lit cut-out plate with flute"),
    I("pl-garg-flute", "plates", "Black plate with gold flute and feather", "d133-garg-flute-gold", 1000, 1000, "Name plate idea: glossy black plate with a gold flute, peacock feather and gold script family and first names", "steel-name-plate", "Black plate with gold flute"),
    I("pl-floor-list-lit", "plates", "Backlit floor-wise family list", "d134-floor-list-backlit", 562, 1000, "Name plate idea: white acrylic plate listing house number and family names floor by floor in gold script, with warm light behind and a flute motif", "led-name-plate", "Floor-wise family names, backlit"),
    I("pl-ik-onkar-round", "plates", "Round white plate with Ik Onkar", "d135-ik-onkar-round", 1000, 1000, "Name plate idea: round white plate with a gold Ik Onkar, Satnam Waheguru in gold Punjabi lettering, a khanda and a gold quote", "acrylic-name-plate", "Round Punjabi prayer plate"),
    I("pl-floor-wise-wood", "plates", "Floor-wise name boards on wood", "d136-floor-wise-wood-panel", 666, 1000, "Name plate idea: wooden panel holding black boards for the house number and four families, each with its floor in small script", "acrylic-name-plate", "Floor-wise family boards"),
    I("pl-nirvana-marble", "plates", "White marble-look oval plate", "d137-nirvana-marble-oval", 554, 554, "Name plate idea: oval white marble-look plate with black scroll ends, flat number, home name and two names in black", "acrylic-name-plate", "Marble-look oval plate"),
    I("pl-vertical-jali", "plates", "Tall black plate with leaf jali", "d138-vertical-jali-27", 640, 853, "Name plate idea: tall black plate beside a door with a gold house number, gold cut-out leaf pattern and Sweet Home in gold, under a wall light", "steel-name-plate", "Tall plate with leaf jali"),
    I("pl-silver-leaf-frame", "plates", "Black plate with silver leaf frame", "d139-silver-leaf-jali-frame", 1000, 1000, "Name plate idea: black centre with two names in white capitals inside a cut-out silver leaf frame, on a white textured wall", "acrylic-name-plate", "Black plate with silver leaf frame"),
    I("pl-laurel-round-halo", "plates", "Round brown plate with gold laurel and halo", "d140-round-laurel-halo", 1000, 1000, "Name plate idea: round scalloped brown plate with a gold laurel branch, gold home name and lettering, glowing warm white from behind", "led-name-plate", "Round plate with halo glow"),
    I("pl-wood-white-number", "plates", "Wood plate with white number tile", "d141-wood-white-number", 1000, 667, "Name plate idea: walnut wood plate with a white square tile holding a large house number and the street name in white capitals", "acrylic-name-plate", "Wood and white number plate"),
    I("pl-wood-slat-lit", "plates", "Wood slat plate with lit name strip", "d142-wood-slat-backlit-strip", 1000, 1000, "Name plate idea: wooden slats with a glowing warm strip in the middle showing a family name, a house symbol and house number", "led-name-plate", "Wood slats with lit strip"),
    I("pl-round-cutout", "plates", "Round black cut-out plate", "d143-round-cutout-mehra", 673, 1000, "Name plate idea: round black cut-out plate with vertical lines, a family name and flat number, on a wall by a gate under a light", "steel-name-plate", "Round cut-out plate"),
    I("pl-dil-se-ghar", "plates", "Round gold plate with leaf branch", "d144-dil-se-bana-ghar", 1000, 1000, "Name plate idea: round black and gold plate with a gold leaf branch, Dil Se Bana Ghar in black script on gold and a flat number", "steel-name-plate", "Round black and gold plate"),
    I("pl-shivsarman-black-gold", "plates", "Black and gold wave plate with tree", "d145-shivsarman-black-gold", 1000, 667, "Name plate idea: black wave-shaped plate with a gold rim, a gold tree in a circle, gold leaves on wood slats, family name and two names in gold script", "steel-name-plate", "Black and gold wave plate"),
    I("pl-krishnesh-black", "plates", "Black jali plate with flute and feather", "d146-krishnesh-black-jali", 1000, 1000, "Name plate idea: black plate with a white cut-out mandala and swastik, a peacock feather and flute, names and flat number in white", "acrylic-name-plate", "Cut-out plate with flute"),
    I("pl-joshis-lotus", "plates", "Black lotus plate with warm halo", "d147-joshis-lotus-halo", 1000, 770, "Name plate idea: black wave-shaped plate with a cut-out lotus and leaves, family name and flat number in cream, glowing warm white from behind on a stone wall", "led-name-plate", "Lotus plate with halo glow"),
    I("pl-floor-list-white", "plates", "White floor-wise family list", "d148-floor-list-white-maroon", 562, 1000, "Name plate idea: white acrylic plate listing house number and family names floor by floor in raised maroon script, with corner motifs and a flute", "acrylic-name-plate", "Floor-wise family names"),
    I("pl-brass-wood", "plates", "Walnut plate with brass frame", "d7-solanki", 900, 600, "Name plate idea: walnut wood plate with a brass frame and raised brass Ganesha motif and lettering", "steel-name-plate", "Walnut and brass plate"),
    I("pl-wall-letters", "acrylic", "Black wall-mounted name letters", "d2-sharma", 560, 900, "Name sign idea: black cut-out lettering mounted on a textured outside wall next to a front door", "steel-acrylic-letters", "Cut-out wall letters"),
    I("pl-sawants", "plates", "Script name sign with house number", "d14-sawants", 736, 736, "Name sign idea: slim metal script lettering with a heart and a house number on a plain rod, softly backlit on a cream wall", "led-name-plate", "Backlit script name sign"),
    I("pl-evaara", "plates", "Leaf-arc plate with gold script", "d15-evaara", 900, 600, "Name plate idea: cream plate with a gold leaf arc, a house number and a script name with a warm backlight", "led-name-plate", "Backlit plate with gold leaf arc"),
    I("pl-sri-nivas", "plates", "Flute and feather backlit name sign", "d16-sri-nivas", 736, 736, "Name sign idea: black cut-out lettering on a flute shape with a peacock feather and a hanging number plate, glowing behind", "led-name-plate", "Backlit cut-out name sign with hanging number"),
    I("pl-white-gold", "plates", "White acrylic with gold mirror letters", "d17-sanu", 736, 736, "Name plate idea: white acrylic plate with raised gold mirror lettering and gold corner pieces", "acrylic-name-plate", "White acrylic with gold mirror lettering"),
    I("pl-krishna-led", "plates", "Backlit plate with Krishna silhouette", "d18-aadhyan", 735, 586, "Name plate idea: frosted plate with a black Krishna silhouette, a flute and a script name, with a warm backlight", "led-name-plate", "Backlit plate with silhouette"),
    I("pl-wood-brass", "plates", "Teak plate with brass figure", "d19-dhruv", 736, 736, "Name plate idea: teak wood plate with raised brass lettering, a house number, a flute and a brass figure", "steel-name-plate", "Teak and brass plate"),
    I("pl-coffee-time", "acrylic", "Black cut-out wall sign", "d20-coffee-time", 900, 900, "Wall sign idea: black laser-cut metal lettering with a coffee cup and bean on a light wood-panel wall", "steel-acrylic-letters", "Cut-out metal wall sign"),
    I("ne-heart", "neon", "Heart neon name sign", "d1-ram-harleen", 890, 755, "Neon sign idea: two names in warm yellow script inside a pink neon heart with small hearts, on a black wall", "neon-name-sign", "Neon name sign"),
    I("ne-open", "neon", "Open welcome neon sign", "d24-open-welcome", 679, 679, "Neon sign idea: hanging open sign with pink OPEN letters, light-blue welcome script and a yellow border in a shop window", "neon-name-sign", "Hanging shop sign in three colours"),
    I("ne-birthday", "neon", "Happy Birthday neon sign", "d25-happy-birthday", 720, 900, "Neon sign idea: Happy Birthday in blue script and pink block letters with three yellow neon stars on a wall", "neon-name-sign", "Party sign in blue, pink and yellow"),
    I("ne-diwali", "neon", "Happy Diwali neon with diya", "d26-happy-diwali", 736, 723, "Neon sign idea: Happy Diwali in pink script with a blue and yellow diya lamp, hanging on a brick wall", "neon-name-sign", "Festival sign with diya"),
    I("ne-shubh", "neon", "Shubh Deepawali neon in Hindi", "d27-shubh-deepawali", 736, 736, "Neon sign idea: Shubh Deepawali in Hindi, pink lettering with a yellow diya lamp, hanging on a chain", "neon-name-sign", "Hindi festival sign with diya"),
    I("ne-coffee", "neon", "Coffee neon sign with cup", "d28-coffee", 736, 736, "Neon sign idea: warm yellow Coffee script with a steaming cup on a clear backing, on a brick wall", "neon-name-sign", "Cafe sign in warm yellow"),
    I("ne-coffee-house", "neon", "Coffee House neon logo", "d29-coffee-house", 736, 736, "Neon sign idea: amber cup and house-roof line drawing with white Coffee House lettering on a dark wall", "neon-name-sign", "Cafe logo in amber and white"),
    I("ne-happy-place-green", "neon", "Happy place neon with leaves", "d30-happy-place-green", 736, 736, "Neon sign idea: white this is my happy place script with two green neon leaf sprigs on a dark wall", "neon-name-sign", "Quote sign with green leaves"),
    I("ne-happy-place", "neon", "Happy place neon quote", "d31-happy-place-orange", 863, 900, "Neon sign idea: orange neon quote THIS IS MY happy place in capitals and script beside a palm plant", "neon-name-sign", "Quote sign in orange"),
    I("ne-ganesha-rgb", "neon", "Ganesha neon in rainbow colours", "d107-ganesha-rgb", 554, 554, "Neon sign idea: seated Lord Ganesha line drawing in blue, pink, yellow and green neon on a dark wall", "neon-name-sign", "Ganesha sign in many colours"),
    I("ne-krishna-flute", "neon", "Krishna with flute neon art", "d108-krishna-flute", 447, 447, "Neon sign idea: Lord Krishna playing the flute with a peacock feather, in blue, green, orange and red neon", "neon-name-sign", "Krishna art in many colours"),
    I("ne-sophia-heart", "neon", "Pink name neon with heart", "d109-sophia-heart", 284, 284, "Neon sign idea: the name Sophia in pink neon script ending in a heart, on a pink bedroom wall", "neon-name-sign", "Name sign in pink script"),
    I("ne-david-bust", "neon", "Statue face neon line art", "d110-david-bust", 800, 1000, "Neon sign idea: classical statue head drawn in a single warm-white neon line on a dark green wall", "neon-name-sign", "Line-art face in warm white"),
    I("ne-gym-muscle", "neon", "Gym muscle man neon", "d111-gym-muscle-man", 450, 500, "Neon sign idea: flexing bodybuilder outline in blue neon for a gym wall", "neon-name-sign", "Gym sign in blue"),
    I("ne-good-vibes", "neon", "Good Vibes Only neon", "d112-good-vibes-only", 800, 550, "Neon sign idea: Good Vibes Only in warm yellow neon letters and script, among candles and fairy lights", "neon-name-sign", "Quote sign in warm yellow"),
    I("ne-om-red", "neon", "Om neon sign in red", "d113-om-red", 640, 640, "Neon sign idea: large Om symbol in red neon on a red wall", "neon-name-sign", "Om symbol in red"),
    I("ne-om-circle", "neon", "Om neon in a yellow ring", "d114-om-circle-yellow", 750, 1000, "Neon sign idea: red neon Om symbol inside a yellow neon circle on a grey wall", "neon-name-sign", "Om symbol in a ring"),
    I("ne-phoenix", "neon", "Pink phoenix neon art", "d115-phoenix-pink", 1000, 545, "Neon sign idea: phoenix bird with spread wings in pink neon, in a grand hall", "neon-name-sign", "Phoenix art in pink"),
    I("ne-ganesha-warm", "neon", "Ganesha line neon in warm white", "d116-ganesha-warm-line", 447, 447, "Neon sign idea: Lord Ganesha face drawn in a single warm-white neon line, hanging on a chain against a grey wall", "neon-name-sign", "Ganesha line art in warm white"),
    I("ne-riya-name", "neon", "Name neon in warm white script", "d117-riya-name-neon", 447, 447, "Neon sign idea: the name Riya in warm-white neon script held up in a cosy bedroom with a pink neon heart", "neon-name-sign", "Name sign in warm white"),
    I("led-krishna", "plates", "Backlit plate with Krishna motif", "d3-rohit-ananya", 900, 600, "Name plate idea: frosted acrylic plate with a warm backlight, a flute-and-feather motif and two names", "led-name-plate", "Backlit LED name plate"),
    I("led-om-wood", "plates", "Wood plate with Om and warm glow", "d6-flat-104", 900, 600, "Name plate idea: carved wood plate with an Om symbol, gold lettering and a warm backlight", "led-name-plate", "Carved wood plate with LED backlight"),
    I("led-om-stone", "plates", "Backlit Om plate on stone", "d8-seemas-nivas", 661, 900, "Name plate idea: black plate with an Om symbol and a warm halo glow, mounted on a stone wall", "led-name-plate", "Backlit plate with halo glow"),
    I("led-letter-p-halo", "led", "Black 3D letter with warm halo glow", "d118-black-halo-letter-p", 736, 788, "LED letter idea: black 3D letter P with warm white light glowing from behind onto a textured wall", "acrylic-led-letters", "Halo-lit 3D letter"),
    I("led-letter-b-marquee", "led", "Marquee bulb letter B", "d119-marquee-bulb-letter-b", 522, 522, "LED letter idea: white marquee letter B with round warm bulbs, standing on a wooden shelf", "acrylic-led-letters", "Marquee letter with bulbs"),
    I("led-letter-h-front", "led", "Warm front-lit letter H", "d122-warm-front-lit-letter-h", 1000, 1000, "LED letter idea: large warm-white front-lit acrylic letter H with a black edge, glowing in the dark", "acrylic-led-letters", "Front-lit acrylic letter"),
    I("led-letter-e-marquee", "led", "Marquee letter E for a shelf", "d123-marquee-letter-e", 750, 1000, "LED letter idea: small white marquee letter E with warm bulbs on a wooden side table beside books and a plant", "acrylic-led-letters", "Marquee letter with bulbs"),
    I("led-letter-s-perforated", "led", "Perforated metal letter S with light", "d124-perforated-letter-s", 500, 500, "LED letter idea: curved metal letter S with many small holes, lit from inside so dots of warm light shine through", "acrylic-led-letters", "Lit metal letter with dots"),
    I("led-halo-letters", "led", "Halo-lit 3D script letters", "d10-halo-letters", 735, 490, "Shop sign idea: glowing cream 3D script lettering with small capitals below, mounted on a dark vertical-slat facade", "acrylic-led-letters", "Halo-lit 3D letters on a slat facade"),
    I("led-cafe-board", "led", "Cafe fascia with glowing letters", "d11-cafe-board", 736, 736, "Shop sign idea: black cafe fascia with softly glowing letters, a coffee-cup symbol and a round hanging sign above a cafe entrance", "led-shop-board", "Backlit cafe fascia and round side sign"),
    I("led-restaurant-board", "led", "Restaurant board with glowing script", "d12-restaurant-board", 900, 720, "Shop sign idea: black restaurant fascia with glowing warm script lettering and a line drawing, with a round side sign and warm light strip", "led-shop-board", "Backlit restaurant fascia"),
    I("led-rathods", "plates", "Round backlit plate with Krishna", "d21-rathods", 750, 562, "Name plate idea: round backlit plate with a Krishna figure, a flute, a script name, a house number and a flower border, glowing around the edge", "led-name-plate", "Round plate with edge glow"),
    I("led-gold-3d", "led", "Gold 3D letters with warm backlight", "d22-gold-3d-letters", 736, 736, "Shop sign idea: shiny gold 3D block letters with a leaf symbol and a warm halo glow on a white wall", "acrylic-led-letters", "Gold 3D letters, halo-lit"),
    I("led-directory", "led", "Backlit directory sign", "d13-backlit-directory", 506, 900, "Sign idea: tall dark rounded board with a warm halo glow, a circular logo and wood-look arrow panels for directions", "led-shop-board", "Backlit directory board"),
    I("ac-espresso-halo-script", "acrylic", "Black script letters with warm halo", "d162-espresso-halo-script", 447, 447, "Letter idea: black 3D script letters spelling Espresso on a white brick wall with a warm halo glow behind them", "letter-acrylic-light", "Halo-lit acrylic script letters"),
    I("ac-gold-edge-letter-b", "acrylic", "Lit acrylic letter B with gold edge", "d163-gold-edge-letter-b", 224, 224, "Letter idea: glowing yellow-lit 3D acrylic letter B with a polished gold edge, shown from an angle", "letter-acrylic-light", "Lit acrylic letter with gold edge"),
    I("ac-gold-backlit-script", "acrylic", "Gold backlit script letters", "d164-gold-backlit-script", 554, 554, "Letter idea: gold metal script letters spelling Beauty on a textured brick wall with a warm backlight glow", "letter-steel-light", "Backlit gold steel script letters"),
    I("ac-white-gold-letter-n", "acrylic", "White acrylic letter N with gold edge", "d165-white-gold-letter-n", 447, 447, "Letter idea: large white acrylic letter N with a thin gold metal edge on a marble shelf with flowers", "letter-acrylic-plain", "White acrylic letter with gold edge"),
    I("ac-black-halo-letter-s", "acrylic", "Black halo-lit letter S", "d166-black-halo-letter-s", 201, 179, "Letter idea: thick black 3D letter S with a soft white halo glow behind it on a dark wall", "letter-acrylic-light", "Black acrylic letter with halo light"),
    I("ac-gold-backlit-letters", "acrylic", "Gold mirror steel letters with backlight", "d167-gold-backlit-letters", 247, 218, "Letter idea: polished gold mirror steel 3D letters spelling GOLD with a warm backlight glow", "letter-steel-light", "Backlit gold steel letters"),
    I("ac-brushed-gold-letter-s", "acrylic", "Brushed gold steel letter S", "d168-brushed-gold-letter-s", 554, 553, "Letter idea: brushed gold steel 3D letter S shown from several angles", "letter-steel-plain", "Brushed gold steel letters, no light"),
    I("ac-front-lit-letter-s-metal", "acrylic", "Front-lit letter S with metal edge", "d169-front-lit-letter-s-metal", 225, 225, "Letter idea: white front-lit 3D letter S with a copper-gold metal edge and a power wire", "letter-steel-light", "Front-lit letter with metal edge"),
    I("ac-beauty-halo", "plates", "Round white acrylic sign with gold ring", "d40-beauty-halo", 784, 1056, "Wall sign idea: round white acrylic sign with a gold mirror ring and black 3D lettering on a wood-slat wall", "acrylic-name-plate", "Round acrylic sign with gold mirror ring"),
    I("ac-frosted", "plates", "Frosted acrylic lobby sign", "d23-frosted-acrylic", 900, 675, "Office sign idea: frosted acrylic panel on silver standoffs with black raised letters and a leaf logo", "acrylic-name-plate", "Frosted acrylic with raised letters"),
    I("ac-gold-leaf", "plates", "Black and gold leaf plate", "d5-priyanka-abhishek", 900, 600, "Name plate idea: black acrylic plate with gold mirror leaf motif and gold script names", "acrylic-name-plate", "Black acrylic with gold lettering"),
    I("ac-arch", "plates", "Arch plate with gold vine", "d4-vinay-priyanka", 842, 900, "Name plate idea: matte black arch-shaped plate with gold leaf vine, a house number and two names", "acrylic-name-plate", "Matte black arch plate"),
    I("ac-gold-3d", "plates", "Gold 3D letters on black", "d9-nanak", 675, 900, "Name plate idea: matte black plate with raised gold 3D script lettering", "acrylic-name-plate", "Raised gold lettering"),
    I("pl-ganesh-frame", "plates", "Framed backlit plate in Hindi", "d41-ganesh-kunj-frame", 1000, 1000, "Name plate idea: white frosted plate in a dark wood frame with gold corner motifs and Hindi names in gold, glowing softly behind, under a leafy plant", "led-name-plate", "Backlit plate with wood frame and gold corners"),
    I("pl-peacock-stone", "plates", "Peacock cut-out plate on stone", "d42-agarwals-peacock", 736, 685, "Name plate idea: black cut-out frame with a peacock feather corner and a warm backlit panel with a family name and flat number, on a stone wall", "led-name-plate", "Black cut-out frame with warm backlight"),
    I("pl-mandala-black", "plates", "Black and gold mandala plate", "d43-nagpur-mandala", 736, 552, "Name plate idea: black rectangular plate with a gold mandala corner, gold serif lettering and a warm glow around the edge", "led-name-plate", "Black plate with gold lettering and glow"),
    I("pl-oval-leaf", "plates", "Shaped plate with gold leaves", "d44-shivsarman-oval", 939, 630, "Name plate idea: soft-shaped black plate with a gold tree emblem, a lantern, gold leaf vine and script names, with a warm backlight", "led-name-plate", "Shaped black plate with leaf vine and lantern"),
    I("pl-circuit-black", "plates", "Black plate with gold border", "d45-cyber-samanvaya", 939, 630, "Name plate idea: black plate on gold standoffs with a gold curved border, a house emblem and gold lettering with a soft glow at the base", "led-name-plate", "Black plate with gold curve and standoffs"),
    I("pl-stone-villa", "plates", "Backlit stone villa nameboard", "d46-pratap-villa", 736, 981, "Name board idea: textured stone panel in a garden wall with gold script villa name and a warm backlight, lit flower beds below", "led-name-plate", "Backlit nameboard in a garden wall"),
    I("pl-gate-hindi", "plates", "Gate pillar sign with Hindi name", "d47-shivay-gate", 800, 1000, "Gate sign idea: backlit gold Hindi name with a black name plate below it on a white gate pillar, with wall lights and a lit garden", "led-name-plate", "Backlit Hindi name and plate on a gate pillar"),
    I("pl-black-cutout", "plates", "Black cut-out name with halo", "d49-tripathis-cutout", 454, 427, "Name sign idea: black cut-out lettering and a flat number mounted off a white brick wall, with a warm halo glow behind", "led-name-plate", "Cut-out name and flat number with halo glow"),
    I("pl-brass-halo", "plates", "Brass bar with lit letters", "d50-kovraya-brass", 500, 500, "Name plate idea: brushed brass bar with cut-out letters that glow warm white, and a soft glow above and below, on a plaster wall", "led-name-plate", "Brushed brass bar with cut-out lit letters"),
    I("ac-blue-gold", "plates", "Blue acrylic with gold frame", "d51-blue-gold-acrylic", 736, 981, "Office plate idea: deep blue acrylic plate with a gold border, gold standoffs, a mountain logo and gold lettering", "acrylic-name-plate", "Blue acrylic plate with gold border and standoffs"),
    I("ac-green-gold", "plates", "Green plate with gold script", "d52-longleaf-green-plate", 736, 736, "Clinic sign idea: dark green plate with a gold frame, raised gold script lettering and a small caption, on a stone wall with a warm light above", "acrylic-name-plate", "Dark green plate with gold frame and script"),
    I("ac-visual-backlit", "plates", "Clear acrylic with halo glow", "d55-visual-arts-backlit", 736, 801, "Office sign idea: clear acrylic panel on gold standoffs with a black printed logo and a warm halo glow behind", "led-name-plate", "Clear acrylic panel with black logo and warm glow"),
    I("ac-maroon-shaped", "plates", "Maroon shaped plate with glow", "d56-maroon-backlit-plate", 800, 1000, "Office plate idea: maroon acrylic cut in a shaped outline with silver studs, white lettering and a warm halo glow", "led-name-plate", "Maroon shaped acrylic with silver studs and halo"),
    I("ac-qr-white", "acrylic", "White acrylic QR stand", "d57-white-acrylic-qr", 1000, 1000, "Table stand idea: white acrylic stand with raised gold social icons and three QR codes on a gold base, on a cafe counter", "acrylic-name-plate", "Table stand with three QR codes and gold icons"),
    I("ac-qr-black", "acrylic", "Black and gold QR stand", "d58-black-gold-qr", 736, 981, "Table stand idea: black acrylic stand on a mirror gold base with gold-framed QR codes for Wi-Fi, Google reviews and Instagram", "acrylic-name-plate", "Black acrylic stand with gold QR frames"),
    I("le-restaurant-script", "led", "Halo-lit script with dome", "d59-restaurant-script", 736, 736, "Shop sign idea: glowing amber 3D script lettering with a serving-dome symbol on a dark fascia above a restaurant window", "acrylic-led-letters", "Halo-lit 3D script and cloche on dark fascia"),
    I("le-bakery-3d", "led", "Bakery sign in colourful 3D", "d60-baker-buddy", 723, 1000, "Shop sign idea: bright 3D lettering in blue and yellow with a chef mascot above a bakery entrance, lit by small spotlights", "acrylic-led-letters", "3D bright letters with mascot and spot lights"),
    I("le-yellow-fascia", "led", "Yellow fascia with black letters", "d61-smokz-fascia", 736, 589, "Shop sign idea: bright yellow backlit fascia with bold black lettering and a grill symbol above a glass-front grill restaurant", "led-shop-board", "Yellow backlit board with bold black lettering"),
    I("le-slim-fascia", "led", "Slim black fascia with gold script", "d62-brotherfood", 667, 1000, "Shop sign idea: slim black fascia with gold script lettering and a small menu line above a takeaway counter with wall lights", "led-shop-board", "Black board with gold script and menu line"),
    I("le-wood-bun", "led", "Wood-panel facade with round logo", "d63-good-bun", 668, 1000, "Shop sign idea: vertical wood-slat facade with cream block lettering and a round circular logo sign over the glass door", "led-shop-board", "Vertical wood facade with bold letters and round sign"),
    I("le-cafe-luna", "led", "Cafe letters with soft front glow", "d64-cafe-luna", 721, 490, "Shop sign idea: cream 3D lettering with a soft glow on a dark cafe fascia above lit windows", "acrylic-led-letters", "Cream 3D letters on dark fascia"),
    I("le-couple-script", "led", "Glowing script with hearts", "d65-couple-love-hearts", 736, 736, "Sign idea: glowing amber script lettering with a double heart outline on a grey plank wall", "acrylic-led-letters", "Halo-lit script letters and heart outline"),
    I("le-cloud-script", "led", "Halo-lit script with round logo", "d66-le-petit-nuage", 667, 1000, "Shop sign idea: glowing amber script lettering stacked in two lines under a ring logo with a cloud, on a plain wall with a spotlight", "acrylic-led-letters", "Halo-lit script and ring logo on wall"),
    I("le-green-tea", "led", "Cafe board with green 3D letters", "d67-serenitea", 735, 592, "Shop sign idea: white fascia with deep-green 3D lettering and a leaf in the letters, with a soft halo light, above a tea cafe interior", "acrylic-led-letters", "White board with deep-green halo-lit letters"),
    I("le-ring-logo", "led", "Round logo with halo on dark wall", "d68-logeni-wall", 667, 1000, "Reception wall idea: round logo in gold ring with a warm halo glow on a dark textured wall between two plants", "acrylic-led-letters", "Backlit round logo on a reception wall"),
    I("le-reception-halo", "led", "Backlit logo on reception wall", "d70-lm-studio-halo", 736, 736, "Reception wall idea: black logo letters with a golden crescent and warm halo glow on a beige wall behind a marble desk", "acrylic-led-letters", "Black logo with golden halo behind the desk"),
    I("le-maroon-panel", "led", "Maroon panel with logo above wood slats", "d72-berg-maroon-panel", 800, 1000, "Reception wall idea: maroon board with a gold logo and lettering over a wood-slat wall with a warm light strip, in a waiting area", "led-shop-board", "Maroon board with gold logo, warm slat light"),
    I("le-halo-block", "led", "Big halo-lit block letters", "d73-blackroc-halo", 679, 679, "Building sign idea: big black 3D block letters on a white wall with a soft halo and a light line along the edge, in front of plants", "acrylic-led-letters", "Black 3D block letters with soft halo and edge light"),
    I("lt-satvik-gold", "acrylic", "Gold 3D Hindi logo on marble", "d48-satvik-kitchen", 736, 920, "Wall sign idea: shiny gold 3D Hindi script with small English lettering on a dark marble feature wall behind a reception desk", "steel-acrylic-letters", "Shiny gold 3D lettering on a stone feature wall"),
    I("lt-mirror-initials", "acrylic", "Mirror gold initials with heart", "d54-mirror-gold-initials", 750, 562, "Gift idea: gold and silver mirror acrylic script initials with a heart and a date, standing on a mirror gold base", "steel-acrylic-letters", "Gold and silver mirror acrylic table piece"),
    I("lt-gold-ring", "acrylic", "Gold ring with 3D letters", "d69-kylie-lark-ring", 1000, 1000, "Wall sign idea: thin gold ring with raised gold block lettering and a smaller line below, mounted on a dark blue wall", "steel-acrylic-letters", "Gold ring and 3D gold lettering on wall"),
    I("lt-ruth-monogram", "acrylic", "Gold monogram with small caps", "d71-ruth-services-gold", 667, 1000, "Office wall idea: big gold 3D two-letter monogram with small spaced lettering on a dark wall in a lobby", "steel-acrylic-letters", "Gold 3D monogram on a dark wall"),
    I("pl-lotus-black-gold", "plates", "Black and gold plate with lotus", "d74-lotus-black-gold", 1000, 750, "Name plate idea: black plate with a thin gold border, a gold lotus and gold raised lettering, glowing warmly on a stone wall", "led-name-plate", "Backlit black and gold plate"),
    I("ac-frosted-rose-gold", "plates", "Frosted acrylic with rose-gold script", "d75-frosted-rose-gold", 1000, 750, "Name plate idea: frosted white acrylic plate with rose-gold script lettering and a house number on brass standoffs, softly backlit", "acrylic-name-plate", "Frosted acrylic with rose-gold lettering"),
    I("pl-walnut-brass-om", "plates", "Walnut plate with brass Om", "d76-walnut-brass-om", 1000, 750, "Name plate idea: walnut wood plate with a raised brass Om symbol and brass lettering, lit softly from behind", "steel-name-plate", "Walnut and brass plate with Om"),
    I("pl-round-black-gold", "plates", "Round black plate with house icon", "d77-round-black-gold", 900, 900, "Name plate idea: round black plate with a gold ring, a small gold house icon and gold lettering, backlit on a brick wall", "led-name-plate", "Round backlit plate on brick"),
    I("pl-green-arch-gold", "plates", "Green arch plate with gold vine", "d78-green-arch-gold", 750, 1000, "Name plate idea: arch-shaped deep green plate with a gold vine and gold script lettering, warm light glowing behind", "led-name-plate", "Backlit arch plate with gold vine"),
    I("lt-steel-cutout-cement", "acrylic", "Large steel cut-out letters", "d79-steel-cutout-cement", 1000, 750, "Wall sign idea: big brushed steel cut-out lettering with a house number, softly backlit on a cement wall", "steel-acrylic-letters", "Brushed steel cut-out letters"),
    I("pl-corten-jali", "plates", "Rust steel plate with jali cut-out", "d80-corten-jali", 1000, 750, "Name plate idea: rust-finish steel plate with a laser-cut jali pattern and cut-out lettering on a dark stone gate pillar", "steel-name-plate", "Rust steel plate with jali pattern"),
    I("ac-marble-clinic", "plates", "Marble-look clinic plate", "d81-marble-clinic", 1000, 750, "Clinic plate idea: white marble-look acrylic plate with black lettering and a gold edge, mounted on standoffs beside a glass door", "acrylic-name-plate", "Marble-look acrylic clinic plate"),
    I("ac-clear-acrylic-plaque", "plates", "Clear acrylic office plaque", "d82-clear-acrylic-plaque", 1000, 750, "Office plate idea: clear acrylic plaque with frosted white lettering held on brass standoffs on a dark grey wall", "acrylic-name-plate", "Clear acrylic plaque on standoffs"),
    I("pl-navy-gate-pillar", "plates", "Navy backlit gate pillar plate", "d83-navy-gate-pillar", 1000, 750, "Gate plate idea: navy blue plate with white lettering and a cool white backlight, mounted on a plastered gate pillar", "led-name-plate", "Backlit navy gate pillar plate"),
    I("ac-blush-qr-stand", "acrylic", "Blush acrylic QR menu stand", "d84-blush-qr-stand", 900, 900, "Table stand idea: blush pink acrylic stand with gold script lettering and a QR code for the menu, on a cafe counter", "acrylic-name-plate", "Blush acrylic QR stand"),
    I("ac-black-review-stand", "acrylic", "Black review QR stand with gold stars", "d85-black-review-stand", 900, 900, "Counter stand idea: black acrylic stand with a gold brass base, five gold stars and a QR code to leave a review, on a salon counter", "acrylic-name-plate", "Black review stand with QR"),
    I("ac-menu-t-stand", "acrylic", "Clear T-stand for menus and offers", "d149-acrylic-menu-stand", 447, 447, "Table stand idea: clear acrylic T-stand holding a printed offer card on a cafe counter", "acrylic-name-plate", "Clear acrylic T-stand for menus and offers"),
    I("ac-salon-qr-stand", "acrylic", "White salon QR stand with gold icons", "d150-salon-qr-stand", 447, 447, "Counter stand idea: white acrylic stand with a gold salon logo, gold Instagram icon, gold payment circle and two QR codes on a gold base", "acrylic-name-plate", "White QR stand with gold base"),
    I("ac-clear-phone-stand", "acrylic", "Clear acrylic phone stand with engraved logo", "d151-clear-phone-stand", 554, 554, "Desk idea: clear acrylic phone stand with an engraved lion logo and brand name, on a black background", "acrylic-name-plate", "Clear phone stand with engraved logo"),
    I("pl-hindi-ganesha-black", "plates", "Black plate with Ganesha and Hindi name", "d86-hindi-ganesha-black", 1000, 750, "Name plate idea: glossy black plate with a gold Ganesha line drawing and a Hindi name in gold, backlit on a stone wall", "led-name-plate", "Backlit plate with Ganesha and Hindi name"),
    I("ac-hindi-white-saffron", "plates", "White acrylic with saffron Hindi name", "d87-hindi-white-saffron", 1000, 750, "Name plate idea: white acrylic plate with a large Hindi family name in saffron, a thin saffron border and a warm backlight", "acrylic-name-plate", "White acrylic with saffron Hindi name"),
    I("pl-teak-hanging-bell", "plates", "Hanging teak plate with brass bell", "d88-teak-hanging-bell", 750, 1000, "Name plate idea: tall teak plate hung on brass chains with raised brass lettering and a small brass bell beneath", "steel-name-plate", "Hanging teak plate with bell"),
    I("pl-gate-pillar-two-plate", "plates", "Black pillar plate with brass family plate", "d89-gate-pillar-two-plate", 1000, 750, "Gate plate idea: large black plate with gold lettering and a small brass family plate below, between two wall lights on a stone pillar", "steel-name-plate", "Black plate with brass plate below"),
    I("ac-royal-blue-reception", "plates", "Royal blue reception plaque", "d90-royal-blue-reception", 1000, 750, "Office plate idea: royal blue acrylic plaque with gold lettering and a gold line, mounted on standoffs beside a glass door", "acrylic-name-plate", "Blue acrylic reception plaque"),
    I("pl-slate-warm-glow", "plates", "Black slate plate with warm glow", "d91-slate-warm-glow", 1000, 750, "Name plate idea: black slate-look plate with engraved silver lettering and a warm glow along the bottom edge, on a garden wall", "led-name-plate", "Slate-look backlit plate"),
    I("ac-round-sage-kids", "plates", "Round sage green plate with acorns", "d93-round-sage-kids", 900, 900, "Name plate idea: round sage green acrylic plate with white lettering and a small acorn drawing, beside a front door", "acrylic-name-plate", "Round sage acrylic plate"),
    I("ac-edge-lit-clinic", "plates", "Edge-lit clear acrylic clinic panel", "d94-edge-lit-clinic", 1000, 750, "Clinic sign idea: clear acrylic panel with a bright white edge light, a tooth logo and teal lettering, mounted on standoffs", "acrylic-name-plate", "Edge-lit clear acrylic panel"),
    I("pl-purple-gold-arch", "plates", "Purple and gold arch plate", "d96-purple-gold-arch", 1000, 750, "Name plate idea: royal purple plate with a shaped arch top, gold ornament and gold script lettering on brass standoffs, backlit on a marble wall", "led-name-plate", "Backlit purple and gold arch plate"),
    I("lt-floating-numerals", "acrylic", "Floating white house numerals", "d97-floating-numerals", 1000, 750, "House number idea: large floating white numerals with a small line of lettering below, softly backlit on a grey wall", "steel-acrylic-letters", "Floating backlit house numerals"),
    I("pl-terracotta-gold-script", "plates", "Terracotta plate with gold script", "d98-terracotta-gold-script", 1000, 750, "Name plate idea: terracotta plate with gold script lettering and a small gold sun motif, on a cream wall in warm light", "steel-name-plate", "Terracotta and gold script plate"),
    I("lb-sweets-script-board", "led", "Glowing script sweet shop board", "d99-sweets-script-board", 1000, 750, "Shop board idea: black fascia with glowing warm white 3D script lettering, a small line below and a gold LED strip underneath, above a lit shop window", "led-shop-board", "Script shop board with LED strip"),
    I("lb-salon-rose-gold-letters", "led", "Salon board with rose-gold letters", "d100-salon-rose-gold-letters", 1000, 750, "Shop board idea: black fascia with soft rose-gold 3D letters and a small line below, over a bright glass salon front", "acrylic-led-letters", "Rose-gold letters on black fascia"),
    I("lb-pharmacy-green-cross", "led", "Pharmacy board with green cross", "d101-pharmacy-green-cross", 1000, 750, "Shop board idea: long white and green backlit board with a green cross and white lettering above a bright glass pharmacy front", "led-shop-board", "Green and white pharmacy board"),
    I("lb-jeweller-maroon-gold", "led", "Jeweller fascia with gold letters", "d102-jeweller-maroon-gold", 1000, 750, "Shop board idea: deep maroon fascia with warm gold 3D letters lit from above, over a glowing jewellery showroom", "acrylic-led-letters", "Gold letters on maroon fascia"),
    I("lb-coffee-blade-fascia", "led", "Cafe fascia with round blade sign", "d103-coffee-blade-fascia", 1000, 750, "Shop board idea: dark fascia with gold lit letters and a round gold-edged hanging blade sign above a warm brick-front cafe", "led-shop-board", "Cafe fascia with hanging blade sign"),
    I("lb-bakery-pink-fascia", "led", "Pink bakery fascia with cupcake", "d104-bakery-pink-fascia", 1000, 750, "Shop board idea: soft pink fascia with cream raised lettering and a small cupcake icon above a striped awning", "led-shop-board", "Pink bakery fascia"),
    I("lb-dental-blue-white", "led", "Blue and white clinic backlit board", "d105-dental-blue-white", 1000, 750, "Clinic board idea: white backlit board with a tooth logo and blue lettering with a blue edge light, above a glass clinic front", "led-shop-board", "Backlit clinic board"),
    I("lb-gym-red-halo", "led", "Red halo-lit gym letters", "d106-gym-red-halo", 1000, 750, "Shop board idea: black facade with red halo-lit letters and a dumbbell icon and a red LED line along the top edge", "acrylic-led-letters", "Red halo-lit gym letters")
  ].sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat));
  const byId = new Map(items.map(i => [i.id, i]));
  const catLabel = key => (CATS.find(c => c.key === key) || {}).label || key;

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
})();
