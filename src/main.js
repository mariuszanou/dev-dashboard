import { searchRepositories, fetchRepository } from "./services/githubApi.js";
import { fetchTopStories } from "./services/hackerNewsApi.js";

async function boot() {
  try {
    console.log("Searching GitHub repositories...");
    const searchResult = await searchRepositories("vanilla javascript");
    console.log("GitHub search result:", searchResult);

    if (searchResult.items.length > 0) {
      const firstRepo = searchResult.items[0];
      const detail = await fetchRepository(
        firstRepo.owner.login,
        firstRepo.name,
      );
      console.log("GitHub repo detail:", detail);
    }

    console.log("Fetching Hacker News stories...");
    const stories = await fetchTopStories();
    console.log("Hacker News stories:", stories);

    const app = document.getElementById("app");
    app.innerHTML = `
      <main style="padding: 24px; font-family: Arial, sans-serif;">
        <h1>DevPulse Dashboard</h1>
        <p>Service layer initialized successfully. Check the console for API results.</p>
      </main>
    `;
  } catch (error) {
    console.error("Boot failed:", error);

    const app = document.getElementById("app");
    app.innerHTML = `
      <main style="padding: 24px; font-family: Arial, sans-serif;">
        <h1>DevPulse Dashboard</h1>
        <p style="color: #b42318;">Failed to load initial API data. Check the console.</p>
      </main>
    `;
  }
}

boot();
