export function createErrorBlock({
  message = "Something went wrong.",
  onRetry,
} = {}) {
  const el = document.createElement("div");
  el.className = "error-block";

  const text = document.createElement("div");
  text.className = "error-text";
  text.textContent = message;

  el.appendChild(text);

  if (onRetry) {
    const btn = document.createElement("button");
    btn.className = "error-retry-btn";
    btn.textContent = "Retry";

    btn.addEventListener("click", onRetry);

    el.appendChild(btn);
  }

  return el;
}
