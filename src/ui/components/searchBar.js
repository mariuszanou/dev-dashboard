let debounceTimer = null;

export function createSearchBar({ state, dispatch }) {
  const wrapper = document.createElement("div");
  wrapper.className = "search-bar";

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Search repositories...";
  input.value = state.ui.searchQuery;

  /* ---------------- Input Handling ---------------- */

  input.addEventListener("input", (e) => {
    const value = e.target.value;

    dispatch({
      type: "UI_SET_SEARCH_QUERY",
      payload: value,
    });

    // debounce API calls
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      dispatch({
        type: "GITHUB_SEARCH_REQUEST",
        payload: { query: value },
      });
    }, 400);
  });

  wrapper.appendChild(input);

  /* ---------------- Sync (without breaking typing) ---------------- */

  wrapper.update = (nextState) => {
    if (input.value !== nextState.ui.searchQuery) {
      input.value = nextState.ui.searchQuery;
    }
  };

  return wrapper;
}
