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
})()
