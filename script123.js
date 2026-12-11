/* CineMatch - movie recommendation site (vanilla JavaScript, no dependencies) */

/* ---------- Data ---------- */
const MOVIES = [
  { id: 1, title: "The Shawshank Redemption", year: 1994, genres: ["Drama"], rating: 9.3, runtime: 142, director: "Frank Darabont", description: "A banker wrongly convicted of murder forms an unlikely friendship in prison and never gives up hope of freedom." },
  { id: 2, title: "The Godfather", year: 1972, genres: ["Crime", "Drama"], rating: 9.2, runtime: 175, director: "Francis Ford Coppola", description: "The aging patriarch of a crime dynasty hands control of his empire to his reluctant youngest son." },
  { id: 3, title: "The Dark Knight", year: 2008, genres: ["Action", "Crime", "Drama"], rating: 9.0, runtime: 152, director: "Christopher Nolan", description: "Batman faces the Joker, an anarchic criminal mastermind who pushes Gotham to its breaking point." },
  { id: 4, title: "Inception", year: 2010, genres: ["Sci-Fi", "Action", "Thriller"], rating: 8.8, runtime: 148, director: "Christopher Nolan", description: "A thief who steals secrets from people's dreams is offered a chance to plant an idea instead." },
  { id: 5, title: "Interstellar", year: 2014, genres: ["Sci-Fi", "Drama", "Adventure"], rating: 8.7, runtime: 169, director: "Christopher Nolan", description: "Explorers travel through a wormhole in search of a new home for humanity as Earth fails." },
  { id: 6, title: "Parasite", year: 2019, genres: ["Thriller", "Drama", "Comedy"], rating: 8.5, runtime: 132, director: "Bong Joon-ho", description: "A poor family schemes its way into the lives of a wealthy household, with unexpected consequences." },
  { id: 7, title: "Spirited Away", year: 2001, genres: ["Animation", "Fantasy", "Adventure"], rating: 8.6, runtime: 125, director: "Hayao Miyazaki", description: "A girl wanders into a world of spirits and must work in a bathhouse to free her parents." },
  { id: 8, title: "The Matrix", year: 1999, genres: ["Sci-Fi", "Action"], rating: 8.7, runtime: 136, director: "The Wachowskis", description: "A hacker discovers that reality is a simulation and joins a rebellion against its machine rulers." },
  { id: 9, title: "Pulp Fiction", year: 1994, genres: ["Crime", "Drama"], rating: 8.9, runtime: 154, director: "Quentin Tarantino", description: "Intertwined stories of hitmen, a boxer and a gangster's wife unfold across Los Angeles." },
  { id: 10, title: "Forrest Gump", year: 1994, genres: ["Drama", "Romance"], rating: 8.8, runtime: 142, director: "Robert Zemeckis", description: "A kind-hearted man with a low IQ unwittingly takes part in defining moments of American history." },
  { id: 11, title: "Gladiator", year: 2000, genres: ["Action", "Drama", "Adventure"], rating: 8.5, runtime: 155, director: "Ridley Scott", description: "A betrayed Roman general becomes a gladiator and seeks revenge on the corrupt emperor." },
  { id: 12, title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, genres: ["Fantasy", "Adventure"], rating: 8.8, runtime: 178, director: "Peter Jackson", description: "A hobbit and a band of allies set out to destroy a powerful ring before the Dark Lord claims it." },
  { id: 13, title: "Whiplash", year: 2014, genres: ["Drama", "Music"], rating: 8.5, runtime: 106, director: "Damien Chazelle", description: "An ambitious young drummer is pushed to his limits by a ruthless music instructor." },
  { id: 14, title: "Toy Story", year: 1995, genres: ["Animation", "Comedy", "Family"], rating: 8.3, runtime: 81, director: "John Lasseter", description: "A cowboy doll feels threatened when a flashy space ranger toy becomes his owner's new favourite." },
  { id: 15, title: "Coco", year: 2017, genres: ["Animation", "Family", "Fantasy", "Music"], rating: 8.4, runtime: 105, director: "Lee Unkrich", description: "A boy who dreams of becoming a musician journeys into the Land of the Dead to uncover his family's history." },
  { id: 16, title: "3 Idiots", year: 2009, genres: ["Comedy", "Drama"], rating: 8.4, runtime: 170, director: "Rajkumar Hirani", description: "Two friends search for their long-lost college buddy who taught them to chase excellence, not grades." },
  { id: 17, title: "Dangal", year: 2016, genres: ["Drama", "Sports"], rating: 8.3, runtime: 161, director: "Nitesh Tiwari", description: "A former wrestler trains his daughters to become world-class champions against social odds." },
  { id: 18, title: "Lagaan", year: 2001, genres: ["Drama", "Sports", "Musical"], rating: 8.1, runtime: 224, director: "Ashutosh Gowariker", description: "Villagers under British rule accept a cricket match as a chance to cancel their crushing tax." },
  { id: 19, title: "Zindagi Na Milegi Dobara", year: 2011, genres: ["Comedy", "Drama", "Adventure"], rating: 8.2, runtime: 155, director: "Zoya Akhtar", description: "Three friends take a road trip across Spain before one of them marries, confronting their fears along the way." },
  { id: 20, title: "Get Out", year: 2017, genres: ["Horror", "Thriller", "Mystery"], rating: 7.7, runtime: 104, director: "Jordan Peele", description: "A young man visiting his girlfriend's family estate uncovers a disturbing secret." },
  { id: 21, title: "The Conjuring", year: 2013, genres: ["Horror", "Mystery"], rating: 7.5, runtime: 112, director: "James Wan", description: "Paranormal investigators help a family terrorised by a dark presence in their farmhouse." },
  { id: 22, title: "Superbad", year: 2007, genres: ["Comedy"], rating: 7.6, runtime: 113, director: "Greg Mottola", description: "Two inseparable high-school friends try to make a memorable last night before graduation." },
  { id: 23, title: "The Grand Budapest Hotel", year: 2014, genres: ["Comedy", "Adventure", "Crime"], rating: 8.1, runtime: 99, director: "Wes Anderson", description: "A legendary concierge and his young lobby boy are swept into a caper involving a stolen painting." },
  { id: 24, title: "La La Land", year: 2016, genres: ["Romance", "Music", "Drama", "Musical"], rating: 8.0, runtime: 128, director: "Damien Chazelle", description: "A jazz pianist and an aspiring actress chase their dreams and fall in love in Los Angeles." },
  { id: 25, title: "The Notebook", year: 2004, genres: ["Romance", "Drama"], rating: 7.8, runtime: 123, director: "Nick Cassavetes", description: "A poor young man and a wealthy girl fall in love one summer, a story retold decades later." },
  { id: 26, title: "Mad Max: Fury Road", year: 2015, genres: ["Action", "Sci-Fi", "Adventure"], rating: 8.1, runtime: 120, director: "George Miller", description: "In a desert wasteland, a drifter and a rebel warrior flee a tyrant in a relentless chase." },
  { id: 27, title: "Se7en", year: 1995, genres: ["Crime", "Thriller", "Mystery"], rating: 8.6, runtime: 127, director: "David Fincher", description: "Two detectives hunt a serial killer who bases his murders on the seven deadly sins." },
  { id: 28, title: "Knives Out", year: 2019, genres: ["Mystery", "Comedy", "Crime"], rating: 7.9, runtime: 130, director: "Rian Johnson", description: "A detective investigates the death of a wealthy novelist surrounded by his scheming family." },
  { id: 29, title: "Spider-Man: Into the Spider-Verse", year: 2018, genres: ["Animation", "Action", "Adventure", "Family"], rating: 8.4, runtime: 117, director: "Bob Persichetti, Peter Ramsey, Rodney Rothman", description: "Teen Miles Morales becomes Spider-Man and meets heroes from other dimensions." },
  { id: 30, title: "Blade Runner 2049", year: 2017, genres: ["Sci-Fi", "Drama", "Mystery"], rating: 8.0, runtime: 164, director: "Denis Villeneuve", description: "A new blade runner unearths a long-buried secret that could plunge society into chaos." },
  { id: 31, title: "Gone Girl", year: 2014, genres: ["Mystery", "Thriller", "Drama"], rating: 8.1, runtime: 149, director: "David Fincher", description: "A man becomes the prime suspect when his wife vanishes on their fifth anniversary." },
  { id: 32, title: "Dune", year: 2021, genres: ["Sci-Fi", "Adventure", "Drama"], rating: 8.0, runtime: 155, director: "Denis Villeneuve", description: "A gifted young heir is drawn into a war over the desert planet that holds the galaxy's most valuable resource." },
  { id: 33, title: "Barfi!", year: 2012, genres: ["Romance", "Comedy", "Drama"], rating: 8.1, runtime: 151, director: "Anurag Basu", description: "A charming deaf-mute man and the two women in his life, told across different timelines." },
  { id: 34, title: "Andhadhun", year: 2018, genres: ["Thriller", "Comedy", "Crime"], rating: 8.2, runtime: 139, director: "Sriram Raghavan", description: "A pianist who pretends to be blind gets tangled in a murder he was never meant to witness." },
  { id: 35, title: "Rang De Basanti", year: 2006, genres: ["Drama"], rating: 8.1, runtime: 167, director: "Rakeysh Omprakash Mehra", description: "A group of college friends are transformed while acting in a film about India's freedom fighters." },
  { id: 36, title: "Dilwale Dulhania Le Jayenge", year: 1995, genres: ["Romance", "Drama", "Musical"], rating: 8.0, runtime: 189, director: "Aditya Chopra", description: "Two young travellers fall in love on a trip across Europe, but his family's traditions stand in the way." }
];

const MOODS = [
  { key: "happy",       label: "😄 Feel-good",    genres: ["Comedy", "Animation", "Family", "Musical"] },
  { key: "thrilled",    label: "⚡ Adrenaline",    genres: ["Action", "Thriller", "Crime"] },
  { key: "thoughtful",  label: "🧠 Mind-bending", genres: ["Sci-Fi", "Mystery", "Drama"] },
  { key: "romantic",    label: "💕 Romantic",     genres: ["Romance"] },
  { key: "scared",      label: "😱 Scary",        genres: ["Horror"] },
  { key: "adventurous", label: "🧭 Adventurous",  genres: ["Adventure", "Fantasy"] }
];

/* ---------- State ---------- */
const STORAGE_KEY = "cinematch.watchlist";
const DEFAULT_STATE = { view: "discover", query: "", genre: "all", minRating: 0, sort: "rating", mood: null };

const state = { ...DEFAULT_STATE };
const watchlist = loadWatchlist();

/* ---------- DOM ---------- */
const $ = (id) => document.getElementById(id);
const els = {
  tabs: document.querySelectorAll(".tab"),
  watchCount: $("watchCount"),
  search: $("searchInput"),
  surprise: $("surpriseBtn"),
  moods: $("moods"),
  forYou: $("forYouSection"),
  forYouTitle: $("forYouTitle"),
  forYouRow: $("forYouRow"),
  genre: $("genreFilter"),
  rating: $("ratingFilter"),
  sort: $("sortFilter"),
  reset: $("resetBtn"),
  info: $("resultsInfo"),
  grid: $("movieGrid"),
  empty: $("emptyState"),
  emptyText: $("emptyText"),
  modal: $("modal"),
  modalPoster: $("modalPoster"),
  modalTitle: $("modalTitle"),
  modalMeta: $("modalMeta"),
  modalGenres: $("modalGenres"),
  modalDesc: $("modalDesc"),
  modalDirector: $("modalDirector"),
  modalSave: $("modalSave"),
  modalSimilar: $("modalSimilar"),
  toast: $("toast")
};

let currentModalId = null;
let lastFocused = null;
let toastTimer = null;
let searchTimer = null;

/* ---------- Helpers ---------- */
function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function loadWatchlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const ids = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(ids) ? ids.filter(Number.isInteger) : []);
  } catch {
    return new Set();
  }
}

function saveWatchlist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...watchlist]));
  } catch {
    /* storage unavailable (private mode etc.) - the watchlist still works for this session */
  }
}

function getMovie(id) {
  return MOVIES.find((m) => m.id === id);
}

function posterStyle(title) {
  let hue = 0;
  for (const ch of title) hue = (hue * 31 + ch.charCodeAt(0)) % 360;
  return `background:linear-gradient(145deg,hsl(${hue},70%,40%),hsl(${(hue + 55) % 360},75%,20%))`;
}

function initials(title) {
  const skip = new Set(["the", "of", "a", "an", "and"]);
  const words = title.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w) => !skip.has(w.toLowerCase()));
  return (meaningful.length ? meaningful : words).slice(0, 3).map((w) => w[0].toUpperCase()).join("");
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
}

/* ---------- Filtering & recommendations ---------- */
function getFiltered() {
  const q = state.query.trim().toLowerCase();
  const moodGenres = state.mood ? MOODS.find((m) => m.key === state.mood).genres : null;

  const list = MOVIES.filter((m) => {
    if (state.view === "watchlist" && !watchlist.has(m.id)) return false;
    if (state.genre !== "all" && !m.genres.includes(state.genre)) return false;
    if (m.rating < state.minRating) return false;
    if (moodGenres && !m.genres.some((g) => moodGenres.includes(g))) return false;
    if (q) {
      const haystack = [m.title, m.director, m.year, m.genres.join(" ")].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const sorters = {
    rating: (a, b) => b.rating - a.rating || a.title.localeCompare(b.title),
    newest: (a, b) => b.year - a.year || b.rating - a.rating,
    oldest: (a, b) => a.year - b.year || b.rating - a.rating,
    title: (a, b) => a.title.localeCompare(b.title),
    runtime: (a, b) => a.runtime - b.runtime
  };
  return list.sort(sorters[state.sort] || sorters.rating);
}

/* Recommends unwatched movies that share genres with the user's watchlist.
   With an empty watchlist it falls back to the top-rated movies. */
function getRecommendations(limit = 10) {
  const unseen = MOVIES.filter((m) => !watchlist.has(m.id));

  if (watchlist.size === 0) {
    return { title: "Top rated picks", list: [...unseen].sort((a, b) => b.rating - a.rating).slice(0, limit) };
  }

  const profile = {};
  watchlist.forEach((id) => {
    const movie = getMovie(id);
    if (movie) movie.genres.forEach((g) => { profile[g] = (profile[g] || 0) + 1; });
  });

  const scored = unseen
    .map((m) => ({ m, score: m.genres.reduce((sum, g) => sum + (profile[g] || 0), 0) * 2 + m.rating }))
    .sort((a, b) => b.score - a.score);

  return { title: "Recommended for you", list: scored.slice(0, limit).map((x) => x.m) };
}

function getSimilar(movie, limit = 6) {
  return MOVIES
    .filter((m) => m.id !== movie.id)
    .map((m) => ({ m, overlap: m.genres.filter((g) => movie.genres.includes(g)).length }))
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || b.m.rating - a.m.rating)
    .slice(0, limit)
    .map((x) => x.m);
}

/* ---------- Rendering ---------- */
function cardHTML(m) {
  const saved = watchlist.has(m.id);
  return `
    <article class="card" data-id="${m.id}" tabindex="0" aria-label="${esc(m.title)}, ${m.year}, rated ${m.rating.toFixed(1)}">
      <div class="poster" style="${posterStyle(m.title)}">
        <span class="initials">${esc(initials(m.title))}</span>
        <span class="rating">⭐ ${m.rating.toFixed(1)}</span>
        <button class="save-btn ${saved ? "saved" : ""}" type="button" data-save="${m.id}"
                aria-pressed="${saved}" aria-label="${saved ? "Remove from" : "Add to"} watchlist: ${esc(m.title)}">${saved ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <h3>${esc(m.title)}</h3>
        <p class="meta">${m.year} • ${esc(m.genres.slice(0, 2).join(" / "))}</p>
      </div>
    </article>`;
}

function isFiltering() {
  return Boolean(state.query.trim() || state.mood || state.genre !== "all" || state.minRating > 0);
}

function renderTabs() {
  els.tabs.forEach((tab) => {
    const active = tab.dataset.view === state.view;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  els.watchCount.textContent = watchlist.size;
}

function renderMoods() {
  els.moods.innerHTML = MOODS.map((m) =>
    `<button class="mood ${state.mood === m.key ? "active" : ""}" type="button" data-mood="${m.key}" aria-pressed="${state.mood === m.key}">${m.label}</button>`
  ).join("");
}

function renderForYou() {
  if (state.view !== "discover" || isFiltering()) {
    els.forYou.hidden = true;
    return;
  }
  const { title, list } = getRecommendations(10);
  els.forYouTitle.textContent = title;
  els.forYouRow.innerHTML = list.map(cardHTML).join("");
  els.forYou.hidden = list.length === 0;
}

function renderGrid() {
  const list = getFiltered();
  els.grid.innerHTML = list.map(cardHTML).join("");
  els.empty.hidden = list.length > 0;

  if (list.length === 0) {
    els.emptyText.textContent = state.view === "watchlist" && !isFiltering()
      ? "Your watchlist is empty. Tap the ♡ on any movie to save it here."
      : "No movies match your filters. Try a different search or reset the filters.";
  }

  const label = state.view === "watchlist" ? "in your watchlist" : "found";
  els.info.textContent = list.length ? `${list.length} movie${list.length === 1 ? "" : "s"} ${label}` : "";
}

function render() {
  renderTabs();
  renderMoods();
  renderForYou();
  renderGrid();
}

/* ---------- Watchlist ---------- */
function toggleWatchlist(id) {
  const movie = getMovie(id);
  if (!movie) return;

  if (watchlist.has(id)) {
    watchlist.delete(id);
    showToast(`Removed "${movie.title}" from your watchlist`);
  } else {
    watchlist.add(id);
    showToast(`Added "${movie.title}" to your watchlist`);
  }
  saveWatchlist();

  // Update every heart button for this movie in place, so focus is not lost.
  document.querySelectorAll(`[data-save="${id}"]`).forEach((btn) => {
    const saved = watchlist.has(id);
    btn.classList.toggle("saved", saved);
    btn.textContent = saved ? "♥" : "♡";
    btn.setAttribute("aria-pressed", String(saved));
  });

  els.watchCount.textContent = watchlist.size;
  if (currentModalId === id) updateModalSaveButton(movie);

  // The watchlist view and the recommendations depend on the set, so refresh them.
  if (state.view === "watchlist") renderGrid();
  renderForYou();
}

/* ---------- Modal ---------- */
function updateModalSaveButton(movie) {
  els.modalSave.textContent = watchlist.has(movie.id) ? "♥ In your watchlist (click to remove)" : "♡ Add to watchlist";
}

function openModal(id) {
  const movie = getMovie(id);
  if (!movie) return;

  if (!currentModalId) lastFocused = document.activeElement;
  currentModalId = id;

  els.modalPoster.style.cssText = posterStyle(movie.title);
  els.modalPoster.textContent = initials(movie.title);
  els.modalTitle.textContent = movie.title;
  els.modalMeta.textContent = `${movie.year} • ${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m • ⭐ ${movie.rating.toFixed(1)}`;
  els.modalGenres.innerHTML = movie.genres.map((g) => `<span class="chip">${esc(g)}</span>`).join("");
  els.modalDesc.textContent = movie.description;
  els.modalDirector.textContent = movie.director;
  updateModalSaveButton(movie);

  els.modalSimilar.innerHTML = getSimilar(movie).map((s) => `
    <button class="similar-item" type="button" data-similar="${s.id}">
      <span class="mini" style="${posterStyle(s.title)}">${esc(initials(s.title))}</span>
      <span>${esc(s.title)}</span>
    </button>`).join("");

  els.modal.hidden = false;
  document.body.classList.add("no-scroll");
  els.modal.querySelector(".modal-close").focus();
  els.modal.querySelector(".modal-dialog").scrollTop = 0;
}

function closeModal() {
  if (els.modal.hidden) return;
  els.modal.hidden = true;
  document.body.classList.remove("no-scroll");
  currentModalId = null;
  if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
}

function trapFocus(e) {
  if (e.key !== "Tab" || els.modal.hidden) return;
  const focusable = els.modal.querySelectorAll("button:not([disabled])");
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ---------- Events ---------- */
function handleCardInteraction(e) {
  const saveBtn = e.target.closest("[data-save]");
  if (saveBtn) {
    toggleWatchlist(Number(saveBtn.dataset.save));
    return;
  }
  const card = e.target.closest(".card");
  if (card) openModal(Number(card.dataset.id));
}

function handleCardKey(e) {
  if (e.key !== "Enter" && e.key !== " ") return;
  if (e.target.closest("[data-save]")) return; // the heart button handles its own keys
  const card = e.target.closest(".card");
  if (card) {
    e.preventDefault();
    openModal(Number(card.dataset.id));
  }
}

function resetFilters() {
  Object.assign(state, { query: "", genre: "all", minRating: 0, sort: "rating", mood: null });
  els.search.value = "";
  els.genre.value = "all";
  els.rating.value = "0";
  els.sort.value = "rating";
  render();
}

function init() {
  // Genre dropdown built from the data, so new movies are picked up automatically.
  const genres = [...new Set(MOVIES.flatMap((m) => m.genres))].sort();
  genres.forEach((g) => els.genre.add(new Option(g, g)));

  els.tabs.forEach((tab) => tab.addEventListener("click", () => {
    state.view = tab.dataset.view;
    render();
  }));

  els.search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = els.search.value;
      render();
    }, 150);
  });

  els.moods.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mood]");
    if (!btn) return;
    state.mood = state.mood === btn.dataset.mood ? null : btn.dataset.mood;
    state.view = "discover";
    render();
  });

  els.genre.addEventListener("change", () => { state.genre = els.genre.value; render(); });
  els.rating.addEventListener("change", () => { state.minRating = Number(els.rating.value); render(); });
  els.sort.addEventListener("change", () => { state.sort = els.sort.value; render(); });
  els.reset.addEventListener("click", resetFilters);

  els.surprise.addEventListener("click", () => {
    const pool = MOVIES.filter((m) => !watchlist.has(m.id));
    const source = pool.length ? pool : MOVIES;
    openModal(source[Math.floor(Math.random() * source.length)].id);
  });

  [els.grid, els.forYouRow].forEach((container) => {
    container.addEventListener("click", handleCardInteraction);
    container.addEventListener("keydown", handleCardKey);
  });

  els.modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeModal();
    const similar = e.target.closest("[data-similar]");
    if (similar) openModal(Number(similar.dataset.similar));
  });
  els.modalSave.addEventListener("click", () => { if (currentModalId) toggleWatchlist(currentModalId); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    trapFocus(e);
  });

  render();
}

init();
