// Lock In study check-in. Plain JS, data lives in this browser's localStorage.
(function () {
  "use strict";

  var KEY = "lockin-checkin-v1";
  var DISTRACTIONS = ["TikTok", "Instagram", "Texts", "Tired", "Nothing", "Other"];
  var DEFAULT_GOAL = 60;
  // Pushup break every 20 minutes of a session. Add ?demo to the URL for every 30 seconds (for the presentation).
  var DEMO = /[?&]demo\b/.test(location.search);
  var PUSHUP_EVERY = DEMO ? 30 : 20 * 60;
  var PUSHUPS_PER_SET = 5;

  // state: goal (min), sessions [], active {start, acked, pushups} or null, pending {start,end,seconds,pushups} or null
  var state = { goal: DEFAULT_GOAL, sessions: [], active: null, pending: null };
  var storageOk = true;
  var tick = null;
  var chosen = null;

  function $(id) { return document.getElementById(id); }

  // ---------- Storage (all reads/writes wrapped in try/catch) ----------
  function isNum(n) { return typeof n === "number" && isFinite(n); }

  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { storageOk = false; return; }
    if (!raw) return;
    try {
      var d = JSON.parse(raw);
      if (isNum(d.goal) && d.goal >= 1 && d.goal <= 1440) state.goal = Math.round(d.goal);
      if (Array.isArray(d.sessions)) {
        state.sessions = d.sessions.filter(function (s) {
          return s && isNum(s.start) && isNum(s.end) && isNum(s.seconds) && s.seconds >= 0;
        }).map(function (s) {
          return {
            start: s.start, end: s.end, seconds: s.seconds,
            distraction: DISTRACTIONS.indexOf(s.distraction) >= 0 ? s.distraction : "Other",
            note: typeof s.note === "string" ? s.note.slice(0, 140) : "",
            pushups: isNum(s.pushups) && s.pushups >= 0 ? Math.round(s.pushups) : 0
          };
        });
      }
      if (d.active && isNum(d.active.start)) {
        state.active = {
          start: d.active.start,
          acked: isNum(d.active.acked) ? d.active.acked : 0,
          pushups: isNum(d.active.pushups) ? d.active.pushups : 0
        };
      }
      if (d.pending && isNum(d.pending.start) && isNum(d.pending.end) && isNum(d.pending.seconds)) {
        state.pending = {
          start: d.pending.start, end: d.pending.end, seconds: d.pending.seconds,
          pushups: isNum(d.pending.pushups) ? d.pending.pushups : 0
        };
      }
    } catch (e) { /* corrupt data: start fresh, leave the stored value alone until next save */ }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { storageOk = false; return false; }
  }

  // ---------- Dates ----------
  function dayKey(ms) {
    var d = new Date(ms);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function daysAgo(n) {
    var d = new Date();
    d.setHours(12, 0, 0, 0); // noon avoids DST edge cases
    d.setDate(d.getDate() - n);
    return d;
  }

  function secondsByDay() {
    var map = {};
    state.sessions.forEach(function (s) {
      var k = dayKey(s.start);
      map[k] = (map[k] || 0) + s.seconds;
    });
    return map;
  }

  // ---------- Timer ----------
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ":" + pad(m) : pad(m)) + ":" + pad(s);
  }

  function paintTimer() {
    if (!state.active) return;
    var elapsed = (Date.now() - state.active.start) / 1000;
    $("timer").textContent = fmt(elapsed);
    var due = Math.floor(elapsed / PUSHUP_EVERY);
    if (due > state.active.acked && $("pushup-modal").classList.contains("hidden")) openPushups();
    var left = PUSHUP_EVERY - (elapsed % PUSHUP_EVERY);
    $("pushup-next").textContent = "Next pushup break in " + fmt(left);
  }

  // ---------- Pushup breaks ----------
  var audio = null;
  function primeAudio() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !audio) audio = new AC();
      if (audio && audio.state === "suspended") audio.resume();
    } catch (e) { audio = null; }
  }
  function beep() {
    try {
      if (!audio) return;
      [0, 0.25].forEach(function (t) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = 880; g.gain.value = 0.15;
        o.connect(g); g.connect(audio.destination);
        o.start(audio.currentTime + t); o.stop(audio.currentTime + t + 0.15);
      });
    } catch (e) { /* sound is a bonus */ }
  }
  function openPushups() {
    $("pushup-modal").classList.remove("hidden");
    beep();
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
    $("pushup-done").focus();
  }
  function closePushups(did) {
    if (state.active) {
      var elapsed = (Date.now() - state.active.start) / 1000;
      state.active.acked = Math.floor(elapsed / PUSHUP_EVERY);
      if (did) state.active.pushups += PUSHUPS_PER_SET;
      saveWithNotice();
    }
    $("pushup-modal").classList.add("hidden");
    paintPushupCount();
  }
  function paintPushupCount() {
    var n = state.active ? state.active.pushups : 0;
    $("pushup-session").textContent = state.active ? ("Pushups this session: " + n) : "";
  }

  function paintControls() {
    var btn = $("toggle");
    var running = !!state.active;
    var asking = !!state.pending;
    btn.textContent = running ? "Stop" : "Start";
    btn.className = "btn " + (running ? "stop" : "go");
    btn.disabled = asking;
    btn.style.opacity = asking ? ".5" : "";
    if (!running) $("timer").textContent = asking ? fmt(state.pending.seconds) : "00:00";
    if (!running) { $("pushup-next").textContent = "Every " + (DEMO ? "30 seconds (demo)" : "20 minutes") + " you'll get a 5-pushup break."; $("pushup-modal").classList.add("hidden"); }
    paintPushupCount();
    $("why-card").classList.toggle("hidden", !asking);
    $("reset-timer").classList.toggle("hidden", !running && !asking);
    if (asking) {
      $("why-summary").textContent = "You studied for " + fmt(state.pending.seconds) + ".";
    }
    clearInterval(tick);
    if (running) { paintTimer(); tick = setInterval(paintTimer, 500); }
  }

  function start() {
    if (state.active || state.pending) return;
    $("timer-msg").textContent = "";
    hideMotivation();
    primeAudio();
    state.active = { start: Date.now(), acked: 0, pushups: 0 };
    paintControls();
    saveWithNotice();
  }

  function stop() {
    if (!state.active) return;
    var end = Date.now();
    state.pending = {
      start: state.active.start, end: end,
      seconds: Math.max(0, Math.round((end - state.active.start) / 1000)),
      pushups: state.active.pushups || 0
    };
    state.active = null;
    chosen = null;
    $("note").value = "";
    paintChips();
    paintControls();
    saveWithNotice();
    $("why-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Throw away the current session (running or waiting to be saved) without logging it.
  function resetTimer() {
    if (!state.active && !state.pending) return;
    if (!window.confirm("Reset the timer? This session won't be saved.")) return;
    state.active = null;
    state.pending = null;
    chosen = null;
    $("note").value = "";
    $("pushup-modal").classList.add("hidden");
    $("timer-msg").textContent = "Timer reset.";
    saveWithNotice();
    paintChips();
    paintControls();
    renderDashboard();
  }

  function saveWithNotice() {
    if (!save()) {
      $("timer-msg").textContent = "Heads up: this browser is blocking storage, so your data won't be kept after you close the page.";
    }
  }

  // ---------- Distraction prompt ----------
  function paintChips() {
    var box = $("chips");
    box.textContent = "";
    DISTRACTIONS.forEach(function (name) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = name;
      b.setAttribute("aria-pressed", chosen === name ? "true" : "false");
      b.addEventListener("click", function () {
        chosen = name;
        paintChips();
        $("save").disabled = false;
        $("why-msg").textContent = "";
      });
      box.appendChild(b);
    });
    $("save").disabled = !chosen;
    if (!chosen) $("why-msg").textContent = "Pick one to save.";
  }

  function saveSession() {
    if (!state.pending || !chosen) return;
    state.sessions.push({
      start: state.pending.start, end: state.pending.end, seconds: state.pending.seconds,
      distraction: chosen, note: $("note").value.trim().slice(0, 140),
      pushups: state.pending.pushups || 0
    });
    var saved = state.sessions[state.sessions.length - 1];
    state.pending = null;
    chosen = null;
    saveWithNotice();
    paintControls();
    renderDashboard();
    showMotivation(saved);
  }

  // ---------- Motivation after a session ----------
  var LINES = {
    TikTok: [
      "TikTok will still be there after you finish. Your grades won't wait. Next session, phone face down.",
      "The scroll is built to pull you in. Beat it the way you'd beat a defender: get there first. Open your notes before the app.",
      "One less video next time is one more page done. Small wins add up like reps."
    ],
    Instagram: [
      "Instagram can wait until the work is done. Treat it like a cooldown, not a warmup.",
      "Every check of the feed resets your focus. Next session, try to go one break longer before you look.",
      "You wouldn't check your phone in the middle of a game. Treat study time the same way."
    ],
    Texts: [
      "Texts can wait 20 minutes. Put your phone on Do Not Disturb before you hit Start next time.",
      "Your friends will still be there. Batch your replies on your pushup breaks.",
      "Tell people you're locked in. Most texts don't need an answer right now."
    ],
    Tired: [
      "Being tired is real. Drink water, get some air, and come back for a short session. Even 15 minutes counts.",
      "Recovery matters off the field too. Get good sleep tonight and hit it fresh tomorrow.",
      "Tired brains still learn. Do the easy review stuff now and save the hard problems for when you're fresh."
    ],
    Nothing: [
      "Zero distractions. That's what locked in looks like. Keep stacking sessions like this.",
      "Clean session. Champions are built in the boring reps, and you just put one in.",
      "No distractions logged. Do that again tomorrow and it becomes a habit."
    ],
    Other: [
      "Whatever pulled you away, you still showed up and put time in. Next session, plan for it ahead of time.",
      "Notice what broke your focus and set it up so it can't happen next time.",
      "Every session teaches you something. Use this one to make the next one better."
    ]
  };
  var EMOJI = { TikTok: "📵", Instagram: "📵", Texts: "🔕", Tired: "😴", Nothing: "🔥", Other: "💡" };

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function showMotivation(session) {
    var min = Math.floor(session.seconds / 60);
    var todayMin = Math.floor((secondsByDay()[dayKey(Date.now())] || 0) / 60);
    var left = state.goal - todayMin;
    var title;
    if (session.distraction === "Nothing") title = "Locked in!";
    else if (min >= 45) title = "Big session";
    else if (min >= 20) title = "Solid work";
    else title = "Every minute counts";

    $("motivate-emoji").textContent = EMOJI[session.distraction] || "💪";
    $("motivate-title").textContent = title;
    $("motivate-text").textContent = "You studied " + min + " minute" + (min === 1 ? "" : "s") +
      (session.pushups ? " and did " + session.pushups + " pushups" : "") + ". " +
      pick(LINES[session.distraction] || LINES.Other);
    $("motivate-goal").textContent = left > 0
      ? left + " more minute" + (left === 1 ? "" : "s") + " to hit today's goal."
      : "You hit today's goal of " + state.goal + " minutes. Keep the streak going tomorrow.";
    $("motivate").classList.remove("hidden");
    $("motivate").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideMotivation() { $("motivate").classList.add("hidden"); }

  // ---------- Dashboard ----------
  function renderDashboard() {
    var by = secondsByDay();
    var goalSec = state.goal * 60;
    var todaySec = by[dayKey(Date.now())] || 0;
    var todayMin = Math.floor(todaySec / 60);
    var pct = Math.min(100, Math.round((todaySec / goalSec) * 100));

    $("goal-label").textContent = state.goal;
    $("today-min").textContent = todayMin;
    var bar = $("today-bar");
    bar.firstElementChild.style.width = pct + "%";
    bar.setAttribute("aria-valuenow", String(pct));
    bar.classList.toggle("met", todaySec >= goalSec);

    // Streak: consecutive days hitting the goal. Today only counts once met,
    // but a not-yet-met today doesn't break a streak that ran through yesterday.
    var streak = 0, i = todaySec >= goalSec ? 0 : 1;
    while (i < 3650 && (by[dayKey(daysAgo(i).getTime())] || 0) >= goalSec) { streak++; i++; }
    $("streak").textContent = streak;

    // Last 7 days chart (oldest to newest, today on the right)
    var days = [];
    for (var n = 6; n >= 0; n--) {
      var dt = daysAgo(n);
      days.push({ date: dt, sec: by[dayKey(dt.getTime())] || 0 });
    }
    var maxSec = Math.max(goalSec, Math.max.apply(null, days.map(function (d) { return d.sec; })));
    var week = $("week"), labels = $("week-days"), summary = [];
    week.textContent = ""; labels.textContent = "";
    days.forEach(function (d) {
      var min = Math.floor(d.sec / 60);
      var col = document.createElement("div");
      col.className = "col" + (d.sec >= goalSec ? " hit" : "");
      var v = document.createElement("div"); v.className = "v"; v.textContent = min;
      var fill = document.createElement("div"); fill.className = "fill";
      fill.style.height = "calc((100% - 1.3rem) * " + (d.sec / maxSec).toFixed(3) + ")";
      col.appendChild(v); col.appendChild(fill);
      week.appendChild(col);
      var name = d.date.toLocaleDateString(undefined, { weekday: "short" });
      var l = document.createElement("div"); l.textContent = name.slice(0, 3);
      labels.appendChild(l);
      summary.push(name + " " + min);
    });
    week.setAttribute("aria-label", "Minutes studied, last 7 days: " + summary.join(", "));

    // Top distraction this week (last 7 days, ignoring "Nothing")
    var cutoff = daysAgo(6); cutoff.setHours(0, 0, 0, 0);
    var counts = {};
    state.sessions.forEach(function (s) {
      if (s.start >= cutoff.getTime() && s.distraction !== "Nothing") {
        counts[s.distraction] = (counts[s.distraction] || 0) + 1;
      }
    });
    var top = null;
    Object.keys(counts).forEach(function (k) { if (!top || counts[k] > counts[top]) top = k; });
    $("top-distraction").textContent = top ? top + " (" + counts[top] + ")" : "None yet";

    var weekPushups = 0;
    state.sessions.forEach(function (s) { if (s.start >= cutoff.getTime()) weekPushups += s.pushups || 0; });
    $("week-pushups").textContent = weekPushups;
  }

  // ---------- Goal ----------
  function onGoal() {
    var v = parseInt($("goal").value, 10);
    if (!isFinite(v) || v < 1 || v > 1440) return; // ignore until valid
    state.goal = v;
    saveWithNotice();
    renderDashboard();
  }

  // ---------- Export ----------
  function csvCell(val) {
    var s = String(val == null ? "" : val);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function exportCsv() {
    var msg = $("data-msg");
    if (!state.sessions.length) { msg.textContent = "No sessions to export yet."; return; }
    var rows = [["date", "start_time", "end_time", "minutes", "distraction", "note", "pushups", "daily_goal_minutes"]];
    state.sessions.forEach(function (s) {
      var st = new Date(s.start), en = new Date(s.end);
      rows.push([
        dayKey(s.start),
        pad(st.getHours()) + ":" + pad(st.getMinutes()),
        pad(en.getHours()) + ":" + pad(en.getMinutes()),
        (s.seconds / 60).toFixed(1), s.distraction, s.note, s.pushups || 0, state.goal
      ]);
    });
    var csv = "﻿" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n") + "\r\n";
    try {
      var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "lock-in-study-sessions.csv";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      msg.textContent = "Downloaded " + state.sessions.length + " session" + (state.sessions.length === 1 ? "" : "s") + ".";
    } catch (e) {
      msg.textContent = "Couldn't create the file on this browser.";
    }
  }

  // ---------- Reset ----------
  function resetAll() {
    if (!window.confirm("Delete all your study sessions and reset your goal? This can't be undone.")) return;
    state = { goal: DEFAULT_GOAL, sessions: [], active: null, pending: null };
    chosen = null;
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    $("goal").value = DEFAULT_GOAL;
    $("timer-msg").textContent = "";
    $("data-msg").textContent = "All data cleared.";
    paintChips(); paintControls(); renderDashboard();
  }

  // ---------- Init ----------
  function init() {
    load();
    $("goal").value = state.goal;
    $("toggle").addEventListener("click", function () { state.active ? stop() : start(); });
    $("save").addEventListener("click", saveSession);
    $("reset-timer").addEventListener("click", resetTimer);
    $("motivate-ok").addEventListener("click", hideMotivation);
    $("goal").addEventListener("change", onGoal);
    $("goal").addEventListener("input", onGoal);
    $("export").addEventListener("click", exportCsv);
    $("reset").addEventListener("click", resetAll);
    $("pushup-done").addEventListener("click", function () { closePushups(true); });
    $("pushup-skip").addEventListener("click", function () { closePushups(false); });
    document.addEventListener("pointerdown", primeAudio, { once: true });
    paintChips();
    paintControls();
    renderDashboard();
    if (!storageOk) {
      $("timer-msg").textContent = "Heads up: this browser is blocking storage, so your data won't be kept after you close the page.";
    }
    setInterval(renderDashboard, 60000); // roll over at midnight
  }

  init();
})();
