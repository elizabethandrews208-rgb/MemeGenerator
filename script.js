 (function () {
  var $ = function (id) { return document.getElementById(id); };
  var canvas = $("canvas"), ctx = canvas.getContext("2d");

  // ---------- Built-in templates (drawn as SVG, solid colours only) ----------
  function wrap(body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">' + body + "</svg>"; }
  var TEMPLATES = [
    { id: "cat", name: "Grumpy cat", svg: wrap(
      '<rect width="600" height="600" fill="#ffd9a8"/><path d="M150 230L170 90l110 80zM450 230L430 90 320 170z" fill="#ff9f43"/><path d="M180 150l8-28 42 30zM420 150l-8-28-42 30z" fill="#ffb3c1"/>' +
      '<ellipse cx="300" cy="330" rx="190" ry="170" fill="#ff9f43"/><path d="M290 172v40M250 182l8 36M350 182l-8 36" stroke="#e17f1f" stroke-width="12" stroke-linecap="round"/>' +
      '<ellipse cx="228" cy="300" rx="38" ry="46" fill="#fff"/><ellipse cx="372" cy="300" rx="38" ry="46" fill="#fff"/><ellipse cx="236" cy="306" rx="14" ry="32" fill="#1b1035"/><ellipse cx="364" cy="306" rx="14" ry="32" fill="#1b1035"/>' +
      '<path d="M180 262q48-30 92 0M328 262q44-30 92 0" stroke="#e17f1f" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M284 352h32l-16 20z" fill="#ff6b8b"/>' +
      '<path d="M300 372q-24 44-60 20M300 372q24 44 60 20" stroke="#7a3b00" stroke-width="8" fill="none" stroke-linecap="round"/><g stroke="#7a3b00" stroke-width="5" stroke-linecap="round"><path d="M140 350l-70-14M140 372l-72 14M460 350l70-14M460 372l72 14"/></g>') },
    { id: "wow", name: "Surprised", svg: wrap(
      '<rect width="600" height="600" fill="#19d3ff"/><circle cx="300" cy="320" r="200" fill="#ffd93d"/><circle cx="230" cy="280" r="54" fill="#fff"/><circle cx="370" cy="280" r="54" fill="#fff"/><circle cx="236" cy="284" r="20" fill="#1b1035"/><circle cx="364" cy="284" r="20" fill="#1b1035"/>' +
      '<path d="M170 196q60-46 112 0M318 196q52-46 112 0" stroke="#8a5a00" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="448" rx="52" ry="68" fill="#7a1c00"/><ellipse cx="300" cy="480" rx="32" ry="28" fill="#ff6b8b"/>' +
      '<circle cx="165" cy="380" r="26" fill="#ff9aa8" opacity=".7"/><circle cx="435" cy="380" r="26" fill="#ff9aa8" opacity=".7"/>') },
    { id: "cool", name: "Deal with it", svg: wrap(
      '<rect width="600" height="600" fill="#ff7ab8"/><circle cx="300" cy="320" r="200" fill="#ffd93d"/><rect x="130" y="250" width="150" height="96" rx="26" fill="#111"/><rect x="320" y="250" width="150" height="96" rx="26" fill="#111"/><rect x="270" y="276" width="60" height="16" fill="#111"/>' +
      '<path d="M156 276l36-14M346 276l36-14" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/><path d="M200 450q100 56 200-12" stroke="#2b1a00" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<path d="M500 90l10 24 26 2-20 16 7 25-23-14-23 14 7-25-20-16 26-2z" fill="#fff"/><circle cx="88" cy="120" r="12" fill="#fff"/>') },
    { id: "sad", name: "Rainy day", svg: wrap(
      '<rect width="600" height="600" fill="#2b3a67"/><g fill="#cfd8e8"><circle cx="210" cy="250" r="92"/><circle cx="330" cy="200" r="112"/><circle cx="440" cy="250" r="84"/><rect x="170" y="250" width="350" height="96" rx="48"/></g>' +
      '<circle cx="290" cy="262" r="14" fill="#2b3a67"/><circle cx="378" cy="262" r="14" fill="#2b3a67"/><path d="M290 330q44-36 88 0" stroke="#2b3a67" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M280 290q-8 22 0 30q10-8 0-30z" fill="#7fb4ff"/>' +
      '<g fill="#7fb4ff"><path d="M200 400l-10 40a10 10 0 0 0 20 0z"/><path d="M280 430l-10 40a10 10 0 0 0 20 0z"/><path d="M360 400l-10 40a10 10 0 0 0 20 0z"/><path d="M440 430l-10 40a10 10 0 0 0 20 0z"/><path d="M240 500l-10 40a10 10 0 0 0 20 0z"/><path d="M400 510l-10 40a10 10 0 0 0 20 0z"/></g>') },
    { id: "dog", name: "Happy dog", svg: wrap(
      '<rect width="600" height="600" fill="#8ee3a5"/><ellipse cx="130" cy="290" rx="60" ry="136" transform="rotate(-14 130 290)" fill="#8b5a2b"/><ellipse cx="470" cy="290" rx="60" ry="136" transform="rotate(14 470 290)" fill="#8b5a2b"/>' +
      '<ellipse cx="300" cy="320" rx="172" ry="196" fill="#e3b778"/><ellipse cx="300" cy="420" rx="104" ry="84" fill="#f6e2c0"/><circle cx="236" cy="290" r="24" fill="#1b1035"/><circle cx="364" cy="290" r="24" fill="#1b1035"/><circle cx="244" cy="282" r="8" fill="#fff"/><circle cx="372" cy="282" r="8" fill="#fff"/>' +
      '<ellipse cx="300" cy="376" rx="40" ry="28" fill="#1b1035"/><path d="M300 404v28M300 432q-36 30-66 6M300 432q36 30 66 6" stroke="#1b1035" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="476" rx="28" ry="38" fill="#ff6b8b"/>') },
    { id: "btn", name: "Tough choice", svg: wrap(
      '<rect width="600" height="600" fill="#4f7bff"/><rect x="70" y="80" width="460" height="210" rx="34" fill="#e8ecff"/><circle cx="190" cy="185" r="68" fill="#ff3b3b"/><circle cx="410" cy="185" r="68" fill="#ff3b3b"/><circle cx="190" cy="185" r="50" fill="#ff6a6a"/><circle cx="410" cy="185" r="50" fill="#ff6a6a"/>' +
      '<circle cx="300" cy="460" r="116" fill="#ffd93d"/><circle cx="256" cy="440" r="14" fill="#1b1035"/><circle cx="344" cy="440" r="14" fill="#1b1035"/><path d="M220 404l66 12M380 404l-66 12" stroke="#8a5a00" stroke-width="10" stroke-linecap="round"/><path d="M256 508q44-30 88 0" stroke="#1b1035" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M420 380q-14 30 0 42q14-12 0-42z" fill="#7fe3ff"/>') },
    { id: "moon", name: "To the moon", svg: wrap(
      '<rect width="600" height="600" fill="#0f1a45"/><g fill="#fff"><circle cx="70" cy="80" r="4"/><circle cx="160" cy="150" r="3"/><circle cx="520" cy="60" r="4"/><circle cx="90" cy="300" r="3"/><circle cx="540" cy="360" r="4"/><circle cx="220" cy="40" r="3"/><circle cx="60" cy="480" r="4"/><circle cx="330" cy="90" r="3"/></g>' +
      '<circle cx="410" cy="200" r="130" fill="#f1f3ff"/><g fill="#d4d8f0"><circle cx="370" cy="160" r="26"/><circle cx="450" cy="250" r="20"/><circle cx="380" cy="260" r="12"/></g>' +
      '<g transform="translate(180 380) rotate(38)"><path d="M-50 40q50-170 100 0v120h-100z" fill="#fff"/><path d="M-50 100l-44 56 44-12zM50 100l44 56-44-12z" fill="#ff2e93"/><circle cx="0" cy="40" r="22" fill="#4f7bff"/><path d="M-30 160h60l-30 80z" fill="#ffb800"/><path d="M-16 160h32l-16 46z" fill="#ff5a1f"/></g>') }
  ];
  function art(t) { return t.svg; }
  function dataUrl(svg) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); }

  var CAPTIONS = [
    ["ME: I’LL SLEEP EARLY TONIGHT", "ALSO ME AT 3 AM"], ["WHEN THE WIFI", "COMES BACK"], ["MY SAVINGS", "TO THE MOON"],
    ["I SAID ONE EPISODE", "IT’S NOW SUNRISE"], ["ME EXPLAINING MY IDEA", "TO MY FRIENDS"], ["WHEN THE CODE WORKS", "AND YOU DON’T KNOW WHY"],
    ["MONDAY MORNING", "LOADING…"], ["ME: I’M ON A DIET", "ALSO ME: FRESH PIZZA"]
  ];

  var state = { img: null, tpl: "cat" };

  // ---------- Text drawing ----------
  function wrapLines(text, maxW) {
    var words = text.split(/\s+/).filter(Boolean), lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function drawBlock(text, atTop, offsetPct) {
    if (!text) return;
    var size = (+$("size").value) * canvas.width / 600, lh = size * 1.1;
    ctx.font = "900 " + size + "px " + $("font").value;
    var lines = wrapLines($("upper").checked ? text.toUpperCase() : text, canvas.width * 0.92);
    var blockH = lines.length * lh, off = canvas.height * offsetPct / 100;
    var y0 = atTop ? off : canvas.height - off - blockH;
    lines.forEach(function (ln, i) {
      var y = y0 + i * lh + lh / 2;
      if (sw > 0) ctx.strokeText(ln, canvas.width / 2, y);
      ctx.fillText(ln, canvas.width / 2, y);
    });
  }
  var sw = 0;
  function render() {
    if (!state.img) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(state.img, 0, 0, canvas.width, canvas.height);
    var size = (+$("size").value) * canvas.width / 600;
    sw = (+$("sw").value) * canvas.width / 600;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round"; ctx.miterLimit = 2;
    ctx.fillStyle = $("color").value; ctx.strokeStyle = $("stroke").value; ctx.lineWidth = sw;
    drawBlock($("topText").value.trim(), true, +$("topPos").value);
    drawBlock($("botText").value.trim(), false, +$("botPos").value);
    canvas.setAttribute("aria-label", "Meme: " + ($("topText").value + " " + $("botText").value).trim());
  }

  // ---------- Loading images ----------
  function say(t, err) { var m = $("msg"); m.textContent = t || ""; m.className = "msg" + (err ? " err" : ""); }
  function setTemplate(id) {
    var t = TEMPLATES.filter(function (x) { return x.id === id; })[0]; if (!t) return;
    var img = new Image();
    img.onload = function () {
      canvas.width = 600; canvas.height = 600; state.img = img; state.tpl = id;
      Array.prototype.forEach.call($("templates").children, function (b) { b.setAttribute("aria-pressed", b.dataset.id === id); });
      render();
    };
    img.src = dataUrl(art(t));
  }
  function loadFile(file) {
    if (!file || !/^image\//.test(file.type)) { say("Please choose an image file.", true); return; }
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var long = Math.max(img.width, img.height), s = long > 900 ? 900 / long : (long < 500 ? 500 / long : 1);
      canvas.width = Math.round(img.width * s); canvas.height = Math.round(img.height * s);
      state.img = img; state.tpl = null;
      Array.prototype.forEach.call($("templates").children, function (b) { b.setAttribute("aria-pressed", "false"); });
      render(); say("Image loaded."); URL.revokeObjectURL(url);
    };
    img.onerror = function () { say("That image couldn’t be opened.", true); URL.revokeObjectURL(url); };
    img.src = url;
  }

  // ---------- Template thumbnails ----------
  TEMPLATES.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tpl"; b.dataset.id = t.id; b.title = t.name; b.setAttribute("aria-label", t.name); b.setAttribute("aria-pressed", "false");
    b.innerHTML = art(t).replace('width="600" height="600"', 'role="img" aria-hidden="true"');
    b.onclick = function () { setTemplate(t.id); };
    $("templates").appendChild(b);
  });

  // ---------- Examples ----------
  var EXAMPLES = [
    { tpl: "cat", top: "ME: I’LL SLEEP EARLY TONIGHT", bot: "ALSO ME AT 3 AM" },
    { tpl: "wow", top: "WHEN THE WIFI", bot: "COMES BACK" },
    { tpl: "moon", top: "MY SAVINGS", bot: "TO THE MOON" }
  ];
  EXAMPLES.forEach(function (ex) {
    var t = TEMPLATES.filter(function (x) { return x.id === ex.tpl; })[0];
    var txt = 'font-family="Impact,\'Arial Black\',Arial,sans-serif" font-weight="900" font-size="46" text-anchor="middle" fill="#fff" stroke="#000" stroke-width="9" stroke-linejoin="round" paint-order="stroke"';
    var svg = art(t).replace('width="600" height="600"', 'role="img" aria-label="' + t.name + ' meme: ' + ex.top + ' ' + ex.bot + '"').replace("</svg>",
      "<g " + txt + '><text x="300" y="70">' + ex.top.replace(/&/g, "&amp;") + '</text><text x="300" y="560">' + ex.bot + "</text></g></svg>");
    var card = document.createElement("button");
    card.type = "button"; card.className = "card";
    card.innerHTML = '<div class="pic">' + svg + '</div><div class="cap"><small>Remix this →</small>' + t.name + "</div>";
    card.onclick = function () {
      $("topText").value = ex.top; $("botText").value = ex.bot; setTemplate(ex.tpl);
      $("make").scrollIntoView({ behavior: "smooth" });
    };
    $("exCards").appendChild(card);
  });

  // ---------- Controls ----------
  ["topText", "botText", "font", "color", "stroke", "upper", "size", "sw", "topPos", "botPos"].forEach(function (id) {
    $(id).addEventListener("input", function () {
      if (id === "size") $("sizeV").textContent = $("size").value;
      if (id === "sw") $("strokeV").textContent = $("sw").value;
      render();
    });
    $(id).addEventListener("change", render);
  });
  $("file").addEventListener("change", function (e) { loadFile(e.target.files[0]); e.target.value = ""; });
  ["dragover", "dragenter"].forEach(function (ev) {
    [$("drop"), canvas].forEach(function (el) { el.addEventListener(ev, function (e) { e.preventDefault(); $("drop").classList.add("over"); }); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    [$("drop"), canvas].forEach(function (el) { el.addEventListener(ev, function (e) { e.preventDefault(); $("drop").classList.remove("over"); }); });
  });
  [$("drop"), canvas].forEach(function (el) {
    el.addEventListener("drop", function (e) { if (e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]); });
  });
  document.addEventListener("paste", function (e) {
    var items = (e.clipboardData && e.clipboardData.items) || [];
    for (var i = 0; i < items.length; i++) if (items[i].type.indexOf("image") === 0) { loadFile(items[i].getAsFile()); break; }
  });

  $("random").onclick = function () {
    var c = CAPTIONS[Math.floor(Math.random() * CAPTIONS.length)], t = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
    $("topText").value = c[0]; $("botText").value = c[1]; setTemplate(t.id); say("");
  };
  $("reset").onclick = function () {
    $("size").value = 56; $("sw").value = 7; $("topPos").value = 3; $("botPos").value = 3;
    $("color").value = "#ffffff"; $("stroke").value = "#000000"; $("upper").checked = true; $("font").selectedIndex = 0;
    $("sizeV").textContent = 56; $("strokeV").textContent = 7; render(); say("Style reset.");
  };
  $("download").onclick = function () {
    canvas.toBlob(function (blob) {
      if (!blob) { say("Couldn’t create the image.", true); return; }
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "my-meme.png"; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000); say("Saved as my-meme.png 🎉");
    }, "image/png");
  };
  $("copy").onclick = function () {
    if (!(navigator.clipboard && window.ClipboardItem)) { say("Copying images isn’t supported here. Use Download instead.", true); return; }
    canvas.toBlob(function (blob) {
      navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]).then(
        function () { say("Image copied to clipboard."); },
        function () { say("Couldn’t copy. Use Download instead.", true); });
    }, "image/png");
  };

  $("topText").value = "WHEN THE CODE WORKS"; $("botText").value = "AND YOU DON’T KNOW WHY";
  setTemplate("cat");
})();