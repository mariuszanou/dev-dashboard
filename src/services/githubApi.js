import APP_CONFIG from "../app/config.js";
import request from "./http.js";

function mapRepository(repo) {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    owner: {
      login: repo.owner?.login || "",
      avatarUrl: repo.owner?.avatar_url || "",
      profileUrl: repo.owner?.html_url || "",
    },
    description: repo.description || "",
    url: repo.html_url || "",
    apiUrl: repo.url || "",
    language: repo.language || "Unknown",
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    openIssues: repo.open_issues_count || 0,
    watchers: repo.watchers_count || 0,
    defaultBranch: repo.default_branch || "",
    createdAt: repo.created_at || "",
    updatedAt: repo.updated_at || "",
    pushedAt: repo.pushed_at || "",
    homepage: repo.homepage || "",
    topics: repo.topics || [],
    visibility: repo.visibility || "public",
  };
}

export async function searchRepositories(query, options = {}) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return {
      totalCount: 0,
      items: [],
    };
  }

  const perPage = options.perPage ?? APP_CONFIG.github.perPage;
  const encodedQuery = encodeURIComponent(trimmedQuery);

  const url =
    `${APP_CONFIG.github.baseUrl}/search/repositories` +
    `?q=${encodedQuery}&sort=stars&order=desc&per_page=${perPage}`;

  const result = await request(url);

  return {
    totalCount: result.data.total_count || 0,
    items: (result.data.items || []).map(mapRepository),
  };
}

export async function fetchRepository(owner, repo) {
  if (!owner || !repo) {
    throw new Error("fetchRepository requires both owner and repo");
  }

  const url = `${APP_CONFIG.github.baseUrl}/repos/${owner}/${repo}`;
  const result = await request(url);

  return mapRepository(result.data);
}

export default {
  searchRepositories,
  fetchRepository,
};
