(function () {
  const KEY = "dailyGames.v1";
  const games = window.GAMES;

  // ---------- Storage ----------
  // state = { history: { "2026-12-07": ["wordle", ...] }, favs: ["wordle"] }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.history) return { history: s.history, favs: s.favs || [] };
    } catch (e) {}
    return { history: {}, favs: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  let state = load();

  // ---------- Dates (local time) ----------
  function dayKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function shift(key, delta) {
    const [y, m, d] = key.split("-").map(Number);
    return dayKey(new Date(y, m - 1, d + delta));
  }
  let today = dayKey(new Date());

  const playedOn = (key) => state.history[key] || [];
  const isDone = (id, key = today) => playedOn(key).includes(id);

  // Streak = consecutive days ending today (or yesterday, if not yet played today)
  function countBack(test) {
    let key = test(today) ? today : shift(today, -1);
    let n = 0;
    while (test(key)) { n++; key = shift(key, -1); }
    return n;
  }
  const gameStreak = (id) => countBack((k) => isDone(id, k));
  const dayStreak = () => countBack((k) => playedOn(k).length > 0);
  const perfectStreak = () => countBack((k) => games.every((g) => isDone(g.id, k)));

  // ---------- Actions ----------
  function toggle(id) {
    const list = new Set(playedOn(today));
    if (list.has(id)) list.delete(id); else list.add(id);
    state.history[today] = [...list];
    save();
    render();
    if (list.size === games.length) toast("🎉 Perfect day — every game done!");
  }
  function toggleFav(id) {
    const favs = new Set(state.favs);
    favs.has(id) ? favs.delete(id) : favs.add(id);
    state.favs = [...favs];
    save();
    render();
  }
  function urlFor(g) {
    return g.url || "https://www.google.com/search?q=" + encodeURIComponent(g.name + " daily game");
  }

  // ---------- UI ----------
  const $ = (id) => document.getElementById(id);
  let filter = "all";
  let query = "";

  function renderChips() {
    $("chips").innerHTML = Object.entries(window.CATEGORIES)
      .map(([k, label]) => `<button class="chip ${k === filter ? "active" : ""}" data-cat="${k}">${label}</button>`)
      .join("");
  }

  function render() {
    const now = dayKey(new Date());
    if (now !== today) today = now; // rolled past midnight

    $("today").textContent = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

    const done = games.filter((g) => isDone(g.id)).length;
    $("doneCount").textContent = done;
    $("totalCount").textContent = games.length;
    $("barFill").style.width = (done / games.length) * 100 + "%";
    $("dayStreak").textContent = dayStreak();
    const ps = perfectStreak();
    $("perfect").textContent = ps ? `🏆 ${ps} perfect day${ps > 1 ? "s" : ""}` : "";

    const favs = new Set(state.favs);
    const list = games
      .filter((g) => filter === "all" || g.cat === filter)
      .filter((g) => g.name.toLowerCase().includes(query))
      .map((g, i) => ({ g, i, done: isDone(g.id), fav: favs.has(g.id) }))
      .sort((a, b) => (a.done - b.done) || (b.fav - a.fav) || (a.i - b.i));

    $("empty").hidden = list.length > 0;
    $("grid").innerHTML = list.map(({ g, done, fav }) => {
      const s = gameStreak(g.id);
      return `
        <a class="card ${done ? "done" : ""}" href="${urlFor(g)}" target="_blank" rel="noopener" data-id="${g.id}">
          <div class="card-top">
            <span class="emoji">${g.emoji}</span>
            <button class="icon-btn star ${fav ? "on" : ""}" data-fav="${g.id}" aria-label="Pin">${fav ? "★" : "☆"}</button>
          </div>
          <div>
            <div class="name">${g.name}</div>
            <div class="meta">
              <span class="streak ${s > 0 ? "hot" : ""}">${s > 0 ? "🔥 " + s : "No streak"}${g.url ? "" : ' <span class="search-tag">· search</span>'}</span>
              <button class="check" data-check="${g.id}" aria-label="Mark played">✓</button>
            </div>
          </div>
        </a>`;
    }).join("");
  }

  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2500);
  }

  // ---------- Events ----------
  $("grid").addEventListener("click", (e) => {
    const check = e.target.closest("[data-check]");
    const fav = e.target.closest("[data-fav]");
    if (check) { e.preventDefault(); toggle(check.dataset.check); return; }
    if (fav) { e.preventDefault(); toggleFav(fav.dataset.fav); return; }
    // Opening a game: nudge the checkbox so it's easy to mark when you come back
    const card = e.target.closest(".card");
    if (card && !card.classList.contains("done")) {
      setTimeout(() => {
        const c = document.querySelector(`.card[data-id="${card.dataset.id}"]`);
        if (c) c.classList.add("nudge");
      }, 300);
    }
  });

  $("chips").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    filter = chip.dataset.cat;
    renderChips();
    render();
  });

  $("search").addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    render();
  });

  $("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `daily-games-${today}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  $("importInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data.history) throw new Error();
      state = { history: data.history, favs: data.favs || [] };
      save();
      render();
      toast("Data imported");
    } catch (err) {
      toast("That file didn't look right");
    }
    e.target.value = "";
  });

  // Two taps to confirm, so no browser dialog is needed
  let resetArmed = false;
  $("resetBtn").addEventListener("click", (e) => {
    if (!resetArmed) {
      resetArmed = true;
      e.target.textContent = "Tap again to confirm";
      setTimeout(() => { resetArmed = false; e.target.textContent = "Reset today"; }, 3000);
      return;
    }
    delete state.history[today];
    save();
    render();
    resetArmed = false;
    e.target.textContent = "Reset today";
    toast("Today cleared");
  });

  // Refresh when you come back to the tab (and after midnight)
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  setInterval(() => { if (dayKey(new Date()) !== today) render(); }, 60000);

  renderChips();
  render();
})();
