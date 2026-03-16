export const APP_CONFIG = {
  appName: "DevPulse Dashboard",

  github: {
    baseUrl: "https://api.github.com",
    searchCacheTtlMs: 5 * 60 * 1000,
    repoCacheTtlMs: 10 * 60 * 1000,
    defaultSearchQuery: "vanilla javascript",
    perPage: 10,
  },

  hackerNews: {
    baseUrl: "https://hacker-news.firebaseio.com/v0",
    topStoriesCacheTtlMs: 5 * 60 * 1000,
    topStoriesLimit: 10,
  },

  http: {
    timeoutMs: 10000,
  },

  storage: {
    cacheKey: "devDashboardCache",
    stateKey: "devDashboardState",
  },
};

export default APP_CONFIG;
