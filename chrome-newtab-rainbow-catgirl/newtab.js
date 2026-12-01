(() => {
  "use strict";

  const STORAGE_KEY = "rainbow_catgirl_ntp_shortcuts_v1";
  const MAX_SHORTCUTS = 8;

  const DEFAULT_SHORTCUTS = [
    { name: "Steam", url: "https://store.steampowered.com" },
    { name: "Gemini", url: "https://gemini.google.com" },
    { name: "YouTube", url: "https://www.youtube.com" },
    { name: "GitHub", url: "https://github.com" },
  ];

  const logoButton = document.getElementById("logoButton");
  const kittenLegend = document.getElementById("kittenLegend");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const shortcutsGrid = document.getElementById("shortcutsGrid");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const shortcutForm = document.getElementById("shortcutForm");
  const shortcutNameInput = document.getElementById("shortcutName");
  const shortcutUrlInput = document.getElementById("shortcutUrl");
  const deleteShortcutBtn = document.getElementById("deleteShortcutBtn");
  const cancelModalBtn = document.getElementById("cancelModalBtn");

  let shortcuts = [...DEFAULT_SHORTCUTS];
  let editingIndex = null;

  function hasChromeStorage() {
    return (
      typeof chrome !== "undefined" &&
      chrome.storage &&
      chrome.storage.local &&
      typeof chrome.storage.local.get === "function"
    );
  }

  function loadShortcuts() {
    return new Promise((resolve) => {
      if (hasChromeStorage()) {
        chrome.storage.local.get([STORAGE_KEY], (result) => {
          const saved = result && result[STORAGE_KEY];
          if (Array.isArray(saved) && saved.length > 0) {
            resolve(saved);
          } else {
            resolve([...DEFAULT_SHORTCUTS]);
          }
        });
        return;
      }

      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            resolve(parsed);
            return;
          }
        }
      } catch (_) {
        // Ignore storage errors and use defaults.
      }
      resolve([...DEFAULT_SHORTCUTS]);
    });
  }

  function saveShortcuts(list) {
    if (hasChromeStorage()) {
      chrome.storage.local.set({ [STORAGE_KEY]: list });
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // Ignore storage quota errors.
    }
  }

  function normalizeUrl(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
      return trimmed;
    }
    return `https://${trimmed}`;
  }

  function looksLikeUrl(query) {
    const q = query.trim();
    if (!q || /\s/.test(q)) return false;
    if (/^https?:\/\//i.test(q)) return true;
    if (/^localhost(:\d+)?(\/.*)?$/i.test(q)) return true;
    return /^[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(:\d+)?(\/.*)?$/.test(q);
  }

  function getFaviconUrl(url) {
    try {
      const parsed = new URL(url);
      return `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(
        parsed.hostname
      )}`;
    } catch (_) {
      return "";
    }
  }

  function createIconNode(shortcut) {
    const circle = document.createElement("div");
    circle.className = "shortcut-icon-circle";

    const initial = (shortcut.name || "?").trim().charAt(0).toUpperCase() || "?";
    const fallback = document.createElement("span");
    fallback.className = "shortcut-initial";
    fallback.textContent = initial;

    const faviconUrl = getFaviconUrl(shortcut.url);
    if (!faviconUrl) {
      circle.appendChild(fallback);
      return circle;
    }

    const img = document.createElement("img");
    img.className = "shortcut-favicon";
    img.alt = "";
    img.src = faviconUrl;
    img.addEventListener("error", () => {
      img.remove();
      circle.appendChild(fallback);
    });
    circle.appendChild(img);
    return circle;
  }

  function renderShortcuts() {
    shortcutsGrid.replaceChildren();

    shortcuts.forEach((item, index) => {
      const tile = document.createElement("a");
      tile.className = "shortcut-tile";
      tile.href = item.url;
      tile.title = `${item.name} (${item.url})`;

      tile.appendChild(createIconNode(item));

      const label = document.createElement("span");
      label.className = "shortcut-label";
      label.textContent = item.name;
      tile.appendChild(label);

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "shortcut-edit-btn";
      editBtn.title = "Edit shortcut";
      editBtn.setAttribute("aria-label", `Edit ${item.name}`);
      editBtn.textContent = "⋮";
      editBtn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        openModal(index);
      });
      tile.appendChild(editBtn);

      shortcutsGrid.appendChild(tile);
    });

    if (shortcuts.length < MAX_SHORTCUTS) {
      const addTile = document.createElement("button");
      addTile.type = "button";
      addTile.className = "shortcut-tile";
      addTile.addEventListener("click", () => openModal(null));

      const circle = document.createElement("div");
      circle.className = "shortcut-icon-circle";
      const plus = document.createElement("span");
      plus.className = "shortcut-initial";
      plus.textContent = "+";
      circle.appendChild(plus);

      const label = document.createElement("span");
      label.className = "shortcut-label";
      label.textContent = "Add shortcut";

      addTile.appendChild(circle);
      addTile.appendChild(label);
      shortcutsGrid.appendChild(addTile);
    }
  }

  function openModal(index) {
    editingIndex = index;
    if (index === null) {
      modalTitle.textContent = "Add shortcut";
      shortcutNameInput.value = "";
      shortcutUrlInput.value = "";
      deleteShortcutBtn.hidden = true;
    } else {
      const current = shortcuts[index];
      modalTitle.textContent = "Edit shortcut";
      shortcutNameInput.value = current.name;
      shortcutUrlInput.value = current.url;
      deleteShortcutBtn.hidden = false;
    }
    modalBackdrop.hidden = false;
    shortcutNameInput.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    editingIndex = null;
  }

  // Logo click toggles the 6 Gemini element kittens legend strip
  logoButton.addEventListener("click", () => {
    const willShow = kittenLegend.hidden;
    kittenLegend.hidden = !willShow;
    logoButton.setAttribute("aria-expanded", String(willShow));
  });

  // Search box interaction
  searchInput.addEventListener("input", () => {
    clearSearchBtn.hidden = searchInput.value.length === 0;
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    searchInput.focus();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;

    if (looksLikeUrl(query)) {
      window.location.href = normalizeUrl(query);
    } else {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(
        query
      )}`;
    }
  });

  // Shortcut modal interactions
  shortcutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = shortcutNameInput.value.trim();
    const url = normalizeUrl(shortcutUrlInput.value);
    if (!name || !url) return;

    if (editingIndex === null) {
      shortcuts.push({ name, url });
    } else {
      shortcuts[editingIndex] = { name, url };
    }
    saveShortcuts(shortcuts);
    renderShortcuts();
    closeModal();
  });

  deleteShortcutBtn.addEventListener("click", () => {
    if (editingIndex === null) return;
    shortcuts.splice(editingIndex, 1);
    saveShortcuts(shortcuts);
    renderShortcuts();
    closeModal();
  });

  cancelModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  // Initialize
  loadShortcuts().then((loaded) => {
    shortcuts = loaded;
    renderShortcuts();
  });
})();
