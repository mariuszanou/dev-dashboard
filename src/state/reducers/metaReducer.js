import { META_SET_LAST_FETCHED_AT, CACHE_META_SET } from "../actionTypes.js";

export default function metaReducer(state, action) {
  switch (action.type) {
    case META_SET_LAST_FETCHED_AT:
      return {
        ...state,
        lastFetchedAt: action.payload,
      };

    case CACHE_META_SET: {
      const { key, meta } = action.payload;

      return {
        ...state,
        cache: {
          ...state.cache,
          entries: {
            ...state.cache.entries,
            [key]: meta,
          },
        },
      };
    }

    default:
      return state;
  }
}
