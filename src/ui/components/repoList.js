import {
  selectSearchResults,
  selectSearchStatus,
  selectSearchError,
} from "../../state/selectors/github.js";

import {
  setSelectedRepo,
  fetchGithubRepo,
  fetchGithubSearch,
} from "../../state/actions.js";

import { createLoadingBlock } from "./loadingBlock.js";
import { createErrorBlock } from "./errorBlock.js";

import { selectSelectedRepoId } from "../../state/selectors/github.js";

export function createRepoList({ state, dispatch }) {
  const container = document.createElement("div");
  container.className = "repo-list";

  function render(currentState) {
    container.innerHTML = "";

    const status = selectSearchStatus(currentState);
    const error = selectSearchError(currentState);
    const selectedId = selectSelectedRepoId(currentState);

    if (status === "loading") {
      container.appendChild(createLoadingBlock("Loading repositories..."));
      return;
    }

    if (status === "error") {
      container.appendChild(
        createErrorBlock({
          message: error || "Failed to load repositories.",
          onRetry: () => {
            dispatch(fetchGithubSearch(currentState.ui.searchQuery));
          },
        }),
      );
      return;
    }

    const repos = selectSearchResults(currentState);

    if (!repos.length) {
      container.textContent = "No repositories found.";
      return;
    }

    repos.forEach((repo) => {
      const item = document.createElement("div");
      item.className = "repo-card";

      if (repo.id === selectedId) {
        item.classList.add("is-selected");
      }

      item.innerHTML = `
      <strong>${repo.fullName}</strong>
      <div>⭐ ${repo.stars} • ${repo.language}</div>
    `;

      item.addEventListener("click", () => {
        dispatch(setSelectedRepo(repo.id));
        dispatch(
          fetchGithubRepo({
            owner: repo.owner.login,
            repo: repo.name,
            repoId: repo.id,
          }),
        );
      });

      container.appendChild(item);
    });
  }

  render(state);
  container.update = render;

  return container;
}
