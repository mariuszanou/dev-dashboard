import APP_CONFIG from "../app/config.js";

export const initialState = {
  meta: {
    version: 1,
    lastFetchedAt: 0,
  },

  ui: {
    searchQuery: APP_CONFIG.github.defaultSearchQuery,
    selectedRepoId: null,
    isRefreshing: false,
  },

  github: {
    search: {
      ids: [],
      byId: {},
      status: "idle",
      error: null,
      totalCount: 0,
      lastFetchedAt: 0,
      lastQuery: "",
    },

    repoDetail: {
      byId: {},
      statusById: {},
      errorById: {},
      lastFetchedAtById: {},
    },
  },

  hackerNews: {
    topStories: {
      ids: [],
      byId: {},
      status: "idle",
      error: null,
      lastFetchedAt: 0,
    },
  },

  cache: {
    entries: {},
  },
};

export default initialState;
