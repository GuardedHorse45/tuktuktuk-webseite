// tuktuk-Schriftzug als SVG: das Wort "tuk" mehrmals hintereinander, Verlauf Lila → Pink → Orange
(function () {
  var P = "M 247 12 Q 154 12 108 -36 Q 63 -83 63 -183 L 63 -402 L 5 -402 L 5 -504 L 8 -504 Q 70 -512 96 -546 Q 122 -579 128 -647 L 128 -649 L 223 -649 L 223 -528 L 344 -528 L 344 -398 L 223 -398 L 223 -198 Q 223 -160 242 -144 Q 260 -128 287 -128 Q 301 -128 316 -132 Q 331 -136 344 -143 L 344 -2 Q 313 7 289 10 Q 265 12 247 12 Z M 528 14 Q 442 14 400 -46 Q 359 -106 359 -230 L 359 -528 L 521 -528 L 521 -232 Q 521 -174 538 -151 Q 554 -128 585 -128 Q 607 -128 626 -140 Q 644 -151 658 -174 Q 672 -198 680 -235 Q 687 -272 687 -324 L 687 -528 L 849 -528 L 849 -238 L 849 0 L 711 0 L 711 -206 L 704 -206 Q 698 -129 677 -80 Q 656 -32 619 -9 Q 582 14 528 14 Z M 881 0 L 881 -700 L 1039 -700 L 1039 -329 Q 1073 -347 1098 -370 Q 1122 -393 1139 -420 Q 1156 -446 1166 -474 Q 1177 -501 1184 -528 L 1370 -528 Q 1359 -488 1338 -450 Q 1318 -413 1288 -380 Q 1258 -348 1218 -322 Q 1179 -296 1131 -279 L 1131 -271 Q 1193 -281 1232 -274 Q 1272 -266 1295 -246 Q 1318 -225 1330 -194 Q 1343 -163 1350 -125 L 1373 0 L 1198 0 L 1187 -88 Q 1183 -120 1176 -148 Q 1169 -176 1149 -194 Q 1129 -211 1086 -211 L 1039 -211 L 1039 0 Z";
  var W = 1346, n = 0;
  function make(el) {
    var count = +el.dataset.tuks || 2, first = el.dataset.first || "#fff", wave = el.hasAttribute("data-wave");
    var id = "g" + (n++), w = W * (count - 1) + 1386;
    var stops = '<stop offset="0" stop-color="#7B5CF0"/><stop offset=".33" stop-color="#D8338A"/><stop offset=".66" stop-color="#F28A2C"/>' +
      '<stop offset="1" stop-color="' + (count > 2 ? "#7B5CF0" : "#F29A3C") + '"/>';
    var defs = "", body = "";
    for (var i = 0; i < count; i++) {
      // Jedes "tuk" bekommt seinen Ausschnitt aus einem gemeinsamen Verlauf über alle bunten "tuk"
      var gid = id + "_" + i, x1 = (count > 1 ? W : 0) - i * W, x2 = w - i * W;
      defs += '<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="0" x2="' + x2 + '" y2="0">' + stops + '</linearGradient>';
      body += '<g transform="translate(' + i * W + ' 0)"><path class="tuk' + (wave ? " wave" : "") + '" style="animation-delay:' + (i * 0.18) +
        's" d="' + P + '" fill="' + (i === 0 ? first : "url(#" + gid + ")") + '"/></g>';
    }
    var s = '<svg viewBox="0 -700 ' + w + ' 714" role="img" aria-label="tuktuk"><defs>' + defs + '</defs>' + body;
    el.innerHTML = s + "</svg>";
  }
  document.querySelectorAll("[data-tuks]").forEach(make);
})();
