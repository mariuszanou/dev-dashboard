import { createSearchBar } from "../components/searchBar.js";
import { createRepoList } from "../components/repoList.js";
import { createRepoDetail } from "../components/repoDetail.js";

import { createLoadingBlock } from "../components/loadingBlock.js";
import { createErrorBlock } from "../components/errorBlock.js";
import { fetchHnTopStories } from "../../state/actions.js";

import { refreshDashboard } from "../../state/actions.js";
import { selectIsRefreshing } from "../../state/selectors/ui.js";

import {
  selectTopHnStories,
  selectHnStatus,
} from "../../state/selectors/hn.js";

import { createCacheStatus } from "../components/cacheStatus.js";

import { createStatCard } from "../components/statCard.js";

import {
  selectSearchTotalCount,
  selectSearchResults,
} from "../../state/selectors/github.js";

export function renderDashboardView({ state, dispatch }) {
  const container = document.createElement("div");
  container.className = "dashboard";

  /* ---------------- Components ---------------- */

  const searchBar = createSearchBar({ state, dispatch });
  const repoList = createRepoList({ state, dispatch });
  const repoDetail = createRepoDetail({ state });

  const hnBlock = document.createElement("div");

  // Top bar and refresh
  const topBar = document.createElement("div");
  topBar.className = "dashboard__topbar";

  const refreshBtn = document.createElement("button");
  refreshBtn.textContent = "Refresh";

  refreshBtn.addEventListener("click", () => {
    dispatch(refreshDashboard());
  });

  topBar.appendChild(refreshBtn);

  // Cache
  const cacheStatus = createCacheStatus();
  cacheStatus.update(state);

  // Stat Card
  const statsRow = document.createElement("div");
  statsRow.className = "stats-row";

  const totalReposCard = createStatCard({
    label: "Repositories",
    value: "0",
  });

  const visibleReposCard = createStatCard({
    label: "Results Loaded",
    value: "0",
  });

  const hnCard = createStatCard({
    label: "HN Stories",
    value: "0",
  });

  statsRow.appendChild(totalReposCard);
  statsRow.appendChild(visibleReposCard);
  statsRow.appendChild(hnCard);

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

  container.appendChild(topBar);
  container.appendChild(statsRow);
  container.appendChild(searchBar);
  container.appendChild(repoList);
  container.appendChild(repoDetail);
  container.appendChild(hnBlock);
  container.appendChild(cacheStatus);

  /* ---------------- Update hook ---------------- */

  container.update = (nextState) => {
    searchBar.update(nextState);
    repoList.update(nextState);
    repoDetail.update(nextState);
    cacheStatus.update(nextState);

    const totalCount = selectSearchTotalCount(nextState);
    const repos = selectSearchResults(nextState);
    const stories = selectTopHnStories(nextState);

    totalReposCard.update({
      label: "Repositories",
      value: totalCount,
    });

    visibleReposCard.update({
      label: "Results Loaded",
      value: repos.length,
    });

    hnCard.update({
      label: "HN Stories",
      value: stories.length,
    });

    const isRefreshing = selectIsRefreshing(nextState);

    refreshBtn.disabled = isRefreshing;
    refreshBtn.textContent = isRefreshing ? "Refreshing..." : "Refresh";

    renderHN(nextState);
  };

  return container;
}
