import { createSearchBar } from "../components/searchBar.js";
import { createRepoList } from "../components/repoList.js";
import { createRepoDetail } from "../components/repoDetail.js";

import { createLoadingBlock } from "../components/loadingBlock.js";
import { createErrorBlock } from "../components/errorBlock.js";
import { fetchHnTopStories } from "../../state/actions.js";

import {
  selectTopHnStories,
  selectHnStatus,
} from "../../state/selectors/hn.js";

export function renderDashboardView({ state, dispatch }) {
  const container = document.createElement("div");
  container.className = "dashboard";

  /* ---------------- Components ---------------- */

  const searchBar = createSearchBar({ state, dispatch });
  const repoList = createRepoList({ state, dispatch });
  const repoDetail = createRepoDetail({ state });

  const hnBlock = document.createElement("div");

  function renderHN(currentState) {
    hnBlock.innerHTML = "";

    const status = selectHnStatus(currentState);
    const stories = selectTopHnStories(currentState);

    if (status === "loading") {
      hnBlock.appendChild(createLoadingBlock("Loading Hacker News..."));
      return;
    }

    if (status === "error") {
      hnBlock.appendChild(
        createErrorBlock({
          message: "Failed to load Hacker News.",
          onRetry: () => dispatch(fetchHnTopStories()),
        }),
      );
      return;
    }

    stories.forEach((story) => {
      const item = document.createElement("div");
      item.className = "hn-item";
      hnBlock.className = "hn-block";

      item.innerHTML = `
      <a href="${story.url}" target="_blank">
        ${story.title}
      </a>
    `;

      hnBlock.appendChild(item);
    });
  }

  renderHN(state);

  /* ---------------- Layout ---------------- */

  container.appendChild(searchBar);
  container.appendChild(repoList);
  container.appendChild(repoDetail);
  container.appendChild(hnBlock);

  /* ---------------- Update hook ---------------- */

  container.update = (nextState) => {
    searchBar.update(nextState);
    repoList.update(nextState);
    repoDetail.update(nextState);
    renderHN(nextState);
  };

  return container;
}
