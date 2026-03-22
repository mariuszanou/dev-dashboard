import {
  selectSelectedRepo,
  selectSelectedRepoStatus,
  selectSelectedRepoError,
} from "../../state/selectors/github.js";

import { createLoadingBlock } from "./loadingBlock.js";
import { createErrorBlock } from "./errorBlock.js";

export function createRepoDetail({ state }) {
  const container = document.createElement("div");
  container.className = "repo-detail";

  function render(currentState) {
    container.innerHTML = "";

    const status = selectSelectedRepoStatus(currentState);
    const repo = selectSelectedRepo(currentState);
    const error = selectSelectedRepoError(currentState);

    if (status === "loading") {
      container.appendChild(createLoadingBlock("Loading repository..."));
      return;
    }

    if (status === "error") {
      container.appendChild(
        createErrorBlock({
          message: error || "Failed to load repository.",
        }),
      );
      return;
    }

    if (!repo) {
      container.textContent = "Select a repository to view details.";
      return;
    }

    container.innerHTML = `
      <h3>${repo.fullName}</h3>
      <p>${repo.description || "No description available"}</p>
      <p>
        ⭐ ${repo.stars} |
        🍴 ${repo.forks} |
        🐛 ${repo.openIssues}
      </p>
      <a href="${repo.url}" target="_blank">View on GitHub</a>
    `;
  }

  render(state);
  container.update = render;

  return container;
}
