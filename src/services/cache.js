import APP_CONFIG from "../app/config.js";

const memoryCache = new Map();

function now() {
  return Date.now();
}

function makeCacheEntry(data, ttlMs) {
  const createdAt = now();

  return {
    data,
    createdAt,
    expiresAt: createdAt + ttlMs,
  };
}

function isExpired(entry) {
  if (!entry) return true;
  return now() > entry.expiresAt;
}

function getStorageBucket() {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storage.cacheKey);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to read cache bucket from localStorage:", error);
    return {};
  }
}

function setStorageBucket(bucket) {
  try {
    localStorage.setItem(APP_CONFIG.storage.cacheKey, JSON.stringify(bucket));
  } catch (error) {
    console.error("Failed to write cache bucket to localStorage:", error);
  }
}

export function createCacheKey(namespace, identifier) {
  return `${namespace}:${identifier}`;
}

export function getMemoryCache(key) {
  const entry = memoryCache.get(key);

  if (!entry || isExpired(entry)) {
    memoryCache.delete(key);
    return null;
  }

  return entry.data;
}

export function setMemoryCache(key, data, ttlMs) {
  memoryCache.set(key, makeCacheEntry(data, ttlMs));
}

export function getStorageCache(key) {
  const bucket = getStorageBucket();
  const entry = bucket[key];

  if (!entry || isExpired(entry)) {
    if (entry) {
      delete bucket[key];
      setStorageBucket(bucket);
    }
    return null;
  }

  return entry.data;
}

export function setStorageCache(key, data, ttlMs) {
  const bucket = getStorageBucket();
  bucket[key] = makeCacheEntry(data, ttlMs);
  setStorageBucket(bucket);
}

export function getCachedValue(key) {
  const memoryValue = getMemoryCache(key);
  if (memoryValue != null) return memoryValue;

  const storageValue = getStorageCache(key);
  if (storageValue != null) {
    // hydrate memory cache using remaining TTL approximation
    const bucket = getStorageBucket();
    const entry = bucket[key];
    if (entry) {
      const remainingTtl = Math.max(0, entry.expiresAt - now());
      setMemoryCache(key, entry.data, remainingTtl);
    }
    return storageValue;
  }

  return null;
}

export function setCachedValue(key, data, ttlMs) {
  setMemoryCache(key, data, ttlMs);
  setStorageCache(key, data, ttlMs);
}

export function clearCacheKey(key) {
  memoryCache.delete(key);

  const bucket = getStorageBucket();
  if (bucket[key]) {
    delete bucket[key];
    setStorageBucket(bucket);
  }
}

export function clearAllCache() {
  memoryCache.clear();

  try {
    localStorage.removeItem(APP_CONFIG.storage.cacheKey);
  } catch (error) {
    console.error("Failed to clear cache:", error);
  }
}

export function getCacheMeta(key) {
  const memoryEntry = memoryCache.get(key);
  if (memoryEntry && !isExpired(memoryEntry)) {
    return {
      source: "memory",
      createdAt: memoryEntry.createdAt,
      expiresAt: memoryEntry.expiresAt,
    };
  }

  const bucket = getStorageBucket();
  const entry = bucket[key];
  if (entry && !isExpired(entry)) {
    return {
      source: "storage",
      createdAt: entry.createdAt,
      expiresAt: entry.expiresAt,
    };
  }

  return null;
}
