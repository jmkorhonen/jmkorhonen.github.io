/* jmk: the "Contents" heading of the explorer closes all folders instead of hiding the whole tree.
   One document-level listener, so it keeps working across Quartz's in-place page changes. */
(function () {
  if (window.__jmkExplorer) return
  window.__jmkExplorer = true

  function label() {
    document.querySelectorAll(".explorer .title-button.desktop-explorer").forEach(function (b) {
      b.setAttribute("title", "Close all folders")
      b.setAttribute("aria-label", "Close all folders")
      b.setAttribute("aria-expanded", "true")
    })
  }

  function collapseAll(explorer) {
    var open = Array.from(explorer.querySelectorAll("li.nav-folder:not(.is-collapsed)"))
    // deepest first, so parents close last
    open.reverse().forEach(function (li) {
      var icon = li.querySelector(":scope > .folder-container .folder-icon")
      if (icon) icon.click()
    })
  }

  document.addEventListener(
    "click",
    function (e) {
      var btn = e.target.closest && e.target.closest(".explorer .title-button.desktop-explorer")
      if (!btn) return
      e.preventDefault()
      e.stopImmediatePropagation()
      collapseAll(btn.closest(".explorer"))
    },
    true,
  )

  document.addEventListener("nav", label)
  label()
})();

/* jmk: All / EN / FI switch. Hides pages in the other language from the explorer, folder and tag
   listings, the topic index and search results. Pages themselves and all links keep working.
   Items are tagged once (jmk-l-en / jmk-l-fi; folders get jmk-no-en / jmk-no-fi when they hold
   nothing in that language) and CSS does the hiding from html[data-jmk-lang]. */
(function () {
  if (window.__jmkLang) return
  window.__jmkLang = true
  var KEY = "jmkLang"
  var root = document.documentElement
  var langs = null

  function current() {
    var v = localStorage.getItem(KEY)
    return v === "en" || v === "fi" ? v : "all"
  }
  function setLang(v) {
    if (v === "all") localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, v)
    root.setAttribute("data-jmk-lang", v)
    update()
  }
  root.setAttribute("data-jmk-lang", current())

  function langOf(a) {
    if (!langs || !a || !a.href) return null
    var u
    try { u = new URL(a.href, location.href) } catch (e) { return null }
    if (u.origin !== location.origin) return null
    var s = decodeURIComponent(u.pathname).replace(/^\/+|\/+$/g, "").replace(/\.html$/, "").toLowerCase()
    return langs[s] || null
  }
  function tag(el, a) {
    if (el.hasAttribute("data-jmk-l")) return
    var l = langOf(a)
    el.setAttribute("data-jmk-l", l || "")
    if (l) el.classList.add("jmk-l-" + l)
  }

  function tagAll() {
    if (!langs) return
    document.querySelectorAll(".explorer li.nav-file").forEach(function (li) {
      tag(li, li.querySelector("a"))
    })
    document.querySelectorAll(".explorer li.nav-folder").forEach(function (li) {
      var files = li.querySelectorAll("li.nav-file")
      if (!files.length) return
      var en = false, fi = false
      files.forEach(function (f) {
        var l = f.getAttribute("data-jmk-l")
        if (l !== "fi") en = true
        if (l !== "en") fi = true
      })
      li.classList.toggle("jmk-no-en", !en)
      li.classList.toggle("jmk-no-fi", !fi)
    })
    document.querySelectorAll(".page-listing li.section-li").forEach(function (li) {
      tag(li, li.querySelector(".desc h2 a, h2 a"))
    })
    document.querySelectorAll(".search .result-card").forEach(function (a) { tag(a, a) })
    if (/^\/topic-index\/?$/.test(location.pathname)) {
      document.querySelectorAll("article li").forEach(function (li) {
        var a = li.querySelector(":scope > a.internal")
        if (a) tag(li, a)
      })
    }
    update()
  }

  function update() {
    var v = current()
    document.querySelectorAll(".jmk-lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-v") === v ? "true" : "false")
    })
    document.querySelectorAll(".page-listing").forEach(function (pl) {
      var p = pl.querySelector(":scope > p")
      if (!p) return
      if (!p.hasAttribute("data-jmk-orig")) p.setAttribute("data-jmk-orig", p.textContent)
      if (v === "all") { p.textContent = p.getAttribute("data-jmk-orig"); return }
      var n = Array.from(pl.querySelectorAll("li.section-li")).filter(function (li) {
        return !li.classList.contains("jmk-l-" + (v === "en" ? "fi" : "en"))
      }).length
      p.textContent = n + (n === 1 ? " item" : " items") + " in " + (v === "en" ? "English" : "Finnish") + " under this folder."
    })
  }

  function makeSwitch(cls) {
    var box = document.createElement("div")
    box.className = "jmk-lang-switch " + cls
    box.setAttribute("role", "group")
    box.setAttribute("aria-label", "Show pages in")
    ;[["all", "All", "All languages"], ["en", "EN", "English only"], ["fi", "FI", "Finnish only"]].forEach(function (o) {
      var b = document.createElement("button")
      b.type = "button"
      b.setAttribute("data-v", o[0])
      b.textContent = o[1]
      b.title = o[2]
      box.appendChild(b)
    })
    return box
  }

  // one switch under the "Contents" heading (desktop), one at the top of the slide-out menu (mobile)
  function addSwitch() {
    document.querySelectorAll(".explorer").forEach(function (ex) {
      var btn = ex.querySelector(":scope > .title-button.desktop-explorer")
      if (btn && !ex.querySelector(":scope > .jmk-ls-desktop")) btn.insertAdjacentElement("afterend", makeSwitch("jmk-ls-desktop"))
      var content = ex.querySelector(":scope > .explorer-content")
      if (content && !content.querySelector(":scope > .jmk-ls-mobile")) content.insertAdjacentElement("afterbegin", makeSwitch("jmk-ls-mobile"))
    })
    update()
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".jmk-lang-switch button")
    if (!b) return
    e.preventDefault()
    e.stopPropagation()
    setLang(b.getAttribute("data-v"))
  }, true)

  var pending = false
  new MutationObserver(function () {
    if (pending) return
    pending = true
    requestAnimationFrame(function () { pending = false; addSwitch(); tagAll() })
  }).observe(document.body, { childList: true, subtree: true })

  document.addEventListener("nav", function () { addSwitch(); tagAll() })
  fetch("/static/jmk-lang.json")
    .then(function (r) { return r.json() })
    .then(function (d) { langs = d; addSwitch(); tagAll() })
    .catch(function () {})
  addSwitch()
})();

/* jmk: drag the edge of the Contents column (left) or the outline column (right) to resize it.
   Widths are CSS variables (--jmk-left-w, --jmk-right-w) used by the page grid, kept in
   localStorage. Double-click a handle to reset it; arrow keys work when it has focus. The handles
   only show where the column is a real column (left: wider than 800px, right: wider than 1100px). */
(function () {
  if (window.__jmkResize) return
  window.__jmkResize = true
  var root = document.documentElement
  var SIDES = {
    left: { key: "jmkLeftW", prop: "--jmk-left-w", min: 200, max: 520, label: "Resize the contents column" },
    right: { key: "jmkRightW", prop: "--jmk-right-w", min: 180, max: 480, label: "Resize the outline column" },
  }

  function apply(side, px) {
    var s = SIDES[side]
    if (px == null) {
      root.style.removeProperty(s.prop)
      localStorage.removeItem(s.key)
      return
    }
    px = Math.round(Math.max(s.min, Math.min(s.max, px)))
    root.style.setProperty(s.prop, px + "px")
    localStorage.setItem(s.key, String(px))
  }

  function width(side) {
    var bar = document.querySelector(".sidebar." + side)
    return bar ? bar.getBoundingClientRect().width : 0
  }

  function addHandle(side) {
    var bar = document.querySelector("#quartz-body > .sidebar." + side)
    if (!bar || bar.querySelector(":scope > .jmk-resizer")) return
    var h = document.createElement("div")
    h.className = "jmk-resizer jmk-resizer-" + side
    h.setAttribute("role", "separator")
    h.setAttribute("aria-orientation", "vertical")
    h.setAttribute("aria-label", SIDES[side].label)
    h.setAttribute("title", SIDES[side].label + " (double-click to reset)")
    h.tabIndex = 0
    h.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return
      e.preventDefault()
      h.setPointerCapture(e.pointerId)
      root.classList.add("jmk-resizing")
      var rect = bar.getBoundingClientRect()
      function move(ev) {
        apply(side, side === "left" ? ev.clientX - rect.left : rect.right - ev.clientX)
      }
      function up() {
        h.removeEventListener("pointermove", move)
        h.removeEventListener("pointerup", up)
        h.removeEventListener("pointercancel", up)
        root.classList.remove("jmk-resizing")
      }
      h.addEventListener("pointermove", move)
      h.addEventListener("pointerup", up)
      h.addEventListener("pointercancel", up)
    })
    h.addEventListener("dblclick", function () {
      apply(side, null)
    })
    h.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 48 : 16
      var grow = side === "left" ? "ArrowRight" : "ArrowLeft"
      var shrink = side === "left" ? "ArrowLeft" : "ArrowRight"
      if (e.key === grow) apply(side, width(side) + step)
      else if (e.key === shrink) apply(side, width(side) - step)
      else if (e.key === "Home" || e.key === "Escape") apply(side, null)
      else return
      e.preventDefault()
    })
    bar.appendChild(h)
  }

  function init() {
    addHandle("left")
    addHandle("right")
  }
  document.addEventListener("nav", init)
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init)
  else init()
})();
