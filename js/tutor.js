// Lock In AI tutor. PDFs are read in this browser with pdf.js; only the parts that match
// a question are sent to /api/tutor (a Cloudflare Worker using Workers AI, no API key).
(function () {
  "use strict";

  var KEY = "lockin-tutor-docs-v1";
  var PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  var PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  var MAX_PAGES = 300;
  var MAX_CONTEXT = 6000;   // characters of notes sent with each question
  var CHUNK = 1000;

  var docs = [];            // [{name, pages: [text]}]
  var chunks = [];          // [{doc, page, text, terms}]
  var history = [];         // [{role, content}]
  var busy = false;

  function $(id) { return document.getElementById(id); }

  // ---------- Storage ----------
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (Array.isArray(d)) {
        docs = d.filter(function (x) {
          return x && typeof x.name === "string" && Array.isArray(x.pages);
        }).map(function (x) {
          return { name: x.name.slice(0, 120), pages: x.pages.map(function (p) { return String(p); }) };
        });
      }
    } catch (e) { docs = []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(docs)); return true; }
    catch (e) { return false; }
  }

  // ---------- Search the notes ----------
  var STOP = ("the a an and or of to in on for is are was were be been it this that with as at by from " +
    "what how why when which who does do did can could would should i you me my your we our about into " +
    "than then there their them they its explain tell give use using".split(" "));
  function terms(text) {
    return (text.toLowerCase().match(/[a-z0-9][a-z0-9'-]{1,}/g) || []).filter(function (w) {
      return STOP.indexOf(w) < 0;
    });
  }
  function rebuild() {
    chunks = [];
    docs.forEach(function (d) {
      d.pages.forEach(function (text, i) {
        for (var at = 0; at < text.length; at += CHUNK) {
          var t = text.slice(at, at + CHUNK + 150); // small overlap
          if (t.trim().length < 20) continue;
          var tf = {};
          terms(t).forEach(function (w) { tf[w] = (tf[w] || 0) + 1; });
          chunks.push({ doc: d.name, page: i + 1, text: t, tf: tf });
        }
      });
    });
  }
  function bestMaterial(question) {
    if (!chunks.length) return "";
    var q = terms(question);
    var n = chunks.length;
    var df = {};
    q.forEach(function (w) {
      if (df[w] !== undefined) return;
      df[w] = 0;
      chunks.forEach(function (c) { if (c.tf[w]) df[w]++; });
    });
    var scored = chunks.map(function (c, idx) {
      var score = 0;
      q.forEach(function (w) {
        if (!c.tf[w]) return;
        score += (1 + Math.log(c.tf[w])) * Math.log(1 + n / df[w]);
      });
      return { c: c, score: score, idx: idx };
    });
    scored.sort(function (a, b) { return b.score - a.score || a.idx - b.idx; });
    // No word matches (e.g. "summarize this"): fall back to the start of the notes.
    if (!scored[0].score) scored.sort(function (a, b) { return a.idx - b.idx; });
    var out = "", used = 0;
    for (var i = 0; i < scored.length && used < MAX_CONTEXT; i++) {
      if (scored[0].score && !scored[i].score) break;
      var c = scored[i].c;
      var piece = "[" + c.doc + ", page " + c.page + "]\n" + c.text.trim() + "\n\n";
      out += piece.slice(0, MAX_CONTEXT - used);
      used += piece.length;
    }
    return out;
  }

  // ---------- PDF reading ----------
  var pdfReady = null;
  function loadPdfJs() {
    if (pdfReady) return pdfReady;
    pdfReady = new Promise(function (resolve, reject) {
      if (window.pdfjsLib) return resolve(window.pdfjsLib);
      var s = document.createElement("script");
      s.src = PDFJS;
      s.onload = function () {
        if (!window.pdfjsLib) return reject(new Error("pdf.js missing"));
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { pdfReady = null; reject(new Error("pdf.js failed to load")); };
      document.head.appendChild(s);
    });
    return pdfReady;
  }
  function readPdf(file) {
    return loadPdfJs().then(function (lib) {
      return file.arrayBuffer().then(function (buf) {
        return lib.getDocument({ data: buf }).promise;
      }).then(function (pdf) {
        var total = Math.min(pdf.numPages, MAX_PAGES);
        var pages = [];
        var chain = Promise.resolve();
        for (var i = 1; i <= total; i++) {
          (function (n) {
            chain = chain.then(function () {
              $("pdf-msg").textContent = "Reading " + file.name + ": page " + n + " of " + total + "...";
              return pdf.getPage(n).then(function (page) { return page.getTextContent(); })
                .then(function (tc) {
                  pages.push(tc.items.map(function (it) { return it.str; }).join(" ").replace(/\s+/g, " ").trim());
                });
            });
          })(i);
        }
        return chain.then(function () { return { pages: pages, cut: pdf.numPages > MAX_PAGES }; });
      });
    });
  }
  function onFiles(e) {
    var files = Array.prototype.slice.call(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    var chain = Promise.resolve();
    files.forEach(function (file) {
      chain = chain.then(function () {
        if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") {
          $("pdf-msg").textContent = file.name + " isn't a PDF.";
          return;
        }
        return readPdf(file).then(function (res) {
          var words = res.pages.join(" ").trim();
          if (!words) {
            $("pdf-msg").textContent = file.name + " has no text I can read (it may be scanned images).";
            return;
          }
          docs = docs.filter(function (d) { return d.name !== file.name; });
          docs.push({ name: file.name, pages: res.pages });
          rebuild();
          var kept = save();
          $("pdf-msg").textContent = "Added " + file.name + " (" + res.pages.length + " pages" +
            (res.cut ? ", first " + MAX_PAGES + " only" : "") + ")." +
            (kept ? "" : " It's too big to keep after you close the page, so it's loaded for this visit only.");
          paintDocs();
        });
      }).catch(function () {
        $("pdf-msg").textContent = "Couldn't read " + file.name + ". Check your connection and try again.";
      });
    });
  }
  function paintDocs() {
    var ul = $("docs");
    ul.textContent = "";
    docs.forEach(function (d) {
      var li = document.createElement("li");
      var name = document.createElement("span");
      name.textContent = d.name + " · " + d.pages.length + " pages";
      var rm = document.createElement("button");
      rm.type = "button"; rm.className = "link-btn"; rm.textContent = "Remove";
      rm.setAttribute("aria-label", "Remove " + d.name);
      rm.addEventListener("click", function () {
        docs = docs.filter(function (x) { return x !== d; });
        rebuild(); save(); paintDocs();
        $("pdf-msg").textContent = "Removed " + d.name + ".";
      });
      li.appendChild(name); li.appendChild(rm);
      ul.appendChild(li);
    });
    $("docs-empty").classList.toggle("hidden", docs.length > 0);
  }

  // ---------- Chat ----------
  function bubble(role, text) {
    var div = document.createElement("div");
    div.className = "bubble " + role;
    div.textContent = text;
    $("chat").appendChild(div);
    div.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return div;
  }
  function ask(e) {
    e.preventDefault();
    if (busy) return;
    var q = $("q").value.trim();
    if (!q) { $("q").focus(); return; }
    busy = true;
    $("ask-btn").disabled = true;
    bubble("me", q);
    $("q").value = "";
    var wait = bubble("bot wait", "Thinking...");
    fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q, material: bestMaterial(q), history: history.slice(-4) })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; });
    }).then(function (res) {
      var answer = res.ok && res.d.answer ? res.d.answer : (res.d.error || "The tutor isn't available right now. Try again in a minute.");
      wait.className = "bubble bot" + (res.ok ? "" : " err");
      wait.textContent = answer;
      if (res.ok) {
        history.push({ role: "user", content: q }, { role: "assistant", content: answer });
        history = history.slice(-8);
      }
    }).catch(function () {
      wait.className = "bubble bot err";
      wait.textContent = "Couldn't reach the tutor. Check your connection.";
    }).then(function () {
      busy = false;
      $("ask-btn").disabled = false;
    });
  }
  function clearChat() {
    history = [];
    $("chat").textContent = "";
  }

  // ---------- Init ----------
  load();
  rebuild();
  paintDocs();
  $("pdf").addEventListener("change", onFiles);
  $("ask").addEventListener("submit", ask);
  $("q").addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(e); }
  });
  $("clear-chat").addEventListener("click", clearChat);
})();
