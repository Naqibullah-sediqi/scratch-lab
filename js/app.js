/* ============================================================
   Scratch Lab - the app
   Flow:  Home → Scratch Lab (20 levels) → Level
          Level = 📖 Study the lesson  →  🎮 Practice  →  🏅 Badge
   Progress is saved in this browser (localStorage).
   ============================================================ */
(function () {
  "use strict";

  const STORE_KEY = "ciy-scratch-lab-v2";
  const app = document.getElementById("app");
  const crumbs = document.getElementById("crumbs");
  const LEVELS = LAB.levels;
  const TOTAL_TASKS = LEVELS.reduce((n, l) => n + l.practice.length, 0);

  /* ---------- saved progress ---------- */
  let state = load();
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && s.done) return Object.assign({ read: {}, seen: {}, done: {}, miss: {}, badges: {}, teacher: false }, s);
    } catch (e) { /* ignore */ }
    return { read: {}, seen: {}, done: {}, miss: {}, badges: {}, teacher: false };
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  const level = (id) => LEVELS.find((l) => l.id === +id);
  const tkey = (lv, k) => `${lv.id}-${k}`;
  const taskDone = (lv, k) => !!state.done[tkey(lv, k)];
  const doneCount = (lv) => lv.practice.filter((_, k) => taskDone(lv, k)).length;
  const levelDone = (lv) => doneCount(lv) === lv.practice.length;
  const lessonRead = (lv) => !!state.read[lv.id];
  const unlocked = (lv) => state.teacher || lv.id === 1 || levelDone(level(lv.id - 1));
  const stars = () => Object.keys(state.done).length;
  const esc = escHtml;

  /* ---------- extra achievements ---------- */
  const EXTRA_BADGES = [
    { id: "first", name: "First Star", emoji: "⭐", text: "You finished your first practice task.", test: () => stars() >= 1 },
    { id: "reader", name: "Bookworm", emoji: "📚", text: "You studied 5 lessons.", test: () => Object.keys(state.read).length >= 5 },
    { id: "perfect", name: "Perfect Level", emoji: "💯", text: "You finished a level with zero wrong answers.", test: () => LEVELS.some((l) => levelDone(l) && !state.miss[l.id]) },
    { id: "half", name: "Halfway Hero", emoji: "🚀", text: "You finished half of all the levels.", test: () => LEVELS.filter(levelDone).length >= Math.ceil(LEVELS.length / 2) },
    { id: "builder", name: "Real Builder", emoji: "🛠️", text: "You built 3 projects in real Scratch.", test: () => LEVELS.filter((l) => l.practice.some((t, k) => t.type === "build" && taskDone(l, k))).length >= 3 },
  ];
  const ALL_BADGES = LEVELS.map((l) => ({ id: "lv" + l.id, name: l.badge.name, emoji: l.badge.emoji, text: l.badge.text, test: () => levelDone(l) })).concat(EXTRA_BADGES);

  let badgeQueue = [];
  function checkBadges() {
    for (const b of ALL_BADGES) {
      if (!state.badges[b.id] && b.test()) { state.badges[b.id] = Date.now(); badgeQueue.push(b); }
    }
    save();
    showNextBadge();
  }
  const modal = document.getElementById("badgeModal");
  function showNextBadge() {
    if (!modal.hidden || !badgeQueue.length) return;
    const b = badgeQueue.shift();
    document.getElementById("badgeEmoji").textContent = b.emoji;
    document.getElementById("badgeTitle").textContent = b.name;
    document.getElementById("badgeText").textContent = b.text;
    modal.hidden = false;
    confetti();
    document.getElementById("badgeClose").focus();
  }
  document.getElementById("badgeClose").onclick = () => { modal.hidden = true; showNextBadge(); };

  /* ---------- header ---------- */
  const RANKS = [[0, "Scratch Kitten 🐣"], [Math.round(TOTAL_TASKS*0.15), "Block Builder 🧱"], [Math.round(TOTAL_TASKS*0.4), "Script Wizard 🪄"], [Math.round(TOTAL_TASKS*0.7), "Game Maker 🎮"], [TOTAL_TASKS, "Scratch Master 👑"]];
  function updateHeader() {
    const got = stars();
    document.getElementById("starCount").textContent = got;
    document.getElementById("starTotal").textContent = TOTAL_TASKS;
    document.getElementById("xpFill").style.width = (100 * got) / TOTAL_TASKS + "%";
    let rank = RANKS[0][1];
    for (const [n, r] of RANKS) if (got >= n) rank = r;
    document.getElementById("rank").textContent = rank;
    document.getElementById("unlockAll").checked = !!state.teacher;
  }
  function setCrumbs(parts) {
    crumbs.innerHTML = parts.map(([t, h]) => (h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`)).join('<span class="sep">›</span>');
  }
  function setColor(c) { document.documentElement.style.setProperty("--lv", c || "#ff8a3d"); }

  /* ======================================================
     VIEW: Home - one big door into the Scratch Lab
     ====================================================== */
  function viewHome() {
    setCrumbs([["🏠 Home"]]);
    setColor("#ff8a3d");
    const lvDone = LEVELS.filter(levelDone).length;
    const startHref = continueHref();
    app.innerHTML = `
      <section class="hero">
        <h1>Welcome, coder! 🎉</h1>
        <p>Learn to make games, art and stories by snapping blocks together.</p>
      </section>
      <a class="lab-door" href="#/lab">
        <div class="door-cat">🐱</div>
        <div class="door-body">
          <span class="door-kicker">Open the</span>
          <h2>Scratch Lab</h2>
          <p>${esc(LAB.blurb)}</p>
          <div class="door-meta">
            <span>🪜 ${LEVELS.length} levels</span>
            <span>⭐ ${stars()} / ${TOTAL_TASKS} stars</span>
            <span>🏅 ${lvDone} badges</span>
          </div>
          <div class="door-bar"><div style="width:${(100 * lvDone) / LEVELS.length}%"></div></div>
        </div>
        <div class="door-go">${stars() ? "Keep going ➜" : "Let's go ➜"}</div>
      </a>
      ${stars() ? `<p class="center"><a class="btn ghost" href="${startHref}">⏩ Jump back to where I was</a></p>` : ""}
      <section class="how">
        <h3>How every level works</h3>
        <div class="how-steps">
          <div class="how-step"><span>📖</span><b>1. Study</b><small>Flip through a short lesson with live examples.</small></div>
          <div class="how-arrow">➜</div>
          <div class="how-step"><span>🎮</span><b>2. Practice</b><small>Quizzes, block puzzles and real Scratch builds.</small></div>
          <div class="how-arrow">➜</div>
          <div class="how-step"><span>🏅</span><b>3. Badge</b><small>Earn a badge and open the next level.</small></div>
        </div>
      </section>`;
  }
  function continueHref() {
    const lv = LEVELS.find((l) => unlocked(l) && !levelDone(l)) || LEVELS[LEVELS.length - 1];
    if (!lessonRead(lv)) return `#/level/${lv.id}/study/${Math.min(state.seen[lv.id] || 0, lv.lesson.length - 1)}`;
    const k = lv.practice.findIndex((_, i) => !taskDone(lv, i));
    return `#/level/${lv.id}/practice/${k < 0 ? 0 : k}`;
  }

  /* ======================================================
     VIEW: Scratch Lab - the map of all levels
     ====================================================== */
  function viewLab() {
    setCrumbs([["🏠 Home", "#/"], ["🐱 Scratch Lab"]]);
    setColor("#ff8a3d");
    const W = 600, GAP = 150, TOP = 90, n = LEVELS.length, H = TOP * 2 + GAP * (n - 1);
    const pts = LEVELS.map((_, i) => ({ x: W / 2 + 190 * Math.sin(i * 1.05), y: TOP + i * GAP }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < n; i++) { const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2; d += ` C ${a.x} ${m}, ${b.x} ${m}, ${b.x} ${b.y}`; }
    const cur = Math.max(0, LEVELS.findIndex((l) => unlocked(l) && !levelDone(l)));
    const allDone = LEVELS.every(levelDone);
    const stops = LEVELS.map((lv, i) => {
      const open = unlocked(lv), done = levelDone(lv), got = doneCount(lv);
      const cls = !open ? "locked" : done ? "done" : "now";
      const status = !open ? "🔒 Locked" : done ? "🏅 " + esc(lv.badge.name) : !lessonRead(lv) ? "📖 Study first" : `🎮 ${got}/${lv.practice.length}`;
      const side = pts[i].x > W / 2 ? "lab-left" : "lab-right";
      const tag = open ? "a" : "div";
      return `<${tag} class="stop ${cls} ${side} ${i === cur && !allDone ? "here" : ""}" ${open ? `href="#/level/${lv.id}"` : 'tabindex="0" role="button" aria-disabled="true"'}
          style="left:${(100 * pts[i].x) / W}%;top:${(100 * pts[i].y) / H}%;--lv:${lv.color}" data-i="${i}">
          <span class="stop-dot">${open ? lv.emoji : "🔒"}<b>${lv.id}</b></span>
          <span class="stop-label"><strong>${esc(lv.name)}</strong><em>${status}</em></span>
          ${i === cur && !allDone ? '<span class="walker" aria-hidden="true">🐱</span>' : ""}
        </${tag}>`;
    }).join("");
    app.innerHTML = `
      <section class="hero small">
        <h1>🐱 Scratch Lab</h1>
        <p>Follow the winding trail! <b>Study</b> each lesson, <b>practice</b>, and win the badge to open the next stop.</p>
      </section>
      <div class="snake" style="aspect-ratio:${W} / ${H}">
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <path class="trail-bg" d="${d}"/><path class="trail-fill" id="trailFill" d="${d}"/>
        </svg>
        ${stops}
        <div class="stop-end ${allDone ? "won" : ""}" style="top:${(100 * (H - 30)) / H}%">👑<span>${allDone ? "Scratch Master!" : `Finish all ${n} stops to become a Scratch Master`}</span></div>
      </div>
      <p class="center"><a class="btn ghost" href="#/play">🧪 Try the Block Playground</a></p>
      <div class="toast" id="lockToast" hidden>🔒 Finish the stop before this one to open it!</div>`;
    const path = document.getElementById("trailFill"), len = path.getTotalLength();
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    const frac = allDone ? 1 : cur / (n - 1);
    requestAnimationFrame(() => requestAnimationFrame(() => { path.style.strokeDashoffset = len * (1 - frac); }));
    const here = app.querySelector(".stop.here");
    if (here) setTimeout(() => here.scrollIntoView({ block: "center", behavior: "smooth" }), 250);
    app.querySelectorAll(".stop.locked").forEach((el) => el.addEventListener("click", () => {
      el.classList.remove("wobble"); void el.offsetWidth; el.classList.add("wobble");
      const t = document.getElementById("lockToast"); t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => (t.hidden = true), 2200);
    }));
  }
  function starRow(got, total) {
    let s = "";
    for (let i = 0; i < total; i++) s += `<i class="${i < got ? "on" : ""}">★</i>`;
    return `<span class="starrow" aria-label="${got} of ${total} stars">${s}</span>`;
  }

  /* ---------- level header: Study → Practice → Badge ---------- */
  function levelTop(lv, phase) {
    const read = lessonRead(lv);
    const done = levelDone(lv);
    return `
      <div class="lvl-head" style="--lv:${lv.color}">
        <div class="lvl-head-emoji">${lv.emoji}</div>
        <div><small>Level ${lv.id} of ${LEVELS.length}</small><h1>${esc(lv.name)}</h1></div>
      </div>
      <nav class="stepper" aria-label="Level steps">
        <a href="#/level/${lv.id}/study/0" class="step ${phase === "study" ? "cur" : ""} ${read ? "ok" : ""}">
          <span>📖</span><b>1. Study</b><small>${read ? "Done ✔" : `${lv.lesson.length} pages`}</small></a>
        <div class="step-line ${read ? "ok" : ""}"></div>
        ${read
          ? `<a href="#/level/${lv.id}/practice/${firstOpenTask(lv)}" class="step ${phase === "practice" ? "cur" : ""} ${done ? "ok" : ""}">`
          : `<div class="step locked" title="Study the lesson first">`}
          <span>${read ? "🎮" : "🔒"}</span><b>2. Practice</b><small>${doneCount(lv)}/${lv.practice.length} stars</small>${read ? "</a>" : "</div>"}
        <div class="step-line ${done ? "ok" : ""}"></div>
        ${done ? `<a href="#/level/${lv.id}/done" class="step ok ${phase === "done" ? "cur" : ""}">` : `<div class="step locked">`}
          <span>${done ? lv.badge.emoji : "🏅"}</span><b>3. Badge</b><small>${done ? esc(lv.badge.name) : "Not yet"}</small>${done ? "</a>" : "</div>"}
      </nav>`;
  }
  const firstOpenTask = (lv) => { const k = lv.practice.findIndex((_, i) => !taskDone(lv, i)); return k < 0 ? 0 : k; };

  /* ======================================================
     VIEW: Study - lesson pages, one at a time
     ====================================================== */
  function viewStudy(lv, k) {
    k = Math.max(0, Math.min(lv.lesson.length - 1, k || 0));
    state.seen[lv.id] = Math.max(state.seen[lv.id] || 0, k);
    save();
    setColor(lv.color);
    setCrumbs([["🏠 Home", "#/"], ["🐱 Scratch Lab", "#/lab"], [`Level ${lv.id}`], ["📖 Study"]]);
    const s = lv.lesson[k];
    const last = k === lv.lesson.length - 1;
    const dots = lv.lesson.map((_, i) => `<a href="#/level/${lv.id}/study/${i}" class="dot ${i === k ? "cur" : ""} ${i <= (state.seen[lv.id] || 0) ? "seen" : ""}" aria-label="Page ${i + 1}"></a>`).join("");
    app.innerHTML = `
      ${levelTop(lv, "study")}
      <article class="page" style="--lv:${lv.color}">
        <div class="page-top"><span class="page-count">Page ${k + 1} of ${lv.lesson.length}</span><div class="dots">${dots}</div></div>
        <div class="page-grid ${s.script || s.run ? "" : "solo"}">
          <div class="page-text">
            <h2><span class="page-emoji">${s.emoji}</span> ${esc(s.title)}</h2>
            ${s.text}
            ${s.tip ? `<div class="tip"><b>💡 Tip</b> ${esc(s.tip)}</div>` : ""}
          </div>
          ${s.run ? `<div class="page-side"><div class="side-label">Try it! Press 🏁 Run</div>${scriptHtml(s.run.script)}<div class="stage-host"></div></div>`
            : s.script ? `<div class="page-side"><div class="side-label">The blocks</div>${scriptHtml(s.script)}</div>` : ""}
        </div>
        <div class="page-nav">
          ${k > 0 ? `<a class="btn ghost" href="#/level/${lv.id}/study/${k - 1}">⬅ Back</a>` : `<a class="btn ghost" href="#/lab">⬅ Levels</a>`}
          ${last
            ? `<button class="btn big go" id="finishStudy">I studied it! Start practice 🎮</button>`
            : `<a class="btn big" href="#/level/${lv.id}/study/${k + 1}">Next page ➡</a>`}
        </div>
      </article>`;
    if (s.run) {
      const st = new MiniStage(app.querySelector(".stage-host"), { grid: s.run.grid });
      st.setScript(s.run.script);
    }
    const fin = document.getElementById("finishStudy");
    if (fin) fin.onclick = () => {
      state.read[lv.id] = true;
      save();
      checkBadges();
      location.hash = `#/level/${lv.id}/practice/${firstOpenTask(lv)}`;
    };
  }

  /* ======================================================
     VIEW: Practice - one task at a time
     ====================================================== */
  function viewPractice(lv, k) {
    if (!lessonRead(lv)) {
      setCrumbs([["🏠 Home", "#/"], ["🐱 Scratch Lab", "#/lab"], [`Level ${lv.id}`], ["🎮 Practice"]]);
      setColor(lv.color);
      app.innerHTML = `${levelTop(lv, "practice")}
        <div class="page center"><div class="big-emoji">📖</div><h2>Study the lesson first!</h2>
        <p>Practice opens after you read all ${lv.lesson.length} lesson pages.</p>
        <a class="btn big" href="#/level/${lv.id}/study/${Math.min(state.seen[lv.id] || 0, lv.lesson.length - 1)}">Go to the lesson 📖</a></div>`;
      return;
    }
    k = Math.max(0, Math.min(lv.practice.length - 1, k || 0));
    // can't skip ahead past the first unfinished task
    const maxK = firstOpenTask(lv);
    if (!state.teacher && !taskDone(lv, k) && k > maxK && !levelDone(lv)) k = maxK;
    setColor(lv.color);
    setCrumbs([["🏠 Home", "#/"], ["🐱 Scratch Lab", "#/lab"], [`Level ${lv.id}`], ["🎮 Practice"]]);
    const t = lv.practice[k];
    const done = taskDone(lv, k);
    const kinds = { quiz: ["🤔", "Quick quiz"], order: ["🧩", "Block puzzle"], fill: ["✏️", "Fill the gap"], build: ["🛠️", "Build it in Scratch"] };
    const dots = lv.practice.map((tt, i) => {
      const can = state.teacher || taskDone(lv, i) || i <= maxK;
      const cls = `tdot ${i === k ? "cur" : ""} ${taskDone(lv, i) ? "ok" : ""}`;
      return can ? `<a class="${cls}" href="#/level/${lv.id}/practice/${i}" title="${kinds[tt.type][1]}">${taskDone(lv, i) ? "★" : i + 1}</a>` : `<span class="${cls} lock">${i + 1}</span>`;
    }).join("");
    app.innerHTML = `
      ${levelTop(lv, "practice")}
      <article class="page task" style="--lv:${lv.color}">
        <div class="page-top"><span class="kind">${kinds[t.type][0]} ${kinds[t.type][1]}</span><div class="tdots">${dots}</div></div>
        <h2 class="q">${t.q}</h2>
        <div id="taskBody"></div>
        <div class="feedback" id="fb" role="status" aria-live="polite"></div>
        <div class="page-nav">
          <a class="btn ghost" href="#/level/${lv.id}/study/0">📖 Peek at the lesson</a>
          <button class="btn big go" id="nextBtn" ${done ? "" : "hidden"}>${k === lv.practice.length - 1 ? "Finish level 🏅" : "Next task ➡"}</button>
        </div>
      </article>`;
    const body = document.getElementById("taskBody");
    const fb = document.getElementById("fb");
    const nextBtn = document.getElementById("nextBtn");
    nextBtn.onclick = () => {
      if (levelDone(lv)) location.hash = `#/level/${lv.id}/done`;
      else {
        const next = lv.practice.findIndex((_, i) => i > k && !taskDone(lv, i));
        location.hash = `#/level/${lv.id}/practice/${next < 0 ? firstOpenTask(lv) : next}`;
      }
    };
    const win = (msg) => {
      fb.className = "feedback good";
      fb.innerHTML = `<b>${pick(["Awesome!", "You got it!", "Super!", "Brilliant!", "Yes!"])} ⭐</b> ${msg || ""}`;
      if (!taskDone(lv, k)) {
        state.done[tkey(lv, k)] = Date.now();
        save();
        updateHeader();
        miniBurst();
        checkBadges();
      }
      nextBtn.hidden = false;
      // refresh the dots/stepper without re-rendering the task
      app.querySelectorAll(".tdot")[k].classList.add("ok");
    };
    const oops = (msg) => {
      state.miss[lv.id] = (state.miss[lv.id] || 0) + 1;
      save();
      fb.className = "feedback bad";
      fb.innerHTML = `<b>${pick(["Not quite!", "Almost!", "Oops!", "Try again!"])} 🙈</b> ${msg || "Have another go."}`;
      fb.classList.remove("shake"); void fb.offsetWidth; fb.classList.add("shake");
    };
    if (done) { fb.className = "feedback good"; fb.innerHTML = `<b>Already done! ⭐</b> ${t.why ? esc(t.why) : ""}`; }

    if (t.type === "quiz") renderQuiz(t, body, win, oops, done);
    else if (t.type === "fill") renderFill(t, body, win, oops, done);
    else if (t.type === "order") renderOrder(t, body, win, oops, done);
    else if (t.type === "build") renderBuild(t, body, win, done, lv, k);
  }

  function renderQuiz(t, body, win, oops, done) {
    body.innerHTML = `${t.script ? scriptHtml(t.script, "center-script") : ""}
      <div class="options">${t.options.map((o, i) => `<button class="opt" data-i="${i}"><span>${"ABCD"[i]}</span> ${esc(o)}</button>`).join("")}</div>`;
    body.querySelectorAll(".opt").forEach((b) => {
      if (done && +b.dataset.i === t.answer) b.classList.add("right");
      b.onclick = () => {
        if (+b.dataset.i === t.answer) {
          body.querySelectorAll(".opt").forEach((x) => (x.disabled = true));
          b.classList.add("right");
          win(esc(t.why));
        } else { b.classList.add("wrong"); b.disabled = true; oops(); }
      };
    });
  }

  function renderFill(t, body, win, oops, done) {
    body.innerHTML = `<div class="fill-wrap ${t.run ? "with-stage" : ""}">
        <div>${t.script ? scriptHtml(t.script, "center-script") : ""}
        <div class="fill-actions"><button class="btn" id="checkFill">${t.run ? "🏁 Run & check" : "✔ Check"}</button></div></div>
        ${t.run ? '<div class="stage-host"></div>' : ""}
      </div>`;
    const slot = [...body.querySelectorAll(".bin.num, .bin.str")].find((e) => e.textContent.trim() === "__");
    const input = document.createElement("input");
    input.className = "fill-in";
    input.setAttribute("aria-label", "Your answer");
    input.size = 3;
    input.placeholder = "?";
    if (done) input.value = t.answer;
    if (slot) slot.replaceWith(input);
    else {
      // the answer goes in its own box under the blocks
      const row = document.createElement("div");
      row.className = "answer-row";
      row.innerHTML = "<b>My answer:</b> ";
      row.appendChild(input);
      input.size = 8;
      input.classList.add("wide");
      body.querySelector(".fill-actions").before(row);
    }
    let stage = null;
    if (t.run) stage = new MiniStage(body.querySelector(".stage-host"), { grid: t.grid });
    const norm = (v) => String(v).trim().toLowerCase();
    const check = () => {
      const v = input.value.trim();
      if (!v) { input.focus(); return; }
      const ok = norm(v) === norm(t.answer) || (!t.text && parseFloat(v) === parseFloat(t.answer));
      if (stage) {
        const src = (t.script || "").replace("(__)", `(${v.replace(/[()]/g, "")})`);
        stage.opts.onDone = () => (ok ? win(esc(t.why)) : oops("Look at what the cat did. Change the number and run again!"));
        stage.run(src);
      } else ok ? win(esc(t.why)) : oops();
    };
    body.querySelector("#checkFill").onclick = check;
    input.onkeydown = (e) => { if (e.key === "Enter") check(); };
    if (stage) stage.setScript((t.script || "").replace("(__)", `(${done ? t.answer : 0})`));
    // keep the stage's own Run button in sync with what the student typed
    if (stage) body.querySelector(".stage-btns .flag").onclick = check;
    if (!done) setTimeout(() => input.focus(), 50);
  }

  function renderOrder(t, body, win, oops, done) {
    const items = t.blocks.map((src, i) => ({ src, i }));
    (t.extras || []).forEach((src) => items.push({ src, i: -1 }));
    let pool = shuffle(items.slice());
    if (pool.every((p, i) => p.i === i)) pool.reverse();
    const groupOf = (i) => { for (const g of t.sameOk || []) if (g.includes(i)) return Math.min(...g); return i; };
    const pieceHtml = (p, k) => `<div class="piece" data-k="${k}">${scriptHtml(p.src)}</div>`;
    body.innerHTML = `
      <p class="howto">🖐️ <b>Drag</b> blocks from the toolbox into your script. Drop them in the order you want, drag to re-order, or drag a block back to the toolbox to remove it.${t.extras ? " <b>Careful:</b> not every block belongs!" : ""}</p>
      <div class="order-wrap ${t.run ? "with-stage" : ""}">
        <div class="tray"><div class="tray-label">🧰 Toolbox</div><div class="tray-items drag-list" id="pool"></div></div>
        <div class="tray script-area"><div class="tray-label">📜 Your script</div><div class="tray-items drag-list" id="placed"></div></div>
        ${t.run ? '<div class="stage-host"></div>' : ""}
      </div>
      <div class="fill-actions"><button class="btn" id="checkOrder">${t.run ? "🏁 Run & check" : "✔ Check my script"}</button> <button class="btn ghost" id="resetOrder">↺ Start over</button></div>`;
    let stage = null;
    if (t.run) stage = new MiniStage(body.querySelector(".stage-host"), { grid: t.grid });
    const $pool = $(body).find("#pool"), $placed = $(body).find("#placed");
    const fill = (order, target) => { target.html(order.map((p) => pieceHtml(p, items.indexOf(p))).join("")); };
    const placedItems = () => $placed.children(".piece").map(function () { return items[+$(this).attr("data-k")]; }).get();
    const note = () => {
      $pool.toggleClass("is-empty", !$pool.children(".piece").length);
      $placed.toggleClass("is-empty", !$placed.children(".piece").length);
      if (stage) stage.setScript(placedItems().map((p) => p.src).join("\n"));
    };
    if (done) { fill(t.blocks.map((s, i) => items[i]), $placed); fill(items.filter((p) => p.i < 0), $pool); }
    else fill(pool, $pool);
    $(body).find(".drag-list").sortable({
      connectWith: ".drag-list", items: "> .piece", tolerance: "pointer", placeholder: "drop-slot",
      forcePlaceholderSize: true, cursor: "grabbing", appendTo: document.body, helper: "clone", zIndex: 9999,
      update: note,
    }).disableSelection();
    // tap/click still works as a shortcut
    $(body).on("click", ".piece", function () { const $p = $(this); $p.closest("#pool").length ? $placed.append($p) : $pool.append($p); note(); });
    note();
    $(body).find("#resetOrder").on("click", () => { fill(shuffle(items.slice()), $pool); $placed.empty(); note(); });
    $(body).find("#checkOrder").on("click", () => {
      const placed = placedItems();
      if (!placed.length) { oops("Your script is empty. Drag some blocks in first!"); return; }
      const ok = placed.length === t.blocks.length && placed.every((p, n) => p.i >= 0 && groupOf(p.i) === groupOf(n));
      const hint = placed.some((p) => p.i < 0) ? "One of your blocks doesn't belong. Drag it back out!"
        : placed.length < t.blocks.length ? "Some blocks are still missing." : "The order isn't right yet. Remember: Scratch runs top to bottom!";
      if (stage) { stage.opts.onDone = () => (ok ? win() : oops(hint)); stage.run(placed.map((p) => p.src).join("\n")); }
      else ok ? win() : oops(hint);
    });
  }

  function renderBuild(t, body, win, done, lv, k) {
    const saved = state.done[tkey(lv, k)] ? t.steps.map(() => true) : (state.ticks && state.ticks[tkey(lv, k)]) || [];
    body.innerHTML = `
      <div class="build">
        <p>Open <a href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noopener">Scratch ↗</a> and make this. Tick each step when it works.</p>
        <ul class="checks">${t.steps.map((s, i) => `<li><label><input type="checkbox" data-i="${i}" ${saved[i] ? "checked" : ""}> <span>${esc(s)}</span></label></li>`).join("")}</ul>
        <button class="btn" id="builtIt" ${done ? "" : "disabled"}>🎉 I built it!</button>
        <p class="small muted">Show your teacher or a friend when it's done!</p>
      </div>`;
    const boxes = [...body.querySelectorAll(".checks input")];
    const btn = body.querySelector("#builtIt");
    const sync = () => {
      const ticks = boxes.map((b) => b.checked);
      state.ticks = state.ticks || {};
      state.ticks[tkey(lv, k)] = ticks;
      save();
      btn.disabled = !ticks.every(Boolean);
    };
    boxes.forEach((b) => (b.onchange = sync));
    sync();
    btn.onclick = () => win("You made a real Scratch project!");
  }

  /* ======================================================
     VIEW: Level done - the badge
     ====================================================== */
  function viewDone(lv) {
    if (!levelDone(lv)) { location.hash = `#/level/${lv.id}`; return; }
    setColor(lv.color);
    setCrumbs([["🏠 Home", "#/"], ["🐱 Scratch Lab", "#/lab"], [`Level ${lv.id}`], ["🏅 Badge"]]);
    const next = level(lv.id + 1);
    app.innerHTML = `
      ${levelTop(lv, "done")}
      <div class="page center celebrate" style="--lv:${lv.color}">
        <div class="badge-big">${lv.badge.emoji}</div>
        <p class="modal-kicker">Level ${lv.id} complete!</p>
        <h2>${esc(lv.badge.name)}</h2>
        <p>${esc(lv.badge.text)}</p>
        <p>${starRow(doneCount(lv), lv.practice.length)}</p>
        <div class="page-nav center">
          <a class="btn ghost" href="#/lab">🗺️ All levels</a>
          ${next ? `<a class="btn big go" href="#/level/${next.id}">Level ${next.id}: ${esc(next.name)} ➡</a>` : `<a class="btn big go" href="#/badges">See all my badges 👑</a>`}
        </div>
      </div>`;
    confetti();
  }

  /* ======================================================
     VIEW: Badges
     ====================================================== */
  function viewBadges() {
    setColor("#8b5cf6");
    setCrumbs([["🏠 Home", "#/"], ["🏅 My badges"]]);
    const got = ALL_BADGES.filter((b) => state.badges[b.id]).length;
    app.innerHTML = `
      <section class="hero small"><h1>🏅 My badges</h1><p>You have <b>${got}</b> of <b>${ALL_BADGES.length}</b> badges and <b>${stars()}</b> of <b>${TOTAL_TASKS}</b> stars.</p></section>
      <div class="badges">${ALL_BADGES.map((b) => `
        <div class="badge ${state.badges[b.id] ? "on" : ""}">
          <div class="badge-emoji">${state.badges[b.id] ? b.emoji : "❔"}</div>
          <b>${esc(b.name)}</b><small>${esc(b.text)}</small>
        </div>`).join("")}</div>`;
  }


  /* ======================================================
     VIEW: Playground - free drag-and-drop block workspace (jQuery UI)
     ====================================================== */
  const PLAY_BLOCKS = [
    "ev when 🏁 clicked", "mo go to x: (0) y: (0)", "mo move (50) steps", "mo turn ↻ (90) degrees", "mo turn ↺ (90) degrees",
    "mo glide (1) secs to x: (100) y: (50)", "pen pen down", "pen pen up", "pen erase all", "pen stamp", "pen set pen color to [#ff0000]",
    "pen change pen size by (2)", "lo say [Hello!] for (2) seconds", "lo next costume", "lo change size by (10)", "lo show", "lo hide",
    "ctl wait (0.5) seconds", "ctl repeat (4)\n  mo move (80) steps\n  mo turn ↻ (90) degrees", "ctl repeat (10)\n  mo move (20) steps\n  mo turn ↻ (36) degrees",
    "ctl repeat (36)\n  mo move (10) steps\n  mo turn ↻ (10) degrees\n  pen stamp",
  ];
  function viewPlay() {
    setColor("#4c97ff");
    setCrumbs([["🏠 Home", "#/"], ["🧪 Playground", null]]);
    app.innerHTML = `<section class="hero small"><h1>🧪 Block Playground</h1><p><b>Drag</b> blocks from the toolbox into your script. Drag to re-order. Drop a block on the 🗑️ to delete it. Then press <b>Run</b>!</p></section>
      <div class="order-wrap with-stage play">
        <div class="tray"><div class="tray-label">🧰 Toolbox (drag copies out)</div><div class="tray-items" id="palette">${PLAY_BLOCKS.map((b) => `<div class="piece" data-src="${esc(b)}">${scriptHtml(b)}</div>`).join("")}</div></div>
        <div class="tray script-area"><div class="tray-label">📜 Your script</div><div class="tray-items drag-list" id="myscript"></div><div class="trash" id="trash">🗑️ drop here to delete</div></div>
        <div class="stage-host"></div></div>
      <div class="fill-actions"><button class="btn ghost" id="clearPlay">🧹 Clear script</button></div>`;
    const stage = new MiniStage(app.querySelector(".stage-host"), { grid: true });
    const $s = $("#myscript");
    const sync = () => { stage.setScript($s.children(".piece").map(function () { return $(this).attr("data-src"); }).get().join("\n")); };
    $("#palette .piece").draggable({ helper: "clone", connectToSortable: "#myscript", revert: "invalid", appendTo: document.body, zIndex: 9999 });
    $s.sortable({ items: "> .piece", tolerance: "pointer", placeholder: "drop-slot", forcePlaceholderSize: true, appendTo: document.body, zIndex: 9999,
      receive: sync, update: sync, stop: function () { $s.children(".ui-draggable").removeClass("ui-draggable ui-draggable-handle").css({ width: "", height: "", position: "", left: "", top: "" }); sync(); } });
    $("#trash").droppable({ accept: ".piece", tolerance: "touch", hoverClass: "hot", drop: (e, ui) => { ui.draggable.remove(); sync(); } });
    $s.on("dblclick", ".piece", function () { $(this).remove(); sync(); });
    $("#clearPlay").on("click", () => { $s.empty(); sync(); });
    sync();
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, "").split("/");
    updateHeader();
    window.scrollTo(0, 0);
    if (h[0] === "lab") return viewLab();
    if (h[0] === "badges") return viewBadges();
    if (h[0] === "play") return viewPlay();
    if (h[0] === "level") {
      const lv = level(h[1]);
      if (!lv) return viewLab();
      if (!unlocked(lv)) { location.hash = "#/lab"; return; }
      if (h[2] === "study") return viewStudy(lv, +h[3] || 0);
      if (h[2] === "practice") return viewPractice(lv, +h[3] || 0);
      if (h[2] === "done") return viewDone(lv);
      // just "#/level/N": go to the right step
      if (levelDone(lv)) { location.hash = `#/level/${lv.id}/done`; return; }
      if (!lessonRead(lv)) { location.hash = `#/level/${lv.id}/study/${Math.min(state.seen[lv.id] || 0, lv.lesson.length - 1)}`; return; }
      location.hash = `#/level/${lv.id}/practice/${firstOpenTask(lv)}`;
      return;
    }
    viewHome();
  }
  window.addEventListener("hashchange", route);

  document.getElementById("unlockAll").onchange = (e) => { state.teacher = e.target.checked; save(); route(); };
  document.getElementById("resetBtn").onclick = () => {
    if (!document.getElementById("resetBtn").dataset.sure) {
      const b = document.getElementById("resetBtn");
      b.dataset.sure = "1"; b.textContent = "Tap again to erase all progress";
      setTimeout(() => { delete b.dataset.sure; b.textContent = "♻️ Start over"; }, 4000);
      return;
    }
    state = { read: {}, seen: {}, done: {}, miss: {}, badges: {}, teacher: false };
    save();
    location.hash = "#/";
    route();
  };

  /* ---------- little helpers ---------- */
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  const cv = document.getElementById("confetti");
  const cx = cv.getContext("2d");
  let bits = [], anim = null;
  function confetti(n = 140) {
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ["#ffd23f", "#ff6b9a", "#4c97ff", "#59c059", "#9966ff", "#ff8a3d"];
    for (let i = 0; i < n; i++) bits.push({ x: Math.random() * cv.width, y: -20 - Math.random() * 200, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, r: Math.random() * 6.28, c: pick(colors), s: 6 + Math.random() * 6 });
    if (!anim) tick();
  }
  function miniBurst() { confetti(45); }
  function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter((b) => b.y < cv.height + 20);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.vy += .05; b.r += .1;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); cx.restore();
    }
    anim = bits.length ? requestAnimationFrame(tick) : null;
    if (!anim) cx.clearRect(0, 0, cv.width, cv.height);
  }

  route();
})();
