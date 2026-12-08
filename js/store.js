// Shared data for Lock In. Everything is saved in this browser (localStorage).
const Store = (() => {
  const KEY = "lockin-v1";
  const DEFAULTS = {
    settings: { weeklyGoalHours: 7, screenTarget: 5, pickupTarget: 100 },
    sessions: [],  // {id, start, end, plannedMin, focusedMin, subject, completed, tabLeaves, pickups}
    quizzes: [],   // {date, correct, total, topics: {topic: [right, total]}}
    checkins: [],  // {date: "YYYY-MM-DD", screenHours, pickups}
    active: null   // the running focus session, if any
  };

  let memory = null; // fallback if storage is blocked

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const data = JSON.parse(raw);
      return { ...structuredClone(DEFAULTS), ...data,
               settings: { ...DEFAULTS.settings, ...(data.settings || {}) } };
    } catch (e) {
      return memory || structuredClone(DEFAULTS);
    }
  }

  function save(data) {
    memory = data;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage blocked */ }
  }

  function update(fn) {
    const data = load();
    fn(data);
    save(data);
    return data;
  }

  // ---------- dates ----------
  function dayKey(d) {
    const x = new Date(d);
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    return `${x.getFullYear()}-${m}-${day}`;
  }
  // Week starts Monday
  function weekStart(d = new Date()) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    const diff = (x.getDay() + 6) % 7;
    x.setDate(x.getDate() - diff);
    return x;
  }

  function weekMinutes(data, ref = new Date()) {
    const start = weekStart(ref).getTime();
    const end = start + 7 * 86400000;
    return data.sessions
      .filter(s => s.start >= start && s.start < end)
      .reduce((sum, s) => sum + (s.focusedMin || 0), 0);
  }

  // Days in a row (ending today or yesterday) with at least one completed session
  function streak(data) {
    const days = new Set(data.sessions.filter(s => s.completed).map(s => dayKey(s.start)));
    let count = 0;
    const d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (days.has(dayKey(d))) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }

  function fmtMin(min) {
    const h = Math.floor(min / 60);
    const m = Math.round(min % 60);
    if (h === 0) return `${m}m`;
    return `${h}h ${String(m).padStart(2, "0")}m`;
  }

  function toCSV(data) {
    const rows = [["type", "date", "subject_or_detail", "planned_min", "focused_min", "completed", "tab_leaves", "phone_pickups", "screen_hours", "quiz_correct", "quiz_total", "quiz_hints"]];
    data.sessions.forEach(s => rows.push(["session", new Date(s.start).toLocaleString(), s.subject, s.plannedMin, s.focusedMin.toFixed(1), s.completed, s.tabLeaves, s.pickups, "", "", "", ""]));
    data.checkins.forEach(c => rows.push(["phone_checkin", c.date, "", "", "", "", "", c.pickups, c.screenHours, "", "", ""]));
    data.quizzes.forEach(q => rows.push(["quiz", new Date(q.date).toLocaleString(), q.subject || "CS 121", "", "", "", "", "", "", q.correct, q.total, q.hints ?? ""]));
    return rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  }

  return { load, save, update, dayKey, weekStart, weekMinutes, streak, fmtMin, toCSV };
})();
