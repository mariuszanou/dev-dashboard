# 📘 Project 3 — Developer API Dashboard (Vanilla JS)

## 🧭 Overview

A state-driven dashboard that aggregates data from public APIs (GitHub and Hacker News), designed to demonstrate **modern frontend architecture using Vanilla JavaScript**—without frameworks.

This project focuses on:

- predictable state management
- async data orchestration
- cache-aware UI behavior
- component-based rendering
- performance-conscious design

The goal is to show that **clean architecture and scalability do not require a framework**—only discipline and sound engineering principles.

---

## 🎯 Objectives

- Build a real-world dashboard using **Vanilla JS only**
- Implement a **Redux-inspired state system**
- Handle **async API flows with middleware**
- Introduce a **client-side caching layer**
- Design a **component-based UI system**
- Deliver a **responsive, clean dashboard experience**

---

## ⚙️ Core Features

### 🔍 GitHub Repository Search

- Live search with debouncing
- Result list with key metadata
- Click-to-load repository details
- Loading and error states

### 📄 Repository Detail View

- Description, stars, forks, issues
- Progressive data loading (list → detail)

### 📰 Hacker News Feed

- Top stories fetched and displayed
- Integrated into dashboard layout

### ♻️ Smart Caching System

- In-memory + persistent caching
- TTL-based invalidation
- Cache-aware UI updates
- Manual refresh override

### 🔄 Refresh Controls

- Global refresh button
- Bypasses cache intentionally
- Visual feedback during refresh

### 📊 Stat Cards

- Total repositories
- Loaded results
- Hacker News story count

### ⚠️ Robust UX States

- Loading indicators (reusable)
- Error blocks with retry
- Empty states

---

## 🧱 Architecture

### State Flow

```text
UI → dispatch(action)
        ↓
   middleware (async + cache)
        ↓
     reducers
        ↓
      state
        ↓
    selectors
        ↓
       UI
```

---

### 🏗 Store Design

A lightweight Redux-inspired store:

- `getState()`
- `dispatch(action)`
- `subscribe(listener)`

Supports middleware via enhancer pattern.

---

### 🔄 Middleware System

Two core middlewares:

#### 1. Thunk Middleware

Allows:

```js
dispatch((dispatch, getState) => { ... })
```

Used for:

- composed actions
- UI flows (e.g. refresh)

---

#### 2. Effects Middleware

Handles:

- API requests
- cache lookup
- cache persistence
- success/failure dispatching

Example flow:

```text
GITHUB_SEARCH_REQUEST
  → check cache
  → fetch if needed
  → store result
  → dispatch success
```

---

### 🗃 State Shape

```js
{
  ui: {
    searchQuery,
    selectedRepoId,
    isRefreshing
  },

  github: {
    search: {
      status,
      ids,
      byId,
      totalCount,
      error
    },
    repoDetail: {
      byId,
      statusById,
      errorById
    }
  },

  hackerNews: {
    topStories: {
      status,
      ids,
      byId,
      error
    }
  },

  cache: {
    entries: {
      [key]: {
        createdAt,
        ttl,
        source
      }
    }
  },

  meta: {
    lastFetchedAt
  }
}
```

---

### 🧩 Component System

Components are:

- DOM-based (no virtual DOM)
- state-driven via `.update(state)`
- reusable and isolated

Examples:

- `SearchBar`
- `RepoList`
- `RepoDetail`
- `StatCard`
- `LoadingBlock`
- `ErrorBlock`

---

### 🎨 Rendering Strategy

Instead of full re-renders:

- Root DOM is persistent
- Components expose `update(state)`
- Only necessary parts update

This avoids:

- input resets
- unnecessary DOM churn
- poor UX

---

## 🧠 Key Engineering Decisions

### 1. No Frameworks

This project intentionally avoids frameworks to demonstrate:

- deep understanding of fundamentals
- control over architecture
- ability to scale from first principles

---

### 2. Middleware for Side Effects

All async logic is removed from UI and reducers.

This ensures:

- predictable state transitions
- testable logic
- separation of concerns

---

### 3. Cache-Aware UI

The app:

- avoids redundant API calls
- exposes cache state to users
- allows manual override

This mirrors real-world performance strategies.

---

### 4. Selector Layer

Selectors:

- abstract state shape
- compute derived data
- decouple UI from state structure

---

### 5. Controlled Rendering

Instead of rebuilding DOM:

- components update in place
- input fields remain stable
- performance improves significantly

---

## 🚧 Challenges & Solutions

### ❌ Input Reset on Re-render

**Problem:** typing was interrupted

**Solution:**

- persistent DOM nodes
- controlled updates

---

### ❌ Reducer Cross-Access Bug

**Problem:** reducer accessing another slice

**Solution:**

- strict slice isolation
- introduced `cacheReducer`

---

### ❌ Async Complexity

**Problem:** managing API + cache + UI

**Solution:**

- centralized effects middleware

---

### ❌ Cache Transparency

**Problem:** users unaware of cached data

**Solution:**

- cache status UI
- refresh controls

---

## 📈 What This Project Demonstrates

- Advanced JavaScript architecture
- State management without libraries
- Async flow control (middleware)
- Performance-aware frontend design
- Component system design
- API integration patterns
- Clean code organization

---

## 🚀 Future Enhancements

- AbortController (cancel stale requests)
- Pagination / infinite scroll
- Repository watchlist (localStorage)
- Dark mode
- Keyboard navigation improvements

---

## 🧩 Why Vanilla JS?

Frameworks are powerful—but they can obscure the fundamentals.

This project proves that:

- scalable architecture can be built from scratch
- performance can be controlled directly
- understanding the “why” matters more than the tool

Once these principles are mastered, frameworks become **tools—not crutches**.

---

## 📌 Conclusion

This dashboard is more than a UI—it is a demonstration of:

- discipline in architecture
- clarity in state management
- respect for performance and UX

It reflects how modern applications can be built with **precision, simplicity, and control**.
