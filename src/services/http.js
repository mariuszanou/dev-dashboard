import APP_CONFIG from "../app/config.js";

function createHttpError(message, status = 0, details = null) {
  const error = new Error(message);
  error.status = status;
  error.details = details;
  return error;
}

export async function request(url, options = {}) {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? APP_CONFIG.http.timeoutMs;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(options.headers || {}),
      },
    });

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    let data = null;

    if (isJson) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      throw createHttpError(
        `Request failed: ${response.status} ${response.statusText}`,
        response.status,
        data,
      );
    }

    return {
      ok: true,
      status: response.status,
      data,
      headers: response.headers,
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw createHttpError("Request timed out", 408);
    }

    if (error.status) {
      throw error;
    }

    throw createHttpError(error.message || "Unknown network error", 0, error);
  } finally {
    clearTimeout(timeoutId);
  }
}

export default request;
