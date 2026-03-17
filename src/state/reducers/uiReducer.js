import {
  UI_SET_SEARCH_QUERY,
  UI_SET_SELECTED_REPO,
  UI_SET_REFRESHING,
} from "../actionTypes.js";

export default function uiReducer(state, action) {
  switch (action.type) {
    case UI_SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };

    case UI_SET_SELECTED_REPO:
      return {
        ...state,
        selectedRepoId: action.payload,
      };

    case UI_SET_REFRESHING:
      return {
        ...state,
        isRefreshing: action.payload,
      };

    default:
      return state;
  }
}
