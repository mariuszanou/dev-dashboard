import { META_SET_LAST_FETCHED_AT } from "../actionTypes.js";

export default function metaReducer(state, action) {
  switch (action.type) {
    case META_SET_LAST_FETCHED_AT:
      return {
        ...state,
        lastFetchedAt: action.payload,
      };

    default:
      return state;
  }
}
