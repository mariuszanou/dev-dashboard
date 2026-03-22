export function createStore(rootReducer, preloadedState, enhancer) {
  if (enhancer) {
    return enhancer(createStore)(rootReducer, preloadedState);
  }

  let state = preloadedState;
  let listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    if (!action || typeof action.type === "undefined") {
      throw new Error("Actions must have a 'type'");
    }

    state = rootReducer(state, action);

    listeners.forEach((listener) => listener());

    return action;
  }

  function subscribe(listener) {
    listeners.push(listener);

    return function unsubscribe() {
      listeners = listeners.filter((l) => l !== listener);
    };
  }

  // initialize state
  dispatch({ type: "@@INIT" });

  return {
    getState,
    dispatch,
    subscribe,
  };
}
