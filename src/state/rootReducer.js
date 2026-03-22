import githubReducer from "./reducers/githubReducer.js";
import hnReducer from "./reducers/hnReducer.js";
import uiReducer from "./reducers/uiReducer.js";
import metaReducer from "./reducers/metaReducer.js";
import cacheReducer from "./reducers/cacheReducer.js";

export default function rootReducer(state, action) {
  return {
    meta: metaReducer(state.meta, action),

    ui: uiReducer(state.ui, action),

    github: githubReducer(state.github, action),

    hackerNews: hnReducer(state.hackerNews, action),

    cache: cacheReducer(state.cache, action),
  };
}
