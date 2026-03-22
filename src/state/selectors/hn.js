/* ---------------- Base ---------------- */

export const selectHnState = (state) => state.hackerNews.topStories;

/* ---------------- Status ---------------- */

export const selectHnStatus = (state) => selectHnState(state).status;

export const selectHnError = (state) => selectHnState(state).error;

/* ---------------- Data ---------------- */

export const selectHnStories = (state) => {
  const { ids, byId } = selectHnState(state);
  return ids.map((id) => byId[id]);
};

export const selectTopHnStories = (state, limit = 10) => {
  const stories = selectHnStories(state);
  return stories.slice(0, limit);
};
