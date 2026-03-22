import { CACHE_META_SET } from "../actionTypes.js";

export default function cacheReducer(state, action) {
  switch (action.type) {
    case CACHE_META_SET: {
      const { key, meta } = action.payload;

      return {
        ...state,
        entries: {
          ...state.entries,
          [key]: meta,
        },
      };
    }

    default:
      return state;
  }
}
