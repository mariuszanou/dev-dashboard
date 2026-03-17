import {
  GITHUB_SEARCH_REQUEST,
  GITHUB_SEARCH_SUCCESS,
  GITHUB_SEARCH_FAILURE,
  GITHUB_REPO_REQUEST,
  GITHUB_REPO_SUCCESS,
  GITHUB_REPO_FAILURE,
} from "../actionTypes.js";

export default function githubReducer(state, action) {
  switch (action.type) {
    case GITHUB_SEARCH_REQUEST:
      return {
        ...state,
        search: {
          ...state.search,
          status: "loading",
          error: null,
        },
      };

    case GITHUB_SEARCH_SUCCESS: {
      const repos = action.payload.items;

      const ids = repos.map((r) => r.id);

      const byId = {};
      repos.forEach((repo) => {
        byId[repo.id] = repo;
      });

      return {
        ...state,
        search: {
          ...state.search,
          ids,
          byId,
          status: "success",
          totalCount: action.payload.totalCount,
          lastFetchedAt: Date.now(),
          lastQuery: action.payload.query,
        },
      };
    }

    case GITHUB_SEARCH_FAILURE:
      return {
        ...state,
        search: {
          ...state.search,
          status: "error",
          error: action.payload,
        },
      };

    case GITHUB_REPO_REQUEST: {
      const repoId = action.payload;

      return {
        ...state,
        repoDetail: {
          ...state.repoDetail,
          statusById: {
            ...state.repoDetail.statusById,
            [repoId]: "loading",
          },
        },
      };
    }

    case GITHUB_REPO_SUCCESS: {
      const repo = action.payload;

      return {
        ...state,
        repoDetail: {
          ...state.repoDetail,
          byId: {
            ...state.repoDetail.byId,
            [repo.id]: repo,
          },
          statusById: {
            ...state.repoDetail.statusById,
            [repo.id]: "success",
          },
          lastFetchedAtById: {
            ...state.repoDetail.lastFetchedAtById,
            [repo.id]: Date.now(),
          },
        },
      };
    }

    case GITHUB_REPO_FAILURE: {
      const { repoId, error } = action.payload;

      return {
        ...state,
        repoDetail: {
          ...state.repoDetail,
          statusById: {
            ...state.repoDetail.statusById,
            [repoId]: "error",
          },
          errorById: {
            ...state.repoDetail.errorById,
            [repoId]: error,
          },
        },
      };
    }

    default:
      return state;
  }
}
