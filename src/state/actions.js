/* UI */

import {
  UI_SET_SEARCH_QUERY,
  UI_SET_SELECTED_REPO,
  UI_SET_REFRESHING,
  GITHUB_SEARCH_REQUEST,
  GITHUB_REPO_REQUEST,
  HN_TOP_REQUEST,
} from "./actionTypes.js";

/* ---------------- UI ---------------- */

export function setSearchQuery(query) {
  return {
    type: UI_SET_SEARCH_QUERY,
    payload: query,
  };
}

export function setSelectedRepo(repoId) {
  return {
    type: UI_SET_SELECTED_REPO,
    payload: repoId,
  };
}

export function setRefreshing(isRefreshing) {
  return {
    type: UI_SET_REFRESHING,
    payload: isRefreshing,
  };
}

/* ---------------- GitHub ---------------- */

export function fetchGithubSearch(query) {
  return {
    type: GITHUB_SEARCH_REQUEST,
    payload: { query },
  };
}

export function fetchGithubRepo({ owner, repo, repoId }) {
  return {
    type: GITHUB_REPO_REQUEST,
    payload: { owner, repo, repoId },
  };
}

/* ---------------- Hacker News ---------------- */

export function fetchHnTopStories() {
  return {
    type: HN_TOP_REQUEST,
  };
}

/* ---------------- Combined / UX helpers ---------------- */

/**
 * Perform a full dashboard refresh:
 * - GitHub search
 * - Hacker News
 */
export function refreshDashboard() {
  return (dispatch, getState) => {
    const { ui } = getState();

    dispatch(setRefreshing(true));

    dispatch(fetchGithubSearch(ui.searchQuery));
    dispatch(fetchHnTopStories());

    // turn off refreshing after short delay (simple UX approach)
    setTimeout(() => {
      dispatch(setRefreshing(false));
    }, 800);
  };
}
