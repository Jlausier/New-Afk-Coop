(() => {
  // -------------------------------
  // DOM
  // -------------------------------
  const searchBtn = document.getElementById("search-btn");
  const gameInput = document.getElementById("game-search");
  const locationInput = document.getElementById("location-search");

  const modalOverlay = document.getElementById("modal-overlay");
  const errorModal = document.getElementById("error-modal");
  const errorTitle = document.getElementById("error-modal-title");
  const errorMessage = document.getElementById("error-modal-message");
  const errorCloseBtn = document.getElementById("error-modal-close");

  const resultsContainer = document.getElementById("results-container");

  let isSearching = false;

  // -------------------------------
  // HELPERS
  // -------------------------------
  function sanitize(str) {
    if (!str) return "";
    return str.trim().replace(/[<>]/g, "");
  }

  function showError(title, msg) {
    errorTitle.textContent = title;
    errorMessage.textContent = msg;

    modalOverlay.style.display = "flex";
    errorModal.style.display = "block";
  }

  function hideModal() {
    modalOverlay.style.display = "none";
    errorModal.style.display = "none";
  }

  function showLoading() {
    resultsContainer.innerHTML = `
      <div class="text-white text-xl animate-pulse">
        Searching game data + local businesses...
      </div>
    `;
  }

  // -------------------------------
  // RENDER
  // -------------------------------
  function renderBusinesses(businesses) {
    if (!businesses || businesses.length === 0) {
      resultsContainer.innerHTML = `
        <div class="text-white text-xl">
          No businesses found for that search.
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = businesses.map(b => `
      <div class="bg-gray-900 p-5 m-4 rounded-xl shadow-lg w-80 hover:scale-105 transition">
        <h3 class="text-lg font-bold text-white">${b.name || "Unknown"}</h3>
        <p class="text-sm text-gray-300">${b.location?.address1 || ""}</p>
        <p class="text-sm text-gray-400">${b.phone || ""}</p>
        <a href="${b.url || "#"}"
           target="_blank"
           class="text-green-400 underline">
           View on Yelp
        </a>
      </div>
    `).join("");
  }

  // -------------------------------
  // SEARCH
  // -------------------------------
  async function doSearch() {
    if (isSearching) return;

    const game = sanitize(gameInput.value);
    const location = sanitize(locationInput.value);

    if (!game || !location) {
      showError("Missing Fields", "Enter both game and location.");
      return;
    }

    try {
      isSearching = true;
      showLoading();

      const res = await fetch("/api/search/game", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          location,
          game
        })
      });

      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error("Invalid server response");
      }

      if (!res.ok) {
        throw new Error(data.error || "Search failed");
      }

      renderBusinesses(data);

    } catch (err) {
      console.error(err);
      showError("Search Failed", err.message);
    } finally {
      isSearching = false;
    }
  }

  // -------------------------------
  // EVENTS
  // -------------------------------
  searchBtn.addEventListener("click", doSearch);
  errorCloseBtn.addEventListener("click", hideModal);

  modalOverlay.addEventListener("click", e => {
    if (e.target === modalOverlay) hideModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Enter") doSearch();
  });

})();
