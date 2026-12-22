const invoke = window.__TAURI__.core.invoke;
const state = { games: [], sessions: [], page: "overview" };
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) return remainder + "m";
  return remainder ? hours + "h " + remainder + "m" : hours + "h";
}

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function showModal(id) {
  $("#" + id).classList.add("is-active");
}

function closeModals() {
  $$(".modal").forEach((modal) => modal.classList.remove("is-active"));
}

function setPage(page) {
  state.page = page;
  $$(".page").forEach((element) => element.classList.toggle("is-visible", element.id === "page-" + page));
  $$(".menu-item").forEach((element) => element.classList.toggle("is-active", element.dataset.page === page));
  $("#page-eyebrow").textContent = ({
    overview: "YOUR PERSONAL GAMING ARCHIVE",
    library: "THE COLLECTION",
    sessions: "THE JOURNEY SO FAR"
  })[page] || "GAMING OBSERVATORY";
  if (page === "library") renderGames();
  if (page === "sessions") renderSessions();
}

function renderGameCard(game) {
  const initial = escapeHtml((game.title.trim()[0] || "?").toUpperCase());
  return `<article class="game-card" data-game-id="${game.id}">
    <div class="game-art">${initial}</div>
    <div class="game-info"><strong>${escapeHtml(game.title)}</strong>
      <div class="game-meta">${escapeHtml([game.platform, game.genre].filter(Boolean).join(" · ") || "Platform not set")} · ${game.session_count} sessions</div>
      <span class="status-tag ${game.status.toLowerCase()}">${escapeHtml(game.status)}</span>
    </div>
    <div class="game-hours">${formatDuration(game.total_minutes)}</div>
  </article>`;
}

function renderGames() {
  const search = ($("#game-search")?.value || "").toLowerCase();
  const status = $("#status-filter")?.value || "";
  const games = state.games.filter((game) =>
    game.title.toLowerCase().includes(search) &&
    (!status || game.status === status)
  );
  $("#game-list").innerHTML = games.length
    ? games.map(renderGameCard).join("")
    : '<div class="panel-card empty-state">No games found. Add one to get your archive started.</div>';
}

function renderSessionRows(sessions) {
  if (!sessions.length) return '<div class="empty-state">No sessions logged yet. Your next gaming session can be the first.</div>';
  return sessions.map((session) => `<div class="session-row">
    <div class="session-date">${escapeHtml(session.played_on)}</div>
    <div><div class="session-title">${escapeHtml(session.game_title)}</div>
      ${session.notes ? '<div class="session-notes">' + escapeHtml(session.notes) + '</div>' : ""}
    </div>
    <div class="session-duration">${formatDuration(session.duration_minutes)}</div>
  </div>`).join("");
}

function renderSessions() {
  $("#session-list").innerHTML = renderSessionRows(state.sessions);
}

function renderOverview(dashboard) {
  $("#stat-games").textContent = dashboard.game_count;
  $("#stat-hours").innerHTML = Math.floor(dashboard.total_minutes / 60) + '<span class="stat-unit">h</span>';
  $("#stat-sessions").textContent = dashboard.session_count;
  $("#stat-completed").textContent = dashboard.completed_count;

  const playing = dashboard.currently_playing;
  $("#playing-list").classList.toggle("empty-state", playing.length === 0);
  $("#playing-list").innerHTML = playing.length
    ? playing.map(renderGameCard).join("")
    : "Nothing on the go just yet. Add a game and set its status to Playing.";
  $("#recent-list").innerHTML = renderSessionRows(dashboard.recent_sessions);
}

async function refresh() {
  try {
    const [games, sessions, dashboard] = await Promise.all([
      invoke("list_games"),
      invoke("list_sessions"),
      invoke("get_dashboard")
    ]);
    state.games = games;
    state.sessions = sessions;
    renderOverview(dashboard);
    if (state.page === "library") renderGames();
    if (state.page === "sessions") renderSessions();
  } catch (error) {
    notify("Couldn't load your archive: " + error);
  }
}

function openGameDetails(id) {
  const game = state.games.find((item) => item.id === id);
  if (!game) return;
  const form = $("#detail-form");
  form.elements.id.value = game.id;
  form.elements.platform.value = game.platform;
  form.elements.genre.value = game.genre;
  form.elements.status.value = game.status;
  form.elements.rating.value = game.rating ?? "";
  form.elements.notes.value = game.notes;
  $("#detail-title").textContent = game.title;
  showModal("detail-modal");
}

$$("[data-page]").forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  setPage(link.dataset.page);
}));

$("#open-add-game").addEventListener("click", () => showModal("game-modal"));
$("#open-add-session").addEventListener("click", () => {
  if (!state.games.length) {
    notify("Add a game to your library first.");
    return;
  }
  const select = $("#session-game");
  select.innerHTML = state.games.map((game) =>
    `<option value="${game.id}">${escapeHtml(game.title)} · ${escapeHtml(game.platform || "Platform not set")}</option>`
  ).join("");
  $("#session-date").value = new Date().toISOString().slice(0, 10);
  showModal("session-modal");
});

$$(".close-modal, .modal-background").forEach((element) => element.addEventListener("click", closeModals));
$$(".modal-card").forEach((element) => element.addEventListener("click", (event) => event.stopPropagation()));

$("#game-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  try {
    await invoke("add_game", {
      title: data.get("title"),
      platform: data.get("platform") || "",
      genre: data.get("genre") || "",
      status: data.get("status")
    });
    form.reset();
    closeModals();
    await refresh();
    notify("Game added to your library.");
  } catch (error) {
    notify("Couldn't add game: " + error);
  }
});

$("#session-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  try {
    await invoke("add_session", {
      gameId: Number(data.get("game_id")),
      playedOn: data.get("played_on"),
      durationMinutes: Number(data.get("duration_minutes")),
      notes: data.get("notes") || ""
    });
    form.reset();
    closeModals();
    await refresh();
    notify("Session saved. Nice one.");
  } catch (error) {
    notify("Couldn't save session: " + error);
  }
});

$("#detail-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const rating = data.get("rating");
  try {
    await invoke("update_game", {
      id: Number(data.get("id")),
      platform: data.get("platform") || "",
      genre: data.get("genre") || "",
      status: data.get("status"),
      rating: rating ? Number(rating) : null,
      notes: data.get("notes") || ""
    });
    closeModals();
    await refresh();
    notify("Game record updated.");
  } catch (error) {
    notify("Couldn't update game: " + error);
  }
});

$("#delete-game").addEventListener("click", async () => {
  const id = Number($("#detail-form").elements.id.value);
  const game = state.games.find((item) => item.id === id);
  if (!game || !window.confirm('Delete "' + game.title + '" and all its logged sessions? This cannot be undone.')) return;
  try {
    await invoke("delete_game", { id });
    closeModals();
    await refresh();
    notify("Game and its sessions deleted.");
  } catch (error) {
    notify("Couldn't delete game: " + error);
  }
});

$("#game-list").addEventListener("click", (event) => {
  const card = event.target.closest("[data-game-id]");
  if (card) openGameDetails(Number(card.dataset.gameId));
});
$("#playing-list").addEventListener("click", (event) => {
  const card = event.target.closest("[data-game-id]");
  if (card) openGameDetails(Number(card.dataset.gameId));
});
$("#game-search").addEventListener("input", renderGames);
$("#status-filter").addEventListener("change", renderGames);

$("#today-label").textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
}).format(new Date()).toUpperCase();

refresh();
