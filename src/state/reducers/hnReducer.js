import {
  HN_TOP_REQUEST,
  HN_TOP_SUCCESS,
  HN_TOP_FAILURE,
} from "../actionTypes.js";

export default function hnReducer(state, action) {
  switch (action.type) {
    case HN_TOP_REQUEST:
      return {
        ...state,
        topStories: {
          ...state.topStories,
          status: "loading",
          error: null,
        },
      };

    case HN_TOP_SUCCESS: {
      const stories = action.payload;

      const ids = stories.map((s) => s.id);

      const byId = {};
      stories.forEach((story) => {
        byId[story.id] = story;
      });

      return {
        ...state,
        topStories: {
          ...state.topStories,
          ids,
          byId,
          status: "success",
          lastFetchedAt: Date.now(),
        },
      };
    }

    case HN_TOP_FAILURE:
      return {
        ...state,
        topStories: {
          ...state.topStories,
          status: "error",
          error: action.payload,
        },
      };

    default:
      return state;
  }
}
