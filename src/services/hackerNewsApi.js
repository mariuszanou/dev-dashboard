import APP_CONFIG from "../app/config.js";
import request from "./http.js";

function mapStory(item) {
  return {
    id: item.id,
    title: item.title || "",
    by: item.by || "",
    score: item.score || 0,
    time: item.time || 0,
    url: item.url || "",
    type: item.type || "",
    descendants: item.descendants || 0,
  };
}

export async function fetchTopStoryIds() {
  const url = `${APP_CONFIG.hackerNews.baseUrl}/topstories.json`;
  const result = await request(url);

  return Array.isArray(result.data) ? result.data : [];
}

export async function fetchItem(id) {
  const url = `${APP_CONFIG.hackerNews.baseUrl}/item/${id}.json`;
  const result = await request(url);

  return mapStory(result.data);
}

export async function fetchTopStories(
  limit = APP_CONFIG.hackerNews.topStoriesLimit,
) {
  const ids = await fetchTopStoryIds();
  const selectedIds = ids.slice(0, limit);

  const stories = await Promise.all(selectedIds.map((id) => fetchItem(id)));

  return stories;
}

export default {
  fetchTopStoryIds,
  fetchItem,
  fetchTopStories,
};
