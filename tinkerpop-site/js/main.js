(function () {
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");
  var money = function (n) { return "$" + Number(n).toFixed(2); };
  var esc = function (s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; };
  var safeUrl = function (u) { return /^https:\/\//i.test(u || "") ? u : ""; };

  /* ---------- header / footer ---------- */
  var links = [["index.html","Home","home"],["products.html","Shop Kits","products","cta"],["events.html","Book a Craft Experience","events"],["about.html","Meet the Maker","about"],["gallery.html","Gallery","gallery"],["faq.html","FAQ","faq"]];
  var nav = links.map(function (l) {
    var c = (page === l[2] ? "active" : "") + (l[3] && page !== l[2] ? " " + l[3] : "");
    return '<a href="' + l[0] + '"' + (c.trim() ? ' class="' + c.trim() + '"' : "") + ">" + l[1] + "</a>";
  }).join("");
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = '<div class="wrap"><a class="logo" href="index.html" aria-label="Tinkerpop Studio home"><img src="images/logo.png" alt="Tinkerpop Studio"></a>' +
      '<button class="menu-btn" aria-label="Menu" aria-expanded="false">Menu</button><nav class="nav">' + nav + "</nav></div>";
    var btn = header.querySelector(".menu-btn"), n = header.querySelector(".nav");
    btn.addEventListener("click", function () {
      var o = n.classList.toggle("open"); btn.setAttribute("aria-expanded", o);
    });
  }
  /* floating decorative beads */
  [].forEach.call(document.querySelectorAll(".beads"), function (b) {
    var cols = ["#f28aa5","#f7c843","#58c2b6","#2f6fcf","#ee6b60","#b9a6e0"];
    for (var i = 0; i < 9; i++) {
      var d = document.createElement("span"), sz = 22 + Math.round(Math.random() * 44);
      d.className = "bead";
      d.style.cssText = "width:" + sz + "px;height:" + sz + "px;background:" + cols[i % cols.length] + ";left:" + Math.round(Math.random() * 94) + "%;top:" + Math.round(Math.random() * 90) + "%;animation-delay:-" + (Math.random() * 7).toFixed(1) + "s";
      b.appendChild(d);
    }
  });
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = '<div class="wrap"><div><strong>' + esc(S.name) + "</strong><br>DIY kits · parties · workshops<br>" + esc(S.location) +
      '</div><div><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a><br><a href="' + esc(S.instagram) +
      '" target="_blank" rel="noopener">Instagram</a> · <a href="' + esc(S.facebook) + '" target="_blank" rel="noopener">Facebook</a></div>' +
      '<div>&copy; ' + new Date().getFullYear() + " " + esc(S.name) + "<br>Payments secured by Square</div></div>";
  }

  /* ---------- helpers ---------- */
  function tile(item, cls) {
    if (item.image || item.src) {
      return '<img class="thumb" loading="lazy" alt="' + esc(item.name || item.caption || "") + '" src="' + esc(item.image || item.src) + '">';
    }
    return '<div class="ph" style="--c1:' + esc(item.c1 || "#f6c445") + ";--c2:" + esc(item.c2 || "#e8634a") + '">' + (item.emoji || "🎨") + "</div>";
  }
  function buyBtn(link, label, soldOut) {
    var u = safeUrl(link);
    if (soldOut) return '<span class="btn sm" aria-disabled="true">Sold out</span>';
    if (!u) return '<a class="btn sm" href="mailto:' + esc(S.email) + '?subject=' + encodeURIComponent("Order inquiry") + '">Ask to order</a>';
    return '<a class="btn sm" href="' + esc(u) + '" target="_blank" rel="noopener">' + label + "</a>";
  }

  /* ---------- products ---------- */
  function renderProducts(target, list) {
    target.innerHTML = list.map(function (p) {
      return '<article class="card">' + tile(p) + '<div class="body"><h3>' + esc(p.name) + "</h3><p>" + esc(p.desc) +
        '</p><div class="foot"><span class="price">' + money(p.price) + "</span>" + buyBtn(p.payLink, "Buy now", p.soldOut) + "</div></div></article>";
    }).join("") || '<div class="empty">Nothing here yet. Check back soon!</div>';
  }
  var pg = document.getElementById("product-grid");
  if (pg) {
    var all = window.PRODUCTS || [];
    var limit = pg.getAttribute("data-limit");
    if (limit) { renderProducts(pg, all.slice(0, +limit)); }
    else {
      var cats = ["All"].concat(all.map(function (p) { return p.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }));
      var f = document.getElementById("filters");
      if (f) {
        f.innerHTML = cats.map(function (c, i) { return '<button class="chip' + (i ? "" : " on") + '" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
        f.addEventListener("click", function (e) {
          var b = e.target.closest(".chip"); if (!b) return;
          [].forEach.call(f.children, function (x) { x.classList.remove("on"); }); b.classList.add("on");
          renderProducts(pg, b.dataset.c === "All" ? all : all.filter(function (p) { return p.category === b.dataset.c; }));
        });
      }
      renderProducts(pg, all);
    }
  }

  /* ---------- events ---------- */
  var eg = document.getElementById("event-list");
  if (eg) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var up = (window.EVENTS || []).map(function (e) { var d = new Date(e.date + "T00:00:00"); return Object.assign({ _d: d }, e); })
      .filter(function (e) { return e._d >= today; }).sort(function (a, b) { return a._d - b._d; });
    var lim = eg.getAttribute("data-limit"); if (lim) up = up.slice(0, +lim);
    eg.innerHTML = up.map(function (e) {
      var mon = e._d.toLocaleString("en-US", { month: "short" });
      var full = e.spots <= 0, low = e.spots > 0 && e.spots <= 3;
      var badge = full ? '<span class="badge full">Full</span>' : low ? '<span class="badge low">Only ' + e.spots + " left</span>" : '<span class="badge">' + e.spots + " spots</span>";
      return '<article class="event"><div class="date"><small>' + mon + "</small><b>" + e._d.getDate() + "</b></div><div><h3>" + esc(e.title) +
        "</h3><p>" + badge + esc(e.time) + " · " + esc(e.place) + " · <strong>" + money(e.price) + "</strong></p><p>" + esc(e.desc) +
        '</p></div><div class="act">' + buyBtn(e.payLink, "Book a spot", full) + "</div></article>";
    }).join("") || '<div class="empty">No workshops scheduled right now. Message us to be notified about the next one!</div>';
  }

  /* ---------- gallery + lightbox ---------- */
  var gg = document.getElementById("gallery-grid");
  if (gg) {
    var items = window.GALLERY || [];
    gg.innerHTML = items.map(function (g, i) {
      return '<figure data-i="' + i + '" tabindex="0">' + tile(g) + "<figcaption>" + esc(g.caption) + "</figcaption></figure>";
    }).join("");
    var lb = document.getElementById("lightbox"), box = lb.querySelector(".inner");
    function open(i) { var g = items[i]; box.innerHTML = tile(g) + "<p>" + esc(g.caption) + "</p>"; lb.classList.add("open"); }
    gg.addEventListener("click", function (e) { var f = e.target.closest("figure"); if (f) open(+f.dataset.i); });
    gg.addEventListener("keydown", function (e) { if (e.key === "Enter") { var f = e.target.closest("figure"); if (f) open(+f.dataset.i); } });
    lb.addEventListener("click", function () { lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }
})();
