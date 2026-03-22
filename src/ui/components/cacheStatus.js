export function createCacheStatus() {
  const el = document.createElement("div");
  el.className = "cache-status";

  function formatTime(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000);
    return `${diff}s ago`;
  }

  function render(entries) {
    el.innerHTML = "";

    const keys = Object.keys(entries);

    if (keys.length === 0) {
      el.textContent = "No cache data";
      return;
    }

    keys.forEach((key) => {
      const meta = entries[key];

      const item = document.createElement("div");
      item.className = "cache-item";

      item.textContent = `${key} • ${meta.source} • ${formatTime(meta.createdAt)}`;

      el.appendChild(item);
    });
  }

  el.update = (state) => {
    render(state.cache.entries);
  };

  return el;
}
