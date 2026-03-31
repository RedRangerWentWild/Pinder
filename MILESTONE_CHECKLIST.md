# Rubric & Requirements Checklist

This document details exactly how the **Pinder** project satisfies all the criteria outlined in the 4 Milestones, including how the core requirements and bonus features are implemented in the codebase.

---

## 🚀 Milestone 1: Project Setup and Basic Structure
**Goal:** Decide what to build and plan the foundation.
- ✅ **Project Idea:** Pinder — A Tinder clone for matching study partners based on habits, subjects, and goals.
- ✅ **Public API:** Integrated `https://randomuser.me/api/` to pull realistic, randomized user profile data and photos.
- ✅ **GitHub Repository:** *(To be created by the student).*
- ✅ **README.md:** Created a comprehensive `README.md` detailing the purpose, API, features, tech stack, and setup/run instructions.

---

## 🌐 Milestone 2: API Integration
**Goal:** Integrate and display real-time data from a public API.
- ✅ **API Calls using `fetch`:** Implemented in `js/api.js` via the `fetchPartners()` asynchronous Javascript function.
- ✅ **Display Data Dynamically:** The raw API data is mutated into interactive Swipe Cards inside the `deck-wrapper` (see `deck.js`).
- ✅ **Handle Loading States:** A dedicated `#screen-loading` UI with animated pulse dots is shown while the API fetches data. Additionally, a `Loading... ⏳` state is applied to the Load More button during subsequent fetches.
- ✅ **Responsive Across Devices:**
  - **Mobile:** The app takes up 100% of the viewport seamlessly.
  - **Desktop/Tablet:** The CSS centers the app into a polished `max-width: 500px` container.
  - **Grid System:** Uses `grid-template-columns: repeat(auto-fill, minmax(140px, 1fr))` on the Matches grid so it fluidly adapts to screen size.

---

## ⚙️ Milestone 3: Core Features
**Goal:** Add interactivity and dynamic behavior using Array Higher-Order Functions.

- ✅ **Search:** Users can search and filter their matches by name from the Matches tab (`#inp-search` in `ui.js`).
- ✅ **Filtering:** Implemented in two places:
  1. During API fetch, `.filter()` ensures only partners with a >50% compatibility score are shown.
  2. The search bar uses `.filter()` to instantly pare down the UI match grid based on text input.
- ✅ **Sorting:** The `partners` array is sorted using `.sort()` from highest compatibility to lowest so the best matches appear first.
- ✅ **Data Processing:** The compatibility score itself is calculated using `.reduce()` (see `js/api.js`), which accumulates points based on 5 different comparison criteria against the user's onboarding inputs.
- ✅ **Button Interactions:** 
  - Dynamic drag-and-drop mechanics (Swipe physics).
  - Like (♥), Nope (✕), and Super Study (⭐) interactive buttons triggering animated dismissals.
  - "Undo" (↩) button that reverses the last swiped card's state dynamically.
- ✅ **Dark Mode / Light Mode:** A fully functional Theme Toggle (🌙 / ☀️) implemented in `base.css` and `app.js` using CSS Variable swapping (`[data-theme="light"]`).

⚠️ **Important Requirement Met:** Traditional `for` or `while` loops are **not** used for any of the search, filtering, sorting, or scoring array manipulations. All core logic relies strictly on **Higher-Order Functions** (`.map`, `.filter`, `.reduce`, `.sort`).

---

## 🚀 Milestone 4: Documentation, Deployment, and Final Submission
**Goal:** Finalize, document, and deploy.
- ✅ **Update README.md:** Done.
- ✅ **Refactor and Clean Codebase:** The codebase successfully avoids a single massive file by utilizing modular separation of concerns.
  - **CSS Modules:** `base.css`, `onboarding.css`, `deck.css`, `overlay.css`, `nav.css`.
  - **JS Modules:** `state.js` (data layer), `api.js` (fetch layer), `ui.js` (rendering layer), `deck.js` (interactive physics layer), `app.js` (entry point & event wiring).
- ✅ **Deploy:** Ready to be drag-and-dropped into Vercel, Netlify, or GitHub Pages.

---

## ⭐ Bonus Features Implemented
The project goes above and beyond by implementing 3 of the recommended Bonus features:

1. ✅ **Debouncing:**
   - **How it works:** Applied to the Search Bar in the Matches tab.
   - **Location:** `debounce(filterMatches, 300)` in `ui.js`.
   - **Benefit:** Prevents the `.filter()` function and DOM re-rendering algorithm from firing on every single keystroke, waiting 300ms until the user stops typing to improve performance.

2. ✅ **Pagination / Load More:**
   - **How it works:** When the user swipes through all available cards, an "Empty State" appears with a `Load More Partners 🔄` button.
   - **Location:** `fetchPartners(true)` in `api.js` and `appendCardsToDeck()` in `deck.js`.
   - **Benefit:** It fetches the next page/batch of 50 profiles from the API, re-calculates their scores, and dynamically prepends them under the existing deck.

3. ✅ **Local Storage:**
   - **How it works:** Matches are saved to the browser's persistent storage.
   - **Location:** `saveMatchesToStorage()` and `loadMatchesFromStorage()` in `ui.js`.
   - **Benefit:** When a user likes a partner, that partner isn't lost if the page is refreshed or closed. The app retrieves the `matchedPartners` array on initialization.
