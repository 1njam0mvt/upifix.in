"use strict";
/* UPIFix tools.js — UPI QR generator + refund deadline calculator.
   Both run entirely in the browser; nothing typed here is sent anywhere. */
(function () {
  var gen = document.getElementById("qr-gen");
  if (gen) {
    gen.addEventListener("click", function () {
      var vpa = document.getElementById("qr-vpa").value.trim();
      var name = document.getElementById("qr-name").value.trim();
      var amt = document.getElementById("qr-amt").value.trim();
      var note = document.getElementById("qr-note").value.trim();
      var out = document.getElementById("qr-out"), link = document.getElementById("qr-link"),
          dl = document.getElementById("qr-dl");
      if (!/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(vpa)) {
        out.textContent = "Enter a valid UPI ID, e.g. yourname@okhdfcbank";
        dl.disabled = true; return;
      }
      var url = "upi://pay?pa=" + encodeURIComponent(vpa) +
        (name ? "&pn=" + encodeURIComponent(name) : "") +
        (amt ? "&am=" + encodeURIComponent(amt) : "") + "&cu=INR" +
        (note ? "&tn=" + encodeURIComponent(note) : "");
      out.innerHTML = "";
      if (window.QRCode) {
        new QRCode(out, { text: url, width: 240, height: 240, correctLevel: QRCode.CorrectLevel.M });
        dl.disabled = false;
      } else {
        out.textContent = "QR library could not load. Use this UPI link instead:";
        dl.disabled = true;
      }
      link.textContent = url;
    });
    document.getElementById("qr-dl").addEventListener("click", function () {
      var img = document.querySelector("#qr-out img"), cv = document.querySelector("#qr-out canvas");
      var src = img && img.src ? img.src : (cv ? cv.toDataURL("image/png") : "");
      if (!src) return;
      var a = document.createElement("a");
      a.href = src; a.download = "upifix-qr-code.png"; a.click();
    });
  }
  var go = document.getElementById("rf-go");
  if (go) {
    go.addEventListener("click", function () {
      var v = document.getElementById("rf-date").value,
          out = document.getElementById("rf-out");
      if (!v) { out.textContent = "Choose the transaction date first."; return; }
      var days = parseInt(document.getElementById("rf-type").value, 10);
      var d = new Date(v + "T00:00:00");
      var deadline = new Date(d.getTime() + days * 86400000);
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var late = Math.floor((today - deadline) / 86400000);
      var fmt = deadline.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
      out.innerHTML = "Auto-reversal was due by <b>" + fmt + "</b> (T+" + days + "). " +
        (late > 0
          ? "That is <b>" + late + " day(s) late</b> — compensation due: <b>₹" + (late * 100) +
            "</b> (₹100/day). Complain to your bank in writing with the UTR."
          : "The bank is still within the RBI timeline. Check your statement on the deadline date.");
    });
  }
})();
