"use strict";
/* UPIFix error-state.js — graceful fallbacks so a missing asset or a
   dropped connection never leaves a broken box or a blank page. */
(function () {
  /* Replace any image that fails to load with a readable text tile. */
  document.addEventListener("error", function (ev) {
    var el = ev.target;
    if (!el || el.tagName !== "IMG" || el.dataset.fallbackDone) return;
    el.dataset.fallbackDone = "1";
    var span = document.createElement("span");
    span.className = "logo-fallback";
    span.textContent = (el.alt || "UPIFix").replace(/\s*logo$/i, "");
    if (el.parentNode) el.parentNode.replaceChild(span, el);
  }, true);

  /* Offline notice (content itself is static, so the page keeps working). */
  function note() {
    var strip = document.getElementById("fraud-strip");
    if (!strip) return;
    var existing = document.getElementById("offline-note");
    if (!navigator.onLine && !existing) {
      var div = document.createElement("div");
      div.id = "offline-note";
      div.className = "strip";
      div.innerHTML = "<div class='wrap'><span>You are offline — this page still works; external bank and government links need a connection.</span></div>";
      strip.parentNode.insertBefore(div, strip.nextSibling);
    } else if (navigator.onLine && existing) {
      existing.remove();
    }
  }
  window.addEventListener("online", note);
  window.addEventListener("offline", note);
})();
