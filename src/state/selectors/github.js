/* ---------------- Base selectors ---------------- */

export const selectGithubState = (state) => state.github;

export const selectSearchState = (state) => state.github.search;

export const selectRepoDetailState = (state) => state.github.repoDetail;

/* ---------------- Search ---------------- */

export const selectSearchStatus = (state) => selectSearchState(state).status;

export const selectSearchError = (state) => selectSearchState(state).error;

export const selectSearchResults = (state) => {
  const { ids, byId } = selectSearchState(state);
  return ids.map((id) => byId[id]);
};

export const selectSearchTotalCount = (state) =>
  selectSearchState(state).totalCount;

/* ---------------- Selected Repo ---------------- */

export const selectSelectedRepoId = (state) => state.ui.selectedRepoId;

export const selectSelectedRepo = (state) => {
  const repoId = selectSelectedRepoId(state);
  if (!repoId) return null;

  const detail = selectRepoDetailState(state).byId[repoId];
  const fallback = selectSearchState(state).byId[repoId];

  return detail || fallback || null;
};

export const selectSelectedRepoStatus = (state) => {
  const repoId = selectSelectedRepoId(state);
  if (!repoId) return "idle";

  return selectRepoDetailState(state).statusById[repoId] || "idle";
};

export const selectSelectedRepoError = (state) => {
  const repoId = selectSelectedRepoId(state);
  if (!repoId) return null;

  return selectRepoDetailState(state).errorById[repoId] || null;
};
