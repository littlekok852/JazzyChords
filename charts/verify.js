/* Chord-symbol display on the short charts.
   A flat in the quality must not flat the root letter B.
   Run: node charts/verify.js */
var ChordVoice = require("../assets/voice.js");
global.ChordVoice = ChordVoice;
var charts = require("./app.js");
var failed = 0;

function assert(cond, message) {
  if (!cond) {
    failed += 1;
    console.error("FAIL: " + message);
  }
}

var shown = {
  "Bb7": "B♭7",
  "Abm7": "A♭m7",
  "E7b9": "E7♭9",
  "Bm7b5": "Bm7♭5",
  "B7b9": "B7♭9",
  "Bm7": "Bm7",
  "F#m7b5": "F♯m7♭5",
  "E7#5": "E7♯5"
};

Object.keys(shown).forEach(function (symbol) {
  var got = charts.pretty(symbol);
  assert(got === shown[symbol], "pretty(" + symbol + ") is " + got + ", want " + shown[symbol]);
});

assert(charts.pretty("Bm7b5") !== "B♭m7♭5", "pretty(Bm7b5) must not be B♭m7♭5");
assert(charts.pretty("B7b9") !== "B♭7♭9", "pretty(B7b9) must not be B♭7♭9");

["Bm7b5", "B7b9", "Bm7", "Bb7", "Abm7", "E7b9", "E7#5"].forEach(function (symbol) {
  var parsed = ChordVoice.parseSymbol(charts.ascii(charts.pretty(symbol)));
  var direct = ChordVoice.parseSymbol(symbol);
  assert(parsed.root === direct.root && parsed.quality === direct.quality, "playback still parses " + symbol);
});

assert(ChordVoice.parseSymbol("Bm7b5").root === 11, "Bm7b5 root is B");
assert(ChordVoice.parseSymbol("Bb7").root === 10, "Bb7 root is B♭");
assert(charts.toneNames("Bm7b5").join(" ") === "B D F A", "Bm7b5 tones " + charts.toneNames("Bm7b5").join(" "));
assert(charts.toneNames("B7b9")[0] === "B", "B7b9 tone root " + charts.toneNames("B7b9").join(" "));
assert(charts.toneNames("Bb7")[0] === "B♭", "Bb7 tone root " + charts.toneNames("Bb7").join(" "));
assert(charts.toneNames("Bm7")[0] === "B", "Bm7 tone root");

if (failed) {
  console.error(failed + " failed");
  process.exit(1);
}
console.log("charts verify ok");
