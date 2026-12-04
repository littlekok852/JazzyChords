/* Short, editable excerpts. Defaults stay in this file.
   Edits live in localStorage. Playback uses the C-key symbols. */
(function () {
  var STORE = "jazzy-charts-v1";
  var SHARP = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  var FLAT = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
  var FLAT_INTERVAL = { 1: true, 3: true, 6: true, 8: true, 10: true };
  var LESSONS = [
    ["", "不链到课"],
    ["../lessons/maj7/index.html", "大七"],
    ["../lessons/min7/index.html", "小七"],
    ["../lessons/secondary/index.html", "副属"],
    ["../lessons/borrow/index.html", "调式互换"],
    ["../lessons/dom7b9/index.html", "属7降9"],
    ["../lessons/dom9/index.html", "属九"],
    ["../lessons/twfive/index.html", "ii–V–I"],
    ["../lessons/altered/index.html", "变化音"],
    ["../lessons/tritone/index.html", "三全音代替"],
    ["../lessons/dim/index.html", "经过减"],
    ["../lessons/slash/index.html", "斜杠"],
    ["../lessons/sus/index.html", "挂留"],
    ["../lessons/six/index.html", "6 / 6/9"],
    ["../lessons/add9/index.html", "add9"]
  ];

  function chord(symbol, roman, fn, note, lesson, lessonName) {
    return {
      symbol: symbol,
      roman: roman,
      fn: fn,
      note: note,
      lesson: lesson || "",
      lessonName: lessonName || ""
    };
  }

  function blank() {
    return chord("", "", "", "");
  }

  var DEFAULTS = [
    {
      id: "misty",
      title: "Misty",
      composer: "Erroll Garner",
      frame: "C",
      sourceKey: "E♭ 大调",
      caveat: "原谱是 E♭ 大调。Squartet 和 Niels Dalgaard 的开头四格都是 Ebmaj7、Bbm7 Eb7、Abmaj7、Abm7 Db7。这里转到 C。桥段各谱不一致，没有收进来。",
      sources: [
        ["Squartet", "https://squartet.com/en/standards/misty"],
        ["Niels Dalgaard", "https://nielsdalgaard.com/jazz-standards/misty/"]
      ],
      excerpts: [
        {
          id: "open",
          name: "开头四格",
          note: "大七，去 IV 的 ii–V，再借一个小四级和后门属七。",
          bars: [
            [chord("Cmaj7", "Imaj7", "主和弦", "大七。大七度比八度低半音，比大三软。开头停在这里。", "../lessons/maj7/index.html", "大七")],
            [
              chord("Gm7", "ii7/IV", "去四级的 ii", "小七，和后面的 C7 组成去 F 的 ii–V。", "../lessons/min7/index.html", "小七"),
              chord("C7", "V7/IV", "副属", "副属，解决到 Fmaj7。这颗也能听成主和弦加上降七。", "../lessons/secondary/index.html", "副属")
            ],
            [chord("Fmaj7", "IVmaj7", "四级", "四级大七。上面那个 ii–V 落在这里。", "../lessons/maj7/index.html", "大七")],
            [
              chord("Fm7", "iv7", "借来的小四级", "同主音小调借来的小四级。三音从 A 降到 A♭，再加小七。常去后面的 B♭7。", "../lessons/borrow/index.html", "调式互换"),
              chord("Bb7", "bVII7", "后门属七", "降七级的属七。低音从 B♭ 走到 C，回到主和弦。", "../lessons/borrow/index.html", "调式互换")
            ]
          ]
        }
      ]
    },
    {
      id: "autumn",
      title: "Autumn Leaves / Les Feuilles Mortes",
      composer: "Joseph Kosma",
      frame: "Am",
      sourceKey: "E 小调",
      caveat: "原谱是 E 小调。Spy Tunes 写成 F♯m7♭5、B7♭9、Em、Em，并引用 Real Book 的同一格。有的谱只写 B7。同一页主歌后一句写成 B7♯5。这里转到 A 小调。",
      sources: [
        ["Spy Tunes", "https://spytunes.com/autumn-leaves-chords/"]
      ],
      excerpts: [
        {
          id: "b9",
          name: "半减到降九",
          note: "落到主和弦之前的那一格。",
          bars: [
            [chord("Bm7b5", "iiø7", "小调的 ii", "半减。小三、减五、小七。去后面的属七。", "../lessons/dom7b9/index.html", "属7降9")],
            [chord("E7b9", "V7♭9", "小调的属七", "属七把九音降半音，更紧，落到 Am 时松开。钢琴按属7降9那一课，不放五音。有的谱只写 E7。", "../lessons/dom7b9/index.html", "属7降9")],
            [chord("Am", "i", "小调主和弦", "落到这里。三和弦，三音是 C。加上七音就是 Am7。", "", "")],
            [chord("Am", "i", "再停一格", "主和弦再停一格。原谱这里也是两格 Em。", "", "")]
          ]
        },
        {
          id: "sharp5",
          name: "同一页的升五",
          note: "Spy Tunes 主歌后一句把属七写成升五。颜色换了，去向还是主和弦。",
          bars: [
            [chord("Bm7b5", "iiø7", "小调的 ii", "还是半减，去后面的属七。", "../lessons/dom7b9/index.html", "属7降9")],
            [chord("E7#5", "V7♯5", "升五的属七", "五音升了，听起来是 C。变化音那一课写的是降九、升九、升十一、降十三，升五是同一类。", "../lessons/altered/index.html", "变化音")],
            [chord("Am", "i", "小调主和弦", "升五解决到小调主和弦。", "", "")],
            [chord("Am", "i", "再停一格", "原谱这里也是两格 Em。", "", "")]
          ]
        }
      ]
    },
    {
      id: "blackbird",
      title: "Bye Bye Blackbird",
      composer: "Ray Henderson",
      frame: "C",
      sourceKey: "F 大调",
      caveat: "原谱是 F 大调。这里用 iReal 语料和 iRb 语料都有的开头：Fmaj7、Gm7 C7、Fmaj7、Gm7 C7。realbook.site 写成 F、F、C7、F。后面半减那一格各谱不一致，留了一段空的。",
      sources: [
        ["iReal demo", "https://tangkk.github.io/web-realbook/ireal-demo/songs/218-bye-bye-blackbird.html"],
        ["iRb 语料", "https://hex.pm/packages/real_book/0.1.0/files/priv/data/byebyeblackbird.jazz"],
        ["realbook.site", "https://realbook.site/scores/bye-bye-blackbird/"]
      ],
      excerpts: [
        {
          id: "open",
          name: "开头四格",
          note: "大七和一遍 ii–V，再来一遍。",
          bars: [
            [chord("Cmaj7", "Imaj7", "主和弦", "大七。这一段从这里出发。", "../lessons/maj7/index.html", "大七")],
            [
              chord("Dm7", "ii7", "ii–V 的 ii", "小七，准备 G7。", "../lessons/min7/index.html", "小七"),
              chord("G7", "V7", "属七", "属七回主和弦。降七还在，所以它还想解决。整段就是 ii–V–I。", "../lessons/twfive/index.html", "ii–V–I")
            ],
            [chord("Cmaj7", "Imaj7", "回到主和弦", "ii–V 落回大七。", "../lessons/maj7/index.html", "大七")],
            [
              chord("Dm7", "ii7", "再来一次 ii", "同一对 ii–V 再走一遍。", "../lessons/min7/index.html", "小七"),
              chord("G7", "V7", "再来一次属七", "还是回主和弦的属七。", "../lessons/twfive/index.html", "ii–V–I")
            ]
          ]
        },
        {
          id: "later",
          name: "后面几格",
          note: "半减和降九出现在曲子后段。New Real Book、Colorado Cookbook、Jazz Fake Book、Real Book 写法不一致，Chris Fitzgerald 把四份谱搁在一起比过。这一段留空，你核对到自己要用的版本再填。",
          bars: [[blank()], [blank()], [blank()], [blank()]]
        }
      ]
    },
    {
      id: "another",
      title: "There Will Never Be Another You",
      composer: "Harry Warren",
      frame: "C",
      sourceKey: "E♭ 大调",
      caveat: "原谱是 E♭ 大调。这里取第 3 到 6 格：Dm7b5、G7、Cm7、Cm7。Niels Dalgaard 和 Chordyes 写成 G7。Squartet 写成 G7♭9。转到 C 之后按 E7 来教。",
      sources: [
        ["Niels Dalgaard", "https://nielsdalgaard.com/jazz-standards/there-will-never-be-another-you/"],
        ["Chordyes", "https://chordyes.com/chord/harry-warren-mack-gordon-there-will-never-be-another-you"],
        ["Squartet", "https://squartet.com/en/standards/there-will-never-be-another-you"]
      ],
      excerpts: [
        {
          id: "tovi",
          name: "去六级的四格",
          note: "大调里去 vi 的小调 ii–V。半减在前，属七在后。",
          bars: [
            [chord("Bm7b5", "iiø7/vi", "去 vi 的 ii", "半减，去后面的 E7，再落到 Am7。", "../lessons/dom7b9/index.html", "属7降9")],
            [chord("E7", "V7/vi", "副属", "V7/vi，去 Am7。三音 G♯ 是导向音。有的谱把九音也降下来，改成 E7♭9 就能跟属7降9那一课对上。", "../lessons/secondary/index.html", "副属")],
            [chord("Am7", "vi7", "六级小七", "落到六级。在 C 大调里它是 vi，自己听是小调主和弦。", "../lessons/min7/index.html", "小七")],
            [chord("Am7", "vi7", "再停一格", "原谱这里也是两格 Cm7。", "../lessons/min7/index.html", "小七")]
          ]
        }
      ]
    }
  ];

  var state = { song: "misty", excerpt: "open", view: "symbols", bar: 0, chord: 0 };
  var model = null;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function ascii(symbol) {
    return String(symbol || "").trim()
      .replace(/♭/g, "b")
      .replace(/♯/g, "#")
      .replace(/°7/g, "dim7")
      .replace(/°/g, "dim")
      .replace(/ø7/g, "m7b5")
      .replace(/ø/g, "m7b5");
  }

  function pretty(symbol) {
    return ascii(symbol)
      .replace(/dim7/g, "°7")
      .replace(/dim/g, "°")
      .replace(/([A-G])b/g, "$1♭")
      .replace(/b(?=\d)/g, "♭")
      .replace(/([A-G])#/g, "$1♯")
      .replace(/#(?=\d)/g, "♯");
  }

  function toneNames(symbol) {
    var parsed = ChordVoice.parseSymbol(ascii(symbol));
    var midis = ChordVoice.notes(ascii(symbol));
    var found = [];
    var seen = {};
    midis.forEach(function (midi) {
      var pc = ((midi % 12) + 12) % 12;
      if (seen[pc]) return;
      seen[pc] = true;
      found.push({ pc: pc, interval: (pc - parsed.root + 12) % 12 });
    });
    found.sort(function (a, b) { return a.interval - b.interval; });
    var rootToken = ascii(symbol).match(/^([A-G][b#]?)/);
    return found.map(function (item) {
      if (item.interval === 0 && rootToken) {
        return rootToken[1].replace(/#/g, "♯").replace(/b/g, "♭");
      }
      return FLAT_INTERVAL[item.interval] ? FLAT[item.pc] : SHARP[item.pc];
    });
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.songs) || !data.songs.length) return null;
      return normalizeSongs(data.songs);
    } catch (err) {
      return null;
    }
  }

  function normalizeSongs(songs) {
    return songs.map(function (song, index) {
      var excerpts = Array.isArray(song.excerpts) && song.excerpts.length ? song.excerpts : [{
        id: "mine",
        name: "我加的",
        note: "",
        bars: [[blank()], [blank()], [blank()], [blank()]]
      }];
      return {
        id: String(song.id || ("song-" + index)),
        title: String(song.title || "未命名"),
        composer: String(song.composer || ""),
        frame: song.frame === "Am" ? "Am" : "C",
        sourceKey: String(song.sourceKey || ""),
        caveat: String(song.caveat || ""),
        sources: Array.isArray(song.sources) ? song.sources : [],
        custom: !!song.custom,
        excerpts: excerpts.map(function (excerpt, excerptIndex) {
          var bars = Array.isArray(excerpt.bars) && excerpt.bars.length ? excerpt.bars : [[blank()]];
          return {
            id: String(excerpt.id || ("ex-" + excerptIndex)),
            name: String(excerpt.name || "一段"),
            note: String(excerpt.note || ""),
            custom: !!excerpt.custom,
            bars: bars.map(function (bar) {
              var chords = Array.isArray(bar) && bar.length ? bar : [blank()];
              return chords.map(function (item) {
                return chord(item && item.symbol || "", item && item.roman || "", item && item.fn || "", item && item.note || "", item && item.lesson || "", item && item.lessonName || "");
              });
            })
          };
        })
      };
    });
  }

  function save() {
    localStorage.setItem(STORE, JSON.stringify({ songs: model }));
  }

  function song() {
    return model.filter(function (item) { return item.id === state.song; })[0] || model[0];
  }

  function excerpt() {
    var current = song();
    return current.excerpts.filter(function (item) { return item.id === state.excerpt; })[0] || current.excerpts[0];
  }

  function selected() {
    var bars = excerpt().bars;
    var bar = bars[state.bar] || bars[0];
    return bar[state.chord] || bar[0];
  }

  function frameLabel(frame) {
    return frame === "Am" ? "A 小调" : "C 大调";
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function lessonOptions(current) {
    var known = false;
    var html = LESSONS.map(function (item) {
      if (item[0] === current) known = true;
      return '<option value="' + escapeHtml(item[0]) + '"' + (item[0] === current ? " selected" : "") + ">" + escapeHtml(item[1]) + "</option>";
    }).join("");
    if (current && !known) {
      html = '<option value="' + escapeHtml(current) + '" selected>已有链接</option>' + html;
    }
    return html;
  }

  function render() {
    var current = song();
    var piece = excerpt();
    var picked = selected();
    var stage = document.getElementById("stage");
    var songs = model.map(function (item) {
      return '<button type="button" data-song="' + escapeHtml(item.id) + '"' + (item.id === current.id ? ' class="is-on"' : "") + ">" + escapeHtml(item.title) + "</button>";
    }).join("");
    var excerpts = "";
    if (current.excerpts.length > 1) {
      excerpts = '<div class="frame-tabs" role="tablist" aria-label="哪一段">' + current.excerpts.map(function (item) {
        return '<button type="button" data-excerpt="' + escapeHtml(item.id) + '"' + (item.id === piece.id ? ' class="is-on"' : "") + ">" + escapeHtml(item.name) + "</button>";
      }).join("") + "</div>";
    }
    var grid = piece.bars.map(function (bar, barIndex) {
      var chords = bar.map(function (item, chordIndex) {
        var main = state.view === "degrees" ? (item.roman || "（空）") : (pretty(item.symbol) || "（空）");
        var sub = state.view === "degrees" ? (pretty(item.symbol) || "") : (item.roman || "");
        var on = barIndex === state.bar && chordIndex === state.chord;
        return '<button type="button" class="chord-hit' + (on ? " is-on" : "") + '" data-pick="' + barIndex + ":" + chordIndex + '"><b>' + escapeHtml(main) + "</b><span>" + escapeHtml(sub) + "</span></button>";
      }).join("");
      return '<div class="chart-bar' + (barIndex === state.bar ? " is-on" : "") + '"><p class="bar-no">第 ' + (barIndex + 1) + ' 小节</p>' + chords + "</div>";
    }).join("");
    var tones = "";
    if (!ascii(picked.symbol)) tones = "这一格还空着。";
    else {
      try { tones = toneNames(picked.symbol).join("　"); }
      catch (err) { tones = "这个记号还读不了。可以写成 Cmaj7、Dm7、E7b9、Bm7b5 这种。"; }
    }
    var lessonLink = picked.lesson ? '<p><a class="site-back" href="' + escapeHtml(picked.lesson) + '">' + escapeHtml(picked.lessonName || "这一课") + "</a></p>" : "";
    var sources = (current.sources || []).map(function (item) {
      return '<a class="site-back" href="' + escapeHtml(item[1]) + '" target="_blank" rel="noopener">' + escapeHtml(item[0]) + "</a>";
    }).join(" · ");
    var meta = current.custom
      ? '<div class="field"><span>曲名</span><input data-meta="title" value="' + escapeHtml(current.title) + '"></div>'
        + '<div class="field"><span>作者</span><input data-meta="composer" value="' + escapeHtml(current.composer) + '"></div>'
        + '<div class="field"><span>教学框架</span><select data-meta="frame"><option value="C"' + (current.frame === "C" ? " selected" : "") + ">C 大调</option><option value=\"Am\"" + (current.frame === "Am" ? " selected" : "") + ">A 小调</option></select></div>"
      : "<p class=\"meta\">" + escapeHtml(current.composer) + " · 原谱 " + escapeHtml(current.sourceKey) + " · 这段按 " + frameLabel(current.frame) + " 来读</p>";
    var excerptName = piece.custom || current.custom
      ? '<div class="field"><span>这段叫什么</span><input data-meta="excerpt" value="' + escapeHtml(piece.name) + '"></div>'
      : "<h3>" + escapeHtml(piece.name) + "</h3>";
    stage.innerHTML = ''
      + '<div class="frame-tabs" role="tablist" aria-label="哪一首">' + songs + '<button type="button" data-action="add-song">加一首</button></div>'
      + excerpts
      + '<div class="frame-tabs" role="tablist" aria-label="怎么看">'
      + '<button type="button" data-view="symbols"' + (state.view === "symbols" ? ' class="is-on"' : "") + ">C 调和弦</button>"
      + '<button type="button" data-view="degrees"' + (state.view === "degrees" ? ' class="is-on"' : "") + ">级数</button>"
      + "</div>"
      + '<p class="quiet">' + escapeHtml(current.caveat || "") + "</p>"
      + (sources ? '<p class="source">依据：' + sources + "</p>" : "")
      + '<p class="quiet" id="pieceNote">' + escapeHtml(piece.note || "") + "</p>"
      + '<div class="chart-grid">' + grid + "</div>"
      + '<p class="status" id="loopStatus" hidden></p>'
      + '<div class="loop-row">'
      + '<button type="button" class="text-btn primary" data-action="play">听这一段</button>'
      + '<button type="button" class="text-btn" data-action="add-bar">加一小节</button>'
      + '<button type="button" class="text-btn" data-action="remove-bar">删掉这一小节</button>'
      + '<button type="button" class="text-btn" data-action="add-chord">这一格再加一颗</button>'
      + '<button type="button" class="text-btn" data-action="remove-chord">删掉这颗</button>'
      + "</div>"
      + '<article class="song jazz">'
      + meta
      + excerptName
      + '<div class="field"><span>这段的说明</span><textarea data-meta="piece-note" rows="2">' + escapeHtml(piece.note || "") + "</textarea></div>"
      + "<h3>点中的这一颗</h3>"
      + '<p class="meta">会响的音</p><p id="toneLine">' + escapeHtml(tones) + "</p>"
      + lessonLink
      + '<div class="field"><span>记号</span><input data-field="symbol" value="' + escapeHtml(pretty(picked.symbol)) + '"></div>'
      + '<div class="field"><span>级数</span><input data-field="roman" value="' + escapeHtml(picked.roman) + '"></div>'
      + '<div class="field"><span>在这段里</span><input data-field="fn" value="' + escapeHtml(picked.fn) + '"></div>'
      + '<div class="field"><span>色彩备注</span><textarea data-field="note" rows="3">' + escapeHtml(picked.note) + "</textarea></div>"
      + '<div class="field"><span>链到哪一课</span><select data-field="lesson">' + lessonOptions(picked.lesson) + "</select></div>"
      + "</article>"
      + '<div class="loop-row">'
      + '<button type="button" class="text-btn" data-action="add-excerpt">加一段</button>'
      + (piece.custom ? '<button type="button" class="text-btn" data-action="remove-excerpt">删掉这段</button>' : "")
      + (current.custom ? '<button type="button" class="text-btn" data-action="remove-song">删掉这首</button>' : "")
      + '<button type="button" class="text-btn" data-action="export">导出</button>'
      + '<button type="button" class="text-btn" data-action="import">导入</button>'
      + '<button type="button" class="text-btn" data-action="restore">恢复核对过的原谱</button>'
      + '<input id="importFile" type="file" accept="application/json,.json" hidden>'
      + "</div>"
      + '<p class="quiet">改动存在这台浏览器。导出一份，换电脑也不会丢。</p>';
  }

  function setStatus(text) {
    var status = document.getElementById("loopStatus");
    if (!status) return;
    status.hidden = false;
    status.textContent = text;
  }

  function keepSelection() {
    var current = song();
    state.song = current.id;
    var piece = excerpt();
    state.excerpt = piece.id;
    if (state.bar >= piece.bars.length) state.bar = piece.bars.length - 1;
    if (state.bar < 0) state.bar = 0;
    var bar = piece.bars[state.bar];
    if (state.chord >= bar.length) state.chord = bar.length - 1;
    if (state.chord < 0) state.chord = 0;
  }

  function onClick(event) {
    var button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-song")) {
      state.song = button.getAttribute("data-song");
      state.excerpt = song().excerpts[0].id;
      state.bar = 0;
      state.chord = 0;
      render();
      return;
    }
    if (button.hasAttribute("data-excerpt")) {
      state.excerpt = button.getAttribute("data-excerpt");
      state.bar = 0;
      state.chord = 0;
      render();
      return;
    }
    if (button.hasAttribute("data-view")) {
      state.view = button.getAttribute("data-view");
      render();
      return;
    }
    if (button.hasAttribute("data-pick")) {
      var parts = button.getAttribute("data-pick").split(":");
      state.bar = Number(parts[0]);
      state.chord = Number(parts[1]);
      render();
      return;
    }
    var action = button.getAttribute("data-action");
    if (action) doAction(action);
  }

  function onInput(event) {
    var field = event.target.getAttribute("data-field");
    var meta = event.target.getAttribute("data-meta");
    if (!field && !meta) return;
    if (field) {
      var item = selected();
      item[field] = field === "symbol" ? ascii(event.target.value) : event.target.value;
      if (field === "symbol" || field === "roman") updatePickedButton();
      if (field === "symbol") updateToneLine();
    } else if (meta === "title") song().title = event.target.value;
    else if (meta === "composer") song().composer = event.target.value;
    else if (meta === "excerpt") excerpt().name = event.target.value;
    else if (meta === "piece-note") {
      excerpt().note = event.target.value;
      var noteLine = document.getElementById("pieceNote");
      if (noteLine) noteLine.textContent = event.target.value;
    }
    save();
  }

  function onChange(event) {
    if (event.target.id === "importFile") {
      readImport(event.target.files && event.target.files[0]);
      event.target.value = "";
      return;
    }
    var field = event.target.getAttribute("data-field");
    var meta = event.target.getAttribute("data-meta");
    if (field === "lesson") {
      var item = selected();
      item.lesson = event.target.value;
      item.lessonName = "";
      LESSONS.forEach(function (lesson) {
        if (lesson[0] === item.lesson) item.lessonName = lesson[0] ? lesson[1] : "";
      });
      save();
      render();
      return;
    }
    if (meta === "frame") {
      song().frame = event.target.value === "Am" ? "Am" : "C";
      save();
      render();
    }
  }

  function updatePickedButton() {
    var button = document.querySelector('[data-pick="' + state.bar + ":" + state.chord + '"]');
    if (!button) return;
    var item = selected();
    var main = state.view === "degrees" ? (item.roman || "（空）") : (pretty(item.symbol) || "（空）");
    var sub = state.view === "degrees" ? (pretty(item.symbol) || "") : (item.roman || "");
    button.querySelector("b").textContent = main;
    button.querySelector("span").textContent = sub;
  }

  function updateToneLine() {
    var line = document.getElementById("toneLine");
    if (!line) return;
    var symbol = selected().symbol;
    if (!ascii(symbol)) line.textContent = "这一格还空着。";
    else {
      try { line.textContent = toneNames(symbol).join("　"); }
      catch (err) { line.textContent = "这个记号还读不了。可以写成 Cmaj7、Dm7、E7b9、Bm7b5 这种。"; }
    }
  }

  function doAction(action) {
    var piece = excerpt();
    if (action === "play") return playExcerpt();
    if (action === "add-bar") {
      piece.bars.splice(state.bar + 1, 0, [blank()]);
      state.bar += 1;
      state.chord = 0;
    } else if (action === "remove-bar") {
      if (piece.bars.length === 1) piece.bars[0] = [blank()];
      else piece.bars.splice(state.bar, 1);
      keepSelection();
    } else if (action === "add-chord") {
      piece.bars[state.bar].push(blank());
      state.chord = piece.bars[state.bar].length - 1;
    } else if (action === "remove-chord") {
      var bar = piece.bars[state.bar];
      if (bar.length === 1) bar[0] = blank();
      else bar.splice(state.chord, 1);
      keepSelection();
    } else if (action === "add-excerpt") {
      var created = {
        id: "mine-" + Date.now(),
        name: "我加的",
        note: "",
        custom: true,
        bars: [[blank()], [blank()], [blank()], [blank()]]
      };
      song().excerpts.push(created);
      state.excerpt = created.id;
      state.bar = 0;
      state.chord = 0;
    } else if (action === "remove-excerpt") {
      if (!piece.custom) return;
      var current = song();
      current.excerpts = current.excerpts.filter(function (item) { return item.id !== piece.id; });
      if (!current.excerpts.length) current.excerpts.push({ id: "mine", name: "我加的", note: "", custom: true, bars: [[blank()]] });
      state.excerpt = current.excerpts[0].id;
      state.bar = 0;
      state.chord = 0;
    } else if (action === "add-song") {
      var mine = {
        id: "song-" + Date.now(),
        title: "我加的",
        composer: "",
        frame: "C",
        sourceKey: "",
        caveat: "",
        sources: [],
        custom: true,
        excerpts: [{ id: "mine", name: "我加的", note: "", custom: true, bars: [[blank()], [blank()], [blank()], [blank()]] }]
      };
      model.push(mine);
      state.song = mine.id;
      state.excerpt = "mine";
      state.bar = 0;
      state.chord = 0;
    } else if (action === "remove-song") {
      if (!song().custom) return;
      model = model.filter(function (item) { return item.id !== state.song; });
      if (!model.length) model = clone(DEFAULTS);
      state.song = model[0].id;
      state.excerpt = model[0].excerpts[0].id;
      state.bar = 0;
      state.chord = 0;
    } else if (action === "export") return exportFile();
    else if (action === "import") {
      document.getElementById("importFile").click();
      return;
    } else if (action === "restore") {
      if (!window.confirm("恢复核对过的原谱？你改过的会清掉。要留一份，先导出。")) return;
      localStorage.removeItem(STORE);
      model = clone(DEFAULTS);
      state.song = "misty";
      state.excerpt = "open";
      state.bar = 0;
      state.chord = 0;
      render();
      setStatus("已经回到核对过的原谱。");
      return;
    } else return;
    save();
    render();
  }

  function playExcerpt() {
    var symbols = [];
    var bad = "";
    excerpt().bars.forEach(function (bar) {
      var parts = [];
      bar.forEach(function (item) {
        var symbol = ascii(item.symbol);
        if (!symbol || bad) return;
        try { ChordVoice.parseSymbol(symbol); }
        catch (err) { bad = pretty(symbol); return; }
        parts.push(symbol);
      });
      if (parts.length) symbols.push(parts.join("+"));
    });
    if (bad) {
      setStatus("还读不了「" + bad + "」。先改成谱上能认的记号。");
      return;
    }
    if (!symbols.length) {
      setStatus("这一段还没有和弦。");
      return;
    }
    LoopPlay.play(symbols, document.getElementById("loopStatus"));
  }

  function exportFile() {
    var blob = new Blob([JSON.stringify({ songs: model }, null, 2)], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "jazzy-charts.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStatus("已经导出。导入时选这份文件。");
  }

  function readImport(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || ""));
        var songs = data && data.songs ? data.songs : data;
        if (!Array.isArray(songs) || !songs.length) throw new Error("empty");
        model = normalizeSongs(songs);
        state.song = model[0].id;
        state.excerpt = model[0].excerpts[0].id;
        state.bar = 0;
        state.chord = 0;
        save();
        render();
        setStatus("已经读进来了。");
      } catch (err) {
        setStatus("这份文件读不了。");
      }
    };
    reader.readAsText(file);
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      model = load() || clone(DEFAULTS);
      var stage = document.getElementById("stage");
      stage.addEventListener("click", onClick);
      stage.addEventListener("input", onInput);
      stage.addEventListener("change", onChange);
      render();
    });
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { DEFAULTS: DEFAULTS, toneNames: toneNames, ascii: ascii, pretty: pretty };
  }
})();
