// Movement break exercises. Seconds = how long the break timer runs.
const MOVES = [
  { name: "20 pushups", how: "Chest to the floor, full lockout at the top. Break them into sets if you need to.", seconds: 90 },
  { name: "Wall sit", how: "Back flat on the wall, knees at 90 degrees. Hold the full timer.", seconds: 60 },
  { name: "Plank", how: "Forearms down, straight line from head to heels. Squeeze your glutes.", seconds: 60 },
  { name: "Ball juggling", how: "Juggle a ball (or a rolled-up pair of socks). Restart your count every time it drops and try to beat your record.", seconds: 120 },
  { name: "30 bodyweight squats", how: "Hips back, chest up, thighs to parallel.", seconds: 90 },
  { name: "Walking lunges", how: "10 per leg down the hallway and back. Knee taps the floor softly.", seconds: 90 },
  { name: "High knees", how: "Drive your knees to hip height and stay on the balls of your feet.", seconds: 45 },
  { name: "Hip flexor and hamstring stretch", how: "30 seconds each side for each stretch. Breathe slowly.", seconds: 120 },
  { name: "Burpees", how: "As many clean reps as you can before the timer ends.", seconds: 60 },
  { name: "Calf raises", how: "Slow up, pause at the top, slow down. Use a stair edge if you have one.", seconds: 60 },
  { name: "Glute bridges", how: "Lie on your back, feet flat, drive your hips up and squeeze at the top.", seconds: 60 },
  { name: "Walk outside", how: "Leave the phone where it is. Walk around the block and come back.", seconds: 180 }
];

function pickMove(exclude) {
  const pool = MOVES.filter(m => m.name !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

// A short beep when a timer finishes (no sound files needed)
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach(t => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.25, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.25);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.3);
    });
  } catch (e) { /* no audio */ }
}

function fmtClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

// Runs a countdown into an element. Returns a stop function.
function runCountdown(seconds, onTick, onDone) {
  const endsAt = Date.now() + seconds * 1000;
  let stopped = false;
  function tick() {
    if (stopped) return;
    const left = (endsAt - Date.now()) / 1000;
    onTick(left, seconds);
    if (left <= 0) { stopped = true; beep(); onDone(); return; }
    setTimeout(tick, 250);
  }
  tick();
  return () => { stopped = true; };
}
