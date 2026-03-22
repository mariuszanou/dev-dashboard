import {
  GITHUB_SEARCH_REQUEST,
  GITHUB_SEARCH_SUCCESS,
  GITHUB_SEARCH_FAILURE,
  GITHUB_REPO_REQUEST,
  GITHUB_REPO_SUCCESS,
  GITHUB_REPO_FAILURE,
  HN_TOP_REQUEST,
  HN_TOP_SUCCESS,
  HN_TOP_FAILURE,
  META_SET_LAST_FETCHED_AT,
  CACHE_META_SET,
} from "../actionTypes.js";

import {
  searchRepositories,
  fetchRepository,
} from "../../services/githubApi.js";

import { fetchTopStories } from "../../services/hackerNewsApi.js";

import {
  createCacheKey,
  getCachedValue,
  setCachedValue,
  getCacheMeta,
} from "../../services/cache.js";

import APP_CONFIG from "../../app/config.js";

/* -------------------------------------------------- */
/* Thunk middleware (allows dispatch(fn)) */
/* -------------------------------------------------- */

export const thunkMiddleware =
  ({ dispatch, getState }) =>
  (next) =>
  (action) => {
    if (typeof action === "function") {
      return action(dispatch, getState);
    }

    return next(action);
  };

/* -------------------------------------------------- */
/* Effects middleware (API + Cache orchestration) */
/* -------------------------------------------------- */

export const effectsMiddleware =
  ({ dispatch, getState }) =>
  (next) =>
  async (action) => {
    next(action);

    try {
      /* ---------------- GitHub Search ---------------- */

      if (action.type === GITHUB_SEARCH_REQUEST) {
        const query = action.payload?.query || getState().ui.searchQuery;

        const cacheKey = createCacheKey("github:search", query);

        if (!getState().ui.isRefreshing) {
          const cached = getCachedValue(cacheKey);

          if (cached) {
            dispatch({
              type: GITHUB_SEARCH_SUCCESS,
              payload: {
                ...cached,
                query,
              },
            });

            const meta = getCacheMeta(cacheKey);
            if (meta) {
              dispatch({
                type: CACHE_META_SET,
                payload: { key: cacheKey, meta },
              });
            }

            return;
          }
        }

        try {
          const result = await searchRepositories(query);

          setCachedValue(cacheKey, result, APP_CONFIG.github.searchCacheTtlMs);

          dispatch({
            type: GITHUB_SEARCH_SUCCESS,
            payload: {
              ...result,
              query,
            },
          });

          dispatch({
            type: META_SET_LAST_FETCHED_AT,
            payload: Date.now(),
          });

          const meta = getCacheMeta(cacheKey);
          if (meta) {
            dispatch({
              type: CACHE_META_SET,
              payload: { key: cacheKey, meta },
            });
          }
        } catch (error) {
          dispatch({
            type: GITHUB_SEARCH_FAILURE,
            payload: error.message || "Search failed",
          });
        }
      }

      /* ---------------- GitHub Repo Detail ---------------- */

      if (action.type === GITHUB_REPO_REQUEST) {
        const { owner, repo, repoId } = action.payload;

        const cacheKey = createCacheKey("github:repo", `${owner}/${repo}`);

        if (!getState().ui.isRefreshing) {
          const cached = getCachedValue(cacheKey);

          if (cached) {
            dispatch({
              type: GITHUB_REPO_SUCCESS,
              payload: cached,
            });

            return;
          }
        }

        try {
          const result = await fetchRepository(owner, repo);

          setCachedValue(cacheKey, result, APP_CONFIG.github.repoCacheTtlMs);

          dispatch({
            type: GITHUB_REPO_SUCCESS,
            payload: result,
          });
        } catch (error) {
          dispatch({
            type: GITHUB_REPO_FAILURE,
            payload: {
              repoId,
              error: error.message || "Repo fetch failed",
            },
          });
        }
      }

      /* ---------------- Hacker News ---------------- */

      if (action.type === HN_TOP_REQUEST) {
        const cacheKey = createCacheKey("hn:top", "global");

        if (!getState().ui.isRefreshing) {
          const cached = getCachedValue(cacheKey);

          if (cached) {
            dispatch({
              type: HN_TOP_SUCCESS,
              payload: cached,
            });

            return;
          }
        }

        try {
          const stories = await fetchTopStories();

          setCachedValue(
            cacheKey,
            stories,
            APP_CONFIG.hackerNews.topStoriesCacheTtlMs,
          );

          dispatch({
            type: HN_TOP_SUCCESS,
            payload: stories,
          });
        } catch (error) {
          dispatch({
            type: HN_TOP_FAILURE,
            payload: error.message || "HN fetch failed",
          });
        }
      }
    } catch (err) {
      console.error("Effects middleware error:", err);
    }
  };

export function applyMiddleware(...middlewares) {
  return (createStore) => (reducer, preloadedState) => {
    const store = createStore(reducer, preloadedState);

    let dispatch = store.dispatch;

    const middlewareAPI = {
      getState: store.getState,
      dispatch: (action) => dispatch(action),
    };

    const chain = middlewares.map((mw) => mw(middlewareAPI));

    dispatch = compose(...chain)(store.dispatch);

    return {
      ...store,
      dispatch,
    };
  };
}

function compose(...funcs) {
  if (funcs.length === 0) return (arg) => arg;
  if (funcs.length === 1) return funcs[0];

  return funcs.reduce(
    (a, b) =>
      (...args) =>
        a(b(...args)),
  );
}
