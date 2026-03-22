import { renderDashboardView } from "./views/dashboardView.js";

export function createAppView({ store, rootEl }) {
  let state = store.getState();

  const appContainer = document.createElement("div");
  appContainer.className = "app";

  const dashboard = renderDashboardView({
    state,
    dispatch: store.dispatch,
  });

  appContainer.appendChild(dashboard);
  rootEl.appendChild(appContainer);

  function handleUpdate() {
    const nextState = store.getState();

    if (nextState === state) return;

    state = nextState;

    // 🔥 no full re-render — just update
    dashboard.update(state);
  }

  const unsubscribe = store.subscribe(handleUpdate);

  return {
    destroy() {
      unsubscribe();
      rootEl.innerHTML = "";
    },
  };
}
