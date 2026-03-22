export function createLoadingBlock(message = "Loading...") {
  const el = document.createElement("div");
  el.className = "loading-block";

  el.innerHTML = `
    <div class="loading-spinner"></div>
    <div class="loading-text">${message}</div>
  `;

  return el;
}
