/* ========================================
   FitFi – App Logic
   ======================================== */

// ---- State ----
let currentTab = 'home';
let waterLevel = 1.8;
let currentPlanType = 'gym';
let workoutTimerInterval = null;
let workoutSeconds = 42;

// ---- Tab Navigation ----
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.remove('active');
    n.querySelector('.material-symbols-outlined').style.fontVariationSettings = "'FILL' 0";
  });
  const panel = document.getElementById('tab-' + tab);
  const navBtn = document.getElementById('nav-' + tab);
  if (panel) { panel.classList.add('active'); panel.style.animation = 'none'; panel.offsetHeight; panel.style.animation = ''; }
  if (navBtn) { navBtn.classList.add('active'); navBtn.querySelector('.material-symbols-outlined').style.fontVariationSettings = "'FILL' 1"; }
  document.getElementById('mainContent').scrollTop = 0;
  closeAllSubScreens();
}

// ---- Toast Notification ----
function toast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.style.display = 'block'; t.style.animation = 'fadeSlideIn 0.3s ease-out';
  setTimeout(() => { t.style.display = 'none'; }, 2000);
}
function showNotification() { toast('No new notifications'); }

// ---- Water Tracker ----
function addWater() {
  waterLevel = Math.min(2.5, +(waterLevel + 0.2).toFixed(1));
  document.getElementById('waterVal').textContent = waterLevel.toFixed(1);
  toast('💧 Water: ' + waterLevel.toFixed(1) + 'L');
}

// ---- Heart Rate Simulation ----
setInterval(() => {
  const el = document.getElementById('heartRateVal');
  if (el) el.textContent = 68 + Math.floor(Math.random() * 12);
}, 3000);

// ---- Sub-Screen Management ----
function closeAllSubScreens() {
  document.querySelectorAll('.sub-screen').forEach(s => s.classList.remove('active'));
  document.getElementById('topBar').style.display = '';
  document.getElementById('bottomNav').style.display = '';
}

function openSubScreen(id, type) {
  closeAllSubScreens();
  if (type) currentPlanType = type;
  const el = document.getElementById(id);
  if (!el) return;
  // Build content dynamically
  if (id === 'sub-body-scan') buildBodyScan(el);
  else if (id === 'sub-ai-analysis') buildAIAnalysis(el);
  else if (id === 'sub-goal-select') buildGoalSelect(el);
  else if (id === 'sub-gym-plan') buildGymPlan(el);
  else if (id === 'sub-workout-session') buildWorkoutSession(el);
  el.classList.add('active');
  document.getElementById('topBar').style.display = 'none';
  document.getElementById('bottomNav').style.display = 'none';
}

// ---- Therapy Exercise Sub-screen ----
const therapyData = {
  head: { title: 'Head Pain Relief', exercises: [
    { name: 'Temple Massage', time: '2:00', desc: 'Gently rub your temples in a circular motion.', icon: 'play_circle' },
    { name: 'Neck Stretch', time: '10 REPS', desc: 'Slowly tilt your head to each side.', icon: 'repeat' },
    { name: 'Dark Room Rest', time: '5:00', desc: 'Close your eyes in a quiet, dark environment.', icon: 'dark_mode' },
    { name: 'Deep Breathing', time: '3:00', desc: 'Inhale 4s, hold 4s, exhale 6s.', icon: 'airwave' },
    { name: 'Eye Palming', time: '2:00', desc: 'Cover closed eyes with warm palms.', icon: 'visibility_off' },
    { name: 'Jaw Release', time: '1:30', desc: 'Open mouth wide, hold, release tension.', icon: 'mood' }
  ]},
  neck: { title: 'Neck Pain Exercises', exercises: [
    { name: 'Chin Tucks', time: '15 REPS', desc: 'Pull chin back creating a double chin.', icon: 'person' },
    { name: 'Neck Rotation', time: '10 REPS', desc: 'Slowly rotate head in full circles.', icon: 'sync' },
    { name: 'Shoulder Shrugs', time: '12 REPS', desc: 'Raise shoulders to ears, hold, release.', icon: 'unfold_more' },
    { name: 'Side Bend Stretch', time: '2:00', desc: 'Tilt head to shoulder, hold each side.', icon: 'swap_horiz' },
    { name: 'Levator Stretch', time: '1:30', desc: 'Look down at armpit, gentle stretch.', icon: 'trending_down' },
    { name: 'Isometric Hold', time: '30 SEC', desc: 'Push head against hand resistance.', icon: 'fitness_center' },
    { name: 'Upper Trap Release', time: '2:00', desc: 'Apply pressure to tight trap muscles.', icon: 'touch_app' },
    { name: 'Cat-Cow Stretch', time: '10 REPS', desc: 'Alternate arching and rounding spine.', icon: 'pets' }
  ]},
  back: { title: 'Back Pain Relief', exercises: [
    { name: 'Cat-Cow Stretch', time: '10 REPS', desc: 'Alternate arching and rounding spine.', icon: 'pets' },
    { name: 'Child\'s Pose', time: '2:00', desc: 'Sit back on heels, arms extended forward.', icon: 'self_improvement' },
    { name: 'Pelvic Tilts', time: '15 REPS', desc: 'Flatten lower back against floor.', icon: 'swap_vert' },
    { name: 'Knee-to-Chest', time: '10 REPS', desc: 'Pull one knee to chest, alternate.', icon: 'accessibility' },
    { name: 'Bridge Hold', time: '30 SEC', desc: 'Lift hips, squeeze glutes at top.', icon: 'landscape' },
    { name: 'Spinal Twist', time: '1:30', desc: 'Lie flat, cross knee over body.', icon: 'rotate_left' }
  ]},
  knee: { title: 'Knee / Leg Pain Relief', exercises: [
    { name: 'Quad Stretch', time: '1:30', desc: 'Stand, pull heel to glute each side.', icon: 'directions_walk' },
    { name: 'Hamstring Curl', time: '12 REPS', desc: 'Stand and curl heel to glute.', icon: 'fitness_center' },
    { name: 'Calf Raises', time: '15 REPS', desc: 'Rise onto toes, slowly lower.', icon: 'trending_up' },
    { name: 'Wall Sit', time: '45 SEC', desc: 'Back against wall, knees at 90°.', icon: 'weekend' },
    { name: 'Leg Extensions', time: '12 REPS', desc: 'Seated, extend one leg straight.', icon: 'straighten' },
    { name: 'Ankle Circles', time: '10 REPS', desc: 'Rotate ankles in both directions.', icon: 'sync' }
  ]},
  full: { title: 'Full Body Decompression', exercises: [
    { name: 'Full Body Stretch', time: '2:00', desc: 'Reach arms overhead, extend fully.', icon: 'accessibility_new' },
    { name: 'Spinal Decompression', time: '1:30', desc: 'Hang from bar or doorframe.', icon: 'expand' },
    { name: 'Hip Flexor Stretch', time: '1:30', desc: 'Lunge position, push hips forward.', icon: 'directions_run' },
    { name: 'Shoulder Rolls', time: '10 REPS', desc: 'Roll shoulders forward and back.', icon: 'sync' },
    { name: 'Deep Squat Hold', time: '45 SEC', desc: 'Deep squat, elbows push knees out.', icon: 'download' },
    { name: 'Foam Roll Back', time: '2:00', desc: 'Roll upper back on foam roller.', icon: 'straighten' },
    { name: 'Pigeon Pose', time: '1:30', desc: 'Open hip stretch each side.', icon: 'self_improvement' },
    { name: 'Savasana', time: '3:00', desc: 'Lie flat, full body relaxation.', icon: 'hotel' }
  ]}
};

function openTherapyExercises(type) {
  const data = therapyData[type];
  if (!data) return;
  const el = document.getElementById('sub-therapy-exercises');
  let html = `<div style="padding:60px 0 100px">
    <header style="position:fixed;top:0;left:0;right:0;z-index:100;height:60px;display:flex;align-items:center;padding:0 20px;background:rgba(14,14,14,0.85);backdrop-filter:blur(20px)">
      <button onclick="closeAllSubScreens()" style="color:var(--accent);margin-right:16px;padding:8px;border-radius:50%;transition:background 0.2s" onmouseenter="this.style.background='var(--surface-container-highest)'" onmouseleave="this.style.background='transparent'"><span class="material-symbols-outlined">arrow_back</span></button>
      <h1 class="font-headline" style="font-size:18px;font-weight:700">${data.title}</h1>
    </header>
    <div style="padding:0 20px">
      <div style="position:relative;overflow:hidden;border-radius:16px;padding:28px;background:var(--surface-container-low);border:1px solid rgba(73,72,71,0.1);margin-bottom:28px">
        <div style="position:absolute;top:-96px;right:-96px;width:256px;height:256px;background:rgba(202,253,0,0.1);border-radius:50%;filter:blur(100px)"></div>
        <div style="position:relative;z-index:1">
          <span class="text-accent font-headline" style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;display:block;margin-bottom:4px">Current Routine</span>
          <h2 class="font-headline" style="font-size:30px;font-weight:700;margin-bottom:14px">Daily Decompression</h2>
          <div style="display:flex;gap:12px">
            <div style="display:flex;align-items:center;gap:6px;background:var(--surface-container-highest);padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;color:var(--on-surface-variant)"><span class="material-symbols-outlined" style="font-size:14px">schedule</span> 15 MIN</div>
            <div style="display:flex;align-items:center;gap:6px;background:var(--surface-container-highest);padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;color:var(--on-surface-variant)"><span class="material-symbols-outlined" style="font-size:14px">bolt</span> LOW INTENSITY</div>
          </div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px">`;
  data.exercises.forEach(ex => {
    html += `<div class="glass-card exercise-item" style="padding:16px;border-radius:16px;display:flex;align-items:center;gap:16px">
      <div style="width:72px;height:72px;flex-shrink:0;border-radius:12px;background:var(--surface-container-highest);display:flex;align-items:center;justify-content:center;position:relative"><span class="material-symbols-outlined text-accent" style="font-size:32px">${ex.icon}</span></div>
      <div style="flex:1;min-width:0">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4px">
          <h3 class="font-headline" style="font-size:15px;font-weight:700">${ex.name}</h3>
          <span class="text-accent" style="font-size:11px;font-weight:700;font-family:monospace;flex-shrink:0">${ex.time}</span>
        </div>
        <p class="text-muted" style="font-size:12px;line-height:1.5">${ex.desc}</p>
      </div>
    </div>`;
  });
  html += `</div>
      <div style="margin-top:32px"><button class="btn-primary neon-glow" onclick="openSubScreen('sub-workout-session')" style="width:100%;font-size:16px;padding:18px">START SESSION</button>
      <p class="text-muted" style="text-align:center;font-size:10px;margin-top:16px;letter-spacing:2px;text-transform:uppercase;opacity:0.6">Ensure you are in a safe position before beginning</p></div>
    </div></div>`;
  el.innerHTML = html;
  el.classList.add('active');
  document.getElementById('topBar').style.display = 'none';
  document.getElementById('bottomNav').style.display = 'none';
}

// ---- Body Scan Sub-screen ----
function buildBodyScan(el) {
  el.innerHTML = `<div style="position:relative;height:100%;background:#0a0a0a;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:40px 20px">
    <div style="position:fixed;inset:0;z-index:0"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuANcJiUBO6IOEW9kpPf6lrPCdNLW8uxK-2aCELfn0u4IFwYxYLE2JH5W-0HV-AeSrWMc2-h4DklrS1z0h8awQJ3cWNoogT5nnnlBNrj2TyeE_Ob11vRyMVWQXSDnbk09wlAU1i1DF5xbDcXQoO0DNNPf9LGu8azqZ_7xQMMT0UofNeKHI1gcMXR5K3oGhM08-MO1mOAYl-LLijjOn65gO7bgyLs485lnPqb_bKu-6Dglr3gT8RFobCWsPP5i9CMRLfKEn1cefh90-M" style="width:100%;height:100%;object-fit:cover;opacity:0.5;filter:grayscale(1) blur(2px)"/><div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(14,14,14,0.8),transparent,rgba(14,14,14,0.9))"></div></div>
    <div style="position:relative;z-index:10;width:100%;display:flex;justify-content:space-between;align-items:flex-start">
      <button onclick="closeAllSubScreens()" style="width:48px;height:48px;border-radius:50%;background:rgba(32,31,31,0.4);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center"><span class="material-symbols-outlined">close</span></button>
      <div style="text-align:center"><h1 class="font-headline" style="font-size:22px;font-weight:900;letter-spacing:-0.5px;color:var(--primary)">AI BIOSCAN</h1><span style="font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--secondary);font-weight:700">System Active</span></div>
      <button style="width:48px;height:48px;border-radius:50%;background:rgba(32,31,31,0.4);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center"><span class="material-symbols-outlined">flash_on</span></button>
    </div>
    <div style="position:relative;z-index:10;flex:1;width:100%;max-width:300px;display:flex;align-items:center;justify-content:center;margin:24px 0">
      <svg style="opacity:0.8" fill="none" height="400" viewBox="0 0 100 200" width="220"><path class="body-guide" d="M50 10C53 10 55 12 55 15C55 18 53 20 50 20C47 20 45 18 45 15C45 12 47 10 50 10ZM50 25C65 25 70 35 70 50L75 90C75 95 72 98 68 98H60V140L65 190H55V150H45V190H35V140H40V98H32C28 98 25 95 25 90L30 50C30 35 35 25 50 25Z" stroke="#2ff801" stroke-linecap="round" stroke-width="0.5"/></svg>
      <div style="position:absolute;top:0;left:0;width:48px;height:48px;border-top:2px solid rgba(243,255,202,0.4);border-left:2px solid rgba(243,255,202,0.4);border-radius:8px 0 0 0"></div>
      <div style="position:absolute;top:0;right:0;width:48px;height:48px;border-top:2px solid rgba(243,255,202,0.4);border-right:2px solid rgba(243,255,202,0.4);border-radius:0 8px 0 0"></div>
      <div style="position:absolute;bottom:0;left:0;width:48px;height:48px;border-bottom:2px solid rgba(243,255,202,0.4);border-left:2px solid rgba(243,255,202,0.4);border-radius:0 0 0 8px"></div>
      <div style="position:absolute;bottom:0;right:0;width:48px;height:48px;border-bottom:2px solid rgba(243,255,202,0.4);border-right:2px solid rgba(243,255,202,0.4);border-radius:0 0 8px 0"></div>
      <div class="scanning-frame" style="position:absolute;inset:0"></div>
    </div>
    <div style="position:relative;z-index:10;width:100%;display:flex;flex-direction:column;align-items:center;gap:20px;padding-bottom:20px">
      <div style="text-align:center"><p class="font-headline" style="font-size:16px;font-weight:500;margin-bottom:4px">Stand straight for accurate scan</p><p class="text-muted" style="font-size:10px;text-transform:uppercase;letter-spacing:2px">Full body visible in frame</p></div>
      <button onclick="openSubScreen('sub-ai-analysis')" style="width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--primary-container));padding:2px;box-shadow:0 0 30px rgba(204,255,0,0.3);animation:pulse-ring 2s infinite;transition:transform 0.2s" onmousedown="this.style.transform='scale(0.9)'" onmouseup="this.style.transform='scale(1)'"><div style="width:100%;height:100%;border-radius:50%;border:2px solid rgba(81,103,0,0.3);display:flex;align-items:center;justify-content:center"><span class="material-symbols-outlined" style="color:var(--on-primary);font-size:30px;font-variation-settings:'FILL' 1">scan</span></div></button>
    </div>
  </div>`;
}

// ---- AI Analysis Sub-screen ----
function buildAIAnalysis(el) {
  el.innerHTML = `<div style="position:relative;height:100%;background:#0a0a0a;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;overflow:hidden">
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
      <div style="position:absolute;width:85%;height:85%;border:2px solid rgba(47,248,1,0.1);border-radius:50%;animation:spin-slow 10s linear infinite"></div>
      <div style="position:absolute;width:100%;height:100%;border:1px solid rgba(47,248,1,0.05);border-radius:50%;animation:spin-reverse 15s linear infinite"></div>
      <div style="position:absolute;width:65%;height:65%;border:0.5px dashed rgba(47,248,1,0.2);border-radius:50%;animation:spin-slow 8s linear infinite"></div>
    </div>
    <div class="scanning-frame" style="position:relative;width:100%;max-width:350px;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden;margin-bottom:40px">
      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLbtPqXLkzL-X7cW-X__BBXIbtm6dStALOtM7z7hJ4GZo6NxvEUH0hu1MWcup_ctSI7lhEU73YzwmhYTkD15xCO9y2wP88TbuYTPYo_BqX4q0DQCcFpsa0_ZHZsnoh1rq0Y6T3wCqgzI46AUzeCo-kyOgSrzxMRfWovjEatq-5QJagzVtXOCUPXv2PlWn_ozqQ7PUBZr_lTpvp_dvNMW7tVbXqGiwfX-tai76OSs77AWg3l9xjiP-hPRxqEl0-NVqyTHRh8x-2mRY" style="height:85%;object-fit:contain;opacity:0.6;filter:grayscale(1)"/>
      <div style="position:absolute;top:40px;left:20px;background:rgba(26,25,25,0.6);backdrop-filter:blur(10px);padding:6px 12px;border-radius:4px;border-left:2px solid var(--secondary)"><p style="font-size:9px;color:var(--secondary);letter-spacing:2px;text-transform:uppercase;font-family:'Space Grotesk'">VO2_MAX</p><p class="font-headline" style="font-size:16px;font-weight:700">54.2</p></div>
      <div style="position:absolute;bottom:80px;right:20px;background:rgba(26,25,25,0.6);backdrop-filter:blur(10px);padding:6px 12px;border-radius:4px;border-right:2px solid var(--secondary);text-align:right"><p style="font-size:9px;color:var(--secondary);letter-spacing:2px;text-transform:uppercase;font-family:'Space Grotesk'">BM_RATIO</p><p class="font-headline" style="font-size:16px;font-weight:700">14.2%</p></div>
      <div style="position:absolute;top:25%;right:25%;width:8px;height:8px;background:var(--secondary);border-radius:50%;box-shadow:0 0 10px var(--secondary);animation:pulse-ring 2s infinite"></div>
      <div style="position:absolute;bottom:33%;left:33%;width:8px;height:8px;background:var(--secondary);border-radius:50%;box-shadow:0 0 10px var(--secondary);animation:pulse-ring 2s 0.5s infinite"></div>
    </div>
    <div style="width:100%;max-width:350px;text-align:center;position:relative;z-index:10">
      <h2 class="font-headline" style="font-size:20px;font-weight:700;margin-bottom:6px">Analyzing body structure & fitness level...</h2>
      <p class="text-muted" style="font-size:12px;text-transform:uppercase;letter-spacing:2px;margin-bottom:20px">Processing telemetry data</p>
      <div style="position:relative;height:8px;width:100%;background:var(--surface-container-highest);border-radius:9999px;overflow:hidden;margin-bottom:12px"><div id="analysisBar" style="position:absolute;top:0;left:0;height:100%;width:0%;background:linear-gradient(to right,var(--secondary),var(--primary-container));box-shadow:0 0 20px rgba(47,248,1,0.5);border-radius:9999px;transition:width 0.3s"></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="font-headline text-secondary" style="font-size:18px;font-weight:900" id="analysisPercent">0%</span></div>
    </div>
  </div>`;
  simulateAnalysis();
}

function simulateAnalysis() {
  let pct = 0;
  const bar = document.getElementById('analysisBar');
  const lbl = document.getElementById('analysisPercent');
  const iv = setInterval(() => {
    pct += Math.floor(Math.random() * 8) + 2;
    if (pct >= 100) { pct = 100; clearInterval(iv); setTimeout(() => openSubScreen('sub-goal-select'), 600); }
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = pct + '%';
  }, 200);
}

// ---- Goal Selection Sub-screen ----
function buildGoalSelect(el) {
  let selectedGoal = 'muscle'; let selectedIntensity = 'moderate';
  el.innerHTML = `<div style="padding:60px 20px 100px;min-height:100%">
    <header style="position:fixed;top:0;left:0;right:0;z-index:100;height:60px;display:flex;align-items:center;padding:0 20px;background:rgba(14,14,14,0.85);backdrop-filter:blur(20px)">
      <button onclick="openSubScreen('sub-ai-analysis')" style="color:var(--accent);margin-right:16px;padding:8px;border-radius:50%"><span class="material-symbols-outlined">arrow_back</span></button>
      <h1 class="font-headline" style="font-size:18px;font-weight:700">Configure Your Plan</h1>
    </header>
    <div style="margin-top:20px">
      <span class="font-headline text-accent" style="font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;display:block;margin-bottom:6px">Analysis Complete</span>
      <h2 class="font-headline" style="font-size:28px;font-weight:800;letter-spacing:-0.5px;margin-bottom:24px">Set Your Goal</h2>
      <p class="text-muted" style="font-size:13px;margin-bottom:24px">Select your fitness goal:</p>
      <div id="goalChips" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:32px">
        <button class="chip" data-goal="weightloss" onclick="selectGoal(this,'weightloss')">🔥 Weight Loss</button>
        <button class="chip active" data-goal="muscle" onclick="selectGoal(this,'muscle')">💪 Muscle Gain</button>
        <button class="chip" data-goal="fitness" onclick="selectGoal(this,'fitness')">⚡ General Fitness</button>
      </div>
      <p class="text-muted" style="font-size:13px;margin-bottom:16px">Select intensity:</p>
      <div id="intensityChips" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:40px">
        <button class="chip" data-int="easy" onclick="selectIntensity(this,'easy')">🟢 Easy</button>
        <button class="chip active" data-int="moderate" onclick="selectIntensity(this,'moderate')">🟡 Moderate</button>
        <button class="chip" data-int="extreme" onclick="selectIntensity(this,'extreme')">🔴 Extreme</button>
      </div>
      <button class="btn-primary neon-glow" onclick="openSubScreen('sub-gym-plan')" style="width:100%;font-size:15px;padding:18px">Generate AI Plan <span class="material-symbols-outlined" style="font-size:18px;vertical-align:middle;margin-left:4px">bolt</span></button>
    </div>
  </div>`;
}

function selectGoal(btn, goal) {
  document.querySelectorAll('#goalChips .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}
function selectIntensity(btn, int) {
  document.querySelectorAll('#intensityChips .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}

// ---- Gym Plan Sub-screen ----
function buildGymPlan(el) {
  const isYoga = currentPlanType === 'yoga';
  const title = isYoga ? 'YOGA FLOW' : 'MUSCLE GAIN';
  const subtitle = isYoga ? 'Mind-Body Balance' : 'Phase 1: Hypertrophy';
  const exercises = isYoga ? [
    { n: '01', name: 'Sun Salutation A', type: 'Flow • Full Body', sets: '5', reps: 'Rounds' },
    { n: '02', name: 'Warrior Sequence', type: 'Strength • Legs', sets: '3', reps: 'Each Side' },
    { n: '03', name: 'Crow Pose Drills', type: 'Balance • Arms', sets: '4', reps: '30 Sec' },
    { n: '04', name: 'Pigeon Pose', type: 'Flexibility • Hips', sets: '2', reps: '60 Sec' }
  ] : [
    { n: '01', name: 'Barbell Bench Press', type: 'Compound • Primary', sets: '4', reps: '10 Reps' },
    { n: '02', name: 'Incline DB Flyes', type: 'Isolation • Upper Chest', sets: '3', reps: '12 Reps' },
    { n: '03', name: 'Tricep Pushdowns', type: 'Isolation • Cable', sets: '4', reps: '15 Reps' },
    { n: '04', name: 'Close Grip Bench', type: 'Compound • Accessory', sets: '3', reps: '8 Reps' }
  ];
  let exHtml = exercises.map(e => `<div class="exercise-item" style="display:flex;align-items:center;justify-content:space-between;padding:20px;border-radius:16px;background:var(--surface-container-low);transition:background 0.3s" onmouseenter="this.style.background='var(--surface-container)'" onmouseleave="this.style.background='var(--surface-container-low)'">
    <div style="display:flex;align-items:center;gap:20px"><span class="font-headline" style="font-size:26px;font-weight:900;color:var(--surface-container-highest)">${e.n}</span><div><h5 class="font-headline" style="font-size:15px;font-weight:700;text-transform:uppercase">${e.name}</h5><p class="text-muted" style="font-size:12px">${e.type}</p></div></div>
    <div style="text-align:right"><p class="text-secondary font-headline" style="font-size:18px;font-weight:900">${e.sets} <span class="text-muted" style="font-size:9px;font-weight:700;text-transform:uppercase">Sets</span></p><p class="font-headline" style="font-weight:700">${e.reps}</p></div>
  </div>`).join('');

  el.innerHTML = `<div style="padding:60px 20px 100px">
    <header style="position:fixed;top:0;left:0;right:0;z-index:100;height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 20px;background:rgba(19,19,19,1)">
      <div style="display:flex;align-items:center;gap:12px"><span class="material-symbols-outlined text-accent" style="cursor:pointer" onclick="closeAllSubScreens()">menu</span><h1 class="font-headline" style="font-size:20px;font-weight:900;color:var(--accent);text-transform:uppercase;letter-spacing:-0.5px">EXPLORE</h1></div>
      <div style="width:40px;height:40px;border-radius:50%;background:var(--surface-container);border:1px solid rgba(73,72,71,0.2);overflow:hidden"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ0GV3ri8HkWCXm5idcEPkKj1QqStYu4doQ_tjctq8gKb8LUqVReHBQ4t2nr2b3Ahs3h_xuHn5JAQ-dR4YzLkhRqKsgjidzNsWH7CZhm77qnOPHRaNTAqgwyOh5WfT86whF1lbDBi3mFXf09hHZxxLxVFAsxZV-wKJgZEU1X-clHRVVKmylR-B3K-B6EM3htm-oFIK_Vd4Q-DdnQ5aM5RGXc4jGqRHu2dtnWnvhyXCkSYG-6Mv1GhjztHXBcDTen8pq5v1DierBGQ" style="width:100%;height:100%;object-fit:cover"/></div>
    </header>
    <div style="margin-top:16px">
      <div style="display:inline-flex;align-items:center;gap:8px;padding:4px 14px;border-radius:9999px;background:rgba(16,110,0,0.2);color:var(--secondary);font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;font-family:'Space Grotesk';margin-bottom:12px"><span style="width:8px;height:8px;border-radius:50%;background:var(--secondary);animation:pulse-ring 2s infinite"></span>${subtitle}</div>
      <h2 class="font-headline" style="font-size:38px;font-weight:900;letter-spacing:-1.5px;line-height:1">6-MONTH<br><span class="text-secondary">${title}</span></h2>
      <p class="text-muted" style="font-size:13px;margin-top:12px;line-height:1.6;margin-bottom:28px">A high-velocity program designed for peak physical output.</p>
      <h3 class="font-headline" style="font-size:15px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:14px">Weekly Cycle</h3>
      <div style="display:flex;overflow-x:auto;gap:10px;padding-bottom:12px;margin-bottom:28px">
        <button class="chip active">MON</button><button class="chip">TUE</button><button class="chip">WED</button><button class="chip">THU</button><button class="chip">FRI</button><button class="chip">SAT</button><button class="chip">SUN</button>
      </div>
      <div style="display:grid;gap:16px;margin-bottom:28px">
        <div style="position:relative;overflow:hidden;border-radius:16px;background:var(--surface-container-low);padding:28px;min-height:200px;display:flex;flex-direction:column;justify-content:space-between">
          <div style="position:absolute;top:0;right:0;padding:20px"><span class="material-symbols-outlined" style="font-size:72px;color:rgba(47,248,1,0.1)">fitness_center</span></div>
          <div><p class="font-headline text-secondary" style="font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px">Today's Focus</p><h4 class="font-headline" style="font-size:36px;font-weight:900;letter-spacing:-1px;line-height:1">${isYoga ? 'POWER<br>FLOW' : 'CHEST &<br>TRICEPS'}</h4></div>
          <div style="display:flex;gap:24px"><div><p class="text-muted" style="font-size:9px;text-transform:uppercase;letter-spacing:2px;font-weight:700">Duration</p><p class="font-headline" style="font-size:18px;font-weight:700">${isYoga ? '60' : '75'} MIN</p></div><div><p class="text-muted" style="font-size:9px;text-transform:uppercase;letter-spacing:2px;font-weight:700">Intensity</p><p class="font-headline text-secondary" style="font-size:18px;font-weight:700">${isYoga ? 'RPE 7' : 'RPE 9'}</p></div></div>
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.8),transparent);pointer-events:none"></div>
        </div>
        <div class="bg-surface-container" style="border-radius:16px;padding:28px">
          <h4 class="font-headline" style="font-weight:700;letter-spacing:2px;text-transform:uppercase;display:flex;align-items:center;gap:8px;margin-bottom:20px"><span class="material-symbols-outlined text-secondary">restaurant</span> Fuel</h4>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div style="padding:14px;border-radius:12px;background:var(--surface-container-high);border-left:2px solid var(--secondary)"><p class="text-muted" style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px">Breakfast</p><p class="font-headline" style="font-weight:500">Oats + Whey + Berries</p></div>
            <div style="padding:14px;border-radius:12px;background:var(--surface-container-high);border-left:2px solid rgba(47,248,1,0.4)"><p class="text-muted" style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px">Post-Workout</p><p class="font-headline" style="font-weight:500">Chicken, Rice & Greens</p></div>
            <div style="padding:14px;border-radius:12px;background:var(--surface-container-high);border-left:2px solid rgba(47,248,1,0.2)"><p class="text-muted" style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px">Daily Goal</p><p class="font-headline" style="font-weight:700;font-size:18px">3,200 KCAL</p></div>
          </div>
        </div>
      </div>
      <h3 class="font-headline" style="font-size:15px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:14px">Exercise Protocol</h3>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:28px">${exHtml}</div>
      <div style="background:rgba(38,38,38,0.5);border:1px solid rgba(73,72,71,0.1);border-radius:16px;padding:24px">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:14px"><div><h6 class="font-headline" style="font-weight:700;text-transform:uppercase;letter-spacing:2px;font-size:13px">Course Completion</h6><p class="text-muted" style="font-size:11px">Week 4 of 24 • Month 1</p></div><span class="font-headline text-secondary" style="font-size:22px;font-weight:900">16%</span></div>
        <div style="height:10px;width:100%;background:var(--surface);border-radius:9999px;overflow:hidden"><div style="height:100%;width:16%;background:linear-gradient(to right,var(--secondary-container),var(--secondary));position:relative"><div style="position:absolute;top:0;right:0;height:100%;width:8px;background:rgba(255,255,255,0.3);filter:blur(2px)"></div></div></div>
      </div>
    </div>
    <button onclick="openSubScreen('sub-workout-session')" style="position:fixed;bottom:20px;right:20px;width:56px;height:56px;background:var(--secondary);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--on-secondary);box-shadow:0 10px 30px rgba(47,248,1,0.3);z-index:40;transition:transform 0.2s" onmousedown="this.style.transform='scale(0.9)'" onmouseup="this.style.transform='scale(1)'"><span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1">play_arrow</span></button>
  </div>`;
}

// ---- Workout Session Sub-screen ----
function buildWorkoutSession(el) {
  workoutSeconds = 42;
  el.innerHTML = `<div style="display:flex;flex-direction:column;height:100%;background:var(--bg);overflow:hidden">
    <header style="position:fixed;top:0;left:0;right:0;z-index:100;height:60px;display:flex;justify-content:space-between;align-items:center;padding:0 20px;background:rgba(14,14,14,0.7);backdrop-filter:blur(20px)">
      <button onclick="stopWorkout()" style="color:var(--primary)"><span class="material-symbols-outlined">close</span></button>
      <h1 class="font-headline" style="color:var(--primary);font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Session Active</h1>
      <button style="color:var(--primary)"><span class="material-symbols-outlined">settings</span></button>
    </header>
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;padding:72px 20px 160px;overflow-y:auto;max-width:500px;margin:0 auto;width:100%">
      <div style="text-align:center;margin-bottom:24px"><div class="text-muted font-headline" style="font-size:11px;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px">Time Remaining</div><div class="font-headline" id="workoutTimer" style="font-size:72px;font-weight:700;color:var(--primary);letter-spacing:-3px;line-height:1">00:42</div></div>
      <div style="width:100%;aspect-ratio:1;position:relative;border-radius:16px;overflow:hidden;background:var(--surface-container-low);padding:4px;margin-bottom:24px">
        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(47,248,1,0.1),transparent)"></div>
        <div style="position:relative;width:100%;height:100%;background:var(--surface-container-lowest);border-radius:28px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(47,248,1,0.1);overflow:hidden">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG055iS5uHGxqvXohz2fl17R9AT0hVTuFVzSFZOHor_RN4gqEFujklS4Q-XeAXcDBsyYRbdC6O6ZM_W9fr4jLyweucZIQ7RS0huobujNiCrad2QS5OFRwS9ZvfhePqSVvqVsqUnb3iq33kjgG9QXfAmcUmXVN96o34Dez8bCwMv7ZlkbmQgQPTHioVastP3V2-kNZnTQQM0pkpGEin2i2PcVJ8xbBvDwjnLZ3CvF-WsSH_Xbhmam7EefTqRJehTGF_CpWaBNIUv28" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.4;mix-blend-mode:luminosity"/>
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><div style="width:80%;height:80%;border:2px dashed rgba(47,248,1,0.2);border-radius:50%;animation:pulse-ring 3s infinite"></div></div>
          <div style="position:relative;z-index:5;display:flex;flex-direction:column;align-items:center"><span class="material-symbols-outlined text-secondary" style="font-size:72px;font-variation-settings:'FILL' 1;margin-bottom:12px">fitness_center</span><div style="background:rgba(47,248,1,0.2);color:var(--secondary);padding:4px 14px;border-radius:9999px;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Form Active</div></div>
        </div>
      </div>
      <div class="glass-card" style="width:100%;padding:20px;border-radius:12px;margin-bottom:24px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px"><div><span class="text-accent font-headline" style="font-size:16px;font-weight:700;font-style:italic;margin-right:6px">01.</span><h2 style="display:inline;font-size:20px;font-family:'Space Grotesk';font-weight:700;letter-spacing:-0.5px">Bench Press</h2></div><div style="text-align:right"><span class="text-secondary" style="font-weight:700;font-size:15px">12 Reps</span><br><span class="text-muted" style="font-size:9px;text-transform:uppercase;letter-spacing:2px">Target: Chest</span></div></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div style="background:rgba(32,31,31,0.5);padding:12px;border-radius:12px"><span class="text-muted" style="font-size:9px;text-transform:uppercase">Set</span><br><span class="font-headline" style="font-size:16px;font-weight:700">02 <span class="text-muted" style="font-size:12px">/ 04</span></span></div><div style="background:rgba(32,31,31,0.5);padding:12px;border-radius:12px"><span class="text-muted" style="font-size:9px;text-transform:uppercase">Rest</span><br><span class="font-headline" style="font-size:16px;font-weight:700">45 SEC</span></div></div>
      </div>
      <div style="width:100%;margin-bottom:28px"><div style="display:flex;justify-content:space-between;padding:0 8px;margin-bottom:8px"><span class="text-muted" style="font-size:11px;text-transform:uppercase;letter-spacing:2px">Exercise 2 of 10</span><span class="text-secondary" style="font-size:13px;font-weight:700">20%</span></div><div style="height:8px;width:100%;background:var(--surface-container-highest);border-radius:9999px;overflow:hidden"><div style="height:100%;width:20%;background:linear-gradient(to right,var(--secondary),var(--secondary-dim));box-shadow:0 0 15px rgba(47,248,1,0.4)"></div></div></div>
    </div>
    <div style="position:fixed;bottom:0;left:0;right:0;z-index:40;padding:0 20px 28px;display:flex;flex-direction:column;align-items:center">
      <div class="glass-card" style="padding:10px 20px;border-radius:9999px;margin-bottom:16px;border:1px solid rgba(73,72,71,0.1);box-shadow:0 8px 30px rgba(0,0,0,0.3)"><p style="font-weight:500;text-align:center;font-size:14px">अब एक्सरसाइज़ शुरू करें</p></div>
      <div style="width:100%;display:flex;justify-content:space-between;align-items:center;background:rgba(14,14,14,0.8);backdrop-filter:blur(24px);padding:12px 28px 20px;border-radius:28px 28px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,0.4)">
        <button style="color:var(--on-surface-variant);padding:12px;transition:color 0.2s" onmouseenter="this.style.color='white'" onmouseleave="this.style.color='var(--on-surface-variant)'"><span class="material-symbols-outlined">pause_circle</span></button>
        <div style="position:relative;margin-top:-40px"><div style="position:absolute;inset:-8px;background:rgba(47,248,1,0.2);filter:blur(20px);border-radius:50%;animation:pulse-ring 2s infinite"></div><button style="position:relative;background:linear-gradient(135deg,var(--primary),var(--primary-container));color:var(--on-primary);border-radius:50%;padding:20px;box-shadow:0 0 20px rgba(204,255,0,0.3);transition:transform 0.15s" onmousedown="this.style.transform='scale(0.9)'" onmouseup="this.style.transform='scale(1)'"><div style="display:flex;align-items:center;gap:3px;height:20px;margin-bottom:4px"><div class="voice-bar" style="height:8px;animation:voice-bar-1 1s infinite"></div><div class="voice-bar" style="height:14px;animation:voice-bar-2 1.2s infinite"></div><div class="voice-bar" style="height:6px;animation:voice-bar-3 0.8s infinite"></div><div class="voice-bar" style="height:10px;animation:voice-bar-4 1.1s infinite"></div></div><span class="material-symbols-outlined" style="font-size:22px;font-variation-settings:'FILL' 1">mic</span></button></div>
        <div style="display:flex;gap:8px">
          <button style="color:var(--on-surface-variant);padding:12px" onmouseenter="this.style.color='white'" onmouseleave="this.style.color='var(--on-surface-variant)'" onclick="toast('Skipped to next exercise')"><span class="material-symbols-outlined">skip_next</span></button>
          <button style="color:var(--on-surface-variant);padding:12px" onmouseenter="this.style.color='white'" onmouseleave="this.style.color='var(--on-surface-variant)'"><span class="material-symbols-outlined">volume_off</span></button>
        </div>
      </div>
    </div>
  </div>`;
  startWorkoutTimer();
}

function startWorkoutTimer() {
  if (workoutTimerInterval) clearInterval(workoutTimerInterval);
  workoutTimerInterval = setInterval(() => {
    workoutSeconds--;
    if (workoutSeconds <= 0) workoutSeconds = 42;
    const m = String(Math.floor(workoutSeconds / 60)).padStart(2, '0');
    const s = String(workoutSeconds % 60).padStart(2, '0');
    const el = document.getElementById('workoutTimer');
    if (el) el.textContent = m + ':' + s;
  }, 1000);
}

function stopWorkout() {
  if (workoutTimerInterval) { clearInterval(workoutTimerInterval); workoutTimerInterval = null; }
  closeAllSubScreens();
  toast('🎉 Session complete! +150 XP');
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  switchTab('home');
});
