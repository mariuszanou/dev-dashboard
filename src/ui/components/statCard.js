export function createStatCard({ label, value }) {
  const el = document.createElement("div");
  el.className = "stat-card";

  const labelEl = document.createElement("div");
  labelEl.className = "stat-card__label";
  labelEl.textContent = label;

  const valueEl = document.createElement("div");
  valueEl.className = "stat-card__value";
  valueEl.textContent = value;

  el.appendChild(labelEl);
  el.appendChild(valueEl);

  el.update = ({ label, value }) => {
    labelEl.textContent = label;
    valueEl.textContent = value;
  };

  return el;
}
