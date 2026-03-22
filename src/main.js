import { createStore } from "./state/store/createStore.js";
import {
  applyMiddleware,
  thunkMiddleware,
  effectsMiddleware,
} from "./state/store/middleware.js";

import rootReducer from "./state/rootReducer.js";
import initialState from "./state/initialState.js";

import { fetchGithubSearch, fetchHnTopStories } from "./state/actions.js";

import { createAppView } from "./ui/appView.js";

/* ---------------- Store ---------------- */

const store = createStore(
  rootReducer,
  initialState,
  applyMiddleware(thunkMiddleware, effectsMiddleware),
);

/* ---------------- App View ---------------- */

const rootEl = document.getElementById("app");

const app = createAppView({
  store,
  rootEl,
});

/* ---------------- Initial Load ---------------- */

function init() {
  const state = store.getState();

  store.dispatch(fetchGithubSearch(state.ui.searchQuery));
  store.dispatch(fetchHnTopStories());
}

init();

/* ---------------- Debug (optional) ---------------- */

window.__APP_STORE__ = store;
